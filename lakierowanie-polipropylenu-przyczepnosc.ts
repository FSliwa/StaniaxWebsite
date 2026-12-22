// Plik wygenerowany z: Staniax_Lakierowanie_polipropylenu_2.docx
// Możesz go edytować ręcznie.
import type { BlogArticle } from './types'

const article: BlogArticle = {
  "slug": "/news/lakierowanie-polipropylenu-przyczepnosc-plazma-primery",
  "lang": "pl",
  "alternates": {
    "pl": "/news/lakierowanie-polipropylenu-przyczepnosc-plazma-primery",
    "en": "/en/news/polypropylene-painting-adhesion-flame-plasma-primers",
    "de": "/de/news/polypropylen-lackieren-haftung-beflammen-plasma-primer"
  },
  "heading": "Lakierowanie polipropylenu - jak rozwiązać problem z przyczepnością?",
  "metaTitle": "Lakierowanie polipropylenu: opalanie, plazma, primery",
  "metaDescription": "Lakierowanie polipropylenu bez łuszczenia: dlaczego PP odpycha lakier, kiedy wybrać opalanie, plazmę lub primery CPO i jak sprawdzić przyczepność powłoki.",
  "lead": "Lakierowanie polipropylenu wygląda z pozoru tak samo jak malowanie każdego innego tworzywa: detal trafia do kabiny, dostaje podkład, kolor i lakier nawierzchniowy. Problem wychodzi na jaw dopiero przy pierwszym teście taśmy albo po kilku tygodniach eksploatacji, kiedy powłoka zaczyna schodzić płatami. Polipropylen należy bowiem do tworzyw, na których zwykły lakier praktycznie nie ma się czego „złapać”.",
  "category": "Poradnik techniczny",
  "displayDate": "22 grudnia 2026",
  "excerpt": "Dlaczego lakier łuszczy się z PP i jak temu zapobiec: czyszczenie, opalanie lub plazma, primery CPO i badanie przyczepności wg ISO 2409.",
  "homeSummary": "Kiedy na detale z PP wybrać opalanie, plazmę lub primer CPO i jak potwierdzić, że powłoka rzeczywiście się trzyma.",
  "ctaLabel": "Czytaj poradnik lakierowania PP",
  "datePublished": "2026-12-22",
  "dateModified": "2026-12-22",
  "readTime": "16 min czytania",
  "image": "paintedCaps",
  "imageAlt": "Zakrętki po lakierowaniu natryskowym na stelażach w lakierni STANIAX",
  "serviceId": "plastic-painting",
  "blocks": [
    {
      "type": "p",
      "text": "Ten problem nie wynika z błędu lakiernika ani z jakości farby, lecz z chemii samego materiału. Dlatego o trwałości powłoki decyduje przede wszystkim to, co dzieje się przed natryskiem: czyszczenie, aktywacja powierzchni (opalanie płomieniowe lub plazma) oraz dobrze dobrane primery adhezyjne. Każdy z tych kroków można zmierzyć i udokumentować, co ma znaczenie zwłaszcza w produkcji seryjnej."
    },
    {
      "type": "p",
      "text": "W tym tekście wyjaśniamy, skąd biorą się kłopoty z przyczepnością na PP, jak działają poszczególne metody przygotowania podłoża i jak sprawdzić, czy powłoka rzeczywiście się trzyma. Na końcu znajdziesz listę informacji, które warto przekazać lakierni razem z próbkami detali."
    },
    {
      "type": "h2",
      "id": "najwazniejsze-informacje",
      "text": "Najważniejsze informacje w skrócie"
    },
    {
      "type": "table",
      "headers": [
        "Zasada",
        "Szczegóły"
      ],
      "rows": [
        [
          "PP jest niepolarny",
          "Surowy polipropylen ma energię powierzchniową rzędu 29-31 mN/m, za niską dla większości lakierów."
        ],
        [
          "Najpierw czystość",
          "Środki antyadhezyjne, silikon z formy, pył i tłuszcz z dłoni blokują każdą późniejszą aktywację."
        ],
        [
          "Aktywacja podnosi energię",
          "Opalanie płomieniowe, plazma lub korona utleniają cienką warstwę wierzchnią i wprowadzają grupy polarne."
        ],
        [
          "Primery łączą warstwy",
          "Primery CPO (chlorowane poliolefiny) lub bezchlorowe promotory adhezji tworzą pomost między PP a lakierem."
        ],
        [
          "Efekt aktywacji zanika",
          "Aktywowana powierzchnia z czasem traci reaktywność, więc lakierowanie powinno nastąpić możliwie szybko."
        ],
        [
          "Pomiar przed natryskiem",
          "Tusze testowe (ISO 8296) lub kąt zwilżania potwierdzają, że powierzchnia została aktywowana."
        ],
        [
          "Pomiar po utwardzeniu",
          "Siatka nacięć wg ISO 2409 i test taśmy pokazują, czy powłoka trzyma się podłoża."
        ],
        [
          "Gatunek PP ma znaczenie",
          "TPO, PP/EPDM, napełniacze i dodatki poślizgowe zmieniają zachowanie podłoża - lakiernia musi je znać."
        ]
      ]
    },
    {
      "type": "h2",
      "id": "dlaczego-pp-to-problem",
      "text": "Dlaczego polipropylen to problem przy lakierowaniu?"
    },
    {
      "type": "p",
      "text": "Polipropylen jest tani, lekki, odporny chemicznie i świetnie się wtryskuje, dlatego trafia do zderzaków, zamknięć kosmetycznych i obudów sprzętu domowego. Te same cechy, które czynią go odpornym na chemikalia, sprawiają jednak, że lakier nie chce na nim zostać. Jeśli malowanie polipropylenu prowadzi się tak samo jak lakierowanie ABS, efektem jest powłoka piękna na odbiorze, ale bez realnej przyczepności."
    },
    {
      "type": "h3",
      "text": "Niska energia powierzchniowa i brak grup polarnych"
    },
    {
      "type": "p",
      "text": "PP to poliolefina zbudowana wyłącznie z węgla i wodoru, bez grup tlenowych, z którymi mogłyby się wiązać żywice akrylowe czy poliuretanowe. W tabeli właściwości polimerów [Accu Dyne Test](https://www.accudynetest.com/polytable_03.html?sortby=cst) podaje dla polipropylenu krytyczne napięcie powierzchniowe 30,5 mJ/m² i kąt zwilżania wodą około 102°. Badania firmy [Enercon](https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/tech-paper-enercon-surface-modification-techniques-for-optimizing-adhesion-to-automotive-plastics.pdf) wskazują dla nieaktywowanego PP 29-31 dyn/cm, a dla TPO (mieszanki PP z kauczukiem) 29-33 dyn/cm."
    },
    {
      "type": "p",
      "text": "Ciecz zwilża podłoże tylko wtedy, gdy jego energia powierzchniowa jest wyższa od napięcia powierzchniowego cieczy. Producent systemów aktywacji [Enercon](https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/Enercon-optimizing-polymer-adhesion.pdf) zaleca zapas rzędu 10 dyn/cm, a w tabeli dla PP podaje orientacyjne poziomy: około 38-45 dyn/cm dla powłok rozpuszczalnikowych, 40-48 dyn/cm dla wodnych i 44-60 dyn/cm dla systemów UV. Jednostki dyn/cm i mN/m są liczbowo równoważne."
    },
    {
      "type": "p",
      "text": "Na stronie poświęconej [metalizacji detali z PP po aktywacji płomieniowej](/metalizacja-tworzyw-sztucznych) STANIAX również opisuje polipropylen jako tworzywo niepolarne o energii poniżej 30 mN/m. Firma wskazuje tam, że przed nałożeniem powłoki napięcie powierzchniowe powinno przekraczać 40 mN/m."
    },
    {
      "type": "h3",
      "text": "Środki antyadhezyjne, slip agents i inne dodatki"
    },
    {
      "type": "p",
      "text": "Drugim źródłem kłopotów są substancje, które nie należą do samego polimeru. Środki rozdzielające stosowane przy wtrysku, zwłaszcza silikonowe, zostają na powierzchni i blokują aktywację - zwracają na to uwagę [Joseph DiGiacomo i Scott Sabreen](https://plasticsdecorating.com/?p=758) w publikacji o przygotowaniu tworzyw do dekorowania. Ci sami autorzy wymieniają środki poślizgowe (slip agents), antystatyki, plastyfikatory i przeciwutleniacze jako dodatki, które migrują z wnętrza materiału i skracają trwałość aktywacji."
    },
    {
      "type": "p",
      "text": "W praktyce oznacza to, że dwa detale z „tego samego” PP mogą zachowywać się zupełnie inaczej. Wystarczy, że jeden z nich pochodzi z granulatu z dodatkiem poślizgowym albo z formy spryskanej preparatem silikonowym."
    },
    {
      "type": "h3",
      "text": "PP modyfikowany: TPO, PP/EPDM i talk"
    },
    {
      "type": "p",
      "text": "W motoryzacji rzadko lakieruje się czysty homopolimer. Zderzaki i nakładki wykonuje się zwykle z TPO, czyli mieszanek PP z fazą elastomerową (np. EPDM), często z napełniaczem mineralnym. Badanie opisane w magazynie [PCI](https://www.pcimag.com/articles/87499-the-effects-of-tpo-composition-on-adhesion-and-proposed-chemical-mechanism) pokazało, że skład podłoża miał największy wpływ na przyczepność primera CPO i odporność na benzynę, a homopolimer PP wypadł najsłabiej."
    },
    {
      "type": "p",
      "text": "Autorzy tego samego badania nie stwierdzili istotnego wpływu talku na wyniki, zastrzegając jednak, że przebadali ograniczoną liczbę gatunków. Wniosek dla zamawiającego jest prosty: lakierowanie polipropylenu modyfikowanego zaczyna się od ustalenia nazwy handlowej i gatunku tworzywa, a dopiero potem lakiernia proponuje proces."
    },
    {
      "type": "h2",
      "id": "przygotowanie-powierzchni",
      "text": "Od czego zaczyna się przygotowanie do lakierowania polipropylenu?"
    },
    {
      "type": "p",
      "text": "Żadna aktywacja nie zadziała na brudnej powierzchni. Płomień czy plazma utleniają to, co leży na wierzchu, więc jeśli jest tam silikon, tłuszcz lub pył, „aktywowany” zostanie brud, a nie tworzywo. Dlatego proces zaczyna się od odtłuszczania i odpylania."
    },
    {
      "type": "h3",
      "text": "Odtłuszczanie i usuwanie środków rozdzielających"
    },
    {
      "type": "p",
      "text": "Przed lakierowaniem polipropylenu środek czyszczący musi usuwać zanieczyszczenia, ale nie może atakować tworzywa ani zostawiać własnego filmu. W [poradniku STANIAX o metodach i doborze powłok na tworzywach](/news/lakierowanie-tworzyw-sztucznych) pierwszym krokiem jest usunięcie tłuszczu, pozostałości środków antyadhezyjnych i zabrudzeń z transportu. Na stronie usługi firma podaje, że detale myje w alkoholu izopropylowym lub w kąpielach wodnych z detergentami przemysłowymi."
    },
    {
      "type": "p",
      "text": "Szczególnie kłopotliwe są silikonowe środki rozdzielające. Najlepiej, gdy wtryskownia w ogóle z nich zrezygnuje dla detali przeznaczonych do lakierowania - to rozwiązuje problem u źródła, zamiast przenosić go do lakierni."
    },
    {
      "type": "h3",
      "text": "Odpylanie i jonizacja ładunków"
    },
    {
      "type": "p",
      "text": "Polipropylen łatwo się elektryzuje, a naładowana powierzchnia przyciąga pył z otoczenia. Każda drobina pod lakierem staje się potem kraterem lub wtrąceniem. STANIAX opisuje na stronie [usługi lakierowania detali](/lakierowanie-tworzyw-sztucznych) zdmuchiwanie detali zjonizowanym sprężonym powietrzem, które neutralizuje ładunek elektrostatyczny i ogranicza osiadanie pyłu."
    },
    {
      "type": "p",
      "text": "Do tego dochodzi maskowanie stref, które mają pozostać bez powłoki, np. zatrzasków, gniazd montażowych czy powierzchni zgrzewanych. Maskę zakłada się przed aktywacją, aby nie dotykać już przygotowanej powierzchni."
    },
    {
      "type": "h2",
      "id": "metody-aktywacji",
      "text": "Opalanie czy plazma - które metody aktywacji PP poprawiają przyczepność lakieru?"
    },
    {
      "type": "p",
      "text": "Aktywacja polega na wprowadzeniu do bardzo cienkiej warstwy wierzchniej grup zawierających tlen (hydroksylowych, karbonylowych, karboksylowych). Rośnie wtedy energia powierzchniowa, a lakier lub primer zyskuje punkty zaczepienia. Przy lakierowaniu polipropylenu wybór metody zależy od geometrii detalu, wielkości serii i dostępnej infrastruktury."
    },
    {
      "type": "h3",
      "text": "Opalanie płomieniowe (flaming) - utlenianie powierzchni"
    },
    {
      "type": "p",
      "text": "Opalanie płomieniowe to krótki, kontrolowany kontakt powierzchni z płomieniem palnika gazowego. Według [DiGiacomo i Sabreena](https://plasticsdecorating.com/?p=758) utlenianie obejmuje zewnętrzne 5-10 nm materiału, a temperatura adiabatyczna płomienia sięga ok. 1816°C. Detal nie nagrzewa się na wskroś, ponieważ czas ekspozycji jest bardzo krótki."
    },
    {
      "type": "p",
      "text": "Na wynik wpływają przede wszystkim skład mieszanki gaz-powietrze, odległość od stożka płomienia i prędkość przesuwu. W pomiarach [Enercon](https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/tech-paper-enercon-surface-modification-techniques-for-optimizing-adhesion-to-automotive-plastics.pdf) zwiększenie odstępu palnika o 40% albo prędkości o 50% obniżało poziom aktywacji średnio o 10%. Ten sam dokument podaje, że po opalaniu PP osiągnął 47 dyn/cm, a TPO 48 dyn/cm."
    },
    {
      "type": "p",
      "text": "Opalanie przed lakierowaniem polipropylenu wymaga doświadczenia: zbyt słaby płomień nie aktywuje powierzchni, a zbyt intensywny może ją przegrzać, odkształcić cienką ściankę lub zdegradować łańcuchy polimeru. STANIAX na stronie o metalizacji wymienia aktywację płomieniową jako etap przygotowania PP przed nałożeniem primera CPO."
    },
    {
      "type": "h3",
      "text": "Plazma atmosferyczna i niskociśnieniowa"
    },
    {
      "type": "p",
      "text": "Plazma to zjonizowany gaz zawierający elektrony, jony i reaktywne rodniki, które utleniają powierzchnię podobnie jak płomień, ale bez otwartego ognia. Plazma atmosferyczna pracuje w postaci dyszy prowadzonej nad detalem, często przez robota. Producent [Plasmatreat](https://plasmatreat.com/en/processes/painting) podaje, że łączy ona dokładne oczyszczanie z aktywacją, a jako przykład pokazuje przejście od wyniku GT5 bez obróbki do GT0 po aktywacji w teście siatki nacięć."
    },
    {
      "type": "p",
      "text": "Skuteczność plazmy atmosferycznej (APP) na zderzakach z PP potwierdza badanie opublikowane w czasopiśmie [Polymer Engineering & Science](https://doi.org/10.1002/pen.27140). Autorzy wskazali próg ok. 45 mN/m, powyżej którego próbki aktywowane plazmą przeszły testy trwałości bez primera."
    },
    {
      "type": "p",
      "text": "Plazma niskociśnieniowa działa w komorze próżniowej, do której wkłada się całe wsady detali. Według producenta [Diener electronic](https://www.plasma.com/en/activation-with-plasma/) w plazmie powietrznej lub tlenowej niepolarne wiązania C-H zastępowane są wiązaniami z tlenem, a proces obejmuje także trudno dostępne miejsca."
    },
    {
      "type": "p",
      "text": "Przy lakierowaniu polipropylenu aktywacja plazmowa bywa wskazywana jako dobre rozwiązanie dla drobnych detali o złożonych kształtach, czego nie da się łatwo osiągnąć płomieniem. Wymaga jednak inwestycji w urządzenie i dopracowania parametrów (odległość dyszy, prędkość, liczba przejść, rodzaj gazu)."
    },
    {
      "type": "h3",
      "text": "Korona, fluorowanie i UV/ozon - metody uzupełniające"
    },
    {
      "type": "p",
      "text": "Wyładowanie koronowe to najpopularniejszy sposób aktywacji folii i płyt z PP i PE. Według [PolyTech Consultants](https://pcn.org/technical-information/corona-discharge/) podnosi ono energię powierzchniową z ok. 30-32 do ponad 42 dyn/cm, ale działa między elektrodą a płaskim, przesuwającym się materiałem, więc przy detalach wtryskiwanych o złożonej geometrii ma ograniczone zastosowanie."
    },
    {
      "type": "p",
      "text": "Fluorowanie (obróbka gazem zawierającym fluor) oraz aktywacja promieniowaniem UV w obecności ozonu to metody niszowe. Wymagają specjalistycznych instalacji i spotyka się je głównie w wyspecjalizowanych procesach przemysłowych, a nie w typowej lakierni detali."
    },
    {
      "type": "h3",
      "text": "Porównanie metod aktywacji polipropylenu"
    },
    {
      "type": "table",
      "headers": [
        "Metoda",
        "Zalety",
        "Ograniczenia",
        "Kiedy ją wybrać"
      ],
      "rows": [
        [
          "Opalanie płomieniowe",
          "Szybkie, skuteczne, stosunkowo tanie",
          "Ryzyko przegrzania cienkich ścianek; wymaga kontroli płomienia",
          "Seria detali o dostępnych powierzchniach, zderzaki, zamknięcia"
        ],
        [
          "Plazma atmosferyczna",
          "Brak otwartego ognia, jednoczesne czyszczenie, łatwa automatyzacja",
          "Koszt urządzenia, praca „punktowa” dyszą",
          "Linie zrobotyzowane, detale o określonych strefach do aktywacji"
        ],
        [
          "Plazma niskociśnieniowa",
          "Obejmuje cały detal, także zagłębienia",
          "Praca wsadowa, komora próżniowa",
          "Drobne i złożone detale w dużych ilościach"
        ],
        [
          "Korona",
          "Bardzo wydajna dla taśm",
          "Głównie płaskie podłoża",
          "Folie, płyty, arkusze"
        ],
        [
          "Primer CPO bez aktywacji",
          "Prosta aplikacja natryskiem",
          "Zależność od gatunku PP, zawartość chloru",
          "Gdy primer i system lakierniczy są dobrane do podłoża"
        ],
        [
          "Fluorowanie, UV/ozon",
          "Obróbka całej powierzchni",
          "Specjalistyczna instalacja",
          "Rzadko, w procesach wyspecjalizowanych"
        ]
      ]
    },
    {
      "type": "h2",
      "id": "primery-adhezyjne",
      "text": "Kiedy primery adhezyjne do PP są niezbędne?"
    },
    {
      "type": "p",
      "text": "Aktywacja podnosi energię powierzchniową, ale nie zawsze wystarcza, żeby lakier wytrzymał zginanie, wilgoć czy kontakt z paliwem. Wtedy stosuje się primery adhezyjne, czyli cienkie warstwy pośrednie zdolne „przylgnąć” do poliolefiny i jednocześnie związać się z lakierem. W wielu procesach aktywacja i primer występują razem."
    },
    {
      "type": "h3",
      "text": "Primery CPO - chlorowane poliolefiny"
    },
    {
      "type": "p",
      "text": "Klasycznym rozwiązaniem są chlorowane poliolefiny (CPO). Według [Eastman](https://www.eastman.com/en/products/industries/coatings-and-inks/applications/adhesion-promoters) mogą one pracować jako primer między podłożem a kolejnymi warstwami, jako warstwa łącząca albo jako dodatek do farby. Artykuł [American Coatings Association](https://www.paint.org/wp-content/uploads/2021/12/Real-World-Performance-of-Painted-Plastic-Components.pdf) wyjaśnia, że primer CPO musi zwilżyć podłoże, wniknąć w nie i spleść się z amorficznymi obszarami polimeru."
    },
    {
      "type": "p",
      "text": "Ten sam dokument zwraca uwagę, że wyższa zawartość chloru obniżała odporność na benzynę, a wyższy stopień maleinowania poprawiał przyczepność międzywarstwową. Dlatego primery nie są wymienne „jeden do jednego” - dobiera się je do podłoża i do systemu nawierzchniowego."
    },
    {
      "type": "h3",
      "text": "Primery bezchlorowe i systemy wodne"
    },
    {
      "type": "p",
      "text": "Rosnące wymagania środowiskowe sprawiły, że producenci oferują również primery bezchlorowe. [Eastman](https://www.eastman.com/en/products/industries/coatings-and-inks/applications/adhesion-promoters) opisuje wodne, bezchlorowe promotory adhezji do TPO i PP, które można dodawać do wodnych primerów i lakierów bazowych w celu ograniczenia emisji LZO. Dostępne są także wodne dyspersje CPO."
    },
    {
      "type": "p",
      "text": "Wybór między primerem chlorowanym a bezchlorowym zależy od wymagań klienta, specyfikacji branżowej i kompatybilności z resztą systemu. Decyzję warto potwierdzić próbą na rzeczywistych detalach, a nie wyłącznie na płytce testowej."
    },
    {
      "type": "h3",
      "text": "Aktywacja i primer w jednym procesie"
    },
    {
      "type": "p",
      "text": "STANIAX na stronie usługi podaje, że do PP, PE, PA i trudnych mieszanek stosuje dedykowany grunt adhezyjny, a w ofercie wymienia lakierowanie polipropylenu z aktywacją. W przypadku [technologii metalizacji tworzyw](/metalizacja-tworzyw-sztucznych) firma opisuje sekwencję: aktywacja płomieniowa, gruntowanie promotorem adhezji CPO i elastyczny lakier podkładowy."
    },
    {
      "type": "p",
      "text": "Malowanie detali z PP, które pracują elastycznie, wymaga ponadto żywic o wysokim wydłużeniu, dobieranych tak, aby powłoka nie pękała przy montażu na zatrzaski. STANIAX podaje to na stronie usługi jako jeden z elementów doboru systemu, wraz z nawierzchnią 2K PUR lub akrylową z absorberami UV. Różnice między systemami nawierzchniowymi omawiamy osobno w [porównaniu utwardzania promieniowaniem i lakierów dwuskładnikowych](/news/lakiery-uv-lakiery-2k-roznice-zastosowania)."
    },
    {
      "type": "h2",
      "id": "czas-zycia-aktywacji",
      "text": "Ile czasu mija od aktywacji do utraty jej efektu?"
    },
    {
      "type": "p",
      "text": "Aktywacja nie jest trwała. Łańcuchy polimeru na powierzchni zachowują ruchliwość, grupy polarne stopniowo „chowają się” w głąb materiału, a dodatki migrują na zewnątrz. Efekt słabnie tym szybciej, im wyższa temperatura i wilgotność przechowywania."
    },
    {
      "type": "p",
      "text": "Producenci podają różne ramy czasowe, bo wszystko zależy od gatunku, dodatków i warunków. [Diener electronic](https://www.plasma.com/en/activation-with-plasma/) pisze, że w przypadku tworzyw efekt może trwać od kilku minut do kilku miesięcy, a PP można przetwarzać jeszcze kilka tygodni po obróbce plazmowej. [PolyTech Consultants](https://pcn.org/technical-information/corona-discharge/) zaznacza, że wzrost energii po koronie może zniknąć w ciągu tygodni."
    },
    {
      "type": "p",
      "text": "Praktyczna zasada jest jednak jedna: polipropylen należy lakierować możliwie szybko po aktywacji i nie przechowywać aktywowanych detali w otwartym, zapylonym otoczeniu. Taką rekomendację zawiera również poradnik STANIAX, a [Enercon](https://www.enerconind.com/plasma-treating/wp-content/uploads/sites/4/2023/09/Enercon-optimizing-polymer-adhesion.pdf) dodaje, że nadmierna aktywacja może przyspieszyć zanik efektu."
    },
    {
      "type": "h2",
      "id": "pomiar-przyczepnosci",
      "text": "Jak zmierzyć zwilżalność i przyczepność na polipropylenie?"
    },
    {
      "type": "p",
      "text": "Kontrola jakości przy lakierowaniu polipropylenu ma dwa etapy. Przed natryskiem sprawdza się, czy powierzchnia została aktywowana, a po utwardzeniu - czy powłoka rzeczywiście trzyma się podłoża. Jedno nie zastępuje drugiego."
    },
    {
      "type": "h3",
      "text": "Tusze testowe wg ISO 8296 i kąt zwilżania"
    },
    {
      "type": "p",
      "text": "Najszybszą metodą warsztatową są tusze testowe o znanym napięciu powierzchniowym. Norma [ISO 8296](https://www.iso.org/standard/38451.html) opisuje wyznaczanie napięcia zwilżania folii i płyt z tworzyw za pomocą roztworów testowych. Jeśli kreska tuszu nie ściąga się w krople przez określony czas, powierzchnia ma co najmniej deklarowaną energię."
    },
    {
      "type": "p",
      "text": "Dokładniejszą metodą jest pomiar kąta zwilżania goniometrem. [DiGiacomo i Sabreen](https://plasticsdecorating.com/?p=758) zalecają dla powierzchni modyfikowanych pomiar zarówno kąta wstępującego, jak i cofającego się, ponieważ dają one pełniejszy obraz niż sam test tuszem."
    },
    {
      "type": "h3",
      "text": "Siatka nacięć ISO 2409 a skala 5B wg ASTM D3359"
    },
    {
      "type": "p",
      "text": "Podstawowym badaniem przyczepności gotowej powłoki jest test siatki nacięć. Norma [ISO 2409:2020](https://www.iso.org/standard/76041.html) opisuje nacięcie powłoki do podłoża w kratkę i ocenę odspojeń w sześciostopniowej klasyfikacji, w której klasa 0 oznacza brak odspojeń, a 5 - najgorszy wynik. Norma nie mierzy siły przyczepności wprost i nie obejmuje powłok grubszych niż 250 µm."
    },
    {
      "type": "p",
      "text": "Amerykańska norma [ASTM D3359](https://store.astm.org/d3359-23.html) stosuje odwrotną skalę: 5B oznacza najlepszy wynik metody B (siatka nacięć dla powłok cieńszych niż 125 µm), a 0B najgorszy. W praktyce oznacza to, że klasa 0 wg ISO 2409 i 5B wg ASTM D3359 opisują podobny, najlepszy rezultat, ale w specyfikacji warto zawsze wskazać, według której normy prowadzone jest badanie."
    },
    {
      "type": "p",
      "text": "STANIAX na stronie usługi lakierowania deklaruje przyczepność klasy 0 wg ISO 2409 (odpowiednik 5B wg ASTM D3359), a na stronie metalizacji - ten sam wynik dla pełnego systemu z lakierem podkładowym i utwardzonym lakierem nawierzchniowym. Firma wymienia tam również test taśmy 3M wykonywany razem z siatką nacięć."
    },
    {
      "type": "h3",
      "text": "Test taśmy i badania po starzeniu"
    },
    {
      "type": "p",
      "text": "Sam wynik „na świeżo” nie wystarcza. Na polipropylenie część problemów ujawnia się dopiero po ekspozycji na wilgoć, temperaturę lub chemikalia, dlatego siatkę nacięć powtarza się po badaniach w komorze klimatycznej, wilgotnościowej lub po kontakcie z mediami (paliwo, kosmetyki, detergenty). Zakres takich badań powinien wynikać ze specyfikacji klienta."
    },
    {
      "type": "table",
      "headers": [
        "Badanie",
        "Co pokazuje",
        "Kiedy wykonać"
      ],
      "rows": [
        [
          "Tusze testowe (ISO 8296)",
          "Czy energia powierzchniowa osiągnęła wymagany poziom",
          "Po aktywacji, przed natryskiem"
        ],
        [
          "Kąt zwilżania",
          "Zwilżalność, porównanie partii i parametrów",
          "Przy ustawianiu procesu, w razie wątpliwości"
        ],
        [
          "Siatka nacięć (ISO 2409)",
          "Odporność powłoki na odspojenie od podłoża, klasy 0-5",
          "Po pełnym utwardzeniu"
        ],
        [
          "Siatka nacięć (ASTM D3359, metoda B)",
          "To samo w skali 5B-0B",
          "Gdy wymaga tego specyfikacja klienta"
        ],
        [
          "ASTM D3359, metoda A (nacięcie X)",
          "Przyczepność ocenianą na nacięciu w kształcie litery X i taśmie",
          "Dla powłok grubszych niż ok. 125 µm"
        ],
        [
          "Siatka nacięć po starzeniu",
          "Trwałość przyczepności w warunkach eksploatacji",
          "Po komorze wilgotnościowej, klimatycznej lub teście chemicznym"
        ]
      ]
    },
    {
      "type": "h2",
      "id": "wady-powloki",
      "text": "Jakie wady powłoki zdradzają błędy w lakierowaniu polipropylenu?"
    },
    {
      "type": "p",
      "text": "Większość wad, które pojawiają się na detalach z PP, ma swoje źródło przed kabiną lakierniczą. Poniższa tabela zestawia najczęstsze objawy z ich typowymi przyczynami i kierunkiem rozwiązania."
    },
    {
      "type": "table",
      "headers": [
        "Objaw",
        "Możliwa przyczyna",
        "Rozwiązanie"
      ],
      "rows": [
        [
          "Łuszczenie płatami, odchodzenie przy teście taśmy",
          "Brak lub zbyt słaba aktywacja, brak primera",
          "Pomiar tuszami, korekta parametrów aktywacji, primer adhezyjny"
        ],
        [
          "Kratery, „rybie oczy”",
          "Silikon ze środka rozdzielającego, tłuszcz",
          "Eliminacja silikonu we wtrysku, skuteczniejsze odtłuszczanie"
        ],
        [
          "Wtrącenia pyłu",
          "Ładunek elektrostatyczny, nieczyste otoczenie",
          "Jonizacja, odpylanie, krótszy czas między przygotowaniem a natryskiem"
        ],
        [
          "Pęcherze",
          "Wilgoć lub rozpuszczalnik uwięziony pod powłoką, zanieczyszczenia",
          "Kontrola suszenia, odparowania i czystości podłoża"
        ],
        [
          "Odspojenie po teście wilgoci",
          "Słaba warstwa graniczna, niedopasowany primer",
          "Dobór primera do gatunku PP, badania po starzeniu"
        ],
        [
          "Pękanie przy montażu na zatrzaski",
          "Zbyt sztywny system lakierniczy",
          "Elastyczny primer i żywice o wysokim wydłużeniu"
        ],
        [
          "Różna przyczepność w obrębie partii",
          "Inny granulat, migracja dodatków, zbyt długie przechowywanie po aktywacji",
          "Kontrola gatunku, pomiar każdej partii, skrócenie okna czasowego"
        ],
        [
          "Odkształcenia, przebarwienia po aktywacji",
          "Zbyt intensywne opalanie",
          "Korekta odległości i prędkości palnika"
        ]
      ]
    },
    {
      "type": "p",
      "text": "Warto pamiętać o różnicy między odspojeniem adhezyjnym (powłoka odchodzi od podłoża) a kohezyjnym (zniszczenie następuje wewnątrz jednej warstwy - tworzywa, primera albo samego lakieru). Według [American Coatings Association](https://www.paint.org/wp-content/uploads/2021/12/Real-World-Performance-of-Painted-Plastic-Components.pdf) wytrzymałość kohezyjna TPO zależy m.in. od dyspersji elastomeru, krystaliczności i warstwy granicznej powstającej przy wtrysku."
    },
    {
      "type": "h2",
      "id": "zastosowania",
      "text": "Gdzie lakierowanie polipropylenu ma największe znaczenie?"
    },
    {
      "type": "p",
      "text": "Polipropylen pojawia się wszędzie tam, gdzie liczy się niska cena, odporność chemiczna i elastyczność. W każdej z tych branż lakierowanie PP wymaga jednak innego zestawu badań i innej odporności powłoki."
    },
    {
      "type": "h3",
      "text": "Zderzaki i elementy samochodu"
    },
    {
      "type": "p",
      "text": "Zderzaki, listwy, nakładki i elementy wnętrza wykonuje się często z TPO lub PP/EPDM. Powłoka musi wytrzymać uderzenia kamieni, zmiany temperatury, wilgoć, sól drogową i kontakt z paliwem. Właśnie na tych elementach powstała większość badań nad CPO, opalaniem i plazmą, cytowanych w tym artykule."
    },
    {
      "type": "h3",
      "text": "Opakowania kosmetyczne"
    },
    {
      "type": "p",
      "text": "Nakrętki perfum, zamknięcia słoiczków i elementy dozowników często powstają z PP, a ich wykończenie ma bezpośredni wpływ na postrzeganie marki. Powłoka musi być odporna na kosmetyki, alkohol i ścieranie w transporcie. STANIAX wymienia opakowania kosmetyczne wśród zastosowań lakierowania i opisuje seryjną metalizację nakrętek z PP, a na detalach lustrzanych stosuje się dodatkowo [metalizację próżniową](/metalizacja-prozniowa) z lakierem nawierzchniowym."
    },
    {
      "type": "h3",
      "text": "Obudowy AGD i elektroniki"
    },
    {
      "type": "p",
      "text": "Pokrętła, fronty, klapki i elementy obudów sprzętu domowego łączą PP z innymi tworzywami, np. ABS. STANIAX jako przykład podaje elastyczną klapkę z PP w urządzeniu z korpusem z ABS, gdzie obie części muszą mieć spójny wygląd. W elektronice dochodzą czasem wymagania funkcjonalne, które spełniają [powłoki przewodzące chroniące przed zakłóceniami](/rozwiazania/powloki-ekranujace-emi-rfi-esd)."
    },
    {
      "type": "h2",
      "id": "co-przekazac-lakierni",
      "text": "Co przekazać lakierni przed zleceniem detali z PP?"
    },
    {
      "type": "p",
      "text": "Przygotowanie PP do lakierowania przebiega sprawniej, gdy zlecenie jest dobrze opisane od początku: krócej trwa dobór procesu i maleje ryzyko reklamacji. STANIAX deklaruje, że w razie braku informacji o tworzywie może wykonać próbę przyczepności na próbkach."
    },
    {
      "type": "table",
      "headers": [
        "Informacja",
        "Dlaczego jest ważna"
      ],
      "rows": [
        [
          "Gatunek i nazwa handlowa PP (homopolimer, kopolimer, TPO, PP/EPDM)",
          "Skład podłoża wpływa na dobór aktywacji i primera"
        ],
        [
          "Napełniacze i dodatki (talk, włókno szklane, slip agents, antystatyki)",
          "Dodatki migrują na powierzchnię i zmieniają przyczepność"
        ],
        [
          "Środek rozdzielający użyty przy wtrysku",
          "Silikon praktycznie uniemożliwia skuteczną aktywację"
        ],
        [
          "Rysunek z zaznaczeniem stref lakierowanych i maskowanych",
          "Pozwala zaplanować maskowanie i sposób zawieszenia"
        ],
        [
          "Wymagania eksploatacyjne (wilgoć, UV, chemikalia, temperatura)",
          "Decydują o systemie lakierniczym i zakresie badań"
        ],
        [
          "Wymagana norma i klasa przyczepności (ISO 2409 lub ASTM D3359)",
          "Eliminuje nieporozumienia przy odbiorze"
        ],
        [
          "Sposób montażu (zatrzaski, zgięcia, zawiasy filmowe)",
          "Określa wymaganą elastyczność powłoki"
        ],
        [
          "Wielkość serii i sposób pakowania",
          "Wpływa na wybór metody aktywacji i logistykę po lakierowaniu"
        ]
      ]
    },
    {
      "type": "p",
      "text": "Dobrym uzupełnieniem są zdjęcia lub próbki wzorcowe koloru i połysku. Przykłady wykonanych detali można obejrzeć w [galerii realizacji STANIAX](/gallery), a ogólne informacje o metodach aplikacji - na stronie o [technice natryskowej](/lakierowanie-natryskowe). Szczegółowe parametry dla PP, PP+EPDM i HDPE zebrano w [specyfikacji dla detali poliolefinowych](/rozwiazania/lakierowanie-polipropylenu-pp)."
    },
    {
      "type": "h2",
      "id": "podsumowanie",
      "text": "Podsumowanie: lakierowanie polipropylenu bez łuszczenia powłoki"
    },
    {
      "type": "p",
      "text": "Lakierowanie polipropylenu jest trudniejsze niż malowanie większości tworzyw, bo PP to niepolarna poliolefina o niskiej energii powierzchniowej, a do tego często zawiera dodatki i ślady środków rozdzielających. Problem z przyczepnością rozwiązuje się etapami: czyszczenie i jonizacja, aktywacja przez opalanie płomieniowe lub plazmę, a następnie dobrane do gatunku primery adhezyjne i elastyczny system lakierniczy."
    },
    {
      "type": "p",
      "text": "Każdy z tych etapów da się zmierzyć - tuszami testowymi przed natryskiem i siatką nacięć po utwardzeniu, także po starzeniu. Kluczowe jest również krótkie okno między aktywacją a natryskiem oraz pełna informacja o tworzywie przekazana przez zamawiającego."
    }
  ],
  "faqTitle": "Najczęściej zadawane pytania",
  "faq": [
    {
      "q": "Czy da się lakierować polipropylen bez aktywacji i primera?",
      "a": "Nie. Bez aktywacji ani primera adhezyjnego lakier położony na surowy PP może wyglądać dobrze, ale zwykle nie przechodzi testu taśmy. Trzeba więc wybrać opalanie lub plazmę, primer CPO na dokładnie umytym podłożu (w motoryzacji przez lata standardowa droga dla TPO) albo połączenie obu metod."
    },
    {
      "q": "Czy plazma zawsze pozwala zrezygnować z primera?",
      "a": "Nie zawsze. Badania na zderzakach z PP pokazały, że przy wysokiej energii powierzchniowej plazma może wystarczyć bez primera, ale zależy to od gatunku tworzywa, lakieru i wymagań testowych. Decyzję potwierdza się próbami na rzeczywistych detalach."
    },
    {
      "q": "Czym różni się opalanie od aktywacji plazmowej?",
      "a": "Oba procesy utleniają warstwę wierzchnią, ale opalanie wykorzystuje płomień gazowy, a plazma - zjonizowany gaz bez otwartego ognia. Opalanie jest prostsze i tańsze, plazma lepiej sprawdza się przy detalach wrażliwych na temperaturę i przy złożonych kształtach."
    },
    {
      "q": "Czy primery CPO są nadal stosowane?",
      "a": "Tak. Chlorowane poliolefiny pozostają jednym z podstawowych promotorów adhezji do PP i TPO. Równolegle rośnie udział primerów bezchlorowych i wodnych, stosowanych tam, gdzie ważne są ograniczenia emisji LZO lub wymagania dotyczące zawartości chloru."
    },
    {
      "q": "Ile wynosi energia powierzchniowa surowego PP?",
      "a": "Źródła techniczne podają dla nieaktywowanego polipropylenu wartości rzędu 29-31 mN/m. Dla porównania ABS ma ok. 38,5 mN/m, dlatego lakieruje się go znacznie łatwiej."
    },
    {
      "q": "Czy klasa 0 wg ISO 2409 to to samo co 5B?",
      "a": "W przybliżeniu tak - obie oznaczają najlepszy wynik testu siatki nacięć, ale w normach z odwrotną skalą (w ISO 2409 najlepsza jest klasa 0, w ASTM D3359 - 5B). Normy różnią się też procedurą, m.in. rozstawem nacięć i wymaganiami dla taśmy, a oficjalnej tabeli przeliczeniowej nie ma. Dlatego w zamówieniu zawsze warto wskazać normę."
    },
    {
      "q": "Czy można metalizować detale z polipropylenu?",
      "a": "Tak, pod warunkiem odpowiedniego przygotowania. STANIAX opisuje metalizację PP po aktywacji płomieniowej, gruntowaniu promotorem CPO i nałożeniu elastycznego lakieru podkładowego. Różnice między technikami nanoszenia metalu omawia artykuł o [naparowaniu i sputteringu](/news/powloka-pvd-sputtering-roznice)."
    },
    {
      "q": "Dlaczego lakier na PP odchodzi dopiero po kilku tygodniach?",
      "a": "Najczęściej winna jest słaba warstwa graniczna, migracja dodatków z tworzywa lub wilgoć wnikająca na granicę powłoki i podłoża. Świeża powłoka może przejść odbiór, a defekt ujawnia się po ekspozycji na warunki eksploatacji. Dlatego warto badać przyczepność także po starzeniu."
    },
    {
      "q": "Czy test tuszami wystarczy do odbioru detalu?",
      "a": "Nie. Tusze pokazują tylko, że powierzchnia została aktywowana przed natryskiem. O jakości gotowej powłoki decyduje badanie przyczepności po utwardzeniu, np. siatka nacięć z testem taśmy."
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
      "label": "J. DiGiacomo, S. Sabreen - Plastics Decorating (przygotowanie powierzchni tworzyw)",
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
      "label": "Przewodnik po metodach, przygotowaniu powierzchni i doborze powłok na tworzywach",
      "url": "/news/lakierowanie-tworzyw-sztucznych"
    },
    {
      "label": "Porównanie utwardzania promieniowaniem i lakierów dwuskładnikowych na detalach",
      "url": "/news/lakiery-uv-lakiery-2k-roznice-zastosowania"
    },
    {
      "label": "Naparowanie a sputtering - różnice w technikach PVD",
      "url": "/news/powloka-pvd-sputtering-roznice"
    }
  ],
  "closingCta": "Jeśli planujesz lakierować polipropylen w serii lub chcesz sprawdzić, czy Twój gatunek PP utrzyma powłokę, prześlij rysunek i próbki przez [formularz kontaktowy STANIAX](/#contact). Lakiernia dobierze przygotowanie powierzchni i system powłokowy do konkretnego detalu."
}

export default article
