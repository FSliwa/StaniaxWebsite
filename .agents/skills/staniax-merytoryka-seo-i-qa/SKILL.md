---
name: staniax-merytoryka-seo-i-qa
description: >-
  Kanoniczne reguły merytoryczne, prawno-rejestrowe (KRS 0001182026 / PKD 25.51.Z), technologiczne (PVD Al + UV/2K wg .docx klienta)
  oraz inżynieryjne (SSG 114 tras / 108 URL w PL/EN/DE, brak długich myślników, ochrona przed iCloud dataless, potrójna weryfikacja 3x) dla projektu StaniaxWebsite.
---

# STANIAX (`staniax.pl`) - Merytoryka, Technologia PVD/Lakierowania, SEO/SSG i QA

Używaj tego skilla przy każdej edycji treści, komponentów, danych `JSON-LD`, skryptu `scripts/prerender.js` oraz audytach projektu `StaniaxWebsite`.

## 0. Obowiązkowa Potrójna Weryfikacja (`3x` Triple-Check) i Aktualizacja Grafu
1. Przed zgłoszeniem błędu lub zmianą kodu zweryfikuj każdy wniosek **3-krotnie**: (1) odczyt definicji w pliku źródłowym (`read_file`), (2) śledzenie faktycznego renderowania w `JSX` / `prerender-bridge.ts` (odróżnienie żywego DOM od martwego kodu), (3) weryfikacja w wygenerowanym `dist/*/index.html`.
2. Po każdej modyfikacji plików kodu uruchom `export PATH="/Users/filipsliwa/.local/bin:$PATH" && graphify update . && graphify export obsidian && graphify export wiki` oraz zaktualizuj notatki w `graphify-out/obsidian/00-Wnioski-i-Bledy/`.

## 1. Twarde Granice Merytoryczne i Rejestrowe STANIAX (Ground Truth)
Pierwszeństwo merytoryczne mają: oficjalny odpis **KRS `0001182026`**, autorskie artykuły `.docx` klienta (`src/data/blog-posts/powloka-pvd-sputtering-roznice.ts`, `src/data/blog-posts/lakierowanie-tworzyw-sztucznych.ts`, `REFLECTORS_ARTICLE` w `src/data/articles.ts`) oraz wytyczne w `PROPONOWANE_POPRAWKI_SZCZEGOLOWO.md`:
1. **Podmiot i relacja z Dariuszem Staniakiem:**
   - Podmiot: **STANIAX Sp. z o.o.**, ul. Grzybowska 5A, 00-132 Warszawa (siedziba rejestrowa); zakład produkcyjny i wysyłkowy: **ul. kard. Stefana Wyszyńskiego 116A, 05-420 Józefów** (`pn.-pt. 07:00 - 17:00`, tel. `+48 882 488 844`, `metalizacja@staniax.pl`, `office@staniax.pl`).
   - KRS `0001182026` (rejestracja Sp. z o.o.: `04.07.2025`), NIP `5253052509` (`PL5253052509`), REGON `542156053`, kapitał zakładowy `150 000,00 zł`, przeważające PKD **`25.51.Z`** (*Nakładanie powłok na metale*), pozostałe m.in. `22` (tworzywa), `27` (urządzenia elektryczne/oświetlenie), `18`, `72.10.Z` (B+R).
   - Spółka kontynuuje ponad 25-letnią wiedzę, technologię i tradycję zakładu mentora **Dariusza Staniaka** w Józefowie (działającego od 1993 r.) - komunikuj to precyzyjnie jako kontynuację tradycji od 1993 r., nie myląc daty wpisu Sp. z o.o. (`2025`) z historią zakładu (`1993`).
2. **Proces PVD i kolorystyka:**
   - STANIAX wykonuje **dekoracyjną i optyczną metalizację próżniową metodą odparowania termicznego aluminium (`Al`)** w układzie `lakier podkładowy (Base Coat) + próżniowa warstwa Al + lakier nawierzchniowy (Top Coat UV/2K)` oraz metalizację natryskową.
   - Efekt chromu, złota, różowego złota, miedzi i grafitu powstaje przez **bezbarwny lub barwiony lakier nawierzchniowy na warstwie aluminium** - NIGDY nie pisz, że w komorze odparowywane jest lite złoto 24K (`Au`), srebro (`Ag`) ani chrom metaliczny (`Cr`).
   - NIGDY nie przypisuj STANIAX **twardych powłok narzędziowych** (`TiN`, `CrN`, `DLC`, łuk katodowy, reaktywny sputtering w `200-500°C` na wiertłach, frezach czy stalach narzędziowych).
3. **Regeneracja odbłyśników (brak usług warsztatu samochodowego):**
   - STANIAX regeneruje **dostarczone** odbłyśniki (`od 150 zł/szt.`, trwałość `3-5 lat`, czas `5-7 dni rob.`) oraz poleruje i zabezpiecza UV klosze `PC`.
   - Wyjęcie lampy z samochodu oraz rozklejenie i ponowne sklejenie klosza z obudową wykonuje zewnętrzny warsztat. NIGDY nie przypisuj STANIAX: typu Schema `AutoRepair`, demontażu lamp z aut na parkingu, rozklejania/klejenia całych reflektorów, spawania uchwytów `PP/ABS`, naprawy gniazd żarówek ani galwanicznego miedziowania.
4. **Certyfikaty i badania jakości:**
   - STANIAX **NIE posiada certyfikatu ISO 9001** (ani sektorowych certyfikatów lotniczych `AS9100`, medycznych `ISO 13485` czy zbrojeniowych `AQAP`).
   - Do zamówień dołączany jest protokół kontroli jakości (grubość powłoki, test siatki nacięć **`PN-EN ISO 2409`**, połysk, powtarzalność koloru, odporność na alkohol/kosmetyki). Nie dopisuj niepotwierdzonych urządzeń laboratoryjnych (komora solna, komora klimatyczna, luksomierz, grawer laserowy).

## 2. Twarde Reguły Techniczne, Typograficzne i Builda
1. **Zero długich myślników:** w całym kodzie, tekstach PL/EN/DE i dokumentacji stosuj wyłącznie krótki łącznik ASCII `-` (`0` znaków `\u2012-\u2015` `–` / `—`).
2. **Spójność SSG (`scripts/prerender.js`), okruszki `Hub & Spoke` i symetria `1:1:1` (`PL / EN / DE`):** każda zmiana tras lub treści musi przechodzić pełny `tsc --noEmit` i `npm run build` (`114` statycznych tras HTML + `404.html` = `115` plików HTML, `108` indeksowalnych URL-i w 4 podmapach `sitemap-*.xml`: `36 PL + 36 EN + 36 DE`, `100%` symetrii `hreflang`, `0` niejednoznacznych anchorów wewnętrznych, `0` linków w `Breadcrumbs` do stron `noindex` oraz różnicowy `<lastmod>` per URL).
3. **Ochrona przed macOS iCloud `dataless` i osieroconymi plikami z GitHub Web UI:** katalog `~/Desktop/StaniaxWebsite` leży na iCloud Drive. Przed pracą zawsze uruchom `git ls-remote` / `git fetch origin && git log HEAD..origin/main --stat` (aby wykryć pliki wrzucone omyłkowo przez Web UI do katalogu głównego `/` zamiast `src/data/blog-posts/` lub `public/`). Do kompilacji kopiuj do czystego katalogu poza iCloud (np. `<ArtifactDir>/scratch/verify-build`) wyłącznie `src/`, `scripts/`, `public/` oraz pliki konfiguracyjne z root (`package*.json`, `tsconfig*.json`, `vite.config.ts`, `tailwind.config.ts`, `postcss.config.js`, `index.html`, `vercel.json`), uruchom `npm ci --prefer-offline && npx tsc --noEmit && npm run build`, zweryfikuj `dist/` (`115` HTML, `114/114` JSON-LD, `0` długich myślników, `40/40` fraz Seobility, min. `500+` słów na każdej ze `108` stron indeksowalnych), a następnie skopiuj zmodyfikowane pliki tekstowe i `public/sitemap*.xml` z powrotem.
4. **Higiena `llms.txt`, `sitemap*.xml`, GSC i GA4 po wdrożeniu:** `public/llms.txt` musi używać wyłącznie linków Markdown `[Tytuł](https://...)` (`0` gołych URL-i); w GSC utrzymuj wyłącznie 5 kanonicznych map `https://www.staniax.pl/*` (bez duplikatu non-`www`), a w GA4 śledź 4 realne Key Events (`generate_lead`, `click_phone`, `click_email`, `click_map_directions`).
