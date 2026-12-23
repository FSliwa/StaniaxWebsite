// English translation of Staniax_Powloka_PVD_sputtering__1___1_.docx
import type { BlogArticle } from './types'

const article: BlogArticle = {
  slug: '/en/news/pvd-coating-sputtering-vs-thermal-vacuum-metallization',
  lang: 'en',
  alternates: {
    pl: '/news/powloka-pvd-sputtering-roznice',
    en: '/en/news/pvd-coating-sputtering-vs-thermal-vacuum-metallization',
    de: '/de/news/pvd-beschichtung-sputtern-vs-thermische-vakuummetallisierung',
  },
  heading: 'PVD Coating - Thermal Evaporation vs. Sputtering in Vacuum Metallization',
  metaTitle: 'PVD Coating: Thermal Evaporation vs Sputtering | STANIAX',
  metaDescription:
    'PVD coating and vacuum metallization process explained: thermal aluminum evaporation vs magnetron sputtering, plastic PVD layers, and hard TiN vs chrome.',
  lead: 'A PVD coating is a nanometer- or micrometer-scale metallic or ceramic layer formed inside a vacuum chamber when vaporized atoms condense onto a component surface. Yet the same three-letter acronym covers fundamentally different industrial processes: from a mirror-bright aluminum layer on a perfume closure or headlamp bowl to a hard golden titanium nitride (TiN) film on a carbide drill bit. This guide explains how the vacuum metallization process works, how thermal evaporation differs from magnetron sputtering, and where decorative PVD coating on plastic ends and hard tool coatings begin.',
  category: 'Expert Article',
  displayDate: 'November 17, 2026',
  excerpt:
    'Engineering comparison of high-vacuum thermal aluminum evaporation and magnetron sputtering for B2B plastics, packaging, and automotive optics.',
  homeSummary:
    'How decorative and optical aluminum PVD thermal evaporation differs from magnetron sputtering and hard ceramic tool coatings.',
  ctaLabel: 'Compare PVD evaporation vs sputtering',
  datePublished: '2026-11-17',
  dateModified: '2026-12-23',
  readTime: '16 min read',
  image: 'vacuumPart',
  imageAlt: 'Component finished by PVD vacuum metallization at the STANIAX facility',
  serviceId: 'vacuum-metallization',
  blocks: [
    {
      type: 'p',
      text: 'At STANIAX we perform daily high-vacuum metallization on plastics, glass, and ceramics alongside automotive headlight reflector restoration. Here we focus on what physical vapor deposition physics actually means when you are specifying a cosmetic closure, an interior trim bezel, or an optical reflector.',
    },
    {
      type: 'h2',
      id: 'executive-summary',
      text: 'Executive Summary: PVD Variants at a Glance',
    },
    {
      type: 'table',
      headers: ['Topic', 'Engineering Summary'],
      rows: [
        [
          'Definition',
          'PVD (Physical Vapor Deposition) is a family of vacuum thin-film processes in which a solid source transitions into vapor and condenses onto a substrate without chemical precursor reactions (unlike CVD).',
        ],
        [
          'Core PVD methods',
          'Thermal evaporation (resistive or electron-beam), magnetron sputtering, cathodic arc deposition, and pulsed laser ablation.',
        ],
        [
          'Thermal evaporation',
          'A heated source vaporizes pure metal (typically 99.99% aluminum) that travels in straight trajectories onto cooler rotating parts - fast, economical, and ideal for mirror optics and packaging.',
        ],
        [
          'Magnetron sputtering',
          'Noble-gas plasma ions bombard a solid target and eject atoms at higher kinetic energy (tens of eV), enabling alloys, refractory metals, and dense functional films.',
        ],
        [
          'Film thickness',
          'Layers under 1 µm are classified as thin films (decorative Al PVD is ~50-120 nm); hard wear coatings on steel tools typically measure 2-5 µm.',
        ],
        [
          'Decorative vs. hard PVD',
          'Decorative vacuum metallization delivers >85-92% mirror reflection and chrome/gold aesthetics over polymers; hard ceramic PVD (TiN, CrN, TiAlN) protects metal tooling against extreme friction.',
        ],
        [
          'Plastics & glass',
          'Vacuum metalizing plastic relies on a 3-layer stack: leveling Base Coat + nanometric 99.99% Al film + clear or tinted UV/2K Top Coat.',
        ],
        [
          'PVD vs. electroplating',
          'PVD is a dry vacuum process compatible with non-conductive plastics and glass without hexavalent chromium baths.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'what-is-pvd-and-how-does-it-work',
      text: 'What Is PVD and How Does the Vacuum Metallization Process Work?',
    },
    {
      type: 'p',
      text: 'Physical Vapor Deposition encompasses vacuum processes that convert a condensed solid into vapor and condense it atom by atom onto the target part. Because PVD operates at much lower substrate temperatures than Chemical Vapor Deposition (CVD), it can coat heat-sensitive injection-molded polymers without dimensional distortion.',
    },
    {
      type: 'h3',
      text: 'Why High Vacuum Is Essential',
    },
    {
      type: 'p',
      text: 'Evacuating the chamber to the 10^-4 mbar range (about 10^-2 Pa) or below extends the mean free path of vaporized atoms to roughly 0.5 m or more - comparable to or longer than the source-to-part distance - so aluminum atoms travel without gas collisions. High vacuum simultaneously eliminates oxygen and moisture inclusions that would turn a bright mirror film milky or dull.',
    },
    {
      type: 'h2',
      id: 'how-thermal-vacuum-evaporation-works',
      text: 'How Thermal Evaporation Works (Classic Aluminum Vacuum Metalizing)',
    },
    {
      type: 'p',
      text: 'Thermal evaporation is the workhorse behind mirror [vacuum metallisation](/en/vacuum-metallisation) of automotive reflectors, cosmetic closures, and metallized barrier films. In resistive evaporation, high electrical current heats refractory tungsten filaments holding 99.99% pure aluminum wire. Once molten aluminum vaporizes, the vapor cloud condenses evenly across parts rotating on planetary spindles.',
    },
    {
      type: 'p',
      text: 'For refractory metals with extreme melting points, electron-beam evaporation (up to 15 keV) replaces resistive boats, while cathodic arc evaporation uses high-current arcs (30-100% ionization) to deposit hard TiN, CrN, or TiAlN onto steel cutting tools (though micro-droplet emission makes unfiltered arc unsuitable for low-melting aluminum mirrors).',
    },
    {
      type: 'h3',
      text: 'Line-of-Sight Geometry & Planetary Rotation',
    },
    {
      type: 'p',
      text: 'Because vapor travels in straight lines under high vacuum, deep narrow recesses or sharp internal ribs can cast geometric shadows. At STANIAX we overcome line-of-sight shadowing by engineering custom planetary rotating satellites and reviewing mold geometry with B2B clients before serial tooling release.',
    },
    {
      type: 'h2',
      id: 'what-is-magnetron-sputtering',
      text: 'What Is Sputtering and How Does Magnetron Sputtering Work?',
    },
    {
      type: 'p',
      text: 'Instead of melting the source metal, sputter deposition ignites a glow-discharge plasma in low-pressure argon gas. Positively charged argon ions accelerate into a solid target and knock out neutral target atoms by momentum transfer. Magnetron arrays behind the target trap electrons in spiral paths, densifying the plasma and raising deposition rates while water-cooled targets prevent radiant heat.',
    },
    {
      type: 'h2',
      id: 'thermal-evaporation-vs-sputtering-comparison',
      text: 'Thermal Evaporation vs. Magnetron Sputtering - Engineering Comparison',
    },
    {
      type: 'table',
      headers: ['Parameter', 'Thermal Evaporation (Al PVD)', 'Magnetron Sputtering'],
      rows: [
        ['Atom release mechanism', 'Thermal heating and vaporization', 'Ion bombardment ejecting atoms from solid target'],
        ['Kinetic atom energy', 'Low (~thermal energy, gentle on basecoats)', 'Higher (up to tens of eV)'],
        ['Deposition speed & cycle time', 'High throughput, short batch cycle for Al', 'Lower rate per target, more complex power/gas control'],
        ['Step coverage', 'Line-of-sight (handled via planetary rotation)', 'Slightly broader angular distribution'],
        ['Source materials', 'Ideal for pure aluminum (85-92% VIS reflectance)', 'Alloys, refractory metals, reactive oxides/nitrides'],
        ['Substrate thermal / plasma load', 'Radiant filament heat controlled by distance & cycle time', 'Water-cooled target, but energetic plasma species'],
        ['Primary B2B applications', 'Cosmetic packaging, headlamp reflectors, plastic chrome trim', 'Semiconductors, architectural glass, tool & functional films'],
      ],
    },
    {
      type: 'h2',
      id: 'decorative-vacuum-metallization-vs-hard-pvd-coatings',
      text: 'Decorative Vacuum Metallization vs. Hard PVD Tool Coatings (TiN, CrN)',
    },
    {
      type: 'p',
      text: 'Procurement teams frequently search for "PVD coating" when comparing two completely different supply chains. Decorative vacuum metallization makes lightweight polymers or glass look like solid chrome or gold and reflect light, whereas tribological PVD protects hardened steel tools under extreme contact stress.',
    },
    {
      type: 'table',
      headers: ['Criterion', 'Decorative & Optical Vacuum Metallization (STANIAX)', 'Hard Ceramic PVD Coatings (Tooling Plants)'],
      rows: [
        ['Primary goal', 'Mirror chrome/gold aesthetics & >85-92% light reflection', 'Surface hardness (1800-2100+ HV) & wear resistance'],
        ['Typical evaporated layer', '99.99% pure aluminum (nanometric thin film <0.15 µm)', 'Titanium nitride (TiN), CrN, TiAlN, DLC (2-5 µm)'],
        ['Substrates', 'ABS, PC, PP, PMMA, PA, glass, ceramics, ZnAl, steel', 'Hardened tool steel, carbide, stainless steel, brass'],
        ['Supporting lacquer stack', 'Leveling Base Coat + Al PVD + UV or 2K PU Top Coat', 'Uncoated bare ceramic layer working directly in friction'],
        ['Color generation', 'Unlimited palette via transparent dyes in Top Coat (gold, rose gold, copper, dark chrome)', 'Intrinsic stoichiometry of compound (e.g., brassy gold TiN)'],
      ],
    },
    {
      type: 'h2',
      id: 'pvd-coating-on-plastics-glass-and-reflectors',
      text: 'Applying PVD Vacuum Metallization on Plastics, Glass & Automotive Reflectors',
    },
    {
      type: 'p',
      text: 'Pure nanometric aluminum is soft and oxidizes if left exposed to abrasion or cosmetics. On polymers and packaging glass, durability comes from the complete 3-stage architecture: a leveling Base Coat (smoothing molding roughness so the metal shines like a mirror), the high-vacuum 99.99% Al film, and a UV-cured or 2K polyurethane Top Coat verified per PN-EN ISO 2409. You can read full details on polymer preparation in our [industrial plastic component painting guide](/en/news/plastic-parts-painting-guide-abs-pp-pc-iso-2409) and our [plastic chrome plating service specification](/en/plastic-chrome-plating).',
    },
    {
      type: 'p',
      text: 'In automotive lighting, thermal aluminum evaporation restores burnt H7, Bi-Xenon, and LED bowls back above 85-92% visible reflectance, covered in detail in our [headlight reflector restoration guide](/en/news/reflector-regeneration-and-headlight-polishing), while environmental differences against wet galvanic baths are compared on our [vacuum metallization vs. electroplating page](/en/compare/vacuum-metallization-vs-electroplating).',
    },
    {
      type: 'p',
      text: 'Need help deciding whether your component geometry and substrate suit high-vacuum aluminum PVD? [Contact the STANIAX engineering team](/en#contact) for a 24-48h feasibility check and sample trial.',
    },
  ],
  faqTitle: 'Common Engineering Questions About PVD & Vacuum Metallization',
  faq: [
    {
      q: 'Is vacuum metallization the same thing as PVD coating?',
      a: 'Vacuum metallization is a specific branch of PVD (Physical Vapor Deposition). In packaging, lighting, and plastics, the term usually refers to thermal evaporation of 99.99% aluminum over a leveling basecoat, whereas the broader PVD umbrella also includes magnetron sputtering and cathodic-arc hard ceramic tool coatings.',
    },
    {
      q: 'Which PVD technology does STANIAX operate?',
      a: 'STANIAX operates high-vacuum thermal evaporation chambers depositing 99.99% pure aluminum onto planetary rotating parts primed with leveling Base Coats and sealed with clear or tinted UV / 2K Top Coats. Explore full chamber specs on our [vacuum metallisation service page](/en/vacuum-metallisation).',
    },
    {
      q: 'How thick is a decorative PVD aluminum layer?',
      a: 'The vacuum-deposited aluminum mirror itself is a nanometric thin film (around 50-120 nm, well below 1 µm), so it never alters thread pitch or snap-fit tolerances. Together with the Base Coat and protective Top Coat, the complete polymer coating system typically measures 15-35 µm.',
    },
    {
      q: 'How are gold, rose gold, copper, and dark chrome shades produced in PVD?',
      a: 'In decorative polymer and glass metallization, 99.99% aluminum provides the brilliant silver mirror reflection, and lightfast transparent metal-complex dyes in the UV or 2K Top Coat create 14K/24K gold, champagne, rose gold, copper, or smoked gunmetal.',
    },
    {
      q: 'Is magnetron sputtering always better than thermal evaporation?',
      a: 'No - each method serves different physics. Sputtering excels at alloys and refractory oxides, whereas thermal evaporation of pure aluminum achieves faster cycle times, lower unit cost, and outstanding 85-92% specular reflectivity on 3D packaging and headlamp reflectors.',
    },
    {
      q: 'Why does metallized plastic require a protective Top Coat?',
      a: 'Bare nanometric aluminum is soft and vulnerable to oxidation, fingerprints, and fragrance alcohol. Sealing it with a UV-crosslinked or 2K polyurethane Top Coat locks in abrasion and chemical resistance.',
    },
  ],
  sources: [
    { label: 'Wikipedia: Physical vapor deposition', url: 'https://en.wikipedia.org/wiki/Physical_vapor_deposition' },
    { label: 'Wikipedia: Sputter deposition', url: 'https://en.wikipedia.org/wiki/Sputter_deposition' },
    { label: 'Wikipedia: Evaporation (deposition)', url: 'https://en.wikipedia.org/wiki/Evaporation_(deposition)' },
    { label: 'Wikipedia: Vacuum metallizing', url: 'https://en.wikipedia.org/wiki/Vacuum_metallizing' },
    { label: 'Wikipedia: Cathodic arc deposition', url: 'https://en.wikipedia.org/wiki/Cathodic_arc_deposition' },
    { label: 'Wikipedia: Thin film', url: 'https://en.wikipedia.org/wiki/Thin_film' },
    { label: 'Wikipedia: Titanium nitride', url: 'https://en.wikipedia.org/wiki/Titanium_nitride' },
    { label: 'Wikipedia: Headlamp optics', url: 'https://en.wikipedia.org/wiki/Headlamp' },
  ],
  related: [
    {
      label: 'Service: PVD Vacuum Metallisation & Chamber Specs',
      url: '/en/vacuum-metallisation',
    },
    {
      label: 'Guide: Industrial Plastic Component Painting (ABS, PC, PP)',
      url: '/en/news/plastic-parts-painting-guide-abs-pp-pc-iso-2409',
    },
    {
      label: 'Analysis: Hexavalent Chromium Cr(VI) REACH Restriction & PVD',
      url: '/en/news/hexavalent-chromium-reach-ban-pvd-vacuum-metallization-alternative',
    },
    {
      label: 'Compare: Vacuum Metallization vs. Electroplating',
      url: '/en/compare/vacuum-metallization-vs-electroplating',
    },
  ],
  closingCta:
    'Evaluating PVD vacuum metallization for plastic housings, cosmetic closures, or optical reflectors? Send your 3D STEP model or part photos via our [contact form](/en#contact) for an engineering feasibility review.',
}

export default article
