import type { Lang } from '@/lib/translations'
import type { SubstrateLocalePage } from './substrates'

export type Wave2SubstrateId =
  | 'xenon-led-lenses'
  | 'cosmetic-packaging'
  | '3d-prints'
  | 'emi-esd'

export const WAVE2_SUBSTRATE_SLUGS: Record<Wave2SubstrateId, Record<Lang, string>> = {
  'xenon-led-lenses': {
    pl: '/rozwiazania/regeneracja-soczewek-bi-xenon-i-lamp-led',
    en: '/en/solutions/bixenon-projector-and-led-reflector-restoration',
    de: '/de/loesungen/bi-xenon-linsen-und-led-scheinwerfer-bedampfen',
  },
  'cosmetic-packaging': {
    pl: '/rozwiazania/metalizacja-opakowan-kosmetycznych',
    en: '/en/solutions/cosmetic-packaging-vacuum-metallization',
    de: '/de/loesungen/kosmetikverpackungen-vakuummetallisierung',
  },
  '3d-prints': {
    pl: '/rozwiazania/metalizacja-wydrukow-3d-sls-sla',
    en: '/en/solutions/3d-print-metallization-sls-sla',
    de: '/de/loesungen/3d-druck-metallisierung-sls-sla',
  },
  'emi-esd': {
    pl: '/rozwiazania/powloki-ekranujace-emi-rfi-esd',
    en: '/en/solutions/emi-rfi-esd-shielding-coatings',
    de: '/de/loesungen/emi-rfi-esd-abschirmbeschichtung',
  },
}

export const SUBSTRATES_WAVE2: Record<Wave2SubstrateId, Record<Lang, SubstrateLocalePage>> = {
  'xenon-led-lenses': {
    pl: {
      metaTitle: 'Regeneracja soczewek Bi-Xenon i lamp LED PVD | STANIAX',
      metaDesc:
        'Regeneracja wypalonych odbłyśników i soczewek reflektorów Bi-Xenon, Xenon (Hella, Valeo, Koito) oraz lamp LED: PVD od 150 zł/szt., trwałość 3-5 lat.',
      badge: 'Optyka Automotive: Bi-Xenon / LED / H7',
      polymerCode: 'BMC / Magnez / Stal / PC-HT',
      h1: 'Regeneracja soczewek reflektorów Bi-Xenon, regeneracja lamp Xenon i LED',
      subtitle:
        'Próżniowe napylanie aluminium 99,99% z powłoką ochronną UV dla wypalonych odbłyśników projektorowych Hella, Valeo, Bosch AL, ZKW oraz Koito.',
      directAnswerQuestion: 'Jak przebiega regeneracja wypalonego odbłyśnika soczewki Bi-Xenon lub lampy LED?',
      directAnswer:
        'Wypalony odbłyśnik z duroplastu BMC, stopu magnezu, stali lub PC-HT przechodzi chemiczne usunięcie utlenionej warstwy, aplikację wysokotemperaturowego podkładu barierowego (do 220 °C), napylanie aluminium 99,99% w próżni 10⁻⁴ mbar oraz zabezpieczenie powłoką ochronną UV. Proces przywraca fabryczne odbicie światła w 5-7 dni roboczych.',
      specs: [
        { parameter: 'Obsługiwane systemy projektorów', value: 'Hella E55 / Intemo, Valeo, Bosch AL, ZKW, Koito (Toyota/Lexus)' },
        { parameter: 'Materiały czaszy odbłyśnika', value: 'Duroplast BMC, odlew magnezowy/Al, tłoczona stal, poliwęglan PC-HT' },
        { parameter: 'Parametry optyczne po PVD', value: '~90-92% refleksyjności kierunkowej · ostra granica światłocienia ECE' },
        { parameter: 'Odporność cieplna nad żarnikiem', value: '200-220 °C w strefie łuku D1S / D2S / D3S / D4S oraz H7' },
        { parameter: 'Cena i trwałość STANIAX', value: 'Od 150-260 zł/szt. (dostarczone odbłyśniki) · trwałość 3-5 lat' },
      ],
      sections: [
        {
          heading: 'Wypalony odbłyśnik soczewki: dlaczego sama wymiana żarników Xenon nie pomaga?',
          paragraphs: [
            'Kierowcy wpisujący hasła „regeneracja lamp xenon” lub „wypalony odbłyśnik” często wcześniej kupują komplet drogich żarników D1S/D2S i ze zdziwieniem odkrywają, że światła mijania nadal nie oświetlają mokrej jezdni. Przyczyną jest degradacja lustrzanej warstwy w górnej części czaszy soczewki - dokładnie tam, gdzie skupia się największa temperatura łuku elektrycznego i promieniowanie UV.',
            'Szczególnie podatne na zmatowienie są fabryczne projektory Koito (Toyota Avensis T25/T27, Lexus IS/RX), Valeo (VW Passat B6, Audi A4/Q7), Hella E55 (Audi A6 C6, BMW E60/E65, Mercedes W211) oraz ZKW. Napylanie świeżego aluminium PVD w komorze STANIAX całkowicie eliminuje brązowy nalot i przywraca fabryczny zasięg wiązki.',
          ],
          bullets: [
            'Zachowanie oryginalnego reflektora z oznaczeniami homologacji ECE oraz mechanizmów skrętnych AFS / Dynamic',
            'Czyszczenie optyczne dostarczonej szklanej soczewki z mlecznego osadu przed montażem w warsztacie',
            'Bezpieczna wysyłka samych wymontowanych projektorów kurierem z całej Polski do Józefowa',
          ],
        },
        {
          heading: 'Regeneracja lamp LED i matrycowych zwierciadeł samochodowych',
          paragraphs: [
            'Skuteczna regeneracja lamp ledowych samochodowych (Full LED oraz Bi-LED) wynika z faktu, że strumień diod mocy odbija się od wielosekcyjnych zwierciadeł z wysokotemperaturowego poliwęglanu PC-HT. Przegrzanie radiatora lub nieszczelność odpowietrznika powoduje utlenienie warstwy aluminium - nasza linia PVD odtwarza lustro bez konieczności zakupu nowej lampy LED za 4000-9000 zł.',
          ],
        },
      ],
      applications: [
        'Soczewki Bi-Xenon D1S, D2S, D3S, D4S (Hella, Valeo, Bosch AL, Koito, ZKW)',
        'Odbłyśniki reflektorów LED i Bi-LED samochodów osobowych oraz dostawczych',
        'Soczewki halogenowe H7/HB3/HIR2 oraz reflektory motocyklowe',
        'Lampy robocze i drogowe 24V ciągników siodłowych TIR oraz autobusów',
      ],
      faq: [
        {
          q: 'Ile kosztuje regeneracja soczewek reflektorów Bi-Xenon w STANIAX?',
          a: 'Regeneracja samych wymontowanych odbłyśników soczewkowych kosztuje od 180 do 260 zł za sztukę (360-520 zł za komplet na oś).',
        },
        {
          q: 'Czy regenerujecie słynne wypalone odbłyśniki Toyota Avensis T25 / T27?',
          a: 'Tak, projektory Koito z modeli Toyota Avensis, Auris, RAV4 i Lexus należą do najczęściej regenerowanych przez nas podzespołów.',
        },
        {
          q: 'Czy mogę przysłać same wyjęte soczewki bez rozklejania kloszy?',
          a: 'Tak! W wielu lampach projektor odkręca się od tyłu obudowy - wysyłka samych czasz umożliwia sprawną realizację w 5-7 dni roboczych i obniża koszt.',
        },
        {
          q: 'Czy po regeneracji lampa przejdzie przegląd na Stacji Kontroli Pojazdów?',
          a: 'Zachowujesz oryginalny reflektor i jego geometrię, więc na przyrządzie diagnostycznym wraca wyraźna granica światłocienia. Ostateczną ocenę wydaje diagnosta po ustawieniu świateł.',
        },
      ],
      relatedLinks: [
        { label: 'Cennik i kalkulator regeneracji', path: '/cennik-regeneracji-reflektorow' },
        { label: 'Porównanie: PVD OEM vs Przeróbka Bi-LED', path: '/porownanie/regeneracja-odblysnikow-pvd-vs-przerobka-bi-led' },
        { label: 'Lokalizacja: Warszawa i Józefów', path: '/regeneracja-reflektorow/warszawa-jozefow' },
        { label: 'Usługa: Regeneracja odbłyśników', path: '/regeneracja-reflektorow' },
      ],
      breadLabel: 'Soczewki Bi-Xenon i LED',
    },
    en: {
      metaTitle: 'Bi-Xenon Projector & LED Reflector Restoration | STANIAX',
      metaDesc:
        'High-vacuum PVD restoration for burnt Bi-Xenon projector bowls (Hella, Valeo, Bosch, Koito) and OEM LED reflectors: fresh Al mirror & 3-5 yr durability.',
      badge: 'Automotive Optics: Bi-Xenon & LED',
      polymerCode: 'BMC / Magnesium / Steel / PC-HT',
      h1: 'Bi-Xenon Projector Bowl & OEM LED Headlight Reflector Restoration',
      subtitle:
        '99.99% pure aluminum high-vacuum PVD deposition and UV protective topcoat for burnt Hella, Valeo, Bosch AL, ZKW, and Koito projector optics.',
      directAnswerQuestion: 'How are burnt Bi-Xenon projector bowls and OEM LED reflectors restored?',
      directAnswer:
        'Oxidized BMC thermoset, magnesium alloy, steel, or PC-HT projector bowls are chemically stripped without abrasive pitting, sealed with a 220 °C thermal barrier primer, vacuum-metallized with 99.99% aluminum at 10⁻⁴ mbar, and sealed with a protective UV topcoat - restoring factory lux output in 5-7 business days.',
      specs: [
        { parameter: 'Projector Systems Serviced', value: 'Hella E55 / Intemo, Valeo, Bosch AL, ZKW, Koito (Toyota/Lexus)' },
        { parameter: 'Reflector Substrates', value: 'BMC thermoset, Mg/Al die-casting, stamped steel, optical PC-HT' },
        { parameter: 'Optical Output After PVD', value: '~90-92% specular reflectance · crisp ECE cutoff line' },
        { parameter: 'Arc-Zone Heat Resistance', value: '200-220 °C continuous above D1S / D2S / D3S / H7 bulbs' },
        { parameter: 'Rate & Durability', value: 'From €45-€68 / bowl · 3-5 year industrial PVD durability' },
      ],
      sections: [
        {
          heading: 'Why New Xenon Bulbs Cannot Fix a Burnt Projector Bowl',
          paragraphs: [
            'When D1S or D2S headlamps lose night range, replacing expensive xenon burners rarely solves the problem because the upper reflector crown directly above the arc has baked brown and lost its metallic mirror.',
            'STANIAX restores thousands of Hella, Valeo, ZKW, and Koito bowls (including Toyota Avensis T25/T27, Audi A6, BMW E60/E65, and Mercedes projectors) inside industrial high-vacuum chambers, returning showroom road illumination without altering OEM electronics.',
          ],
          bullets: [
            'Keeps the original housing with ECE markings and the dynamic cornering AFS actuators',
            'Eliminates internal outgassing fog on glass projector lenses',
            'Fast EU parcel turnaround for loose projector bowls sent by workshops',
          ],
        },
        {
          heading: 'OEM Matrix & Full-LED Reflector Cup Metallization',
          paragraphs: [
            'Modern factory LED headlamps rely on multi-faceted PC-HT reflector cups that oxidize from moisture ingress or heatsink thermal spikes. Recoating the OEM cup saves €1,000-€2,500 over buying a complete replacement LED headlamp.',
          ],
        },
        {
          heading: 'How to Prepare Dismounted Reflector Bowls for EU Courier Shipment to Józefów',
          paragraphs: [
            'STANIAX operates strictly as an industrial PVD vacuum metallization and coating plant - vehicle bumper removal, headlamp ungluing, and re-sealing are performed by your automotive workshop or lighting specialist before shipping the dismounted reflector bowls to our facility at ul. kard. Stefana Wyszyńskiego 116A, 05-420 Józefów.',
            'Before packing, remove bulbs, igniters, solenoids, and rubber grommets, and never wipe the fragile remaining factory aluminum layer with paper towels or degreasing solvents. Wrap each bowl individually in soft bubble wrap inside a rigid double-wall carton with at least 5 cm cushioning on all sides. Every restored bowl undergoes thermal barrier priming, 99.99% pure aluminum thermal evaporation (~90-92% visible reflectance), thin protective sealing, and optical surface inspection prior to insured return dispatch. Include your workshop return address, VAT invoice details, and phone contact inside the parcel so our reception team in Józefów can register the batch immediately upon courier arrival and return the restored optics within 5-7 business days with 3-5 year durability.',
          ],
        },
      ],
      applications: [
        'D1S, D2S, D3S, D4S Bi-Xenon projector bowls (Hella, Valeo, Bosch AL, Koito)',
        'Factory OEM Full-LED and Matrix-LED polycarbonate reflector arrays',
        'Halogen H7/HB3 projector cups and motorcycle headlamps',
        '24V heavy-duty commercial truck and coach projector modules',
      ],
      faq: [
        {
          q: 'How much does Bi-Xenon projector bowl PVD recoating cost?',
          a: 'Loose projector bowls start at €48-€72 per unit (€96-€140 per axle pair) with 3-5 year durability.',
        },
        {
          q: 'Do you restore burnt Toyota Avensis Koito projector reflectors?',
          a: 'Yes, Koito BMC/metal bowls from Toyota and Lexus models are among our most frequent weekly restorations.',
        },
        {
          q: 'Can workshops ship only the removed projector bowls?',
          a: 'Yes, shipping unbolted bowls avoids housing shipping bulk and completes in 5-7 business days at our Józefów plant.',
        },
        {
          q: 'Will restored bowls pass MOT / TÜV beam alignment checks?',
          a: 'The original geometry is kept and the mirror layer reflects about 90-92% of light again, which gives a sharp beam cutoff. The inspection result itself depends on your national rules and on correct headlight alignment.',
        },
      ],
      relatedLinks: [
        { label: 'Headlight Restoration Pricing', path: '/en/headlight-restoration-pricing' },
        { label: 'Compare: OEM PVD vs Bi-LED Retrofit', path: '/en/compare/oem-reflector-pvd-vs-biled-retrofit' },
        { label: 'Warsaw & Józefów Plant Hub', path: '/en/headlight-restoration/warsaw-jozefow' },
        { label: 'Service: Reflector Restoration', path: '/en/headlight-reflector-restoration' },
      ],
      breadLabel: 'Bi-Xenon & LED Projectors',
    },
    de: {
      metaTitle: 'Bi-Xenon Linsen & LED Scheinwerfer bedampfen | STANIAX',
      metaDesc:
        'Verbrannte Bi-Xenon-Reflektoren (Hella, Valeo, Bosch, Koito) & LED-Scheinwerfer neu bedampfen: ~90-92 % Reflexion, klare Hell-Dunkel-Grenze, 3-5 Jahre.',
      badge: 'Kfz-Optik: Bi-Xenon / LED / H7',
      polymerCode: 'BMC / Magnesium / Stahl / PC-HT',
      h1: 'Scheinwerfer bedampfen: Bi-Xenon- und LED-Reflektoren neu verspiegeln',
      subtitle:
        'Industrielle 99,99-%-Aluminium-Vakuumbedampfung mit UV-Schutzschicht für blinde Hella-, Valeo-, Bosch-AL-, ZKW- und Koito-Reflektoren.',
      directAnswerQuestion: 'Wie lässt man verbrannte Bi-Xenon-Projektorreflektoren und LED-Spiegelschalen fachgerecht neu verspiegeln?',
      directAnswer:
        'Verbrannte Reflektorschalen aus BMC-Duroplast, Magnesiumguss, Stahl oder PC-HT werden bei STANIAX schonend entschichtet, mit einem bis 220 °C stabilen Hitzeschutzprimer geglättet, im Hochvakuum (10⁻⁴ mbar) mit 99,99 % Reinaluminium bedampft und mit UV-Schutzlack versiegelt - für ~90-92 % Lichtreflexion binnen 5-7 Werktagen.',
      specs: [
        { parameter: 'Unterstützte Projektorsysteme', value: 'Hella E55 / Intemo, Valeo, Bosch AL, ZKW, Koito (Toyota/Lexus)' },
        { parameter: 'Reflektor-Grundwerkstoffe', value: 'Duroplast BMC, Mg-/Al-Druckguss, Tiefziehstahl, PC-HT' },
        { parameter: 'Lichtwerte nach PVD-Prozess', value: '~90-92 % gerichtete Spiegelreflexion · scharfe Hell-Dunkel-Grenze' },
        { parameter: 'Temperaturfestigkeit über Brenner', value: '200-220 °C dauerhaft für D1S / D2S / D3S / H7' },
        { parameter: 'Richtpreis & Haltbarkeit', value: 'Ca. 48-72 € je Projektor · 3-5 Jahre Haltbarkeit' },
      ],
      sections: [
        {
          heading: 'Scheinwerfer bedampfen statt teurem Komplettaustausch bei Xenon-Lichtverlust',
          paragraphs: [
            'Wenn Bi-Xenon-Scheinwerfer nachts kaum noch die Straße ausleuchten, bringt selbst ein neuer Marken-Xenonbrenner selten Besserung: Direkt über dem Lichtbogen ist die werkseitige Aluminiumschicht durch jahrelange Hitze mattbraun verbrannt.',
            'Indem Kfz-Werkstätten und Fahrzeughalter den originalen Reflektor neu verspiegeln lassen, bleibt die komplette Fahrzeugsensorik samt Kurvenlicht (AFS) unverändert erhalten. Besonders häufig bearbeiten wir Hella-E55-, Valeo-, ZKW- sowie Koito-Projektoren (u. a. Audi A6, BMW E60/E65, VW Passat, Toyota Avensis T25/T27).',
            'Vor der Rücksendung nach Deutschland oder Österreich wird jede Spiegelschale im Prüffeld unter gerichtetem Prüflicht kontrolliert und einzeln in antistatischen Schaumhüllen verpackt.',
          ],
          bullets: [
            'Originalgehäuse mit ECE-Prüfzeichen bleibt erhalten',
            'Kein Ausgasen auf die Glaslinse dank ausgehärteter UV-Schutzversiegelung',
            'Attraktive B2B-Staffelpreise für Kfz-Betriebe und Scheinwerfer-Aufbereiter',
          ],
        },
        {
          heading: 'Instandsetzung matter Werks-LED-Reflektoren aus PC-HT',
          paragraphs: [
            'Auch bei modernen Voll-LED-Scheinwerfern erblinden hochbelastete PC-HT-Spiegelkassetten durch Kondensat oder Überhitzung. Unsere Niedertemperatur-PVD-Bedampfung rettet das Originalbauteil und erspart vierstellige Neuteilkosten.',
            'Weil das Hochtemperatur-Polycarbonat (PC-HT) moderner Matrix- und Voll-LED-Module empfindlich auf aggressive Beizchemie reagiert, setzt STANIAX auf ein substratschonendes Reinigungs- und UV-Primersystem unter 65 °C. So bleiben feinste optische Facetten, Rastnasen und Referenzpunkte für das Steuergerät hundertprozentig maßhaltig.',
            'Für freie Kfz-Meisterbetriebe, Oldtimer-Restauratoren, Speditionen und Flottenbetreiber aus Deutschland, Österreich und der Schweiz bieten wir transparente Festpreise je Spiegelschale sowie eine dokumentierte Endkontrolle jedes einzelnen Reflektors vor dem versicherten Rückversand.',
          ],
        },
        {
          heading: 'Versandvorbereitung ausgebauter Reflektoren für Werkstätten aus dem DACH-Raum',
          paragraphs: [
            'Bitte beachten Sie die klare Arbeitsteilung: STANIAX ist ein spezialisiertes PVD-Vakuum- und Lackierwerk (kein Kfz-Demontagebetrieb) - Ausbau des Scheinwerfers am Fahrzeug sowie das Öffnen und spätere Neuabdichten des Gehäuses erfolgen in Ihrer Fachwerkstatt, bevor Sie die ausgebauten Reflektorschalen an unser Werk in der ul. kard. Stefana Wyszyńskiego 116A, 05-420 Józefów senden.',
            'Entfernen Sie vor dem Versand Leuchtmittel, Zündgeräte, Klappenmagnete und Kabelbäume und wischen Sie die empfindliche Restverspiegelung keinesfalls trocken ab. Verpacken Sie jede Schale einzeln in Luftpolsterfolie im stabilen Umkarton; nach schonender Entschichtung, hitzefester Grundierung, 99,99-%-Reinaluminium-Bedampfung und Schutzversiegelung erfolgt der versicherte Rückversand innerhalb von 5-7 Werktagen.',
          ],
        },
      ],
      applications: [
        'Bi-Xenon-Projektorreflektoren D1S, D2S, D3S, D4S (Hella, Valeo, Bosch, Koito)',
        'Originale Voll-LED- und Matrix-LED-Spiegelschalen moderner Pkw',
        'Halogen-Projektionslinsen (H7, HB3, HIR2) und Motorradscheinwerfer',
        '24V-Fernverkehrs-Lkw- und Reisebus-Scheinwerfermodule',
      ],
      faq: [
        {
          q: 'Was kostet das Bi-Xenon Reflektor neu verspiegeln bei STANIAX?',
          a: 'Einzelne ausgebaute Projektorreflektoren liegen bei ca. 48-72 € pro Stück bei 3 bis 5 Jahren Schichthaltbarkeit.',
        },
        {
          q: 'Bearbeiten Sie auch verbrannte Toyota Avensis T25/T27 Koito-Reflektoren?',
          a: 'Ja, Koito-Projektoren aus Toyota- und Lexus-Modellen gehören zu unseren meistgefragten Serieninstandsetzungen.',
        },
        {
          q: 'Kann ich nur die ausgebauten Linsenhalter aus Deutschland einsenden?',
          a: 'Ja, der Versand der reinen Reflektorschalen spart Porto, vermeidet Gehäuseschäden und dauert im Werk regulär 5-7 Werktage.',
        },
        {
          q: 'Besteht das Fahrzeug danach problemlos die Hauptuntersuchung (TÜV/DEKRA)?',
          a: 'Originalgehäuse und Brennpunktgeometrie bleiben unverändert, und die Hell-Dunkel-Grenze ist wieder klar. Ein Prüfergebnis können wir nicht garantieren: Ob die Instandsetzung zulässig ist (Bauartgenehmigung nach § 22a StVZO), klären Sie bitte vorab mit TÜV oder DEKRA.',
        },
      ],
      relatedLinks: [
        { label: 'Preise & Rechner: Aufbereitung', path: '/de/scheinwerfer-aufbereitung-preise' },
        { label: 'Vergleich: OEM-PVD vs. Bi-LED-Umbau', path: '/de/vergleich/reflektor-pvd-vs-biled-umbau' },
        { label: 'Werkstandort Warschau & Józefów', path: '/de/scheinwerfer-aufbereitung/warschau-jozefow' },
        { label: 'Leistung: Reflektor neu bedampfen', path: '/de/scheinwerfer-reflektor-aufbereitung' },
      ],
      breadLabel: 'Bi-Xenon & LED bedampfen',
    },
  },

  'cosmetic-packaging': {
    pl: {
      metaTitle: 'Metalizacja opakowań kosmetycznych PVD i UV | STANIAX',
      metaDesc:
        'Metalizacja opakowań kosmetycznych i perfumeryjnych w STANIAX: nakrętki PP/ABS, słoiczki, atomizery i flakony - złoto/chrom PVD i odporność na alkohol.',
      badge: 'Branża Beauty & Perfumeryjna B2B',
      polymerCode: 'PP / ABS / SAN / PETG / Szkło',
      h1: 'Metalizacja próżniowa i lakierowanie UV opakowań kosmetycznych',
      subtitle:
        'Luksusowe wykończenia chrom, 24k złoto, rose gold, satyna i ombre dla nakrętek, słoików pielęgnacyjnych oraz flakonów perfumeryjnych w seriach B2B.',
      directAnswerQuestion: 'Na czym polega przemysłowa metalizacja opakowań kosmetycznych w STANIAX?',
      directAnswer:
        'Metalizacja opakowań kosmetycznych w STANIAX obejmuje aktywację wyprasek z PP, ABS, SAN lub szkła, aplikację bezrozpuszczalnikowego podkładu UV, próżniowe napylanie aluminium 99,99% w komorach wysokiej próżni oraz utwardzany promieniami UV lakier barwiący (złoto, chrom, rose gold). Powłoka spełnia normę ISO 2409 Gt 0 i wytrzymuje kontakt z 96% etanolem.',
      specs: [
        { parameter: 'Obsługiwane detale beauty', value: 'Nakrętki perfum, kołnierze atomizerów, słoiki kremów, tubki pomadek, flakony' },
        { parameter: 'Tworzywa i podłoża', value: 'Polipropylen PP (monomateriał), ABS, SAN, SMMA, PETG, szkło hutnicze' },
        { parameter: 'Efekty kolorystyczne', value: 'Lustrzany chrom, złoto 18k/24k, rose gold, szampan, soft-touch, ombre' },
        { parameter: 'Odporność chemiczna i ścierna', value: 'Test 96% etanolu perfumeryjnego, olejków eterycznych, tarcia w kartonikach' },
        { parameter: 'Wydajność i powtarzalność', value: 'Wysoka gęstość załadunku na bębnach PVD · wysoka powtarzalność barwy' },
      ],
      sections: [
        {
          heading: 'Spójność kolorystyczna nakrętki z tworzywa i szklanego flakonu na jednej półce',
          paragraphs: [
            'Największym wyzwaniem marek kosmetycznych jest utrzymanie identycznego odcienia złota lub różowego złota pomiędzy polipropylenową nasadką a szklanym korpusem słoika czy butelki. Ponieważ w zakładzie STANIAX realizujemy zarówno metalizację tworzyw sztucznych, jak i lakierowanie szkła pod jednym dachem, dobieramy receptury pigmentowe z wysoką powtarzalnością między nakrętką a flakonem.',
            'Zastosowanie lakierów utwardzanych promieniowaniem UV ogranicza emisję LZO i pozwala zachować nieskazitelną czystość gwintów wewnętrznych, dzięki czemu nasadki zamykają się na automatycznych liniach rozlewniczych z fabrycznym momentem dokręcania.',
          ],
          bullets: [
            'Pełna zgodność z europejskimi wymogami REACH i RoHS (zero sześciowartościowego chromu Cr6+)',
            'Możliwość metalizacji ekologicznych opakowań monomateriałowych z czystego PP i rPP',
            'Przygotowanie powierzchni pod późniejszy hot-stamping oraz tampondruk i sitodruk logo',
          ],
        },
        {
          heading: 'Elastyczne MOQ: od limitowanych kolekcji indie-beauty po setki tysięcy sztuk',
          paragraphs: [
            'Obsługujemy zarówno serie wdrożeniowe od kilkuset do kilku tysięcy sztuk przy premierach niszowych perfum, jak i stałe kontrakty wielkoseryjne dla polskich oraz europejskich przetwórców wtryskowych i rozlewni.',
          ],
        },
        {
          heading: 'Budowa trójwarstwowej powłoki PVD i protokół kontroli jakości dla branży beauty',
          paragraphs: [
            'W technologii STANIAX efekt lustrzanego chromu, szampana, żółtego złota, różowego złota, miedzi lub ciemnego grafitu na opakowaniach kosmetycznych powstaje w precyzyjnym układzie trójwarstwowym: lakier podkładowy wyrównujący (Base Coat) + napylana termicznie w wysokiej próżni warstwa aluminium 99,99% + bezbarwny lub transparentnie barwiony lakier nawierzchniowy UV/2K (Top Coat). Takie rozwiązanie jest całkowicie wolne od chromu sześciowartościowego Cr(VI) i pozwala precyzyjnie stroić odcień pod wzorzec marki.',
            'Każda partia nakrętek, słoików i flakonów przechodzi udokumentowaną kontrolę obejmującą test siatki nacięć wg PN-EN ISO 2409, pomiar grubości powłoki (DFT), weryfikację jednostek połysku (GU), odporność na 96% etanol perfumeryjny i olejki zapachowe oraz czystość gwintów wewnętrznych przed spakowaniem na tacki lub w przekładki kartonowe. Na etapie wdrożenia nowego opakowania przygotowujemy zestaw próbek referencyjnych o różnym nasyceniu koloru i stopniu połysku (lustro, satyna, mat), co ułatwia działom marketingu i zakupów precyzyjną akceptację wzorca produkcyjnego przed startem serii.',
          ],
        },
      ],
      applications: [
        'Nakrętki perfumeryjne, pierścienie atomizerów i nasadki z PP, ABS oraz Surlynu',
        'Słoiki do kremów premium, butelki airless oraz oprawki szminek i tuszów do rzęs',
        'Szklane flakony perfum i dyfuzorów zapachowych (złoto PVD, satyna bez kwasu HF, ombre)',
        'Opakowania suplementów diety, nutrikosmetyków i edycji prezentowych',
      ],
      faq: [
        {
          q: 'Czy powłoka PVD na nakrętce perfum nie ściera się od alkoholu?',
          a: 'Nie - stosujemy wysoko usieciowane lakiery nawierzchniowe UV i silanowe sprawdzane pod kątem odporności na 96% etanol oraz kompozycji zapachowych.',
        },
        {
          q: 'Czy na metalizowanym wieczku można wykonać nadruk logo lub hot-stamping?',
          a: 'Tak, dobieramy napięcie powierzchniowe lakieru nawierzchniowego pod trwały sitodruk UV, tampondruk oraz tłoczenie folią na gorąco.',
        },
        {
          q: 'Czy realizujecie próbki referencyjne przed uruchomieniem całej partii?',
          a: 'Tak, wykonujemy wzorce kolorystyczne na powierzonych wypraskach i flakonach klienta do zatwierdzenia przed serią.',
        },
        {
          q: 'Jaki jest czas realizacji partii opakowań kosmetycznych?',
          a: 'Standardowo 5-10 dni roboczych (dla prototypów tryb ekspresowy 2-3 dni) w naszym zakładzie w Józefowie k. Warszawy.',
        },
      ],
      relatedLinks: [
        { label: 'Artykuł: PVD w branży beauty', path: '/news/metalizacja-prozniowa-rewolucjonizuje-branze-beauty' },
        { label: 'Usługa: Metalizacja tworzyw sztucznych', path: '/metalizacja-tworzyw-sztucznych' },
        { label: 'Matryca: Lakierowanie polipropylenu PP', path: '/rozwiazania/lakierowanie-polipropylenu-pp' },
        { label: 'Matryca: Lakierowanie i PVD szkła', path: '/rozwiazania/lakierowanie-i-metalizacja-szkla' },
      ],
      breadLabel: 'Opakowania kosmetyczne PVD',
    },
    en: {
      metaTitle: 'Cosmetic Packaging Vacuum Metallization & UV | STANIAX',
      metaDesc:
        'B2B cosmetic packaging vacuum metallization & UV coating at STANIAX: PP/ABS caps, jars & glass flacons in gold/chrome PVD with 96% ethanol resistance.',
      badge: 'Beauty & Fragrance Packaging B2B',
      polymerCode: 'PP / ABS / SAN / PETG / Glass',
      h1: 'Cosmetic & Fragrance Packaging Vacuum Metallization (PVD & UV)',
      subtitle:
        'Mirror chrome, 24k gold-tinted, rose gold, soft-touch, and gradient UV/2K finishes over 99.99% aluminum PVD for plastic closures, skincare jars, and perfume flacons.',
      directAnswerQuestion: 'How does STANIAX metallize cosmetic and perfumery packaging for European brands?',
      directAnswer:
        'STANIAX activates molded PP, ABS, SAN, or flint glass packaging, applies VOC-free UV leveling basecoats, deposits 99.99% pure aluminum inside high-vacuum planetary chambers, and seals parts with dye-tinted UV topcoats (gold, chrome, rose gold) - achieving high batch-to-batch color consistency, ISO 2409 Gt 0 adhesion, and 96% ethanol resistance.',
      specs: [
        { parameter: 'Packaging Components', value: 'Perfume caps, crimp collars, skincare jars, airless pumps, mascara/lip tubes' },
        { parameter: 'Supported Substrates', value: 'Mono-material PP & rPP, ABS, SAN, PETG, soda-lime cosmetic glass' },
        { parameter: 'Luxury Finish Palette', value: 'Mirror chrome, 18k/24k gold, champagne, rose gold, satin frost, ombre' },
        { parameter: 'Chemical & Line Resistance', value: '96% perfumery ethanol, essential oils, Sebum, high-speed carton rub' },
        { parameter: 'Chamber Capacity & QA', value: 'High-density planetary racks · strict batch color consistency' },
      ],
      sections: [
        {
          heading: 'Matching Plastic Caps and Glass Flacons Under One Roof',
          paragraphs: [
            'Luxury skincare and fragrance launches often fail visual QC when closures are metallized by one subcontractor and glass bottles coated by another. Operating both PVD plastic metallization and glass coating lines in Józefów allows STANIAX to match gold and rose-gold shades with high batch-to-batch color consistency.',
            'Precision jigging shields internal closure threads from lacquer overspray, preserving exact capping torque on automated filling lines.',
          ],
          bullets: [
            '100% hexavalent-chromium-free (REACH & RoHS compliant) alternative to galvanic plating',
            'Supports recyclable mono-material polypropylene (PP) packaging sustainability targets',
            'Topcoats formulated to accept downstream UV screen printing and hot-foil stamping',
          ],
        },
        {
          heading: 'Scalable European Contract Coating from Pilot SKUs to High Volume',
          paragraphs: [
            'Whether finishing 1,000 collector flacons for a niche fragrance house or 100,000+ injection-molded jars per month, our central EU facility delivers documented batch quality within 5-10 business days.',
          ],
        },
        {
          heading: 'Three-Layer Al PVD + Tinted UV/2K Top Coat Architecture & Perfumery QC Protocol',
          paragraphs: [
            'Every metallic shade on cosmetic closures and glass containers - mirror chrome, champagne, yellow gold, rose gold, copper, or dark gunmetal - is engineered through STANIAX three-stage architecture: a leveling Base Coat, high-vacuum thermal evaporation of 99.99% pure aluminum, and a clear or precision dye-tinted UV/2K Top Coat. No heavy-metal electroplating baths or hexavalent chromium compounds are used at any step.',
            'Prior to dispatch, each packaging lot undergoes standardized quality control documented on its batch protocol: cross-cut adhesion testing per PN-EN ISO 2409 (Class 0 target), dry-film thickness (DFT), gloss unit (GU) and master-plaque shade repeatability, 96% perfumery ethanol and essential-oil rub/immersion testing, and dust-free tray repacking ready for automated capping lines. During new SKU onboarding our laboratory prepares graded shade and gloss approval samples directly on your molded caps and flint bottles so brand managers and filling plants sign off on identical physical master references before high-volume European fulfillment begins.',
          ],
        },
      ],
      applications: [
        'Perfume closures, actuator collars, and cosmetic jar lids in PP and ABS',
        'Lipstick barrels, compact cases, and airless serum dispensers',
        'Glass Eau de Parfum flacons, dropper bottles, and scented candle vessels',
        'Premium nutraceutical and gift-edition rigid packaging',
      ],
      faq: [
        {
          q: 'Does the PVD gold or chrome coating resist 96% perfume alcohol?',
          a: 'Yes, our UV-crosslinked and silane-promoted topcoats are laboratory tested against 96% ethanol and fragrance oils.',
        },
        {
          q: 'Can metallized cosmetic caps be silk-screened or hot-stamped afterward?',
          a: 'Yes, we adjust topcoat surface tension so logos applied via UV screen printing or hot stamping bond cleanly.',
        },
        {
          q: 'Do you provide pre-production color approval samples?',
          a: 'Yes, we produce master color plaques and sample runs on your actual molded components prior to serial production.',
        },
        {
          q: 'What is your standard B2B lead time for beauty packaging?',
          a: '5-10 business days ex-works Józefów, Poland (2-3 days express for prototypes), with palletized EU export packing.',
        },
      ],
      relatedLinks: [
        { label: 'Article: PVD in the Beauty Industry', path: '/en/news/vacuum-metallization-revolutionizes-beauty-industry' },
        { label: 'Service: Plastic Chrome Plating', path: '/en/plastic-chrome-plating' },
        { label: 'Substrate: Polypropylene PP Coating', path: '/en/solutions/polypropylene-pp-coating' },
        { label: 'Substrate: Glass Bottle Coating PVD', path: '/en/solutions/glass-bottle-coating-pvd' },
      ],
      breadLabel: 'Cosmetic Packaging PVD',
    },
    de: {
      metaTitle: 'Kosmetikverpackungen Vakuummetallisierung PVD | STANIAX',
      metaDesc:
        'PVD-Vakuummetallisierung für Kosmetikverpackungen bei STANIAX: PP/ABS-Kappen, Tiegel & Glasflakons in Gold/Chrom, ethanolfest, ISO 2409 & hohe Farbkonstanz.',
      badge: 'Beauty- & Parfümverpackungen B2B',
      polymerCode: 'PP / ABS / SAN / PETG / Glas',
      h1: 'PVD-Vakuummetallisierung und UV-Lackierung für Kosmetikverpackungen',
      subtitle:
        'Spiegelchrom, 24-Karat-Gold, Roségold, Soft-Touch und Ombré-Verläufe für Verschlüsse, Cremetiegel und Parfümflakons im europäischen Lohnauftrag.',
      directAnswerQuestion: 'Wie veredelt STANIAX Kosmetikverpackungen aus Kunststoff und Glas im Industriemaßstab?',
      directAnswer:
        'STANIAX aktiviert Spritzgussteile aus PP, ABS oder SAN sowie Verpackungsglas, trägt lösemittelfreie UV-Glättprimer auf, bedampft 99,99 % Reinaluminium in Hochvakuum-Planetenkammern und versiegelt per UV-Decklack in Gold, Chrom oder Roségold - mit hoher Chargen-Farbkonstanz, ISO 2409 Gt 0 und 96 % Ethanolbeständigkeit.',
      specs: [
        { parameter: 'Veredelte Packmittel', value: 'Parfümkappen, Zerstäuberringe, Cremetiegel, Airless-Spender, Lippenstifthülsen' },
        { parameter: 'Verarbeitete Substrate', value: 'Monomaterial-PP & rPP, ABS, SAN, PETG sowie Weiß- und Opalglas' },
        { parameter: 'Oberflächendesigns', value: 'Hochglanz-Chrom, Gold, Champagner, Roségold, Satin-Frost, Ombré' },
        { parameter: 'Beständigkeiten', value: '96 % Parfümethanol, ätherische Öle, Kartonabrieb' },
        { parameter: 'Serienleistung & QS', value: 'Hohe Packungsdichte auf Drehgestellen · strenge Chargen-Farbkonstanz' },
      ],
      sections: [
        {
          heading: 'Exakte Farbharmonie zwischen Kunststoffkappe und Glasflakon aus einer Hand',
          paragraphs: [
            'Im Premium-Kosmetikregal fällt jede Farbabweichung zwischen metallisierter PP-Verschlusskappe und lackiertem Glastiegel sofort ins Auge. Da STANIAX sowohl Kunststoff-Vakuummetallisierung als auch industrielle Glaslackierung im selben Werk in Józefów betreibt, stimmen wir Gold-, Platin- und Roségold-Rezepturen anhand verbindlicher Referenzmuster präzise aufeinander ab.',
            'Präzise Aufnahmedorne halten Innengewinde und Dichtlippen vollkommen lackfrei, damit Ihre automatischen Verschließmaschinen ohne Drehmomentschwankungen arbeiten.',
            'Sämtliche Schichtsysteme sind vollständig frei von sechswertigem Chrom (REACH- und RoHS-konform) und ermöglichen das recyclingfreundliche Verchromen moderner Monomaterial-Verpackungen aus reinem Polypropylen.',
          ],
          bullets: [
            'Geeignet für anschließenden UV-Siebdruck, Tampondruck und Heißfolienprägung',
            'Staubfreie Rückverpackung in Trays oder Gefachen für direkte Abfülllinien-Zuführung',
            'Wirtschaftliche Losgrößen ab Sondereditionen von 500 Stück bis zur Millionenauflage',
          ],
        },
        {
          heading: 'Schnelle Bemusterung für DACH-Kosmetikmarken und Spritzgießer',
          paragraphs: [
            'Auf Ihren Original-Werkzeugmustern fertigen wir kurzfristig Freigabemuster in unterschiedlichen Glanz- und Goldabstufungen bei regulären Serienlaufzeiten von 5-10 Werktagen.',
            'Jede Produktionscharge durchläuft standardisierte Qualitätsprüfungen für die Kosmetikindustrie: Gitterschnittprüfung nach DIN EN ISO 2409, Alkohol-Reibtest mit 96-prozentigem Parfümethanol sowie Glanz- und Farbtonkontrolle anhand verbindlicher Referenzmuster. Dadurch vermeiden Kosmetikhersteller und Lohnabfüller zuverlässig Transportschäden, Abrieb im Faltschachtelkarton oder Spannungsrisse an dickwandigen SAN- und PETG-Tiegeln.',
            'Neben vollflächigem Hochglanz-Chrom und Champagnergold realisieren wir halbtransparente Rauchglas-Lasuren zur optischen Füllstandskontrolle, samtige Soft-Touch-Haptiklacke für exklusive Hautpflegeserien sowie fließende Zweifarb-Ombré-Verläufe auf dickwandigen Parfümflaschen und Raumduft-Diffusoren. Jede Palette verlässt unser Werk in Józefów mit Chargenprotokoll und staubgeschützter Einzelteil-Trennung für höchste Linieneffizienz beim Abfüller.',
            'Technologisch basiert jeder Gold-, Roségold-, Kupfer-, Platin- oder Chromton auf unserem REACH-konformen Dreischichtsystem aus glättendem Base Coat, im Hochvakuum thermisch verdampftem 99,99-%-Reinaluminium und einem klaren oder lasierend eingefärbten UV-/2K-Decklack (Top Coat), geprüft auf Schichtdicke (DFT), Glanzgrad (GU) und Gitterschnitt nach DIN EN ISO 2409.',
            'Für einen reibungslosen Serienanlauf empfehlen wir Spritzgusswerken eine absolut silikonfreie Entformung sowie staubdicht verschlossene Gebinde oder Tiefziehtrays für die Rohwarenanlieferung. Auf Ihren Originalteilen bemustern wir vor Produktionsbeginn mehrere Farbnuancen und Glanzstufen von Spiegelhochglanz bis Seidenmatt, hinterlegen verbindliche Grenzmuster im Prüffeld und sichern so konstante Nachlieferungen über mehrjährige Kosmetik-Produktzyklen im gesamten europäischen Markt. Auf Wunsch stimmen wir Kartonmaße, Zwischenlagen und Etikettierung der Versandpaletten exakt auf die Warenannahme Ihrer Lohnabfüllung in Deutschland, Österreich, Frankreich oder Polen ab, sodass kein zusätzliches Umpacken vor der Abfüllmaschine erforderlich ist.',
          ],
        },
      ],
      applications: [
        'Parfümverschlüsse, Kragenringe und Schraubkappen aus PP, ABS und Surlyn',
        'Doppelwandige Kosmetiktiegel, Airless-Flaschen und Mascara-/Lipgloss-Hülsen',
        'Glasflakons, Pipettenflaschen und Duftkerzengläser in Spiegel-PVD oder Satin-Frost',
        'Hochwertige Nahrungsergänzungs- und Geschenkverpackungen',
      ],
      faq: [
        {
          q: 'Ist die Gold- oder Chrom-PVD-Schicht beständig gegen 96 % Parfümalkohol?',
          a: 'Ja, unsere hochvernetzten UV- und Silan-Decklacke sind gezielt auf 96-prozentiges Parfümethanol und Duftöle ausgelegt.',
        },
        {
          q: 'Lassen sich die metallisierten Kappen anschließend bedrucken oder heißprägen?',
          a: 'Ja, wir stellen die Oberflächenenergie des Decklacks passend für UV-Siebdruck, Tampondruck oder Heißfolienprägung ein.',
        },
        {
          q: 'Erstellen Sie vorab Farbmuster auf unseren Originalteilen?',
          a: 'Selbstverständlich bemustern wir Ihre angelieferten Rohlinge zur verbindlichen Grenzmusterfreigabe.',
        },
        {
          q: 'Wie lang ist die Lieferzeit für Serienabrufe nach Deutschland?',
          a: 'In der Regel 5-10 Werktage ab Werk Józefów (Express-Muster in 2-3 Tagen) inklusive Palettenverpackung.',
        },
      ],
      relatedLinks: [
        { label: 'Fachartikel: Vakuummetallisierung Beauty', path: '/de/news/vakuummetallisierung-revolutioniert-die-kosmetikbranche' },
        { label: 'Leistung: Kunststoff verchromen', path: '/de/kunststoff-verchromen' },
        { label: 'Material: Polypropylen PP lackieren', path: '/de/loesungen/polypropylen-pp-lackierung' },
        { label: 'Material: Glasflakon Lackierung & PVD', path: '/de/loesungen/glasflakon-lackierung-pvd' },
      ],
      breadLabel: 'Kosmetikverpackungen PVD',
    },
  },

  '3d-prints': {
    pl: {
      metaTitle: 'Metalizacja i lakierowanie wydruków 3D SLS/SLA | STANIAX',
      metaDesc:
        'Przemysłowe lakierowanie i metalizacja próżniowa PVD prototypów oraz wydruków 3D (SLA/DLP, przygotowane SLS/FDM) w STANIAX: efekt chromu, złota i lakier 2K RAL.',
      badge: 'Post-Processing Druku 3D: SLA / DLP / Prototypy',
      polymerCode: 'Żywice SLA/DLP · Przygotowane PA12 SLS · ABS/ASA',
      h1: 'Metalizacja próżniowa PVD i lakierowanie przemysłowe wydruków 3D',
      subtitle:
        'Nadajemy prototypom, makietom i krótkim seriom z druku 3D (przede wszystkim gładkim żywicom SLA/DLP oraz przygotowanym wydrukom SLS/FDM) wygląd chromu PVD lub lakieru 2K RAL.',
      directAnswerQuestion: 'Jak uzyskać gładki chrom PVD lub lakier Piano Black na wydruku 3D?',
      directAnswer:
        'Surowe wydruki żywiczne SLA/DLP wykazują drobne schodkowanie warstw, a wydruki proszkowe SLS (PA12) mają otwartą porowatość. W STANIAX realizujemy metalizację próżniową Al 99,99% i lakierowanie 2K PU na wydrukach 3D po indywidualnej próbie technologicznej: wyrównaniu podkładem bazowym i utwardzaniu w niskiej temperaturze (poniżej 60 °C), chroniącym kształt detalu.',
      specs: [
        { parameter: 'Obsługiwane technologie druku 3D', value: 'Żywice SLA / DLP / PolyJet (najwyższa gładkość) oraz przygotowane SLS / FDM (po próbie)' },
        { parameter: 'Przygotowanie pod lustro PVD', value: 'Wyrównanie podkładem wypełniającym / Base Coat UV przed naparowaniem Al' },
        { parameter: 'Temperatura utwardzania powłok', value: '45-60 °C lub sieciowanie UV - bezpieczne dla cienkościennych żywic' },
        { parameter: 'Dostępne wykończenia', value: 'Aluminium PVD + Top Coat (efekt chromu, złota, miedzi), RAL/NCS 2K, Soft-Touch' },
        { parameter: 'Skala zleceń B2B', value: 'Pojedyncze makiety targowe, wzorce fotograficzne i krótkie serie prototypowe po próbie' },
      ],
      sections: [
        {
          heading: 'Od prototypu SLA/DLP do wyglądu seryjnej wypraski wtryskowej',
          paragraphs: [
            'Wydruki 3D pozwalają zaprezentować wzór opakowania, elementu oświetlenia lub obudowy jeszcze przed inwestycją w kosztowną formę wtryskową. Najlepszą bazą pod lustrzany efekt chromu PVD są gładkie wydruki żywiczne SLA/DLP; porowate wydruki proszkowe (SLS/PA12) lub FDM wymagają wcześniejszego uszczelnienia i wygładzenia powierzchni przed załadunkiem do komory próżniowej.',
            'W zakładzie STANIAX dobieramy układ podkładu wyrównującego (Base Coat) i lakieru nawierzchniowego UV/2K podczas indywidualnej próby technologicznej na próbce klienta, dzięki czemu powłoka z aluminium 99,99% zachowuje czystość lustra bez odkształcania cienkich ścianek.',
          ],
          bullets: [
            'Makiety opakowań perfum, nakrętek i flakonów SLA/DLP do sesji zdjęciowych i prezentacji targowych',
            'Prototypowe odbłyśniki i elementy optyczne na żywicach wysokotemperaturowych',
            'Maskowanie stref montażowych, gwintów i powierzchni klejenia przed lakierowaniem',
          ],
        },
        {
          heading: 'Szybkie prototypowanie dla działów R&D i studiów wzornictwa przemysłowego',
          paragraphs: [
            'Wspieramy biura konstrukcyjne, studia projektowania opakowań oraz producentów urządzeń krótkimi terminami realizacji prototypów (2-3 dni robocze w trybie ekspresowym, 5-10 dni w standardzie) w zakładzie w Józefowie pod Warszawą.',
          ],
        },
      ],
      applications: [
        'Makiety targowe i wzorce fotograficzne opakowań kosmetycznych oraz flakonów SLA',
        'Prototypowe obudowy urządzeń pomiarowych, elektroniki i sprzętu użytkowego',
        'Prototypowe odbłyśniki LED i elementy wnętrz koncepcyjnych pojazdów automotive',
        'Statuetki, trofea, rekwizyty i modele pokazowe z efektem chromu lub barwionego złota PVD',
      ],
      faq: [
        {
          q: 'Która technologia druku 3D najlepiej nadaje się pod lustrzany chrom PVD?',
          a: 'Najlepsze rezultaty pod lustrzany efekt PVD dają gładkie wydruki żywiczne SLA/DLP. Wydruki proszkowe SLS (PA12) i filamentowe FDM wymagają wcześniejszego wygładzenia i indywidualnej próby technologicznej pod kątem odgazowania w próżni.',
        },
        {
          q: 'Czy żywica SLA nie odkształci się podczas suszenia lakieru?',
          a: 'Stosujemy systemy UV oraz niskotemperaturowe 2K utwardzane poniżej 60 °C, bezpieczne dla standardowych i inżynieryjnych żywic fotopolimerowych.',
        },
        {
          q: 'Czy można polakierować wydruki 3D na dowolny kolor RAL z drobną strukturą?',
          a: 'Tak - lakierowanie strukturalne 2K PU w kolorach RAL/NCS pozwala estetycznie zamaskować drobne ślady warstw na prototypach i krótkich seriach.',
        },
        {
          q: 'Czy przyjmujecie pojedyncze prototypy R&D?',
          a: 'Tak, wyceniamy pojedyncze modele pokazowe, wzorce opakowań i krótkie serie prototypowe po ocenie geometrii oraz materiału wydruku.',
        },
      ],
      relatedLinks: [
        { label: 'Matryca: Powlekanie poliamidu PA', path: '/rozwiazania/powlekanie-poliamidu-pa' },
        { label: 'Usługa: Metalizacja próżniowa PVD', path: '/metalizacja-prozniowa' },
        { label: 'Usługa: Lakierowanie tworzyw B2B', path: '/lakierowanie-tworzyw-sztucznych' },
        { label: 'Artykuł: Wydajność materiałów i PVD', path: '/news/partnerstwo-z-wiodacym-producentem-lotniczym' },
      ],
      breadLabel: 'Wydruki 3D SLS / SLA',
    },
    en: {
      metaTitle: '3D Print Metallization (PVD) & Coating SLS/SLA | STANIAX',
      metaDesc:
        'Industrial PVD vacuum metallization & 2K/UV coating for 3D-printed prototypes (SLA/DLP resins, prepared SLS/FDM): chrome, gold-tinted & RAL finishes.',
      badge: 'Additive Manufacturing Post-Processing',
      polymerCode: 'SLA/DLP Resins · Prepared SLS PA12 · ABS/ASA',
      h1: 'PVD Vacuum Metallization & Industrial Coating for 3D-Printed Parts',
      subtitle:
        'Transforming SLA/DLP photopolymer mockups and prepared 3D-printed prototypes into mirror-grade Al PVD chrome, gold-tinted Top Coat, or 2K RAL finishes.',
      directAnswerQuestion: 'How do you achieve a smooth PVD chrome or Class-A finish on 3D-printed parts?',
      directAnswer:
        'Smooth SLA/DLP resin prints show fine layer steps while sintered SLS (PA12) prints are porous. STANIAX coats 3D prints after an individual technological trial: leveling with a filler Base Coat, curing at low temperature (<60 °C) to prevent warping, and depositing 99.99% aluminum PVD sealed with clear or tinted UV/2K Top Coat.',
      specs: [
        { parameter: 'Supported 3D Print Processes', value: 'SLA / DLP / PolyJet resins (best mirror finish) and pre-smoothed SLS / FDM (after trial)' },
        { parameter: 'Surface Preparation', value: 'Leveling filler Base Coat / UV primer prior to vacuum aluminum deposition' },
        { parameter: 'Thermal Curing Window', value: '45-60 °C or UV curing preventing thin-wall resin distortion' },
        { parameter: 'Available Coating Systems', value: '99.99% Al PVD + clear/tinted Top Coat (chrome, gold, copper), 2K PU RAL/NCS, Soft-Touch' },
        { parameter: 'Batch Flexibility', value: 'Single R&D show models, packaging mockups, and small prototype batches after trial' },
      ],
      sections: [
        {
          heading: 'Turning SLA/DLP Mockups & Prepared 3D Prototypes Into Showroom Finishes',
          paragraphs: [
            '3D printing lets product and packaging designers validate visual appearance before investing in steel injection molds. High-resolution SLA/DLP resins provide the best base for mirror PVD chrome; porous SLS (PA12) or FDM prints require pore sealing and smoothing verified via a sample trial to avoid vacuum outgassing.',
            'At our Józefów plant we pair low-stress leveling Base Coats with high-vacuum 99.99% aluminum deposition and clear or tinted UV/2K Top Coats, achieving mirror gloss without warping delicate photopolymer walls.',
          ],
          bullets: [
            'Photorealistic fragrance and cosmetic packaging mockups ahead of steel mold investment',
            'Functional prototype LED and automotive reflector optics on high-temp SLA resins',
            'Precision masking of threaded inserts, mating flanges, and optical windows',
          ],
        },
        {
          heading: 'Fast Prototype Finishing for European R&D & Design Teams',
          paragraphs: [
            'Product design studios, packaging agencies, and industrial R&D teams ship 3D-printed mockups and small prototype batches to Józefów for 5-10 business day finishing (2-3 days express prototypes).',
          ],
        },
      ],
      applications: [
        'SLA cosmetic bottle & closure presentation mockups in chrome and gold-tinted UV Top Coat over Al PVD',
        'Prototype enclosures for robotics, measuring instruments, and consumer electronics',
        'Prototype automotive headlamps, bezels, and concept interior trim',
        'Custom awards, architectural scale models, and industrial display mockups',
      ],
      faq: [
        {
          q: 'Which 3D printing technology gives the best mirror chrome PVD finish?',
          a: 'Smooth SLA/DLP resins give the highest mirror clarity under PVD; porous SLS/PA12 and FDM parts require prior surface smoothing and an individual vacuum outgassing trial.',
        },
        {
          q: 'Will low-HDT SLA photopolymers warp during coating cure?',
          a: 'No, our UV curing and low-temperature (<60 °C) 2K schedules keep standard and engineering resins dimensionally stable.',
        },
        {
          q: 'What is the most practical way to hide 3D-print layer texture?',
          a: 'Fine-textured 2K polyurethane RAL/NCS coatings help conceal minor layer lines on prototypes and small runs.',
        },
        {
          q: 'Do you accept one-off R&D prototypes?',
          a: 'Yes, we quote single show-model prototypes and small prototype batches following substrate and geometry review.',
        },
      ],
      relatedLinks: [
        { label: 'Substrate: Polyamide Nylon Coating', path: '/en/solutions/polyamide-nylon-coating' },
        { label: 'Service: PVD Vacuum Metallization', path: '/en/vacuum-metallisation' },
        { label: 'Service: Plastic Parts Painting', path: '/en/plastic-parts-painting' },
        { label: 'Article: Metallization & Material Performance', path: '/en/news/how-does-metallization-affect-material-performance' },
      ],
      breadLabel: '3D Prints SLS / SLA PVD',
    },
    de: {
      metaTitle: '3D-Druck Metallisierung PVD & Lackierung SLS/SLA | STANIAX',
      metaDesc:
        'Industrielle PVD-Vakuummetallisierung & 2K-Lackierung für 3D-Druck-Prototypen (SLA/DLP-Harz, vorbereitete SLS/FDM-Teile): Chrom-, Gold-Top-Coat & RAL-Struktur.',
      badge: 'Post-Processing für 3D-Druck & Prototypen',
      polymerCode: 'SLA/DLP-Harze · Vorbereitete SLS PA12 · ABS/ASA',
      h1: 'PVD-Vakuummetallisierung und Industrielackierung für 3D-Druck-Bauteile',
      subtitle:
        'Oberflächenglättung, 2K-Lackierung und Hochvakuum-Aluminium-PVD für Designmodelle, Messe-Mockups und Kleinserien-Prototypen aus SLA/DLP sowie vorbehandeltem SLS.',
      directAnswerQuestion: 'Wie erzeugt man auf 3D-Druckteilen einen glatten PVD-Chromspiegel oder RAL-Lack?',
      directAnswer:
        'Glatte SLA-/DLP-Harzmodelle zeigen feine Stufen, während gesinterte SLS-Teile (PA12) offenporig sind. STANIAX veredelt 3D-Druckteile nach individueller Bemusterung: Glättung mit Füllprimer/Base Coat, schonende Härtung unter 60 °C gegen Verzug sowie Bedampfung mit 99,99 % Reinaluminium und klarem oder getöntem UV-/2K-Decklack.',
      specs: [
        { parameter: 'Geeignete 3D-Druckverfahren', value: 'SLA / DLP / PolyJet-Harze (höchster Glanz) sowie vorbehandelte SLS- / FDM-Teile nach Bemusterung' },
        { parameter: 'Oberflächenvorbereitung', value: 'Ausgleichender Füllprimer / UV-Base-Coat vor der Aluminium-Bedampfung' },
        { parameter: 'Thermisches Prozessfenster', value: '45-60 °C Niedertemperatur- oder UV-Härtung gegen Verzug bei Harzmodellen' },
        { parameter: 'Verfügbare Beschichtungen', value: 'Al-PVD + klarer/getönter Top Coat (Chrom-, Gold-, Kupferoptik), 2K-PUR RAL/NCS, Soft-Touch' },
        { parameter: 'Losgrößen', value: 'Einzelne Messeprototypen, Verpackungs-Mockups und kleine Vorserien nach Bemusterung' },
      ],
      sections: [
        {
          heading: 'Vom SLA/DLP-Muster zur seriennahen Hochglanz- oder PVD-Oberfläche',
          paragraphs: [
            'Additive Fertigung ermöglicht fotorealistische Verpackungsmuster, Leuchtenprototypen und Gehäuse-Mockups vor dem Bau teurer Spritzgusswerkzeuge. Die beste Basis für spiegelndes Aluminium-PVD bieten glatte SLA-/DLP-Photopolymere; poröse SLS-Teile (PA12) oder FDM-Drucke benötigen vor der Vakuumkammer eine abgestimmte Glättung und Bemusterung.',
            'Im STANIAX-Werk in Józefów prüfen wir anhand eines Musterteils den passenden Grundlackaufbau (Base Coat) und versiegeln die aufgedampfte 99,99-%-Aluminiumschicht mit klarem oder eingefärbtem UV-/2K-Decklack nach DIN EN ISO 2409.',
          ],
          bullets: [
            'Seriennahe Design-Mockups für Kosmetikverpackungen und Flakons vor Werkzeugfreigabe',
            'Funktionsfähige Prototyp-Reflektoren (~90-92 % VIS-Reflexion) auf Hochtemperaturharzen',
            'Präzises Abdecken von Gewindeeinsätzen, Dichtflächen und Steckkontakten',
          ],
        },
        {
          heading: '2K-Feinstrukturlackierung für Prototypen im Geräte- und Maschinenbau',
          paragraphs: [
            'Wo kein Hochglanzspiegel gefragt ist, kaschiert eine matte 2K-PUR-Feinstrukturlackierung in RAL oder NCS feine Druckstufen auf Prototypgehäusen wirtschaftlich und abriebfest.',
            'Vor der Serien- oder Kleinserienfreigabe erstellen wir auf Wunsch ein verbindliches Referenzmuster direkt auf Ihrem angelieferten 3D-Druckteil.',
          ],
        },
        {
          heading: 'Anlieferungsrichtlinien für 3D-Druckteile und Dreischicht-PVD-Qualitätskontrolle',
          paragraphs: [
            'Damit SLA-, DLP- oder vorbehandelte SLS-Prototypen im Hochvakuum ein fehlerfreies Spiegelbild erreichen, sollten Stützstrukturen bündig verschliffen, Harzreste in Sacklöchern vollständig mit Isopropanol ausgespült und Bauteile ohne Silikonöle oder Wachspolituren angeliefert werden. Bei hohlen Harzmodellen empfehlen wir definierte Entlüftungsöffnungen, damit beim Evakuieren auf 10⁻⁴ mbar kein Innendruck entsteht.',
            'Für Chrom-, Gold-, Roségold- oder Graphit-Effekte appliziert STANIAX zunächst einen porenfüllenden Base Coat, bedampft das Bauteil thermisch mit 99,99-%-Reinaluminium und schützt die Spiegelschicht mit einem klaren oder eingefärbten UV-/2K-Topcoat. Jede Prototypen- und Kleinserienlieferung wird auf Schichtdicke (DFT), Glanzgrad und Haftfestigkeit nach DIN EN ISO 2409 am Referenzmuster geprüft und bruchsicher nach Deutschland, Österreich oder Polen versendet.',
            'Bitte übermitteln Sie uns bei Ihrer Anfrage neben dem 3D-STEP-Modell auch das genaue Druckmaterial (z. B. Standard-SLA-Harz, High-Temp-Photopolymer, PA12-Lasersinter oder ASA-Filament) sowie die Information, ob Funktionsgewinde, Passsitze oder transparente Lichtfenster maskiert bleiben sollen. Auf dieser Basis legen unsere Ingenieure Aufnahmepunkte, Trocknungstemperatur unter 60 °C und Schichtdicke so aus, dass selbst filigrane Designstudien und Messeexponate verzugsfrei mit Serienanmutung ausgeliefert werden. Für Designagenturen, Verpackungsentwickler und Forschungsabteilungen aus dem DACH-Raum koordinieren wir zudem Express-Musterläufe innerhalb von zwei bis drei Werktagen vor wichtigen Präsentationsterminen oder Fotoproduktionen.',
          ],
        },
      ],
      applications: [
        'Messe- und Fotomuster für Flakons, Verschlüsse und Konsumgüter aus SLA-Harz',
        'Prototypengehäuse für Sensorik, Messgeräte und Robotik (nach Bemusterung)',
        'Prototypen für Scheinwerferoptiken, Zierleisten und Konzeptfahrzeuge',
        'Designobjekte, Trophäen und Architekturmodelle in Chrom- oder Gold-Effekt-PVD',
      ],
      faq: [
        {
          q: 'Welches 3D-Druckverfahren eignet sich am besten zum Verchromen per PVD?',
          a: 'SLA-/DLP-Harze liefern mit minimalem Vorbereitungsaufwand den klarsten Spiegelglanz; poröse SLS- (PA12) und FDM-Teile erfordern vorheriges Glätten und eine individuelle Vakuum-Bemusterung.',
        },
        {
          q: 'Verziehen sich dünnwandige SLA-Bauteile beim Trocknen?',
          a: 'Nein, durch UV-Härtung und Niedertemperaturzyklen unter 60 °C bleiben filigrane Photopolymere formstabil.',
        },
        {
          q: 'Wie lassen sich Stufeneffekte bei Prototypgehäusen abdecken?',
          a: 'Eine matte 2K-PUR-Feinstrukturlackierung nach RAL/NCS egalisiert feine Schichtspuren zuverlässig.',
        },
        {
          q: 'Beschichtet STANIAX auch einzelne F&E-Prototypen aus Deutschland?',
          a: 'Ja, wir bearbeiten einzelne Musterteile und kleine Prototypenserien in 5-10 Werktagen (Express-Muster in 2-3 Tagen).',
        },
      ],
      relatedLinks: [
        { label: 'Material: Polyamid PA beschichten', path: '/de/loesungen/polyamid-pa-beschichtung' },
        { label: 'Leistung: Vakuummetallisierung', path: '/de/vakuummetallisierung' },
        { label: 'Leistung: Kunststofflackierung', path: '/de/kunststofflackierung' },
        { label: 'Fachartikel: Metallisierung & Werkstoffe', path: '/de/news/wie-beeinflusst-metallisierung-die-materialleistung' },
      ],
      breadLabel: '3D-Druck SLS / SLA PVD',
    },
  },

  'emi-esd': {
    pl: {
      metaTitle: 'Powłoki ekranujące EMI/RFI i metalizacja obudów | STANIAX',
      metaDesc:
        'Selektywna metalizacja próżniowa aluminium (Al 99,99%) i lakierowanie techniczne obudów elektronicznych z ABS, PC i PA na indywidualne zapytanie B2B w STANIAX.',
      badge: 'Projekty B+R & Elektronika: EMI / RFI',
      polymerCode: 'Przewodzące Al PVD na ABS / PC / PA (po próbie)',
      h1: 'Powłoki ekranujące EMI/RFI i techniczna metalizacja obudów z tworzyw',
      subtitle:
        'Selektywne napylanie próżniowe warstwy czystego aluminium 99,99% na wewnętrzne ścianki obudów polimerowych oraz zewnętrzne lakierowanie 2K RAL - na indywidualne zapytanie i po próbie technologicznej.',
      directAnswerQuestion: 'Jak nadaje się właściwości ekranujące EMI/RFI obudowom z tworzyw sztucznych?',
      directAnswer:
        'Tworzywa ABS, PC i poliamid są izolatorami przepuszczającymi zakłócenia elektromagnetyczne. W STANIAX wykonujemy selektywną metalizację próżniową czystym aluminium 99,99% na wewnętrznych ściankach wyprasek (z maskowaniem stref izolacji) oraz zewnętrzne lakierowanie 2K PU. Projekty ekranujące EMI/RFI i techniczne realizujemy w trybie B+R po indywidualnych próbach na wzorcach klienta.',
      specs: [
        { parameter: 'Mechanizm działania warstwy', value: 'Ciągła przewodząca warstwa Al 99,99% (klatka Faradaya) + zewnętrzny lakier 2K' },
        { parameter: 'Technologia aplikacyjna', value: 'Selektywne naparowanie próżniowe Al PVD + lakierowanie natryskowe HVLP' },
        { parameter: 'Obsługiwane polimery obudów', value: 'ABS, PC/ABS, poliwęglan PC, PA6/PA66 (weryfikacja na próbce wtryskowej)' },
        { parameter: 'Maskowanie selektywne', value: 'Szablony i zatyczki chroniące gwinty, okna wyświetlaczy i strefy izolacji' },
        { parameter: 'Wdrożenie i kontrola', value: 'Próba technologiczna na detalach klienta + test przyczepności PN-EN ISO 2409' },
      ],
      sections: [
        {
          heading: 'Selektywna metalizacja próżniowa wnętrza obudowy polimerowej',
          paragraphs: [
            'Konstruktorzy urządzeń pomiarowych, sterowników przemysłowych i obudów elektroniki coraz częściej zastępują ciężkie korpusy metalowe lekkimi wypraskami z ABS lub PC/ABS. Napylenie ciągłej warstwy czystego aluminium po wewnętrznej stronie obudowy w komorze wysokiej próżni tworzy przewodzącą warstwę ekranującą przy minimalnej masie detalu.',
            'Każde wdrożenie techniczne poprzedzamy w STANIAX analizą geometrii i próbą technologiczną na oryginalnych wypraskach klienta (ocena adhezji wg PN-EN ISO 2409, maskowania stref styku i zgodności podkładu), a w ramach jednego zlecenia możemy także polakierować zewnętrzną stronę obudowy lakierem 2K PU w palecie RAL/NCS.',
          ],
          bullets: [
            'Suchy proces próżniowy bez kąpieli kwasowych naruszających metalowe wtopki gwintowane',
            'Indywidualne przyrządy maskujące rozdzielające wnętrze przewodzące od powierzchni dekoracyjnej',
            'Możliwość połączenia wewnętrznej warstwy Al PVD z zewnętrznym lakierowaniem mat / Soft-Touch / struktura',
          ],
        },
        {
          heading: 'Indywidualne próby technologiczne i krótkie serie B2B w Józefowie',
          paragraphs: [
            'W zakładzie STANIAX w Józefowie obsługujemy elastycznie prototypy, wdrożenia B+R oraz krótkie i średnie serie obudów po uzgodnieniu wymagań technicznych i wykonaniu wzorców referencyjnych do badań EMC po stronie zamawiającego.',
            'Podczas odbioru partii technicznej kontrolujemy przyczepność układu powłokowego metodą siatki nacięć wg PN-EN ISO 2409, grubość warstw lakierniczych (DFT), ciągłość pokrycia wewnętrznych ścianek warstwą aluminium 99,99% oraz brak zapylenia na maskowanych polach styku, tulejach gwintowanych i oknach optycznych.',
          ],
        },
      ],
      applications: [
        'Obudowy aparatury pomiarowej, sterowników i urządzeń elektronicznych z ABS / PC-ABS',
        'Korpusy czujników przemysłowych, modułów optycznych i paneli sterowniczych',
        'Osłony wybranych podzespołów elektroniki motoryzacyjnej i oświetleniowej',
        'Projekty badawczo-rozwojowe (B+R) wymagające selektywnego napylania aluminium',
      ],
      faq: [
        {
          q: 'Czy można zmetalizować wyłącznie wnętrze obudowy, a zewnątrz pomalować na matowy RAL?',
          a: 'Tak - po analizie rysunku 3D wykonujemy osłony maskujące, dzięki którym wnętrze zyskuje warstwę aluminium PVD, a strona widoczna estetyczny lakier 2K PU.',
        },
        {
          q: 'Czy proces PVD nie deformuje cienkościennych obudów z PC/ABS?',
          a: 'Napylanie próżniowe przebiega w niskiej temperaturze bezpiecznej dla cienkościennych wyprasek z wtopkami gwintowanymi; parametry zawsze potwierdzamy na próbce.',
        },
        {
          q: 'Czy STANIAX przeprowadza certyfikowane pomiary tłumienności EMC/ESD?',
          a: 'W zakładzie weryfikujemy przyczepność powłoki (PN-EN ISO 2409), ciągłość wizualną i grubość układu; pomiary tłumienności EMC lub rezystancji docelowego urządzenia wykonuje laboratorium po stronie klienta na bazie naszych próbek wzorcowych.',
        },
        {
          q: 'Jak szybko wyceniacie projekt na podstawie modelu 3D obudowy?',
          a: 'Po przesłaniu pliku STEP/PDF oraz opisu stref maskowania na metalizacja@staniax.pl przygotowujemy wstępną ocenę i propozycję próby w 24-48h.',
        },
      ],
      relatedLinks: [
        { label: 'Usługa: Lakierowanie natryskowe B2B', path: '/lakierowanie-natryskowe' },
        { label: 'Usługa: Metalizacja próżniowa PVD', path: '/metalizacja-prozniowa' },
        { label: 'Matryca: Powlekanie tworzywa ABS i PC/ABS', path: '/rozwiazania/powlekanie-tworzywa-abs' },
        { label: 'Matryca: Wydruki 3D SLS / SLA', path: '/rozwiazania/metalizacja-wydrukow-3d-sls-sla' },
      ],
      breadLabel: 'Ekranowanie EMI / RFI (PVD)',
    },
    en: {
      metaTitle: 'EMI/RFI Shielding & Enclosure Metallization | STANIAX',
      metaDesc:
        'Selective high-vacuum PVD aluminum metallization (99.99% Al) & 2K RAL painting for ABS, PC, and PA electronics enclosures on B2B inquiry at STANIAX.',
      badge: 'R&D & Electronics: Selective Al PVD',
      polymerCode: 'Conductive 99.99% Al PVD on ABS / PC / PA (Trial-Based)',
      h1: 'EMI/RFI Shielding Metallization & Technical Coating for Plastic Enclosures',
      subtitle:
        'Selective internal high-vacuum 99.99% aluminum deposition and external 2K RAL finishing for industrial and electronic polymer housings - realized on individual B2B inquiry after technological trials.',
      directAnswerQuestion: 'How can vacuum aluminum metallization add conductive shielding layers to plastic enclosures?',
      directAnswer:
        'Because ABS, polycarbonate, and polyamide are electrical insulators, selectively depositing a continuous 99.99% aluminum film onto internal housing walls inside a high-vacuum chamber creates a conductive Faraday-cage layer while external walls remain free for 2K RAL painting. At STANIAX, technical EMI/RFI coating projects are executed after individual sample trials.',
      specs: [
        { parameter: 'Functional Layer Mechanism', value: 'Continuous vacuum-deposited 99.99% aluminum layer + optional external 2K PU finish' },
        { parameter: 'Deposition Technologies', value: 'Selective high-vacuum planetary Al PVD + HVLP spray painting' },
        { parameter: 'Enclosure Polymers', value: 'ABS, PC/ABS, optical PC, PA6/PA66 (verified on client molding samples)' },
        { parameter: 'Selective Masking', value: 'Custom plugs and shields protecting threads, display windows, and isolation zones' },
        { parameter: 'Validation & QC', value: 'Pre-production technological trial + PN-EN ISO 2409 cross-cut adhesion check' },
      ],
      sections: [
        {
          heading: 'Selective Internal Aluminum Metallization for Lightweight Polymer Housings',
          paragraphs: [
            'Engineers developing measuring instruments, industrial controllers, and sensor enclosures often aim to replace heavy machined metal housings with injection-molded ABS or PC/ABS shells.',
            'Selective high-vacuum aluminum deposition on internal surfaces provides a lightweight conductive metallic barrier without corrosive wet plating baths, while allowing the exterior shell to be finished in custom 2K polyurethane RAL/NCS textures at the same plant following sample approval.',
          ],
          bullets: [
            'Dry vacuum process avoids acid etching baths that can affect molded-in brass inserts',
            'Custom masking fixtures separate internal conductive aluminum from external cosmetic areas',
            'Combined internal Al PVD + external 2K matte, texture, or Soft-Touch finish under one roof',
          ],
        },
        {
          heading: 'Trial-Based R&D & Agile B2B Batches Near Warsaw',
          paragraphs: [
            'At our Józefów facility we support R&D pilot samples and small-to-medium B2B batches once geometry, masking requirements, and client-side EMC test samples have been mutually validated.',
            'Every enclosure batch undergoes in-house inspection covering PN-EN ISO 2409 cross-cut adhesion, dry-film thickness (DFT), visual continuity of the internal 99.99% aluminum PVD film across ribs and corners, and clean masking boundaries around grounding pads, brass inserts, and display apertures.',
          ],
        },
      ],
      applications: [
        'Measuring instrument housings, industrial controllers, and electronic enclosures (ABS / PC-ABS)',
        'Industrial sensor shells, optical housings, and control panels',
        'Selected automotive electronics and lighting housing components',
        'R&D prototyping projects requiring selective internal vacuum aluminum deposition',
      ],
      faq: [
        {
          q: 'Can you metallize the inside of a housing with aluminum while painting the outside in RAL matte?',
          a: 'Yes - after reviewing your 3D drawing we build masking shields to keep the internal Al PVD layer separate from the external 2K polyurethane finish.',
        },
        {
          q: 'Is vacuum deposition safe for thin-walled PC/ABS enclosures?',
          a: 'Low-temperature vacuum deposition is well suited to thin-walled housings with metal inserts; exact process settings are confirmed during sample trials.',
        },
        {
          q: 'Does STANIAX issue certified EMC/ESD laboratory attenuation reports?',
          a: 'In-house we verify coating adhesion (PN-EN ISO 2409), film thickness, and visual continuity; final EMC attenuation or ESD resistance compliance testing is carried out by the client or their accredited lab on our trial samples.',
        },
        {
          q: 'How fast can STANIAX evaluate a 3D STEP enclosure file?',
          a: 'Send your STEP drawing and masking callouts to metalizacja@staniax.pl for an engineering review and sample trial proposal within 24-48 hours.',
        },
      ],
      relatedLinks: [
        { label: 'Service: Industrial Spray Painting B2B', path: '/en/spray-painting' },
        { label: 'Service: PVD Vacuum Metallization', path: '/en/vacuum-metallisation' },
        { label: 'Substrate: ABS & PC/ABS Coating', path: '/en/solutions/abs-plastic-coating-pvd' },
        { label: 'Solution: 3D Print Metallization', path: '/en/solutions/3d-print-metallization-sls-sla' },
      ],
      breadLabel: 'EMI / RFI Shielding (PVD)',
    },
    de: {
      metaTitle: 'EMI/RFI-Abschirmung & Gehäuse-Metallisierung | STANIAX',
      metaDesc:
        'Selektive PVD-Aluminium-Innenmetallisierung (99,99 % Al) & 2K-Lackierung für Kunststoffgehäuse aus ABS, PC und PA auf individuelle B2B-Anfrage bei STANIAX.',
      badge: 'F&E & Elektronik: Selektives Al-PVD',
      polymerCode: 'Leitfähiges 99,99 % Al-PVD auf ABS / PC / PA (nach Bemusterung)',
      h1: 'EMV-, EMI- & RFI-Abschirmung durch selektive Aluminium-Metallisierung auf Kunststoffen',
      subtitle:
        'Selektive Innenmetallisierung im Hochvakuum mit 99,99 % Reinaluminium sowie äußere 2K-RAL-Lackierung für Elektronik- und Messgerätegehäuse - auf individuelle Anfrage nach technischer Bemusterung.',
      directAnswerQuestion: 'Wie erhalten Kunststoffgehäuse durch Aluminium-PVD eine leitfähige Schirmschicht?',
      directAnswer:
        'Da ABS, Polycarbonat und Polyamid elektrisch isolieren, erzeugt eine selektiv auf die Gehäuseinnenseite aufgedampfte 99,99-%-Aluminiumschicht im Hochvakuum eine leitfähige Schirmfläche, während die Außenseite für 2K-RAL-Lackierungen frei bleibt. Technische EMV-/EMI-Projekte realisiert STANIAX nach individueller Erstbemusterung auf Originalteilen.',
      specs: [
        { parameter: 'Technische Funktionsschicht', value: 'Geschlossene vakuumaufgedampfte 99,99-%-Aluminiumschicht + optionaler 2K-Außenlack' },
        { parameter: 'Applikationsverfahren', value: 'Selektive Planeten-Vakuummetallisierung (Al-PVD) + HVLP-Spritzlackierung' },
        { parameter: 'Gehäusewerkstoffe', value: 'ABS, PC/ABS, PC, PA6/PA66 (Freigabe nach Bemusterung am Originalteil)' },
        { parameter: 'Maskiertechnik', value: 'Maßgefertigte Abdeckungen für Gewindebuchsen, Sichtfenster und Isolationszonen' },
        { parameter: 'Qualitätsprüfung', value: 'Technische Vorbemusterung + Gitterschnittprüfung nach DIN EN ISO 2409' },
      ],
      sections: [
        {
          heading: 'Leichte Kunststoffgehäuse gezielt innen metallisieren',
          paragraphs: [
            'Hersteller von Messgeräten, Industriesteuerungen und Sensorgehäusen setzen zunehmend auf leichte ABS- oder PC/ABS-Spritzgussteile anstelle schwerer Metallgehäuse. Eine gezielt auf der Innenseite aufgebrachte PVD-Aluminiumschicht schafft eine leitfähige Metalloberfläche bei minimalem Gewicht.',
            'Weil das trockene Vakuumverfahren bei STANIAX ohne aggressive Beizbäder auskommt, bleiben bereits eingepresste Messing-Gewindeeinsätze und empfindliche Schnappverbindungen unversehrt. Parallel lackieren wir auf Wunsch die äußeren Sichtflächen im selben Auftrag in abriebfesten 2K-PUR-Farbtönen nach RAL oder NCS.',
          ],
          bullets: [
            'Trockenes Hochvakuumverfahren ohne säurehaltige Galvanikbäder',
            'Passgenaue Maskierung trennt innere Aluminiumschicht von dekorativen Außenflächen',
            'Kombination aus innerer Al-PVD-Schicht und äußerer 2K-Lackierung (Matt, Struktur, Soft-Touch)',
          ],
        },
        {
          heading: 'Technische Erstbemusterung anhand Ihrer STEP-Zeichnung',
          paragraphs: [
            'Unser Technologieteam in Józefów prüft anhand Ihrer 3D-Daten die Maskierbarkeit, erstellt Musterteile zur Freigabe für Ihre kundenseitigen EMV-Prüfungen und kalkuliert Klein- sowie Mittelserien transparent.',
          ],
        },
        {
          heading: 'Konstruktionshinweise für Kunststoffgehäuse, Kontaktzonen und Qualitätsprotokoll',
          paragraphs: [
            'Für eine gleichmäßige Aluminium-Abscheidung bis in tiefe Gehäusekassetten sollten scharfe Hinterschneidungen möglichst vermieden und innere Versteifungsrippen mit großzügigen Entformungsschrägen ausgelegt werden. Umlaufende Kontaktstege zur Deckelkontaktierung sowie Messing-Gewindeeinsätze berücksichtigen wir bereits bei der Auslegung der Silikonmasken und Aufnahmegestelle.',
            'Im Unterschied zu kupfer- oder silberhaltigen Leitlacken bringt die im Hochvakuum thermisch verdampfte 99,99-%-Reinaluminiumschicht kaum Zusatzgewicht in tragbare Handmessgeräte oder Sensorgehäuse ein. Jede gefertigte Serie wird in unserem Prüffeld auf Gitterschnitthaftung nach DIN EN ISO 2409, Trockenschichtdicke (DFT) des äußeren 2K-PUR-Aufbaus, saubere Maskierkanten sowie visuelle Schichtdurchgängigkeit dokumentiert kontrolliert und transportsicher auf Paletten oder in ESD-gerechten Kundentrays zurückgesendet.',
            'Für die Angebotserstellung und Erstbemusterung senden Entwicklungsabteilungen ihre 3D-STEP-Baugruppe inklusive markierter Kontakt- und Isolationsflächen sowie der verwendeten Kunststofftype (z. B. PC/ABS, flammgeschütztes ABS oder glasfaserverstärktes PA66) per E-Mail an unser Werk. Nach Freigabe der ersten Mustergehäuse durch Ihr eigenes Prüflabor reproduzieren wir Maskierung, Innenbedampfung und äußere RAL- oder Soft-Touch-Lackierung mit festen Durchlaufzeiten von fünf bis zehn Werktagen für wiederkehrende B2B-Serienabrufe. Durch spezielle Aufnahmerahmen in unseren Planeten-Vakuumkammern lassen sich sowohl kompakte Handgeräte-Halbschalen als auch größere Steuerungsdeckel und Frontblenden wirtschaftlich ohne Werkzeugumbau am Spritzgusswerkzeug veredeln und chargenrein etikettiert direkt an Ihre Elektronikfertigung in Europa liefern.',
          ],
        },
      ],
      applications: [
        'Gehäuse für Messgeräte, Industriesteuerungen und Elektronikmodule aus ABS / PC-ABS',
        'Sensorgehäuse, optische Abdeckungen und Bedienpanels',
        'Ausgewählte Gehäusekomponenten in der Fahrzeug- und Lichtelektronik',
        'F&E-Projekte mit selektiver Innenmetallisierung aus Reinaluminium',
      ],
      faq: [
        {
          q: 'Können Gehäuse innen mit Aluminium metallisiert und außen nach RAL lackiert werden?',
          a: 'Ja, anhand Ihrer 3D-Daten fertigen wir Maskiervorrichtungen, um die innere Al-PVD-Schicht sauber von der äußeren 2K-Lackierung zu trennen.',
        },
        {
          q: 'Vertragen dünnwandige PC/ABS-Gehäuse die Vakuumbeschichtung?',
          a: 'Die Niedertemperatur-Prozessführung schont dünnwandige Gehäuse und Metallbuchsen; die genauen Parameter bestätigen wir stets in einer Vorbemusterung.',
        },
        {
          q: 'Führt STANIAX akkreditierte EMV- oder ESD-Dämpfungsmessungen durch?',
          a: 'Im Werk prüfen wir Haftfestigkeit nach DIN EN ISO 2409, Schichtaufbau und visuelle Durchgängigkeit; die abschließende EMV-/ESD-Geräteprüfung erfolgt kundenseitig bzw. im Prüflabor anhand unserer Musterteile.',
        },
        {
          q: 'Wie schnell erhalten OEM-Kunden eine Einschätzung nach STEP-Daten?',
          a: 'Senden Sie Ihre 3D-Daten samt Maskierbereichen an metalizacja@staniax.pl - wir erstellen innerhalb von 24-48 Stunden eine technische Einschätzung und ein Bemusterungsangebot.',
        },
      ],
      relatedLinks: [
        { label: 'Leistung: Industrielle Spritzlackierung', path: '/de/spritzlackierung' },
        { label: 'Leistung: Vakuummetallisierung', path: '/de/vakuummetallisierung' },
        { label: 'Material: ABS & PC/ABS beschichten', path: '/de/loesungen/abs-kunststoff-beschichtung' },
        { label: 'Lösung: 3D-Druck Metallisierung', path: '/de/loesungen/3d-druck-metallisierung-sls-sla' },
      ],
      breadLabel: 'EMV-Abschirmung (PVD)',
    },
  },
}
