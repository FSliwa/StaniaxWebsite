// Lekka lista adresów i grup językowych artykułów eksperckich (PL / EN / DE),
// używana w routingu, przełączniku języka, hreflang oraz generatorze map witryny.
export const BLOG_POST_GROUPS: Array<{ pl: string; en: string; de: string }> = [
  {
    pl: '/news/case-study-metalizacja-prozniowa-realizacje-branze',
    en: '/en/news/vacuum-metallization-case-studies-industries',
    de: '/de/news/vakuummetallisierung-fallstudien-branchen',
  },
  {
    pl: '/news/chrom-szesciowartosciowy-metalizacja-prozniowa-alternatywa',
    en: '/en/news/hexavalent-chromium-reach-ban-pvd-vacuum-metallization-alternative',
    de: '/de/news/chrom-vi-verbot-reach-vakuummetallisierung-alternative',
  },
  {
    pl: '/news/lakierowanie-tworzyw-sztucznych',
    en: '/en/news/plastic-parts-painting-guide-abs-pp-pc-iso-2409',
    de: '/de/news/kunststofflackierung-leitfaden-abs-pp-pc-iso-2409',
  },
  {
    pl: '/news/powloka-pvd-sputtering-roznice',
    en: '/en/news/pvd-coating-sputtering-vs-thermal-vacuum-metallization',
    de: '/de/news/pvd-beschichtung-sputtern-vs-thermische-vakuummetallisierung',
  },
  // index 4 - dopisuj nowe artykuły NA KOŃCU (hub-links.ts odwołuje się do indeksów)
  {
    pl: '/news/lakiery-uv-lakiery-2k-roznice-zastosowania',
    en: '/en/news/uv-cured-vs-2k-coatings-differences-applications',
    de: '/de/news/uv-lack-vs-2k-lack-unterschiede-anwendungen',
  },
  {
    pl: '/news/lakierowanie-polipropylenu-przyczepnosc-plazma-primery',
    en: '/en/news/polypropylene-painting-adhesion-flame-plasma-primers',
    de: '/de/news/polypropylen-lackieren-haftung-beflammen-plasma-primer',
  },
]

export const BLOG_POST_SLUGS: string[] = BLOG_POST_GROUPS.flatMap((g) => [g.pl, g.en, g.de])
