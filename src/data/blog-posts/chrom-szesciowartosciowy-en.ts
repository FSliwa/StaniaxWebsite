// English translation of Staniax_Chrom_szesciowartosciowy_metalizacja_1.docx
import type { BlogArticle } from './types'

const article: BlogArticle = {
  slug: '/en/news/hexavalent-chromium-reach-ban-pvd-vacuum-metallization-alternative',
  lang: 'en',
  alternates: {
    pl: '/news/chrom-szesciowartosciowy-metalizacja-prozniowa-alternatywa',
    en: '/en/news/hexavalent-chromium-reach-ban-pvd-vacuum-metallization-alternative',
    de: '/de/news/chrom-vi-verbot-reach-vakuummetallisierung-alternative',
  },
  heading: 'Hexavalent Chromium Cr(VI) Under EU REACH - Is Vacuum Metallization a Viable Alternative?',
  metaTitle: 'Hexavalent Chromium REACH Ban? 2026 Status | STANIAX',
  metaDescription:
    'Hexavalent chromium Cr(VI) under EU REACH, RoHS & ELV: status of the ECHA restriction and when PVD vacuum metallization replaces plastic chrome plating.',
  lead: 'Hexavalent chromium Cr(VI) has been one of the most tightly regulated substances in European surface finishing for over a decade, and the upcoming EU REACH restriction is prompting procurement and R&D teams to qualify chrome-free alternatives ahead of schedule. For decorative polymer components, PVD vacuum metallization - evaporating pure 99.99% aluminum inside a dry vacuum chamber with zero Cr(VI) baths at any stage - offers a mature industrial substitute. Still, honest engineering requires looking at the entire process footprint, including UV/2K lacquers, chamber energy, and where decorative PVD cannot replace hard functional chrome.',
  category: 'Expert Article',
  displayDate: 'November 20, 2026',
  excerpt:
    'EU REACH, RoHS, and ELV pressure on Cr(VI): current ECHA restriction timeline and an honest engineering comparison of PVD vs. chrome plating.',
  homeSummary:
    'Current EU REACH Cr(VI) restriction status and a factual, greenwash-free comparison of vacuum metallization vs. electroplating.',
  ctaLabel: 'Read Cr(VI) REACH vs PVD analysis',
  datePublished: '2026-11-20',
  dateModified: '2026-12-23',
  readTime: '17 min read',
  image: 'vacuumChamber',
  imageAlt: 'Chromium-free PVD high-vacuum metallization chamber at the STANIAX plant',
  serviceId: 'vacuum-metallization',
  blocks: [
    {
      type: 'p',
      text: 'This regulatory and technical briefing summarizes the current European framework - from REACH Annex XIV authorizations and ECHA’s restriction dossier to workplace exposure limits, RoHS, and ELV - and delineates clearly where vacuum metallization replaces decorative chrome coating on plastic and where other technologies remain mandatory.',
    },
    {
      type: 'h2',
      id: 'regulatory-facts-at-a-glance',
      text: 'Key Regulatory & Engineering Facts at a Glance',
    },
    {
      type: 'table',
      headers: ['Topic', 'Verified Status & Detail'],
      rows: [
        [
          'Hazard classification',
          'Cr(VI) compounds such as chromium trioxide (chromic acid) are classified under CLP as Category 1A/1B carcinogens, mutagens, sensitizers, and aquatic toxicants.',
        ],
        [
          'REACH Annex XIV authorization',
          'Chromium trioxide, chromic acids, and dichromates sit on Annex XIV (sunset dates in 2017 and 2019), requiring Commission authorization for continued industrial use.',
        ],
        [
          'ECHA REACH restriction dossier',
          'Published in April 2025 following the CJEU C-144/21 ruling; the final RAC and SEAC opinions were published on 8 December 2026 and the Commission decision is pending (industry estimate: 2027-2028). The dossier proposed an 18-month transition, SEAC recommends at least 36 months.',
        ],
        [
          'Workplace exposure limit (OEL)',
          'EU Directive 2004/37/EC (amended by 2017/2398) enforces a binding 8-hour OEL of 0.005 mg/m3 (5 µg/m3) for carcinogenic Cr(VI) compounds since January 17, 2025.',
        ],
        [
          'Product directives (RoHS & ELV)',
          'RoHS 2011/65/EU caps Cr(VI) at 0.1 wt% in homogeneous EEE materials; ELV 2000/53/EC restricts Cr(VI) in vehicles, with listed exemptions.',
        ],
        [
          'Trivalent chromium Cr(III)',
          'Removes Cr(VI) from the final plating bath, but remains a wet galvanic line with nickel underlayers, rinse wastewater, and questions around chromic-acid ABS etching.',
        ],
        [
          'PVD vacuum metallization',
          'Dry vacuum deposition of 99.99% Al completely free of Cr(VI) and nickel baths across all stages, paired with UV or 2K spray lacquers.',
        ],
        [
          'Application boundary',
          'Replaces decorative chrome on plastics, packaging, lighting, and interior automotive trim - never thick hard chrome on hydraulic rods or molds.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'why-hexavalent-chromium-is-regulated-in-plastic-plating',
      text: 'Where Cr(VI) Appears in Electroplating Plastic - and Common Misconceptions',
    },
    {
      type: 'p',
      text: 'A finished electroplated emblem carries metallic chromium Cr(0) on its surface, not hexavalent chromium. Regulatory pressure targets the manufacturing process itself: chromic acid plating baths, toxic mist above tanks, heavy-metal wastewater sludges, and - critically for polymers - chromic-sulfuric acid etching traditionally used to roughen ABS before electroless nickel and electrolytic chrome.',
    },
    {
      type: 'h2',
      id: 'status-of-eu-reach-cr6-restriction',
      text: 'Current Status of the EU REACH Cr(VI) Restriction Proposal',
    },
    {
      type: 'p',
      text: 'Because Cr(VI) accounted for 53% of SVHC authorization applications by September 2023 and the CJEU partially annulled a broad multi-site authorization in Case C-144/21, the European Commission mandated ECHA on September 27, 2023 to prepare an EU-wide restriction dossier under [REACH Regulation (EC) No 1907/2006](https://eur-lex.europa.eu/eli/reg/2006/1907/oj).',
    },
    {
      type: 'p',
      text: 'ECHA published its proposal in April 2025 covering six use categories - explicitly listing **electroplating on plastic substrates** as Group 2 - and imposing strict worker exposure and environmental emission thresholds with a proposed 18-month transition window. RAC adopted its opinion on 1 June 2026 and SEAC on 19 November 2026; both were [published on 8 December 2026](https://www.cirs-group.com/en/chemicals/echa-publishes-opinions-on-restriction-proposal-for-chromium-vi), with SEAC recommending [at least 36 months](https://ecomundo.eu/en/blog/reach-restriction-crvi-rac-seac). European Commission adoption is projected for late 2027 to late 2028. Simultaneously, [Directive 2004/37/EC](https://eur-lex.europa.eu/eli/dir/2004/37/oj) (0.005 mg/m3 OEL since Jan 2025), [RoHS 2011/65/EU](https://eur-lex.europa.eu/eli/dir/2011/65/oj), and [ELV 2000/53/EC](https://eur-lex.europa.eu/eli/dir/2000/53/oj) are already fully in force.',
    },
    {
      type: 'h2',
      id: 'comparing-cr6-cr3-and-vacuum-metallization',
      text: 'Environmental & Process Comparison: Cr(VI) vs. Cr(III) vs. Vacuum Metallization',
    },
    {
      type: 'table',
      headers: ['Aspect', 'Legacy Cr(VI) Electroplating', 'Trivalent Cr(III) Electroplating', 'PVD Vacuum Metallization (STANIAX)'],
      rows: [
        ['Cr(VI) used in process', 'Yes - chromic acid bath & ABS etching', 'None in top bath; verify pre-etching chemistry', 'Zero chromium at any stage (99.99% Al)'],
        ['Process environment', 'Wet electrolytic & chemical baths', 'Wet electrolytic baths (incl. nickel)', 'Dry high-vacuum chamber + spray booth'],
        ['Industrial wastewater', 'Chromate effluent requiring reduction', 'Metal/nickel rinse water & sludge', 'Zero galvanic wastewater; regulated lacquer filters'],
        ['REACH Cr(VI) scope', 'Subject to Annex XIV & future restriction', 'Outside Cr(VI) bath scope if etch is Cr-free', 'Completely outside Cr(VI) REACH scope; VOC rules apply'],
        ['Compatible plastics', 'Primarily plating-grade ABS / PC-ABS', 'Primarily plating-grade ABS / PC-ABS', 'ABS, PC, PC/ABS, PP, PMMA, PA, PET, glass & 3D prints'],
      ],
    },
    {
      type: 'h2',
      id: 'sustainability-without-greenwashing',
      text: 'Sustainability in Practice - Without Greenwashing',
    },
    {
      type: 'p',
      text: 'Switching decorative chroming of plastic parts to [PVD vacuum metallisation](/en/vacuum-metallisation) eliminates chromic acid mist, hexavalent chromium wastewater, and nickel baths while depositing only nanometers of pure aluminum. At the same time, vacuum metallization always works alongside Base Coat and Top Coat lacquers (requiring VOC filtration or low-VOC UV-cured / waterborne systems), vacuum pump electricity, and licensed disposal of booth filters. Describing PVD accurately as a **Cr(VI)-free, lower-impact industrial process** rather than "zero-emission" gives OEM sustainability teams credible audit data. For details on polymer coating systems and sputtering physics, see our guides on [industrial plastic component painting](/en/news/plastic-parts-painting-guide-abs-pp-pc-iso-2409) and [PVD thermal evaporation vs. sputtering](/en/news/pvd-coating-sputtering-vs-thermal-vacuum-metallization), as well as our [vacuum metallization vs. electroplating cost comparison](/en/compare/vacuum-metallization-vs-electroplating).',
    },
    {
      type: 'h2',
      id: 'where-vacuum-metallization-replaces-chrome-and-where-it-cannot',
      text: 'Where Vacuum Metallization Replaces Chrome - and Where It Cannot',
    },
    {
      type: 'table',
      headers: ['Component Category', 'Can Al PVD + Top Coat Replace Chrome?', 'Engineering Qualification Notes'],
      rows: [
        ['Automotive interior trim, bezels, badges, buttons', 'Yes', 'Verify abrasion, hand-cream, and UV resistance per OEM spec'],
        ['Headlight reflectors & lighting optics', 'Yes (industry standard)', 'High-temp Base Coat + 99.99% Al PVD (>85-92% reflectance)'],
        ['Cosmetic, fragrance & spirits closures/flacons', 'Yes', 'UV Top Coat formulated for 96% ethanol and essential oils'],
        ['Appliance knobs, frames & consumer electronics', 'Yes', 'Full RoHS compliance across ABS, PC, PP, and PA housings'],
        ['Exterior automotive grilles & trim', 'Conditionally', 'Requires dedicated 2K automotive clear coat & stone-chip/salt testing'],
        ['Sanitary faucets under continuous water wear', 'Usually no', 'Requires thick metallic plating or hard ceramic PVD on brass/inox'],
        ['Hard chrome on hydraulic piston rods, shafts & molds', 'No', 'Completely separate tribological domain (20-40+ µm hard coatings)'],
      ],
    },
    {
      type: 'h2',
      id: '8-step-transition-checklist-for-procurement-and-rd',
      text: 'Safe Transition Checklist for R&D, Quality & Procurement',
    },
    {
      type: 'p',
      text: 'When qualifying a [plastic chrome plating service](/en/plastic-chrome-plating) free of Cr(VI), review functional wear requirements on real parts rather than copying legacy galvanic specifications verbatim. At STANIAX, every B2B batch includes a quality control protocol covering dry film thickness and cross-cut adhesion per PN-EN ISO 2409, with express 2-3 business day prototype trials on your actual moldings.',
    },
  ],
  faqTitle: 'Frequently Asked Questions About Cr(VI) REACH & PVD',
  faq: [
    {
      q: 'Does a finished chrome-plated part contain toxic hexavalent chromium on its surface?',
      a: 'The shiny metallic finish on a plated part is elemental chromium Cr(0). The severe health and REACH risks stem from hexavalent Cr(VI) baths, chromic acid mist, wastewater, and plastic pre-etching solutions used during manufacturing.',
    },
    {
      q: 'Does STANIAX use chromium compounds at any point in vacuum metallization?',
      a: 'No. STANIAX evaporates 99.99% pure aluminum inside a dry high-vacuum chamber over leveling Base Coats and seals the mirror layer with clear or tinted UV/2K Top Coats - 100% free of Cr(VI), Cr(III), and nickel plating baths.',
    },
    {
      q: 'When will the EU REACH restriction on Cr(VI) take effect?',
      a: 'No ban is in force yet. ECHA’s RAC (June 2026) and SEAC (November 2026) adopted their final opinions, published on 8 December 2026; industry regulatory trackers estimate European Commission adoption between late 2027 and late 2028, followed by a transition period (18 months proposed, at least 36 months recommended by SEAC). Meanwhile, REACH Annex XIV authorization and the strict 0.005 mg/m3 workplace exposure limit already apply.',
    },
    {
      q: 'Is trivalent chromium Cr(III) plating completely environmentally neutral?',
      a: 'No. Cr(III) removes hexavalent chromium from the final chrome bath, which is an important safety step, but it remains a wet galvanic process generating metal/nickel rinse wastewater - and buyers must still verify whether ABS pre-etching uses chromic acid.',
    },
    {
      q: 'Why can decorative vacuum metallization not replace hard chrome on hydraulic shafts?',
      a: 'Hard functional chrome is a 20-40+ µm metallic wear layer engineered for high contact pressure and sliding seals, whereas decorative vacuum metallization combines a nanometric aluminum mirror with a 15-35 µm organic lacquer stack designed for visual brilliance and housing protection.',
    },
  ],
  sources: [
    {
      label: 'EUR-Lex: Regulation (EC) No 1907/2006 (REACH)',
      url: 'https://eur-lex.europa.eu/eli/reg/2006/1907/oj',
    },
    {
      label: 'ECHA: Final Carcinogenicity & Dose-Response Report for Hexavalent Chromium',
      url: 'https://www.echa.europa.eu/documents/10162/17233/carcinogenicity_dose_response_cr_vi_report_en.pdf/7158ab67-0801-4307-bf5b-30c75c15518e',
    },
    {
      label: 'EUR-Lex: Directive 2004/37/EC & Amending Directive (EU) 2017/2398 (Workplace OEL)',
      url: 'https://eur-lex.europa.eu/eli/dir/2017/2398/oj',
    },
    {
      label: 'EUR-Lex: RoHS Directive 2011/65/EU',
      url: 'https://eur-lex.europa.eu/eli/dir/2011/65/oj',
    },
    {
      label: 'EUR-Lex: End-of-Life Vehicles (ELV) Directive 2000/53/EC',
      url: 'https://eur-lex.europa.eu/eli/dir/2000/53/oj',
    },
    {
      label: 'ADCR Consortium: ECHA Consultation on Draft SEAC Opinion for Cr(VI)',
      url: 'https://www.adcr-consortium.eu/echa-launches-crvi-consultation-on-draft-seac-opinion',
    },
  ],
  related: [
    {
      label: 'Compare: Vacuum Metallization vs. Electroplating',
      url: '/en/compare/vacuum-metallization-vs-electroplating',
    },
    {
      label: 'Service: Cr(VI)-Free Plastic Chrome Plating & Metallization',
      url: '/en/plastic-chrome-plating',
    },
    {
      label: 'Guide: PVD Coating - Thermal Evaporation vs. Sputtering',
      url: '/en/news/pvd-coating-sputtering-vs-thermal-vacuum-metallization',
    },
    {
      label: 'Guide: Industrial Plastic Component Painting (ABS, PC, PP)',
      url: '/en/news/plastic-parts-painting-guide-abs-pp-pc-iso-2409',
    },
  ],
  closingCta:
    'Transitioning decorative plastic components away from Cr(VI) electroplating? Contact [STANIAX surface engineering](/en#contact) to schedule rapid sample trials and ISO 2409 adhesion testing on your moldings.',
}

export default article
