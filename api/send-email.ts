import { Resend } from 'resend'
import type { VercelRequest, VercelResponse } from '@vercel/node'

const resend = new Resend(process.env.RESEND_API_KEY)

// Keep in sync with maxLength on the inputs in HomePage.tsx and ServicePage.tsx.
const FIELDS = {
  projectType: { label: 'Typ projektu', max: 200, required: true },
  firstName: { label: 'Imię / Firma', max: 200, required: true },
  lastName: { label: 'Nazwisko', max: 100, required: false },
  email: { label: 'Email', max: 254, required: true },
  phone: { label: 'Telefon', max: 50, required: false },
  message: { label: 'Opis zapytania', max: 5000, required: true },
  serviceName: { label: 'Strona usługi', max: 200, required: false },
  selectedVariant: { label: 'Wybrany wariant', max: 300, required: false },
} as const

type FieldName = keyof typeof FIELDS
type FormValues = Record<FieldName, string>

const FIELD_NAMES = Object.keys(FIELDS) as FieldName[]

// Same local part as browsers accept for <input type="email">, plus a required dot in the domain.
const EMAIL_PATTERN = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/

const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ENTITIES[char])
}

// Single-line values can end up in headers (subject, reply-to), so CR/LF and other control characters go.
function toSingleLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F-\u009F\u2028\u2029]+/g, ' ').trim()
}

function toMultiLine(value: string): string {
  return value
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F]/g, '')
    .trim()
}

function parseForm(body: Record<string, unknown>): { values: FormValues } | { error: string } {
  const values = {} as FormValues

  for (const name of FIELD_NAMES) {
    const { label, max, required } = FIELDS[name]
    const raw = body[name] ?? ''
    if (typeof raw !== 'string') {
      return { error: `Nieprawidłowa wartość pola: ${label}` }
    }

    const value = name === 'message' ? toMultiLine(raw) : toSingleLine(raw)
    if (required && !value) {
      return { error: 'Brakuje wymaganych pól' }
    }
    if (value.length > max) {
      return { error: `Pole ${label} jest za długie (maks. ${max} znaków)` }
    }
    values[name] = value
  }

  if (!EMAIL_PATTERN.test(values.email)) {
    return { error: 'Nieprawidłowy adres email' }
  }

  return { values }
}

// Best effort: the counters live in the memory of one function instance, so they reset on a cold start
// and are not shared between instances. A strict limit would need the Vercel Firewall or a shared store.
const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const rateLimits = new Map<string, { count: number; resetAt: number }>()

// Returns the number of seconds to wait, or 0 when the request is allowed.
function hitRateLimit(ip: string): number {
  const now = Date.now()
  for (const [key, entry] of rateLimits) {
    if (entry.resetAt <= now) rateLimits.delete(key)
  }

  const entry = rateLimits.get(ip)
  if (!entry) {
    rateLimits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return 0
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return Math.ceil((entry.resetAt - now) / 1000)
  }
  entry.count += 1
  return 0
}

// Vercel overwrites x-forwarded-for with the real client IP, so callers cannot spoof it.
function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for']
  const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0].trim()
  return first || req.socket?.remoteAddress || 'unknown'
}

function readBody(req: VercelRequest): Record<string, unknown> | null {
  try {
    // The Vercel body getter throws on malformed JSON.
    const body: unknown = req.body
    return body && typeof body === 'object' ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const body = readBody(req)
    if (!body) {
      return res.status(400).json({ error: 'Nieprawidłowe dane formularza' })
    }

    // Honeypot: people never see this field. Report success so bots do not adapt.
    if (body.website) {
      console.warn('Contact form honeypot triggered, message dropped')
      return res.status(200).json({ success: true })
    }

    const parsed = parseForm(body)
    if ('error' in parsed) {
      return res.status(400).json({ error: parsed.error })
    }
    const { values } = parsed

    const retryAfter = hitRateLimit(getClientIp(req))
    if (retryAfter > 0) {
      res.setHeader('Retry-After', String(retryAfter))
      return res.status(429).json({ error: 'Zbyt wiele zapytań. Spróbuj ponownie później.' })
    }

    // Only escaped values may be used inside the HTML below.
    const html = Object.fromEntries(
      FIELD_NAMES.map((name) => [name, escapeHtml(values[name])])
    ) as FormValues
    const mailtoHref = escapeHtml(`mailto:${encodeURIComponent(values.email).replace('%40', '@')}`)

    const serviceRow = html.serviceName
      ? `<tr>
          <td style="padding: 12px 16px; font-weight: 600; color: #334155; border-bottom: 1px solid #e2e8f0; width: 160px;">Strona usługi</td>
          <td style="padding: 12px 16px; color: #1e293b; border-bottom: 1px solid #e2e8f0;">${html.serviceName}</td>
        </tr>`
      : ''

    const variantRow = html.selectedVariant
      ? `<tr>
          <td style="padding: 12px 16px; font-weight: 600; color: #334155; border-bottom: 1px solid #e2e8f0; width: 160px;">Wybrany wariant</td>
          <td style="padding: 12px 16px; color: #1d4ed8; font-weight: 600; border-bottom: 1px solid #e2e8f0;">${html.selectedVariant}</td>
        </tr>`
      : ''

    const htmlContent = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; border-radius: 16px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #1e40af, #3b82f6); padding: 32px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 800; letter-spacing: 2px;">STANIAX</h1>
          <p style="color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 14px;">Nowe zapytanie ofertowe ze strony staniax.pl</p>
        </div>
        
        <div style="padding: 32px;">
          <table style="width: 100%; border-collapse: collapse;">
            ${serviceRow}
            ${variantRow}
            <tr>
              <td style="padding: 12px 16px; font-weight: 600; color: #334155; border-bottom: 1px solid #e2e8f0; width: 160px;">Typ projektu</td>
              <td style="padding: 12px 16px; color: #1e293b; border-bottom: 1px solid #e2e8f0;">${html.projectType}</td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; font-weight: 600; color: #334155; border-bottom: 1px solid #e2e8f0;">Imię / Firma</td>
              <td style="padding: 12px 16px; color: #1e293b; border-bottom: 1px solid #e2e8f0;">${html.firstName} ${html.lastName}</td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; font-weight: 600; color: #334155; border-bottom: 1px solid #e2e8f0;">Email</td>
              <td style="padding: 12px 16px; color: #1e293b; border-bottom: 1px solid #e2e8f0;">
                <a href="${mailtoHref}" style="color: #2563eb; text-decoration: none;">${html.email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; font-weight: 600; color: #334155; border-bottom: 1px solid #e2e8f0;">Telefon</td>
              <td style="padding: 12px 16px; color: #1e293b; border-bottom: 1px solid #e2e8f0;">${html.phone || '-'}</td>
            </tr>
          </table>
          
          <div style="margin-top: 24px; padding: 20px; background: white; border-radius: 12px; border: 1px solid #e2e8f0;">
            <p style="margin: 0 0 8px; font-weight: 600; color: #334155; font-size: 14px;">Opis zapytania / parametry detali:</p>
            <p style="margin: 0; color: #1e293b; line-height: 1.6; white-space: pre-wrap;">${html.message}</p>
          </div>
        </div>

        <div style="padding: 16px 32px; background: #f1f5f9; text-align: center; font-size: 12px; color: #64748b;">
          Wysłano ze strony staniax.pl • ${new Date().toLocaleString('pl-PL', { timeZone: 'Europe/Warsaw' })}
        </div>
      </div>
    `

    const { data, error } = await resend.emails.send({
      from: 'STANIAX Formularz <formularz@staniax.pl>',
      to: ['metalizacja@staniax.pl', 'filipsliwa.business.contact@gmail.com'],
      subject: `Nowe zapytanie: ${values.serviceName ? `[${values.serviceName}] ` : ''}${values.projectType} - ${values.firstName} ${values.lastName}`.trim(),
      html: htmlContent,
      replyTo: values.email,
    })

    if (error) {
      console.error('Resend error:', error)
      return res.status(500).json({ error: 'Nie udało się wysłać wiadomości' })
    }

    return res.status(200).json({ success: true, id: data?.id })
  } catch (err) {
    console.error('Server error:', err)
    return res.status(500).json({ error: 'Błąd serwera' })
  }
}
