type HoneypotFieldProps = {
  value: string
  onChange: (value: string) => void
}

// Spam trap: hidden from people and assistive tech, but bots tend to fill it in.
// api/send-email.ts silently drops submissions where `website` is not empty.
export function HoneypotField({ value, onChange }: HoneypotFieldProps) {
  return (
    <div className="sr-only" aria-hidden="true">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        data-1p-ignore
        data-lpignore="true"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
