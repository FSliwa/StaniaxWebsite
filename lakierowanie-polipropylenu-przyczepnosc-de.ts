// Deutsche Übersetzung von Staniax_Lakierowanie_polipropylenu_2.docx
// Możesz go edytować ręcznie.
import type { BlogArticle } from './types'

const article: BlogArticle = {
  "slug": "/de/news/polypropylen-lackieren-haftung-beflammen-plasma-primer",
  "lang": "de",
  "alternates": {
    "pl": "/news/lakierowanie-polipropylenu-przyczepnosc-plazma-primery",
    "en": "/en/news/polypropylene-painting-adhesion-flame-plasma-primers",
    "de": "/de/news/polypropylen-lackieren-haftung-beflammen-plasma-primer"
  },
  "heading": "Polypropylen lackieren - wie löst man das Haftungsproblem?",
  "metaTitle": "Polypropylen lackieren: Beflammen, Plasma, Primer | STANIAX",
  "metaDescription": "Polypropylen lackieren ohne Abblättern: warum PP Lack abstößt, wann Beflammen, Plasma oder CPO-Primer passen und wie man die Haftung prüft.",
  "lead": "Polypropylen zu lackieren sieht auf den ersten Blick genauso aus wie bei jedem anderen Kunststoff: Das Teil kommt in die Kabine und erhält Grundierung, Farbton und Decklack. Das Problem zeigt sich erst beim ersten Klebebandtest oder nach einigen Wochen im Einsatz, wenn sich die Beschichtung großflächig ablöst. Polypropylen gehört nämlich zu den Kunststoffen, an denen ein gewöhnlicher Lack praktisch keinen Halt findet.",
  "category": "Technischer Leitfaden",
  "displayDate": "22. Dezember 2026",
  "excerpt": "Warum Lack von PP abblättert und wie man es verhindert: Reinigung, Beflammen oder Plasma, CPO-Primer und Haftungsprüfung nach ISO 2409.",
  "homeSummary": "Wann Beflammen, Plasma oder ein CPO-Primer für PP-Teile die richtige Wahl ist und wie man die Lackhaftung nachweist.",
  "ctaLabel": "Leitfaden zur PP-Lackierung lesen",
  "datePublished": "2026-12-22",
  "dateModified": "2026-12-22",
  "readTime": "16 Min. Lesezeit",
  "image": "paintedCaps",
  "imageAlt": "Kappen nach der Spritzlackierung auf Produktionsgestellen in der Lackiererei STANIAX",
  "serviceId": "plastic-painting",
  "blocks": [
    {
      "type": "p",
      "text": "Dieses Problem entsteht weder durch einen Fehler des Lackierers noch durch die Qualität der Farbe, sondern durch die Chemie des Werkstoffs selbst. Über die Haltbarkeit der Beschichtung entscheidet deshalb vor allem, was vor dem Spritzen geschieht: Reinigung, Aktivierung der Oberfläche (Beflammen oder Plasma) und gut abgestimmte Haftprimer. Jeder dieser Schritte lässt sich messen und dokumentieren, was besonders in der Serienfertigung wichtig ist."
    },
    {
      "type": "p",
      "text": "In diesem Beitrag erklären wir, woher die Haftungsprobleme auf PP kommen, wie die einzelnen Methoden der Untergrundvorbereitung wirken und wie man prüft, ob die Beschichtung wirklich hält. Am Ende finden Sie eine Liste der Informationen, die Sie der Lackiererei zusammen mit Musterteilen übergeben sollten."
    },
    {
      "type": "h2",
      "id": "das-wichtigste-in-kuerze",
      "text": "Das Wichtigste in Kürze"
    },
    {
      "type": "table",
      "headers": [
        "Grundsatz",
        "Details"
      ],
      "rows": [
        [
          "PP ist unpolar",
          "Unbehandeltes Polypropylen hat eine Oberflächenenergie von rund 29-31 mN/m - zu wenig für die meisten Lacke."
        ],
        [
          "Zuerst die Sauberkeit",
          "Trennmittel, Silikon aus der Form, Staub und Hautfett blockieren jede spätere Aktivierung."
        ],
        [
          "Aktivierung erhöht die Energie",
          "Beflammen, Plasma oder Corona oxidieren eine dünne Randschicht und bringen polare Gruppen ein."
        ],
        [
          "Primer verbinden die Schichten",
          "CPO-Primer (chlorierte Polyolefine) oder chlorfreie Haftvermittler bilden eine Brücke zwischen PP und Lack."
        ],
        [
          "Der Aktivierungseffekt lässt nach",
          "Eine aktivierte Oberfläche verliert mit der Zeit ihre Reaktivität, daher sollte möglichst schnell lackiert werden."
        ],
        [
          "Messung vor dem Spritzen",
          "Testtinten (ISO 8296) oder der Kontaktwinkel bestätigen, dass die Oberfläche aktiviert wurde."
        ],
        [
          "Messung nach der Aushärtung",
          "Gitterschnitt nach ISO 2409 und Klebebandtest zeigen, ob die Beschichtung am Untergrund haftet."
        ],
        [
          "Der PP-Typ ist entscheidend",
          "TPO, PP/EPDM, Füllstoffe und Gleitadditive verändern das Verhalten des Untergrunds - die Lackiererei muss sie kennen."
        ]
      ]
    },
    {
      "type": "h2",
      "id": "warum-pp-schwierig-ist",
      "text": "Warum ist Polypropylen beim Lackieren ein Problem?"
    },
    {
      "type": "p",
      "text": "Polypropylen ist günstig, leicht, chemikalienbeständig und lässt sich hervorragend spritzgießen. Deshalb findet man es in Stoßfängern, Kosmetikverschlüssen und Haushaltsgerätegehäusen. Dieselben Eigenschaften, die es gegen Chemikalien beständig machen, führen jedoch dazu, dass Lack nicht darauf haften will. Lackiert man Polypropylen genauso wie ABS, entsteht eine Beschichtung, die bei der Abnahme schön aussieht, aber keine echte Haftung hat."
    },
    {
      "type": "h3",
      "text": "Niedrige Oberflächenenergie und fehlende polare Gruppen"
    },
    {
      "type": "p",
      "text": "PP ist ein Polyolefin, das nur aus Kohlenstoff und Wasserstoff besteht - ohne Sauerstoffgruppen, mit denen sich Acryl- oder Polyurethanharze verbinden könnten. [Accu Dyne Test](https://www.accudynetest.com/polytable_03.html?sortby=cst) gibt in seiner Tabelle der Polymereigenschaften für Polypropylen eine kritische Oberflächenspannung von 30,5 mJ/m² und einen Wasserkontaktwinkel von etwa 102° an. Untersuchungen von [Enercon](https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/tech-paper-enercon-surface-modification-techniques-for-optimizing-adhesion-to-automotive-plastics.pdf) nennen für unbehandeltes PP 29-31 dyn/cm und für TPO (eine Mischung aus PP und Kautschuk) 29-33 dyn/cm."
    },
    {
      "type": "p",
      "text": "Eine Flüssigkeit benetzt den Untergrund nur dann, wenn dessen Oberflächenenergie höher ist als die Oberflächenspannung der Flüssigkeit. Der Hersteller von Aktivierungssystemen [Enercon](https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/Enercon-optimizing-polymer-adhesion.pdf) empfiehlt eine Reserve von rund 10 dyn/cm und nennt in seiner Tabelle Richtwerte für PP: etwa 38-45 dyn/cm für lösemittelhaltige Beschichtungen, 40-48 dyn/cm für wasserbasierte und 44-60 dyn/cm für UV-Systeme. Die Einheiten dyn/cm und mN/m sind zahlenmäßig gleich."
    },
    {
      "type": "p",
      "text": "Auf der Seite zur [Metallisierung von PP-Teilen nach der Beflammung](/de/kunststoff-verchromen) beschreibt auch STANIAX Polypropylen als unpolaren Kunststoff mit einer Energie unter 30 mN/m. Das Unternehmen weist dort darauf hin, dass die Oberflächenspannung vor dem Auftragen der Beschichtung über 40 mN/m liegen sollte."
    },
    {
      "type": "h3",
      "text": "Trennmittel, Slip-Additive und andere Zusätze"
    },
    {
      "type": "p",
      "text": "Die zweite Fehlerquelle sind Stoffe, die nicht zum Polymer selbst gehören. Trennmittel aus dem Spritzguss, vor allem silikonhaltige, bleiben auf der Oberfläche und blockieren die Aktivierung - darauf weisen [Joseph DiGiacomo und Scott Sabreen](https://plasticsdecorating.com/?p=758) in ihrer Veröffentlichung zur Vorbereitung von Kunststoffen für die Dekoration hin. Dieselben Autoren nennen Gleitmittel (Slip Agents), Antistatika, Weichmacher und Antioxidantien als Additive, die aus dem Inneren des Materials wandern und die Dauer der Aktivierung verkürzen."
    },
    {
      "type": "p",
      "text": "In der Praxis bedeutet das, dass sich zwei Teile aus „demselben“ PP völlig unterschiedlich verhalten können. Es genügt, dass eines davon aus Granulat mit Gleitadditiv oder aus einer mit Silikonspray behandelten Form stammt."
    },
    {
      "type": "h3",
      "text": "Modifiziertes PP: TPO, PP/EPDM und Talkum"
    },
    {
      "type": "p",
      "text": "In der Automobilindustrie wird selten reines Homopolymer lackiert. Stoßfänger und Blenden bestehen meist aus TPO, also aus Mischungen von PP mit einer Elastomerphase (z. B. EPDM), oft mit mineralischem Füllstoff. Eine im Magazin [PCI](https://www.pcimag.com/articles/87499-the-effects-of-tpo-composition-on-adhesion-and-proposed-chemical-mechanism) beschriebene Studie zeigte, dass die Zusammensetzung des Untergrunds den größten Einfluss auf die Haftung des CPO-Primers und die Benzinbeständigkeit hatte und dass PP-Homopolymer am schlechtesten abschnitt."
    },
    {
      "type": "p",
      "text": "Einen wesentlichen Einfluss von Talkum stellten die Autoren derselben Studie nicht fest, wiesen aber darauf hin, dass sie nur eine begrenzte Zahl von Typen untersucht hatten. Die Schlussfolgerung für Auftraggeber ist einfach: Die Lackierung von modifiziertem Polypropylen beginnt mit der Klärung von Handelsname und Typ des Kunststoffs, erst danach schlägt die Lackiererei einen Prozess vor."
    },
    {
      "type": "h2",
      "id": "oberflaechenvorbereitung",
      "text": "Womit beginnt die Vorbereitung zum Lackieren von Polypropylen?"
    },
    {
      "type": "p",
      "text": "Auf einer verschmutzten Oberfläche wirkt keine Aktivierung. Flamme oder Plasma oxidieren das, was obenauf liegt. Befinden sich dort Silikon, Fett oder Staub, wird der Schmutz „aktiviert“ und nicht der Kunststoff. Deshalb beginnt der Prozess mit Entfetten und Entstauben."
    },
    {
      "type": "h3",
      "text": "Entfetten und Entfernen von Trennmitteln"
    },
    {
      "type": "p",
      "text": "Vor dem Lackieren von Polypropylen muss das Reinigungsmittel Verunreinigungen entfernen, darf aber weder den Kunststoff angreifen noch einen eigenen Film hinterlassen. Im [STANIAX-Leitfaden zu Methoden und Auswahl von Kunststoffbeschichtungen](/de/news/kunststofflackierung-leitfaden-abs-pp-pc-iso-2409) ist der erste Schritt das Entfernen von Fett, Trennmittelresten und Transportschmutz. Auf der Leistungsseite gibt das Unternehmen an, die Teile in Isopropylalkohol oder in Wasserbädern mit Industriereinigern zu waschen."
    },
    {
      "type": "p",
      "text": "Besonders problematisch sind silikonhaltige Trennmittel. Am besten verzichtet der Spritzgießer bei Teilen, die lackiert werden sollen, ganz darauf - das löst das Problem an der Quelle, statt es in die Lackiererei zu verlagern."
    },
    {
      "type": "h3",
      "text": "Entstauben und Ionisieren"
    },
    {
      "type": "p",
      "text": "Polypropylen lädt sich leicht elektrostatisch auf, und eine geladene Oberfläche zieht Staub aus der Umgebung an. Jedes Partikel unter dem Lack wird später zum Krater oder Einschluss. STANIAX beschreibt auf der Seite zur [Kunststofflackierung](/de/kunststofflackierung) das Abblasen der Teile mit ionisierter Druckluft, die die elektrostatische Ladung neutralisiert und die Staubablagerung verringert."
    },
    {
      "type": "p",
      "text": "Hinzu kommt das Maskieren der Bereiche, die unbeschichtet bleiben sollen, z. B. Schnapphaken, Montageaufnahmen oder Schweißflächen. Die Maske wird vor der Aktivierung angebracht, damit die vorbereitete Oberfläche nicht mehr berührt wird."
    },
    {
      "type": "h2",
      "id": "aktivierungsmethoden",
      "text": "Beflammen oder Plasma - welche PP-Aktivierung verbessert die Lackhaftung?"
    },
    {
      "type": "p",
      "text": "Bei der Aktivierung werden sauerstoffhaltige Gruppen (Hydroxyl-, Carbonyl-, Carboxylgruppen) in eine sehr dünne Randschicht eingebracht. Dadurch steigt die Oberflächenenergie, und Lack oder Primer erhalten Verankerungspunkte. Beim Lackieren von Polypropylen hängt die Wahl der Methode von Bauteilgeometrie, Seriengröße und verfügbarer Infrastruktur ab."
    },
    {
      "type": "h3",
      "text": "Beflammen - Oxidation der Oberfläche"
    },
    {
      "type": "p",
      "text": "Beim Beflammen kommt die Oberfläche kurz und kontrolliert mit der Flamme eines Gasbrenners in Kontakt. Laut [DiGiacomo und Sabreen](https://plasticsdecorating.com/?p=758) erfasst die Oxidation die äußeren 5-10 nm des Materials, und die adiabate Flammentemperatur erreicht etwa 1816 °C. Das Teil erwärmt sich nicht durchgehend, weil die Einwirkzeit sehr kurz ist."
    },
    {
      "type": "p",
      "text": "Das Ergebnis hängt vor allem vom Gas-Luft-Gemisch, vom Abstand zum Flammenkegel und von der Vorschubgeschwindigkeit ab. In Messungen von [Enercon](https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/tech-paper-enercon-surface-modification-techniques-for-optimizing-adhesion-to-automotive-plastics.pdf) senkte ein um 40 % größerer Brennerabstand oder eine um 50 % höhere Geschwindigkeit das Aktivierungsniveau um durchschnittlich 10 %. Dasselbe Dokument gibt an, dass PP nach dem Beflammen 47 dyn/cm und TPO 48 dyn/cm erreichte."
    },
    {
      "type": "p",
      "text": "Das Beflammen vor dem Lackieren von Polypropylen erfordert Erfahrung: Eine zu schwache Flamme aktiviert die Oberfläche nicht, eine zu intensive kann sie überhitzen, dünne Wände verformen oder Polymerketten abbauen. STANIAX nennt auf der Seite zur Metallisierung die Beflammung als Vorbereitungsschritt für PP vor dem Auftrag des CPO-Primers."
    },
    {
      "type": "h3",
      "text": "Atmosphären- und Niederdruckplasma"
    },
    {
      "type": "p",
      "text": "Plasma ist ein ionisiertes Gas mit Elektronen, Ionen und reaktiven Radikalen, die die Oberfläche ähnlich wie eine Flamme oxidieren, jedoch ohne offenes Feuer. Atmosphärenplasma arbeitet mit einer Düse, die über das Teil geführt wird, häufig von einem Roboter. Der Hersteller [Plasmatreat](https://plasmatreat.com/en/processes/painting) gibt an, dass es Feinreinigung und Aktivierung verbindet, und zeigt als Beispiel den Wechsel von GT5 ohne Behandlung zu GT0 nach der Aktivierung im Gitterschnitttest."
    },
    {
      "type": "p",
      "text": "Die Wirksamkeit von Atmosphärendruckplasma (APP) auf PP-Stoßfängern bestätigt eine Studie in der Fachzeitschrift [Polymer Engineering & Science](https://doi.org/10.1002/pen.27140). Die Autoren nannten eine Schwelle von etwa 45 mN/m, oberhalb derer plasmaaktivierte Proben die Beständigkeitsprüfungen ohne Primer bestanden."
    },
    {
      "type": "p",
      "text": "Niederdruckplasma arbeitet in einer Vakuumkammer, in die ganze Chargen von Teilen eingelegt werden. Nach Angaben des Herstellers [Diener electronic](https://www.plasma.com/en/activation-with-plasma/) werden in Luft- oder Sauerstoffplasma unpolare C-H-Bindungen durch Bindungen mit Sauerstoff ersetzt, und der Prozess erfasst auch schwer zugängliche Stellen."
    },
    {
      "type": "p",
      "text": "Beim Lackieren von Polypropylen gilt die Plasmaaktivierung oft als gute Lösung für kleine Teile mit komplexen Formen, was mit einer Flamme nicht leicht zu erreichen ist. Sie erfordert jedoch Investitionen in die Anlage und eine sorgfältige Abstimmung der Parameter (Düsenabstand, Geschwindigkeit, Zahl der Durchgänge, Gasart)."
    },
    {
      "type": "h3",
      "text": "Corona, Fluorierung und UV/Ozon - ergänzende Methoden"
    },
    {
      "type": "p",
      "text": "Die Coronaentladung ist die verbreitetste Methode zur Aktivierung von PP- und PE-Folien und -Platten. Laut [PolyTech Consultants](https://pcn.org/technical-information/corona-discharge/) erhöht sie die Oberflächenenergie von etwa 30-32 auf über 42 dyn/cm. Sie wirkt aber zwischen einer Elektrode und einem flachen, bewegten Material und ist daher bei Spritzgussteilen mit komplexer Geometrie nur begrenzt einsetzbar."
    },
    {
      "type": "p",
      "text": "Fluorierung (Behandlung mit fluorhaltigem Gas) und Aktivierung durch UV-Strahlung in Gegenwart von Ozon sind Nischenverfahren. Sie erfordern Spezialanlagen und kommen vor allem in spezialisierten Industrieprozessen vor, nicht in einer typischen Teilelackiererei."
    },
    {
      "type": "h3",
      "text": "Vergleich der Aktivierungsmethoden für Polypropylen"
    },
    {
      "type": "table",
      "headers": [
        "Methode",
        "Vorteile",
        "Einschränkungen",
        "Wann geeignet"
      ],
      "rows": [
        [
          "Beflammen",
          "Schnell, wirksam, relativ günstig",
          "Überhitzungsgefahr bei dünnen Wänden; Flammenkontrolle nötig",
          "Serien mit zugänglichen Flächen, Stoßfänger, Verschlüsse"
        ],
        [
          "Atmosphärenplasma",
          "Kein offenes Feuer, gleichzeitige Reinigung, leicht automatisierbar",
          "Anlagenkosten, „punktuelle“ Arbeit der Düse",
          "Roboterlinien, Teile mit definierten Aktivierungszonen"
        ],
        [
          "Niederdruckplasma",
          "Erfasst das ganze Teil, auch Vertiefungen",
          "Chargenbetrieb, Vakuumkammer",
          "Kleine und komplexe Teile in großen Mengen"
        ],
        [
          "Corona",
          "Sehr leistungsfähig bei Bahnware",
          "Hauptsächlich flache Untergründe",
          "Folien, Platten, Bögen"
        ],
        [
          "CPO-Primer ohne Aktivierung",
          "Einfacher Spritzauftrag",
          "Abhängig vom PP-Typ, Chlorgehalt",
          "Wenn Primer und Lacksystem auf den Untergrund abgestimmt sind"
        ],
        [
          "Fluorierung, UV/Ozon",
          "Behandlung der gesamten Oberfläche",
          "Spezialanlage",
          "Selten, in spezialisierten Prozessen"
        ]
      ]
    },
    {
      "type": "h2",
      "id": "haftprimer",
      "text": "Wann sind Haftprimer für PP unverzichtbar?"
    },
    {
      "type": "p",
      "text": "Die Aktivierung erhöht die Oberflächenenergie, reicht aber nicht immer aus, damit der Lack Biegung, Feuchtigkeit oder Kraftstoffkontakt übersteht. Dann setzt man Haftprimer ein: dünne Zwischenschichten, die am Polyolefin haften und sich zugleich mit dem Lack verbinden. In vielen Prozessen kommen Aktivierung und Primer gemeinsam zum Einsatz."
    },
    {
      "type": "h3",
      "text": "CPO-Primer - chlorierte Polyolefine"
    },
    {
      "type": "p",
      "text": "Die klassische Lösung sind chlorierte Polyolefine (CPO). Laut [Eastman](https://www.eastman.com/en/products/industries/coatings-and-inks/applications/adhesion-promoters) können sie als Primer zwischen Untergrund und Folgeschichten, als Verbindungsschicht oder als Lackadditiv dienen. Ein Artikel der [American Coatings Association](https://www.paint.org/wp-content/uploads/2021/12/Real-World-Performance-of-Painted-Plastic-Components.pdf) erklärt, dass ein CPO-Primer den Untergrund benetzen, in ihn eindringen und sich mit den amorphen Bereichen des Polymers verschlaufen muss."
    },
    {
      "type": "p",
      "text": "Dasselbe Dokument weist darauf hin, dass ein höherer Chlorgehalt die Benzinbeständigkeit senkte, während ein höherer Maleinierungsgrad die Zwischenschichthaftung verbesserte. Primer sind deshalb nicht eins zu eins austauschbar - man stimmt sie auf den Untergrund und das Decklacksystem ab."
    },
    {
      "type": "h3",
      "text": "Chlorfreie Primer und wasserbasierte Systeme"
    },
    {
      "type": "p",
      "text": "Wegen steigender Umweltanforderungen bieten Hersteller auch chlorfreie Primer an. [Eastman](https://www.eastman.com/en/products/industries/coatings-and-inks/applications/adhesion-promoters) beschreibt wasserbasierte, chlorfreie Haftvermittler für TPO und PP, die sich wasserbasierten Primern und Basislacken zusetzen lassen, um VOC-Emissionen zu verringern. Auch wässrige CPO-Dispersionen sind erhältlich."
    },
    {
      "type": "p",
      "text": "Die Wahl zwischen chloriertem und chlorfreiem Primer hängt von Kundenanforderungen, Branchenspezifikationen und der Verträglichkeit mit dem übrigen System ab. Die Entscheidung sollte man durch einen Versuch an echten Bauteilen bestätigen, nicht nur an einer Prüfplatte."
    },
    {
      "type": "h3",
      "text": "Aktivierung und Primer in einem Prozess"
    },
    {
      "type": "p",
      "text": "STANIAX gibt auf der Leistungsseite an, für PP, PE, PA und schwierige Mischungen einen speziellen Haftgrund zu verwenden, und führt die Lackierung von Polypropylen mit Aktivierung im Angebot. Für die [Kunststoffmetallisierung](/de/kunststoff-verchromen) beschreibt das Unternehmen folgende Abfolge: Beflammung, Grundierung mit CPO-Haftvermittler und elastischer Grundlack."
    },
    {
      "type": "p",
      "text": "PP-Teile, die sich im Einsatz elastisch verformen, erfordern außerdem Harze mit hoher Dehnung, damit die Beschichtung bei der Schnappmontage nicht reißt. STANIAX nennt dies auf der Leistungsseite als ein Element der Systemauswahl, zusammen mit einem 2K-PUR- oder Acryldecklack mit UV-Absorbern. Die Unterschiede zwischen Decklacksystemen behandeln wir gesondert im [Vergleich von Strahlenhärtung und Zweikomponentenlacken](/de/news/uv-lack-vs-2k-lack-unterschiede-anwendungen)."
    },
    {
      "type": "h2",
      "id": "dauer-der-aktivierung",
      "text": "Wie lange hält die Wirkung der Aktivierung an?"
    },
    {
      "type": "p",
      "text": "Die Aktivierung ist nicht dauerhaft. Polymerketten an der Oberfläche bleiben beweglich, polare Gruppen „verstecken“ sich nach und nach im Material, und Additive wandern nach außen. Je höher Lagertemperatur und Luftfeuchtigkeit, desto schneller lässt der Effekt nach."
    },
    {
      "type": "p",
      "text": "Die Hersteller nennen unterschiedliche Zeiträume, denn alles hängt von Typ, Additiven und Bedingungen ab. [Diener electronic](https://www.plasma.com/en/activation-with-plasma/) schreibt, dass der Effekt bei Kunststoffen von wenigen Minuten bis zu mehreren Monaten anhalten kann und dass sich PP noch einige Wochen nach der Plasmabehandlung verarbeiten lässt. [PolyTech Consultants](https://pcn.org/technical-information/corona-discharge/) weist darauf hin, dass der Energiegewinn nach der Coronabehandlung innerhalb von Wochen verschwinden kann."
    },
    {
      "type": "p",
      "text": "Die praktische Regel bleibt jedoch dieselbe: Polypropylen sollte möglichst schnell nach der Aktivierung lackiert werden, und aktivierte Teile gehören nicht in eine offene, staubige Umgebung. Dieselbe Empfehlung enthält der STANIAX-Leitfaden, und [Enercon](https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/Enercon-optimizing-polymer-adhesion.pdf) ergänzt, dass eine übermäßige Aktivierung den Verlust des Effekts beschleunigen kann."
    },
    {
      "type": "h2",
      "id": "haftung-messen",
      "text": "Wie misst man Benetzbarkeit und Haftung auf Polypropylen?"
    },
    {
      "type": "p",
      "text": "Die Qualitätskontrolle beim Lackieren von Polypropylen hat zwei Stufen. Vor dem Spritzen prüft man, ob die Oberfläche aktiviert wurde, und nach der Aushärtung, ob die Beschichtung wirklich am Untergrund haftet. Das eine ersetzt das andere nicht."
    },
    {
      "type": "h3",
      "text": "Testtinten nach ISO 8296 und Kontaktwinkel"
    },
    {
      "type": "p",
      "text": "Die schnellste Werkstattmethode sind Testtinten mit bekannter Oberflächenspannung. Die Norm [ISO 8296](https://www.iso.org/standard/38451.html) beschreibt die Bestimmung der Benetzungsspannung von Kunststofffolien und -platten mit Prüflösungen. Zieht sich der Tintenstrich innerhalb einer festgelegten Zeit nicht zu Tropfen zusammen, hat die Oberfläche mindestens die angegebene Energie."
    },
    {
      "type": "p",
      "text": "Genauer ist die Messung des Kontaktwinkels mit einem Goniometer. [DiGiacomo und Sabreen](https://plasticsdecorating.com/?p=758) empfehlen bei modifizierten Oberflächen, sowohl den Fortschreite- als auch den Rückzugswinkel zu messen, da beide zusammen ein vollständigeres Bild ergeben als der Tintentest allein."
    },
    {
      "type": "h3",
      "text": "Gitterschnitt nach ISO 2409 und die 5B-Skala nach ASTM D3359"
    },
    {
      "type": "p",
      "text": "Die grundlegende Haftungsprüfung einer fertigen Beschichtung ist der Gitterschnitttest. Die Norm [ISO 2409:2020](https://www.iso.org/standard/76041.html) beschreibt das gitterförmige Einschneiden der Beschichtung bis zum Untergrund und die Bewertung der Ablösungen in einer sechsstufigen Klassifizierung, in der 0 keine Ablösung und 5 das schlechteste Ergebnis bedeutet. Die Norm misst die Haftfestigkeit nicht direkt und gilt nicht für Beschichtungen über 250 µm."
    },
    {
      "type": "p",
      "text": "Die amerikanische Norm [ASTM D3359](https://store.astm.org/d3359-23.html) verwendet eine umgekehrte Skala: 5B ist das beste Ergebnis der Methode B (Gitterschnitt für Beschichtungen unter 125 µm), 0B das schlechteste. In der Praxis beschreiben Klasse 0 nach ISO 2409 und 5B nach ASTM D3359 ein ähnliches, bestes Ergebnis. In der Spezifikation sollte dennoch immer stehen, nach welcher Norm geprüft wird."
    },
    {
      "type": "p",
      "text": "STANIAX gibt auf der Seite zur Lackierung eine Haftung der Klasse 0 nach ISO 2409 an (entspricht 5B nach ASTM D3359) und auf der Metallisierungsseite dasselbe Ergebnis für das vollständige System mit Grundlack und ausgehärtetem Decklack. Das Unternehmen nennt dort auch den 3M-Klebebandtest, der zusammen mit dem Gitterschnitt durchgeführt wird."
    },
    {
      "type": "h3",
      "text": "Klebebandtest und Prüfungen nach Alterung"
    },
    {
      "type": "p",
      "text": "Ein „frisches“ Ergebnis allein genügt nicht. Auf Polypropylen zeigt sich ein Teil der Probleme erst nach Einwirkung von Feuchtigkeit, Temperatur oder Chemikalien. Deshalb wird der Gitterschnitt nach Prüfungen in der Klima- oder Feuchtekammer oder nach Medienkontakt (Kraftstoff, Kosmetik, Reinigungsmittel) wiederholt. Der Prüfumfang sollte sich aus der Kundenspezifikation ergeben."
    },
    {
      "type": "table",
      "headers": [
        "Prüfung",
        "Was sie zeigt",
        "Wann durchführen"
      ],
      "rows": [
        [
          "Testtinten (ISO 8296)",
          "Ob die Oberflächenenergie das geforderte Niveau erreicht hat",
          "Nach der Aktivierung, vor dem Spritzen"
        ],
        [
          "Kontaktwinkel",
          "Benetzbarkeit, Vergleich von Chargen und Parametern",
          "Bei der Prozesseinstellung, im Zweifelsfall"
        ],
        [
          "Gitterschnitt (ISO 2409)",
          "Widerstand der Beschichtung gegen Ablösen vom Untergrund, Klassen 0-5",
          "Nach vollständiger Aushärtung"
        ],
        [
          "Gitterschnitt (ASTM D3359, Methode B)",
          "Dasselbe auf der Skala 5B-0B",
          "Wenn die Kundenspezifikation es verlangt"
        ],
        [
          "ASTM D3359, Methode A (X-Schnitt)",
          "Haftung, bewertet an einem X-förmigen Schnitt mit Klebeband",
          "Bei Beschichtungen über ca. 125 µm"
        ],
        [
          "Gitterschnitt nach Alterung",
          "Dauerhaftigkeit der Haftung unter Einsatzbedingungen",
          "Nach Feuchte- oder Klimakammer oder Chemikalientest"
        ]
      ]
    },
    {
      "type": "h2",
      "id": "lackfehler",
      "text": "Welche Lackfehler verraten Fehler beim Lackieren von Polypropylen?"
    },
    {
      "type": "p",
      "text": "Die meisten Fehler auf PP-Teilen entstehen vor der Lackierkabine. Die folgende Tabelle ordnet den häufigsten Fehlerbildern typische Ursachen und Lösungsansätze zu."
    },
    {
      "type": "table",
      "headers": [
        "Fehlerbild",
        "Mögliche Ursache",
        "Lösung"
      ],
      "rows": [
        [
          "Großflächiges Abblättern, Ablösen im Klebebandtest",
          "Fehlende oder zu schwache Aktivierung, kein Primer",
          "Messung mit Testtinten, Korrektur der Aktivierungsparameter, Haftprimer"
        ],
        [
          "Krater, „Fischaugen“",
          "Silikon aus dem Trennmittel, Fett",
          "Verzicht auf Silikon im Spritzguss, wirksameres Entfetten"
        ],
        [
          "Staubeinschlüsse",
          "Elektrostatische Ladung, unsaubere Umgebung",
          "Ionisierung, Entstauben, kürzere Zeit zwischen Vorbereitung und Spritzen"
        ],
        [
          "Blasen",
          "Unter der Schicht eingeschlossene Feuchtigkeit oder Lösemittel, Verunreinigungen",
          "Kontrolle von Trocknung, Ablüften und Sauberkeit des Untergrunds"
        ],
        [
          "Ablösen nach dem Feuchtetest",
          "Schwache Grenzschicht, unpassender Primer",
          "Primer auf den PP-Typ abstimmen, Prüfungen nach Alterung"
        ],
        [
          "Risse bei der Schnappmontage",
          "Zu starres Lacksystem",
          "Elastischer Primer und Harze mit hoher Dehnung"
        ],
        [
          "Unterschiedliche Haftung innerhalb einer Charge",
          "Anderes Granulat, Additivwanderung, zu lange Lagerung nach der Aktivierung",
          "Kontrolle des Typs, Messung jeder Charge, kürzeres Zeitfenster"
        ],
        [
          "Verformungen, Verfärbungen nach der Aktivierung",
          "Zu intensives Beflammen",
          "Korrektur von Brennerabstand und Geschwindigkeit"
        ]
      ]
    },
    {
      "type": "p",
      "text": "Wichtig ist der Unterschied zwischen Adhäsionsbruch (die Beschichtung löst sich vom Untergrund) und Kohäsionsbruch (die Schädigung liegt innerhalb einer Schicht - im Kunststoff, im Primer oder im Lack selbst). Laut [American Coatings Association](https://www.paint.org/wp-content/uploads/2021/12/Real-World-Performance-of-Painted-Plastic-Components.pdf) hängt die Kohäsionsfestigkeit von TPO unter anderem von der Elastomerverteilung, der Kristallinität und der beim Spritzguss entstehenden Grenzschicht ab."
    },
    {
      "type": "h2",
      "id": "anwendungen",
      "text": "Wo ist die Lackierung von Polypropylen besonders wichtig?"
    },
    {
      "type": "p",
      "text": "Polypropylen findet sich überall dort, wo niedriger Preis, Chemikalienbeständigkeit und Elastizität zählen. In jeder dieser Branchen verlangt die PP-Lackierung jedoch andere Prüfungen und eine andere Beständigkeit der Beschichtung."
    },
    {
      "type": "h3",
      "text": "Stoßfänger und Fahrzeugteile"
    },
    {
      "type": "p",
      "text": "Stoßfänger, Leisten, Blenden und Innenraumteile bestehen häufig aus TPO oder PP/EPDM. Die Beschichtung muss Steinschlag, Temperaturwechsel, Feuchtigkeit, Streusalz und Kraftstoffkontakt aushalten. An genau diesen Teilen entstand der Großteil der in diesem Beitrag zitierten Untersuchungen zu CPO, Beflammen und Plasma."
    },
    {
      "type": "h3",
      "text": "Kosmetikverpackungen"
    },
    {
      "type": "p",
      "text": "Parfümkappen, Tiegelverschlüsse und Spenderteile bestehen oft aus PP, und ihre Oberfläche beeinflusst direkt die Wahrnehmung der Marke. Die Beschichtung muss gegen Kosmetik, Alkohol und Abrieb beim Transport beständig sein. STANIAX führt Kosmetikverpackungen unter den Anwendungen der Lackierung auf und beschreibt die Serienmetallisierung von PP-Kappen. Für Spiegeloberflächen kommt zusätzlich die [Vakuummetallisierung](/de/vakuummetallisierung) mit Decklack zum Einsatz."
    },
    {
      "type": "h3",
      "text": "Gehäuse für Haushaltsgeräte und Elektronik"
    },
    {
      "type": "p",
      "text": "Drehknöpfe, Fronten, Klappen und Gehäuseteile von Haushaltsgeräten kombinieren PP mit anderen Kunststoffen, z. B. ABS. STANIAX nennt als Beispiel eine elastische PP-Klappe an einem Gerät mit ABS-Gehäuse, bei dem beide Teile einheitlich aussehen müssen. In der Elektronik kommen mitunter funktionale Anforderungen hinzu, die [leitfähige Abschirmbeschichtungen gegen Störungen](/de/loesungen/emi-rfi-esd-abschirmbeschichtung) erfüllen."
    },
    {
      "type": "h2",
      "id": "angaben-fuer-die-lackiererei",
      "text": "Was sollte die Lackiererei vor dem Auftrag über PP-Teile wissen?"
    },
    {
      "type": "p",
      "text": "Die Vorbereitung von PP zum Lackieren läuft reibungsloser, wenn der Auftrag von Anfang an gut beschrieben ist: Die Prozessauswahl geht schneller, und das Reklamationsrisiko sinkt. STANIAX gibt an, bei fehlenden Informationen zum Kunststoff einen Haftungsversuch an Mustern durchführen zu können."
    },
    {
      "type": "table",
      "headers": [
        "Information",
        "Warum sie wichtig ist"
      ],
      "rows": [
        [
          "Typ und Handelsname des PP (Homopolymer, Copolymer, TPO, PP/EPDM)",
          "Die Zusammensetzung des Untergrunds beeinflusst die Wahl von Aktivierung und Primer"
        ],
        [
          "Füllstoffe und Additive (Talkum, Glasfaser, Slip Agents, Antistatika)",
          "Additive wandern an die Oberfläche und verändern die Haftung"
        ],
        [
          "Beim Spritzguss verwendetes Trennmittel",
          "Silikon macht eine wirksame Aktivierung praktisch unmöglich"
        ],
        [
          "Zeichnung mit markierten Lackier- und Maskierzonen",
          "Ermöglicht die Planung von Maskierung und Aufhängung"
        ],
        [
          "Einsatzanforderungen (Feuchtigkeit, UV, Chemikalien, Temperatur)",
          "Sie bestimmen Lacksystem und Prüfumfang"
        ],
        [
          "Geforderte Norm und Haftungsklasse (ISO 2409 oder ASTM D3359)",
          "Vermeidet Missverständnisse bei der Abnahme"
        ],
        [
          "Montageart (Schnapphaken, Biegungen, Filmscharniere)",
          "Bestimmt die nötige Elastizität der Beschichtung"
        ],
        [
          "Seriengröße und Verpackungsart",
          "Beeinflusst die Aktivierungsmethode und die Logistik nach dem Lackieren"
        ]
      ]
    },
    {
      "type": "p",
      "text": "Eine gute Ergänzung sind Fotos oder Referenzmuster für Farbton und Glanz. Beispiele fertiger Teile zeigt die [STANIAX-Projektgalerie](/de/gallery), allgemeine Informationen zu Auftragsmethoden die Seite zur [Spritzlackierung](/de/spritzlackierung). Detaillierte Parameter für PP, PP+EPDM und HDPE stehen in der [Spezifikation für Polyolefinteile](/de/loesungen/polypropylen-pp-lackierung)."
    },
    {
      "type": "h2",
      "id": "zusammenfassung",
      "text": "Zusammenfassung: Polypropylen lackieren ohne Abblättern"
    },
    {
      "type": "p",
      "text": "Polypropylen zu lackieren ist schwieriger als bei den meisten Kunststoffen, denn PP ist ein unpolares Polyolefin mit niedriger Oberflächenenergie und enthält oft Additive und Trennmittelspuren. Das Haftungsproblem löst man schrittweise: Reinigung und Ionisierung, Aktivierung durch Beflammen oder Plasma, danach auf den Typ abgestimmte Haftprimer und ein elastisches Lacksystem."
    },
    {
      "type": "p",
      "text": "Jeder dieser Schritte lässt sich messen - mit Testtinten vor dem Spritzen und mit dem Gitterschnitt nach der Aushärtung, auch nach Alterung. Entscheidend sind außerdem ein kurzes Zeitfenster zwischen Aktivierung und Spritzen sowie vollständige Angaben des Auftraggebers zum Kunststoff."
    }
  ],
  "faqTitle": "Häufig gestellte Fragen",
  "faq": [
    {
      "q": "Lässt sich Polypropylen ohne Aktivierung und Primer lackieren?",
      "a": "Nein. Ohne Aktivierung oder Haftprimer kann Lack auf unbehandeltem PP zwar gut aussehen, besteht aber meist den Klebebandtest nicht. Man muss sich also für Beflammen oder Plasma, für einen CPO-Primer auf gründlich gewaschenem Untergrund (in der Automobilindustrie jahrelang der Standardweg für TPO) oder für eine Kombination beider Methoden entscheiden."
    },
    {
      "q": "Macht Plasma den Primer immer überflüssig?",
      "a": "Nicht immer. Untersuchungen an PP-Stoßfängern zeigten, dass Plasma bei hoher Oberflächenenergie ohne Primer ausreichen kann. Das hängt jedoch von Kunststofftyp, Lack und Prüfanforderungen ab. Bestätigt wird die Entscheidung durch Versuche an echten Bauteilen."
    },
    {
      "q": "Worin unterscheiden sich Beflammen und Plasmaaktivierung?",
      "a": "Beide Verfahren oxidieren die Randschicht. Beflammen nutzt jedoch eine Gasflamme, Plasma ein ionisiertes Gas ohne offenes Feuer. Beflammen ist einfacher und günstiger, Plasma eignet sich besser für temperaturempfindliche Teile und komplexe Formen."
    },
    {
      "q": "Werden CPO-Primer noch verwendet?",
      "a": "Ja. Chlorierte Polyolefine gehören weiterhin zu den grundlegenden Haftvermittlern für PP und TPO. Parallel wächst der Anteil chlorfreier und wasserbasierter Primer, die dort eingesetzt werden, wo VOC-Grenzen oder Vorgaben zum Chlorgehalt wichtig sind."
    },
    {
      "q": "Wie hoch ist die Oberflächenenergie von unbehandeltem PP?",
      "a": "Technische Quellen nennen für unbehandeltes Polypropylen Werte von rund 29-31 mN/m. Zum Vergleich: ABS hat etwa 38,5 mN/m und lässt sich deshalb deutlich leichter lackieren."
    },
    {
      "q": "Ist Klasse 0 nach ISO 2409 dasselbe wie 5B?",
      "a": "Annähernd ja - beide stehen für das beste Ergebnis im Gitterschnitttest, aber in Normen mit umgekehrter Skala (bei ISO 2409 ist Klasse 0 am besten, bei ASTM D3359 5B). Die Normen unterscheiden sich auch im Verfahren, unter anderem bei Schnittabstand und Klebebandanforderungen, und eine offizielle Umrechnungstabelle gibt es nicht. Deshalb sollte im Auftrag immer die Norm angegeben sein."
    },
    {
      "q": "Kann man Teile aus Polypropylen metallisieren?",
      "a": "Ja, bei entsprechender Vorbereitung. STANIAX beschreibt die Metallisierung von PP nach Beflammung, Grundierung mit CPO-Haftvermittler und Auftrag eines elastischen Grundlacks. Die Unterschiede zwischen den Techniken des Metallauftrags erläutert der Artikel über [Bedampfen und Sputtern](/de/news/pvd-beschichtung-sputtern-vs-thermische-vakuummetallisierung)."
    },
    {
      "q": "Warum löst sich Lack auf PP erst nach einigen Wochen?",
      "a": "Meist liegt es an einer schwachen Grenzschicht, an der Wanderung von Additiven aus dem Kunststoff oder an Feuchtigkeit, die in die Grenzfläche zwischen Beschichtung und Untergrund eindringt. Eine frische Beschichtung kann die Abnahme bestehen, und der Fehler zeigt sich erst unter Einsatzbedingungen. Deshalb sollte man die Haftung auch nach Alterung prüfen."
    },
    {
      "q": "Reicht der Tintentest für die Abnahme eines Bauteils?",
      "a": "Nein. Testtinten zeigen nur, dass die Oberfläche vor dem Spritzen aktiviert wurde. Über die Qualität der fertigen Beschichtung entscheidet die Haftungsprüfung nach der Aushärtung, z. B. der Gitterschnitt mit Klebebandtest."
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
      "label": "J. DiGiacomo, S. Sabreen - Plastics Decorating (Vorbereitung von Kunststoffoberflächen)",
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
      "label": "Leitfaden zu Methoden, Oberflächenvorbereitung und Beschichtungswahl für Kunststoffe",
      "url": "/de/news/kunststofflackierung-leitfaden-abs-pp-pc-iso-2409"
    },
    {
      "label": "Vergleich von Strahlenhärtung und Zweikomponentenlacken auf Bauteilen",
      "url": "/de/news/uv-lack-vs-2k-lack-unterschiede-anwendungen"
    },
    {
      "label": "Bedampfen und Sputtern - Unterschiede der PVD-Techniken",
      "url": "/de/news/pvd-beschichtung-sputtern-vs-thermische-vakuummetallisierung"
    }
  ],
  "closingCta": "Wenn Sie Polypropylen in Serie lackieren lassen möchten oder prüfen wollen, ob Ihr PP-Typ die Beschichtung hält, senden Sie Zeichnung und Muster über das [STANIAX-Kontaktformular](/de#contact). Die Lackiererei stimmt Oberflächenvorbereitung und Schichtsystem auf das konkrete Bauteil ab."
}

export default article
