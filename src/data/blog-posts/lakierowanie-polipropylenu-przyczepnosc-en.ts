// English translation of Staniax_Lakierowanie_polipropylenu_2.docx
// Możesz go edytować ręcznie.
import type { BlogArticle } from './types'

const article: BlogArticle = {
  "slug": "/en/news/polypropylene-painting-adhesion-flame-plasma-primers",
  "lang": "en",
  "alternates": {
    "pl": "/news/lakierowanie-polipropylenu-przyczepnosc-plazma-primery",
    "en": "/en/news/polypropylene-painting-adhesion-flame-plasma-primers",
    "de": "/de/news/polypropylen-lackieren-haftung-beflammen-plasma-primer"
  },
  "heading": "Polypropylene Painting - How to Solve the Adhesion Problem",
  "metaTitle": "Polypropylene Painting: Flame, Plasma, Primers | STANIAX",
  "metaDescription": "Polypropylene painting without peeling: why PP repels paint, when to choose flame, plasma or CPO primers, and how to test coating adhesion.",
  "lead": "At first glance, polypropylene painting looks the same as painting any other plastic: the part goes into the booth and receives a primer, a colour coat and a topcoat. The problem only comes to light at the first tape test, or after a few weeks in service, when the coating starts to come off in sheets. Polypropylene is one of those plastics on which an ordinary paint has practically nothing to \"grip\".",
  "category": "Technical Guide",
  "displayDate": "December 22, 2026",
  "excerpt": "Why paint peels off PP and how to prevent it: cleaning, flame or plasma activation, CPO primers and ISO 2409 adhesion testing.",
  "homeSummary": "When to choose flame treatment, plasma or a CPO primer for PP parts, and how to confirm that the coating really holds.",
  "ctaLabel": "Read the polypropylene painting guide",
  "datePublished": "2026-12-22",
  "dateModified": "2026-12-22",
  "readTime": "18 min read",
  "image": "paintedCaps",
  "imageAlt": "Caps after spray painting on production racks at the STANIAX coating shop",
  "serviceId": "plastic-painting",
  "blocks": [
    {
      "type": "p",
      "text": "The problem is not caused by painter error or poor paint quality, but by the chemistry of the material itself. That is why coating durability is decided mainly by what happens before spraying: cleaning, surface activation (flame treatment or plasma) and well-matched adhesion primers. Each of these steps can be measured and documented, which matters especially in series production."
    },
    {
      "type": "p",
      "text": "In this article we explain where adhesion problems on PP come from, how the individual surface preparation methods work and how to check whether the coating really holds. At the end you will find a list of information worth passing to the coating shop together with sample parts."
    },
    {
      "type": "h2",
      "id": "key-takeaways",
      "text": "Key takeaways"
    },
    {
      "type": "table",
      "headers": [
        "Principle",
        "Details"
      ],
      "rows": [
        [
          "PP is non-polar",
          "Raw polypropylene has a surface energy of about 29-31 mN/m, too low for most paints."
        ],
        [
          "Cleanliness first",
          "Release agents, mould silicone, dust and grease from hands block any later activation."
        ],
        [
          "Activation raises surface energy",
          "Flame treatment, plasma or corona oxidise a thin surface layer and introduce polar groups."
        ],
        [
          "Primers tie the layers together",
          "CPO (chlorinated polyolefin) primers or chlorine-free adhesion promoters form a bridge between PP and the paint."
        ],
        [
          "The activation effect fades",
          "An activated surface loses reactivity over time, so painting should follow as soon as possible."
        ],
        [
          "Measure before spraying",
          "Test inks (ISO 8296) or the contact angle confirm that the surface has been activated."
        ],
        [
          "Measure after curing",
          "The ISO 2409 cross-cut and tape test show whether the coating holds to the substrate."
        ],
        [
          "The PP grade matters",
          "TPO, PP/EPDM, fillers and slip additives change how the substrate behaves - the coating shop needs to know about them."
        ]
      ]
    },
    {
      "type": "h2",
      "id": "why-pp-is-a-problem",
      "text": "Why is polypropylene a problem in painting?"
    },
    {
      "type": "p",
      "text": "Polypropylene is cheap, light, chemically resistant and excellent for injection moulding, which is why it ends up in bumpers, cosmetic closures and household appliance housings. However, the same features that make it resistant to chemicals also mean that paint does not want to stay on it. If PP is painted in the same way as ABS, the result is a coating that looks beautiful at acceptance but has no real adhesion."
    },
    {
      "type": "h3",
      "text": "Low surface energy and no polar groups"
    },
    {
      "type": "p",
      "text": "PP is a polyolefin built solely of carbon and hydrogen, without the oxygen groups that acrylic or polyurethane resins could bond with. In its table of polymer properties, [Accu Dyne Test](https://www.accudynetest.com/polytable_03.html?sortby=cst) gives polypropylene a critical surface tension of 30.5 mJ/m² and a water contact angle of about 102°. Studies by [Enercon](https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/tech-paper-enercon-surface-modification-techniques-for-optimizing-adhesion-to-automotive-plastics.pdf) indicate 29-31 dyn/cm for untreated PP and 29-33 dyn/cm for TPO (a blend of PP and rubber)."
    },
    {
      "type": "p",
      "text": "A liquid wets a substrate only when the surface energy of the substrate is higher than the surface tension of the liquid. The activation system manufacturer [Enercon](https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/Enercon-optimizing-polymer-adhesion.pdf) recommends a margin of around 10 dyn/cm, and its table gives indicative levels for PP: about 38-45 dyn/cm for solvent-borne coatings, 40-48 dyn/cm for waterborne coatings and 44-60 dyn/cm for UV systems. The units dyn/cm and mN/m are numerically equivalent."
    },
    {
      "type": "p",
      "text": "On its page about [metallisation of PP parts after flame activation](/en/plastic-chrome-plating), STANIAX also describes polypropylene as a non-polar plastic with a surface energy below 30 mN/m. The company states there that the surface tension should exceed 40 mN/m before the coating is applied."
    },
    {
      "type": "h3",
      "text": "Release agents, slip agents and other additives"
    },
    {
      "type": "p",
      "text": "The second source of trouble is substances that are not part of the polymer itself. Release agents used in injection moulding, especially silicone-based ones, stay on the surface and block activation - a point made by [Joseph DiGiacomo and Scott Sabreen](https://plasticsdecorating.com/?p=758) in their publication on preparing plastics for decorating. The same authors list slip agents, antistatic agents, plasticisers and antioxidants as additives that migrate from inside the material and shorten the life of the activation."
    },
    {
      "type": "p",
      "text": "In practice this means that two parts made of \"the same\" PP can behave completely differently. It is enough for one of them to come from a granulate with a slip additive, or from a mould sprayed with a silicone product."
    },
    {
      "type": "h3",
      "text": "Modified PP: TPO, PP/EPDM and talc"
    },
    {
      "type": "p",
      "text": "In the automotive industry, pure homopolymer is rarely painted. Bumpers and trims are usually made of TPO, i.e. blends of PP with an elastomer phase (e.g. EPDM), often with a mineral filler. A study described in [PCI](https://www.pcimag.com/articles/87499-the-effects-of-tpo-composition-on-adhesion-and-proposed-chemical-mechanism) magazine showed that substrate composition had the greatest effect on CPO primer adhesion and gasoline resistance, and that PP homopolymer performed worst."
    },
    {
      "type": "p",
      "text": "The authors of the same study found no significant effect of talc on the results, but noted that they had tested a limited number of grades. The conclusion for the buyer is simple: painting modified polypropylene starts with establishing the trade name and grade of the plastic, and only then does the coating shop propose a process."
    },
    {
      "type": "h2",
      "id": "surface-preparation",
      "text": "Where does preparation for polypropylene painting begin?"
    },
    {
      "type": "p",
      "text": "No activation will work on a dirty surface. Flame or plasma oxidises whatever lies on top, so if there is silicone, grease or dust there, it is the dirt that gets \"activated\", not the plastic. That is why the process starts with degreasing and dust removal."
    },
    {
      "type": "h3",
      "text": "Degreasing and removing release agents"
    },
    {
      "type": "p",
      "text": "Before polypropylene is painted, the cleaning agent must remove contaminants without attacking the plastic or leaving a film of its own. In the [STANIAX guide to coating methods and selection for plastics](/en/news/plastic-parts-painting-guide-abs-pp-pc-iso-2409), the first step is removing grease, release agent residues and transport dirt. On its service page the company states that it washes parts in isopropyl alcohol or in water baths with industrial detergents."
    },
    {
      "type": "p",
      "text": "Silicone release agents are particularly troublesome. Ideally, the injection moulder stops using them altogether on parts intended for painting - this solves the problem at the source instead of passing it on to the coating shop."
    },
    {
      "type": "h3",
      "text": "Dust removal and static neutralisation"
    },
    {
      "type": "p",
      "text": "Polypropylene charges easily, and a charged surface attracts dust from its surroundings. Every particle under the paint later becomes a crater or an inclusion. On its [plastic parts painting service](/en/plastic-parts-painting) page, STANIAX describes blowing parts off with ionised compressed air, which neutralises the electrostatic charge and limits dust settling."
    },
    {
      "type": "p",
      "text": "Added to this is the masking of areas that are to remain uncoated, e.g. snap-fits, mounting sockets or surfaces to be welded. The mask is applied before activation so that the prepared surface is not touched again."
    },
    {
      "type": "h2",
      "id": "activation-methods",
      "text": "Flame or plasma - which PP activation methods improve paint adhesion?"
    },
    {
      "type": "p",
      "text": "Activation means introducing oxygen-containing groups (hydroxyl, carbonyl, carboxyl) into a very thin surface layer. The surface energy rises, and the paint or primer gains anchoring points. In polypropylene painting, the choice of method depends on part geometry, batch size and the available infrastructure."
    },
    {
      "type": "h3",
      "text": "Flame treatment - oxidising the surface"
    },
    {
      "type": "p",
      "text": "Flame treatment is a short, controlled contact between the surface and the flame of a gas burner. According to [DiGiacomo and Sabreen](https://plasticsdecorating.com/?p=758), oxidation covers the outer 5-10 nm of the material, and the adiabatic flame temperature reaches about 1816°C. The part does not heat through, because the exposure time is very short."
    },
    {
      "type": "p",
      "text": "The result is influenced above all by the gas-air mixture, the distance from the flame cone and the travel speed. In measurements by [Enercon](https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/tech-paper-enercon-surface-modification-techniques-for-optimizing-adhesion-to-automotive-plastics.pdf), increasing the burner gap by 40% or the speed by 50% lowered the treatment level by an average of 10%. The same document reports that after flame treatment PP reached 47 dyn/cm and TPO 48 dyn/cm."
    },
    {
      "type": "p",
      "text": "Flame treatment before polypropylene painting takes experience: a flame that is too weak does not activate the surface, while one that is too intense may overheat it, deform a thin wall or degrade the polymer chains. On its metallisation page, STANIAX lists flame activation as a PP preparation step before the CPO primer is applied."
    },
    {
      "type": "h3",
      "text": "Atmospheric and low-pressure plasma"
    },
    {
      "type": "p",
      "text": "Plasma is an ionised gas containing electrons, ions and reactive radicals, which oxidise the surface much as a flame does, but without an open fire. Atmospheric plasma works as a nozzle guided over the part, often by a robot. The manufacturer [Plasmatreat](https://plasmatreat.com/en/processes/painting) states that it combines fine cleaning with activation, and gives as an example a change from GT5 without treatment to GT0 after activation in the cross-cut test."
    },
    {
      "type": "p",
      "text": "The effectiveness of atmospheric pressure plasma (APP) on PP bumpers is confirmed by a study published in [Polymer Engineering & Science](https://doi.org/10.1002/pen.27140). The authors indicated a threshold of about 45 mN/m, above which plasma-activated samples passed durability tests without a primer."
    },
    {
      "type": "p",
      "text": "Low-pressure plasma works in a vacuum chamber into which whole batches of parts are loaded. According to the manufacturer [Diener electronic](https://www.plasma.com/en/activation-with-plasma/), in air or oxygen plasma the non-polar C-H bonds are replaced by bonds with oxygen, and the process also covers hard-to-reach areas."
    },
    {
      "type": "p",
      "text": "In polypropylene painting, plasma activation is often cited as a good solution for small parts with complex shapes, something that is not easy to achieve with a flame. It does, however, require investment in equipment and fine-tuning of parameters (nozzle distance, speed, number of passes, type of gas)."
    },
    {
      "type": "h3",
      "text": "Corona, fluorination and UV/ozone - complementary methods"
    },
    {
      "type": "p",
      "text": "Corona discharge is the most popular way of activating PP and PE films and sheets. According to [PolyTech Consultants](https://pcn.org/technical-information/corona-discharge/), it raises surface energy from about 30-32 to more than 42 dyn/cm, but it acts between an electrode and a flat, moving material, so its use on injection-moulded parts with complex geometry is limited."
    },
    {
      "type": "p",
      "text": "Fluorination (treatment with a fluorine-containing gas) and activation by UV radiation in the presence of ozone are niche methods. They require specialised installations and are found mainly in specialised industrial processes, not in a typical parts coating shop."
    },
    {
      "type": "h3",
      "text": "Comparison of polypropylene activation methods"
    },
    {
      "type": "table",
      "headers": [
        "Method",
        "Advantages",
        "Limitations",
        "When to choose it"
      ],
      "rows": [
        [
          "Flame treatment",
          "Fast, effective, relatively inexpensive",
          "Risk of overheating thin walls; requires flame control",
          "Series of parts with accessible surfaces, bumpers, closures"
        ],
        [
          "Atmospheric plasma",
          "No open flame, simultaneous cleaning, easy to automate",
          "Equipment cost, \"spot\" operation of the nozzle",
          "Robotic lines, parts with defined activation zones"
        ],
        [
          "Low-pressure plasma",
          "Covers the whole part, including recesses",
          "Batch operation, vacuum chamber",
          "Small and complex parts in large quantities"
        ],
        [
          "Corona",
          "Very efficient for webs",
          "Mainly flat substrates",
          "Films, boards, sheets"
        ],
        [
          "CPO primer without activation",
          "Simple spray application",
          "Depends on the PP grade, chlorine content",
          "When the primer and paint system are matched to the substrate"
        ],
        [
          "Fluorination, UV/ozone",
          "Treats the entire surface",
          "Specialised installation",
          "Rarely, in specialised processes"
        ]
      ]
    },
    {
      "type": "h2",
      "id": "adhesion-primers",
      "text": "When are adhesion primers for PP essential?"
    },
    {
      "type": "p",
      "text": "Activation raises surface energy, but it is not always enough for the paint to withstand bending, moisture or contact with fuel. That is when adhesion primers are used: thin intermediate layers able to \"cling\" to the polyolefin and at the same time bond with the paint. In many processes activation and primer are used together."
    },
    {
      "type": "h3",
      "text": "CPO primers - chlorinated polyolefins"
    },
    {
      "type": "p",
      "text": "The classic solution is chlorinated polyolefins (CPO). According to [Eastman](https://www.eastman.com/en/products/industries/coatings-and-inks/applications/adhesion-promoters), they can work as a primer between the substrate and subsequent layers, as a tie coat or as a paint additive. An article by the [American Coatings Association](https://www.paint.org/wp-content/uploads/2021/12/Real-World-Performance-of-Painted-Plastic-Components.pdf) explains that a CPO primer must wet the substrate, penetrate it and entangle with the amorphous regions of the polymer."
    },
    {
      "type": "p",
      "text": "The same document notes that a higher chlorine content lowered gasoline resistance, while a higher degree of maleation improved intercoat adhesion. Primers are therefore not interchangeable one for one - they are matched to the substrate and to the topcoat system."
    },
    {
      "type": "h3",
      "text": "Chlorine-free primers and waterborne systems"
    },
    {
      "type": "p",
      "text": "Growing environmental requirements have led manufacturers to offer chlorine-free primers as well. [Eastman](https://www.eastman.com/en/products/industries/coatings-and-inks/applications/adhesion-promoters) describes waterborne, chlorine-free adhesion promoters for TPO and PP that can be added to waterborne primers and basecoats to reduce VOC emissions. Waterborne CPO dispersions are also available."
    },
    {
      "type": "p",
      "text": "The choice between a chlorinated and a chlorine-free primer depends on customer requirements, industry specifications and compatibility with the rest of the system. It is worth confirming the decision with a trial on real parts, not only on a test panel."
    },
    {
      "type": "h3",
      "text": "Activation and primer in one process"
    },
    {
      "type": "p",
      "text": "On its service page STANIAX states that it uses a dedicated adhesion primer for PP, PE, PA and difficult blends, and it lists polypropylene painting with activation in its offer. For [plastic metallisation technology](/en/plastic-chrome-plating), the company describes a sequence of flame activation, priming with a CPO adhesion promoter and a flexible base coat."
    },
    {
      "type": "p",
      "text": "Painting PP parts that flex in service also requires resins with high elongation, selected so that the coating does not crack during snap-fit assembly. STANIAX lists this on its service page as one of the elements of system selection, together with a 2K PUR or acrylic topcoat with UV absorbers. The differences between topcoat systems are covered separately in our [comparison of radiation curing and two-component coatings](/en/news/uv-cured-vs-2k-coatings-differences-applications)."
    },
    {
      "type": "h2",
      "id": "activation-lifetime",
      "text": "How long after activation does the effect disappear?"
    },
    {
      "type": "p",
      "text": "Activation is not permanent. Polymer chains at the surface retain their mobility, polar groups gradually \"hide\" deeper in the material and additives migrate outwards. The higher the storage temperature and humidity, the faster the effect weakens."
    },
    {
      "type": "p",
      "text": "Manufacturers give different time frames, because everything depends on the grade, additives and conditions. [Diener electronic](https://www.plasma.com/en/activation-with-plasma/) writes that on plastics the effect can last from a few minutes to several months, and that PP can still be processed a few weeks after plasma treatment. [PolyTech Consultants](https://pcn.org/technical-information/corona-discharge/) notes that the energy gain from corona treatment may disappear within weeks."
    },
    {
      "type": "p",
      "text": "The practical rule, however, is the same: polypropylene should be painted as soon as possible after activation, and activated parts should not be stored in an open, dusty environment. The STANIAX guide gives the same recommendation, and [Enercon](https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/Enercon-optimizing-polymer-adhesion.pdf) adds that over-treatment can accelerate the loss of the effect."
    },
    {
      "type": "h2",
      "id": "measuring-adhesion",
      "text": "How do you measure wettability and adhesion on polypropylene?"
    },
    {
      "type": "p",
      "text": "Quality control in polypropylene painting has two stages. Before spraying, you check whether the surface has been activated; after curing, whether the coating really holds to the substrate. One does not replace the other."
    },
    {
      "type": "h3",
      "text": "Test inks to ISO 8296 and the contact angle"
    },
    {
      "type": "p",
      "text": "The fastest shop-floor method is test inks of known surface tension. The [ISO 8296](https://www.iso.org/standard/38451.html) standard describes how to determine the wetting tension of plastic films and sheets using test solutions. If the ink line does not contract into droplets within a specified time, the surface has at least the declared energy."
    },
    {
      "type": "p",
      "text": "A more accurate method is measuring the contact angle with a goniometer. For modified surfaces, [DiGiacomo and Sabreen](https://plasticsdecorating.com/?p=758) recommend measuring both the advancing and the receding angle, because they give a fuller picture than the ink test alone."
    },
    {
      "type": "h3",
      "text": "ISO 2409 cross-cut and the 5B scale in ASTM D3359"
    },
    {
      "type": "p",
      "text": "The basic adhesion test for a finished coating is the cross-cut test. The [ISO 2409:2020](https://www.iso.org/standard/76041.html) standard describes cutting a lattice pattern through the coating to the substrate and rating the detachment on a six-step classification, in which class 0 means no detachment and class 5 the worst result. The standard does not measure adhesion strength directly and does not cover coatings thicker than 250 µm."
    },
    {
      "type": "p",
      "text": "The American [ASTM D3359](https://store.astm.org/d3359-23.html) standard uses a reversed scale: 5B is the best result of method B (cross-cut for coatings thinner than 125 µm) and 0B the worst. In practice this means that class 0 to ISO 2409 and 5B to ASTM D3359 describe a similar, best result, but a specification should always state which standard the test follows."
    },
    {
      "type": "p",
      "text": "On its painting service page STANIAX declares class 0 adhesion to ISO 2409 (the equivalent of 5B to ASTM D3359), and on its metallisation page the same result for the full system with a base coat and a cured topcoat. The company also mentions there a 3M tape test carried out together with the cross-cut."
    },
    {
      "type": "h3",
      "text": "Tape test and testing after ageing"
    },
    {
      "type": "p",
      "text": "A \"fresh\" result alone is not enough. On polypropylene some problems only show after exposure to moisture, temperature or chemicals, so the cross-cut is repeated after climatic or humidity chamber tests, or after contact with media (fuel, cosmetics, detergents). The scope of such tests should follow from the customer's specification."
    },
    {
      "type": "table",
      "headers": [
        "Test",
        "What it shows",
        "When to perform it"
      ],
      "rows": [
        [
          "Test inks (ISO 8296)",
          "Whether the surface energy has reached the required level",
          "After activation, before spraying"
        ],
        [
          "Contact angle",
          "Wettability, comparison of batches and parameters",
          "When setting up the process, in case of doubt"
        ],
        [
          "Cross-cut (ISO 2409)",
          "Resistance of the coating to detachment from the substrate, classes 0-5",
          "After full curing"
        ],
        [
          "Cross-cut (ASTM D3359, method B)",
          "The same on a 5B-0B scale",
          "When the customer's specification requires it"
        ],
        [
          "ASTM D3359, method A (X-cut)",
          "Adhesion assessed on an X-shaped cut with tape",
          "For coatings thicker than about 125 µm"
        ],
        [
          "Cross-cut after ageing",
          "Durability of adhesion under service conditions",
          "After a humidity or climatic chamber, or a chemical test"
        ]
      ]
    },
    {
      "type": "h2",
      "id": "coating-defects",
      "text": "Which coating defects reveal errors in polypropylene painting?"
    },
    {
      "type": "p",
      "text": "Most defects that appear on PP parts originate before the spray booth. The table below matches the most common symptoms with their typical causes and the direction of the solution."
    },
    {
      "type": "table",
      "headers": [
        "Symptom",
        "Possible cause",
        "Solution"
      ],
      "rows": [
        [
          "Peeling in sheets, coming off in the tape test",
          "No activation or activation too weak, no primer",
          "Measurement with test inks, correction of activation parameters, adhesion primer"
        ],
        [
          "Craters, \"fish eyes\"",
          "Silicone from the release agent, grease",
          "Eliminating silicone in injection moulding, more effective degreasing"
        ],
        [
          "Dust inclusions",
          "Electrostatic charge, dirty surroundings",
          "Ionisation, dust removal, shorter time between preparation and spraying"
        ],
        [
          "Blisters",
          "Moisture or solvent trapped under the coating, contamination",
          "Control of drying, flash-off and substrate cleanliness"
        ],
        [
          "Detachment after a humidity test",
          "Weak boundary layer, mismatched primer",
          "Matching the primer to the PP grade, testing after ageing"
        ],
        [
          "Cracking during snap-fit assembly",
          "Paint system too rigid",
          "Flexible primer and high-elongation resins"
        ],
        [
          "Variable adhesion within a batch",
          "Different granulate, additive migration, storage too long after activation",
          "Grade control, measuring every batch, shortening the time window"
        ],
        [
          "Deformation, discolouration after activation",
          "Flame treatment too intense",
          "Correction of burner distance and speed"
        ]
      ]
    },
    {
      "type": "p",
      "text": "It is worth remembering the difference between adhesive failure (the coating separates from the substrate) and cohesive failure (the break occurs within one layer - the plastic, the primer or the paint itself). According to the [American Coatings Association](https://www.paint.org/wp-content/uploads/2021/12/Real-World-Performance-of-Painted-Plastic-Components.pdf), the cohesive strength of TPO depends, among other things, on elastomer dispersion, crystallinity and the boundary layer formed during injection moulding."
    },
    {
      "type": "h2",
      "id": "applications",
      "text": "Where does polypropylene painting matter most?"
    },
    {
      "type": "p",
      "text": "Polypropylene appears wherever low price, chemical resistance and flexibility count. In each of these industries, however, painting PP calls for a different set of tests and a different coating resistance."
    },
    {
      "type": "h3",
      "text": "Bumpers and car parts"
    },
    {
      "type": "p",
      "text": "Bumpers, trims, covers and interior parts are often made of TPO or PP/EPDM. The coating must withstand stone chipping, temperature changes, moisture, road salt and contact with fuel. Most of the research on CPO, flame treatment and plasma cited in this article was carried out on exactly these parts."
    },
    {
      "type": "h3",
      "text": "Cosmetic packaging"
    },
    {
      "type": "p",
      "text": "Perfume caps, jar closures and dispenser parts are often made of PP, and their finish directly affects how the brand is perceived. The coating must resist cosmetics, alcohol and abrasion in transport. STANIAX lists cosmetic packaging among its painting applications and describes series metallisation of PP caps, while mirror-finish parts additionally use [vacuum metallisation](/en/vacuum-metallisation) with a topcoat."
    },
    {
      "type": "h3",
      "text": "Household appliance and electronics housings"
    },
    {
      "type": "p",
      "text": "Knobs, fronts, flaps and housing parts of household appliances combine PP with other plastics, e.g. ABS. STANIAX gives the example of a flexible PP flap in a device with an ABS body, where both parts must have a consistent look. In electronics there are sometimes functional requirements too, met by [conductive coatings that shield against interference](/en/solutions/emi-rfi-esd-shielding-coatings)."
    },
    {
      "type": "h2",
      "id": "what-to-provide",
      "text": "What should you give the coating shop before ordering PP parts?"
    },
    {
      "type": "p",
      "text": "Preparing PP for painting runs more smoothly when the order is well described from the start: process selection takes less time and the risk of complaints falls. STANIAX states that if information about the plastic is missing, it can carry out an adhesion trial on samples."
    },
    {
      "type": "table",
      "headers": [
        "Information",
        "Why it matters"
      ],
      "rows": [
        [
          "Grade and trade name of the PP (homopolymer, copolymer, TPO, PP/EPDM)",
          "Substrate composition affects the choice of activation and primer"
        ],
        [
          "Fillers and additives (talc, glass fibre, slip agents, antistatic agents)",
          "Additives migrate to the surface and change adhesion"
        ],
        [
          "Release agent used in injection moulding",
          "Silicone makes effective activation practically impossible"
        ],
        [
          "Drawing with painted and masked areas marked",
          "Allows masking and racking to be planned"
        ],
        [
          "Service requirements (moisture, UV, chemicals, temperature)",
          "They determine the paint system and the scope of testing"
        ],
        [
          "Required standard and adhesion class (ISO 2409 or ASTM D3359)",
          "Eliminates misunderstandings at acceptance"
        ],
        [
          "Assembly method (snap-fits, bends, living hinges)",
          "Defines the required coating flexibility"
        ],
        [
          "Batch size and packing method",
          "Affects the choice of activation method and logistics after painting"
        ]
      ]
    },
    {
      "type": "p",
      "text": "Photos or reference samples of colour and gloss are a good addition. Examples of finished parts can be seen in the [STANIAX project gallery](/en/gallery), and general information about application methods on the page about [spray painting](/en/spray-painting). Detailed parameters for PP, PP+EPDM and HDPE are collected in the [specification for polyolefin parts](/en/solutions/polypropylene-pp-coating)."
    },
    {
      "type": "h2",
      "id": "summary",
      "text": "Summary: polypropylene painting without peeling"
    },
    {
      "type": "p",
      "text": "Polypropylene painting is harder than painting most plastics, because PP is a non-polar polyolefin with low surface energy, and it often contains additives and traces of release agents. The adhesion problem is solved in stages: cleaning and ionisation, activation by flame or plasma, and then adhesion primers and a flexible paint system matched to the grade."
    },
    {
      "type": "p",
      "text": "Each of these stages can be measured - with test inks before spraying and with the cross-cut after curing, also after ageing. A short window between activation and spraying and full information about the plastic from the buyer are also crucial."
    }
  ],
  "faqTitle": "Frequently Asked Questions",
  "faq": [
    {
      "q": "Can polypropylene be painted without activation and primer?",
      "a": "No. Without activation or an adhesion primer, paint applied to raw PP may look good but usually fails the tape test. You therefore need to choose flame or plasma treatment, a CPO primer on a thoroughly washed substrate (for years the standard automotive route for TPO), or a combination of both."
    },
    {
      "q": "Does plasma always make a primer unnecessary?",
      "a": "Not always. Studies on PP bumpers showed that at high surface energy plasma may be sufficient without a primer, but this depends on the plastic grade, the paint and the test requirements. The decision is confirmed by trials on real parts."
    },
    {
      "q": "What is the difference between flame treatment and plasma activation?",
      "a": "Both processes oxidise the surface layer, but flame treatment uses a gas flame, while plasma uses ionised gas without an open fire. Flame treatment is simpler and cheaper; plasma works better for temperature-sensitive parts and complex shapes."
    },
    {
      "q": "Are CPO primers still in use?",
      "a": "Yes. Chlorinated polyolefins remain one of the basic adhesion promoters for PP and TPO. In parallel, the share of chlorine-free and waterborne primers is growing, used where VOC limits or chlorine content requirements matter."
    },
    {
      "q": "What is the surface energy of raw PP?",
      "a": "Technical sources give values of around 29-31 mN/m for untreated polypropylene. By comparison, ABS has about 38.5 mN/m, which is why it is much easier to paint."
    },
    {
      "q": "Is class 0 to ISO 2409 the same as 5B?",
      "a": "Approximately, yes - both mean the best cross-cut result, but in standards with reversed scales (class 0 is best in ISO 2409, 5B in ASTM D3359). The standards also differ in procedure, including cut spacing and tape requirements, and there is no official conversion table. That is why an order should always state the standard."
    },
    {
      "q": "Can polypropylene parts be metallised?",
      "a": "Yes, provided they are properly prepared. STANIAX describes PP metallisation after flame activation, priming with a CPO promoter and applying a flexible base coat. The differences between metal deposition techniques are covered in the article on [thermal evaporation and sputtering](/en/news/pvd-coating-sputtering-vs-thermal-vacuum-metallization)."
    },
    {
      "q": "Why does paint on PP only come off after a few weeks?",
      "a": "Most often the cause is a weak boundary layer, migration of additives from the plastic or moisture penetrating the interface between coating and substrate. A fresh coating may pass acceptance, and the defect shows only after exposure to service conditions. That is why adhesion should also be tested after ageing."
    },
    {
      "q": "Is an ink test enough to accept a part?",
      "a": "No. Inks only show that the surface was activated before spraying. The quality of the finished coating is decided by an adhesion test after curing, e.g. a cross-cut with a tape test."
    }
  ],
  "sources": [
    {
      "label": "Accu Dyne Test - Critical Surface Tension and Contact Angle with Water for Various Polymers",
      "url": "https://www.accudynetest.com/polytable_03.html?sortby=cst"
    },
    {
      "label": "Enercon Industries - Surface Modification Techniques for Optimizing Adhesion to Automotive Plastics",
      "url": "https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/tech-paper-enercon-surface-modification-techniques-for-optimizing-adhesion-to-automotive-plastics.pdf"
    },
    {
      "label": "Enercon Industries - Optimizing Polymer Adhesion",
      "url": "https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/Enercon-optimizing-polymer-adhesion.pdf"
    },
    {
      "label": "J. DiGiacomo, S. Sabreen - Plastics Decorating (preparing plastic surfaces)",
      "url": "https://plasticsdecorating.com/?p=758"
    },
    {
      "label": "Plasmatreat - Painting (Openair-Plasma)",
      "url": "https://plasmatreat.com/en/processes/painting"
    },
    {
      "label": "Diener electronic - Activation with plasma",
      "url": "https://www.plasma.com/en/activation-with-plasma/"
    },
    {
      "label": "Polymer Engineering & Science - Investigation of the effects of atmospheric pressure plasma on polypropylene automotive bumper surface and its paintability with and without primer, DOI 10.1002/pen.27140",
      "url": "https://doi.org/10.1002/pen.27140"
    },
    {
      "label": "PolyTech Consultants - Corona Discharge",
      "url": "https://pcn.org/technical-information/corona-discharge/"
    },
    {
      "label": "Eastman - Adhesion promoters",
      "url": "https://www.eastman.com/en/products/industries/coatings-and-inks/applications/adhesion-promoters"
    },
    {
      "label": "PCI Magazine - The Effects of TPO Composition on Adhesion and Proposed Chemical Mechanism",
      "url": "https://www.pcimag.com/articles/87499-the-effects-of-tpo-composition-on-adhesion-and-proposed-chemical-mechanism"
    },
    {
      "label": "American Coatings Association - Real World Performance of Painted Plastic Components",
      "url": "https://www.paint.org/wp-content/uploads/2021/12/Real-World-Performance-of-Painted-Plastic-Components.pdf"
    },
    {
      "label": "ISO 2409:2020 Paints and varnishes - Cross-cut test",
      "url": "https://www.iso.org/standard/76041.html"
    },
    {
      "label": "ISO 8296:2003 Plastics - Film and sheeting - Determination of wetting tension",
      "url": "https://www.iso.org/standard/38451.html"
    },
    {
      "label": "ASTM D3359-23 Standard Test Methods for Rating Adhesion by Tape Test",
      "url": "https://store.astm.org/d3359-23.html"
    }
  ],
  "related": [
    {
      "label": "Guide to methods, surface preparation and coating selection for plastics",
      "url": "/en/news/plastic-parts-painting-guide-abs-pp-pc-iso-2409"
    },
    {
      "label": "Comparison of radiation curing and two-component coatings on parts",
      "url": "/en/news/uv-cured-vs-2k-coatings-differences-applications"
    },
    {
      "label": "Thermal evaporation vs sputtering - differences in PVD techniques",
      "url": "/en/news/pvd-coating-sputtering-vs-thermal-vacuum-metallization"
    }
  ],
  "closingCta": "If you plan to paint polypropylene in series, or want to check whether your PP grade will hold a coating, send a drawing and samples via the [STANIAX contact form](/en#contact). The coating shop will match the surface preparation and coating system to the specific part."
}

export default article
