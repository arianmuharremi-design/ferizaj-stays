/* Ferizaj Stays — apartment data, translations and page templates.
   Used by the server (to build pages Google can read) and by the browser (for the booking widget).
   Edit prices, photos and text here. */
(function (root) {

const MAPS_ON = true;                   // maps on the home page and apartment pages
const CARS_ON = false;                  // rent-a-car on the site (false = hidden for now; set true to bring it back)
const HOST_WHATSAPP = "38349947897";    // +383 49 947 897 — digits only, with country code
const DEPOSIT_PCT = 30;                 // % of the total paid after the host confirms; the rest on arrival
const CLEANING_FEE = 0;                 // € per stay (0 = no cleaning fee)

/* Amenity names in all three languages */
const A = {
  kitchen:   { en:"Fully equipped kitchen", sq:"Kuzhinë e pajisur plotësisht", de:"Voll ausgestattete Küche" },
  kitchenDw: { en:"Kitchen with dishwasher & oven", sq:"Kuzhinë me pjatalarëse dhe furrë", de:"Küche mit Geschirrspüler und Backofen" },
  wifi:      { en:"Fast Wi-Fi", sq:"Wi-Fi i shpejtë", de:"Schnelles WLAN" },
  work:      { en:"Dedicated workspace", sq:"Hapësirë pune", de:"Eigener Arbeitsplatz" },
  parking:   { en:"Free parking on premises", sq:"Parking falas në objekt", de:"Kostenloser Parkplatz vor Ort" },
  tvNetflix: { en:"55\" HDTV with Netflix", sq:"TV 55\" HD me Netflix", de:"55-Zoll-HD-TV mit Netflix" },
  tv:        { en:"TV", sq:"TV", de:"TV" },
  washerIn:  { en:"Washer in unit", sq:"Lavatriçe në apartament", de:"Waschmaschine in der Wohnung" },
  washer:    { en:"Washer", sq:"Lavatriçe", de:"Waschmaschine" },
  balcony:   { en:"Private balcony", sq:"Ballkon privat", de:"Privater Balkon" },
  heating:   { en:"Heating", sq:"Ngrohje", de:"Heizung" },
  mountain:  { en:"Mountain view", sq:"Pamje nga malet", de:"Bergblick" },
  smartTv:   { en:"Smart TV", sq:"Smart TV", de:"Smart-TV" },
  ac:        { en:"Air conditioning", sq:"Klimë", de:"Klimaanlage" },
  lift:      { en:"Lift", sq:"Ashensor", de:"Aufzug" },
  iron:      { en:"Iron", sq:"Hekur rrobash", de:"Bügeleisen" },
  hairdryer: { en:"Hair dryer", sq:"Tharëse flokësh", de:"Föhn" },
  crib:      { en:"Baby cot", sq:"Krevat bebeje", de:"Babybett" },
  coAlarm:   { en:"Carbon monoxide alarm", sq:"Alarm për monoksid karboni", de:"Kohlenmonoxidmelder" },
};

/* Questions guests ask (home page; also given to Google as FAQ data) */
// Guest reviews from Airbnb (5 stars). Names are never stored here; host names left out of the quotes.
const REVIEWS = [
  { apt: "centrum", when: "2026-04", from: { en:"USA", sq:"SHBA", de:"USA" },
    q: { en:"This place was honestly one of the cleanest spots I’ve ever stayed in — everything felt fresh, spotless, and really well taken care of. The space had such a cozy, homey vibe.",
         sq:"Sinqerisht, një nga vendet më të pastra ku kam qëndruar ndonjëherë – gjithçka dukej e freskët, pa asnjë njollë dhe shumë e mirëmbajtur. Hapësira kishte një atmosferë shumë të ngrohtë, si në shtëpi.",
         de:"Ehrlich gesagt eine der saubersten Unterkünfte, in denen ich je war – alles wirkte frisch, makellos und wirklich gut gepflegt. Die Wohnung hatte eine richtig gemütliche, wohnliche Atmosphäre." } },
  { apt: "panorama", when: "2026-09", from: { en:"Georgia", sq:"Gjeorgji", de:"Georgien" },
    q: { en:"Best house in Kosovo! Very clean, very good area, peaceful, cozy, comfortable — it’s even better than the pictures.",
         sq:"Shtëpia më e mirë në Kosovë! Shumë e pastër, zonë shumë e mirë, e qetë, e ngrohtë dhe komode – edhe më e mirë se në foto.",
         de:"Die beste Unterkunft im Kosovo! Sehr sauber, sehr gute Gegend, ruhig, gemütlich, bequem – sogar besser als auf den Fotos." } },
  { apt: "centrum", when: "2022-07", from: null,
    q: { en:"The apartment was incredible, far better than the four-star hotel we stayed in the following night. Great value for money.",
         sq:"Apartamenti ishte i jashtëzakonshëm, shumë më i mirë se hoteli me katër yje ku fjetëm natën tjetër. Vlerë e shkëlqyer për çmimin.",
         de:"Die Wohnung war unglaublich, weit besser als das Vier-Sterne-Hotel, in dem wir die Nacht darauf übernachtet haben. Sehr gutes Preis-Leistungs-Verhältnis." } },
  { apt: "panorama", when: "2026-07", from: null,
    q: { en:"It really exceeded our expectations. We felt right at home, and so did the whole family. Everything was sparkling clean — we enjoyed it so much that we extended our stay.",
         sq:"Vërtet i tejkaloi pritjet tona. U ndjemë si në shtëpi, e gjithë familja. Gjithçka ishte e pastër si drita – na pëlqeu aq shumë sa e zgjatëm qëndrimin.",
         de:"Hat unsere Erwartungen wirklich übertroffen. Wir und die ganze Familie haben uns wie zu Hause gefühlt. Alles war blitzsauber – es hat uns so gut gefallen, dass wir verlängert haben." } },
  { apt: "mountain-view", when: "2024-09", from: null,
    q: { en:"The place was spotless, with an impressive level of cleanliness that made me feel immediately at home. The location could not have been better. I will come back for sure.",
         sq:"Vendi ishte pa asnjë njollë, me një pastërti mbresëlënëse që më bëri të ndihem menjëherë si në shtëpi. Vendndodhja nuk mund të ishte më e mirë. Do të kthehem patjetër.",
         de:"Die Wohnung war makellos, so beeindruckend sauber, dass ich mich sofort wie zu Hause gefühlt habe. Die Lage hätte nicht besser sein können. Ich komme ganz sicher wieder." } },
  { apt: "mountain-view", when: "2024-04", from: { en:"Turkey", sq:"Turqi", de:"Türkei" },
    q: { en:"It’s definitely worth staying, even just for the view! The house was spotless and had all the amenities.",
         sq:"Ia vlen patjetër të qëndrosh, qoftë edhe vetëm për pamjen! Shtëpia ishte e pastër si drita dhe kishte gjithçka që nevojitet.",
         de:"Ein Aufenthalt lohnt sich auf jeden Fall, allein schon wegen der Aussicht! Die Wohnung war makellos und hatte alles, was man braucht." } },
  { apt: "centrum", when: "2026-06", from: { en:"Switzerland", sq:"Zvicër", de:"Schweiz" },
    q: { en:"The place was very clean, exactly as in the pictures, and perfectly located. We felt completely comfortable and will definitely come back the next time we travel to Ferizaj.",
         sq:"Vendi ishte shumë i pastër, saktësisht si në foto, dhe me vendndodhje perfekte. U ndjemë plotësisht rehat dhe do të kthehemi patjetër herën tjetër që vijmë në Ferizaj.",
         de:"Die Wohnung war sehr sauber, genau wie auf den Bildern, und perfekt gelegen. Wir haben uns rundum wohlgefühlt und kommen beim nächsten Besuch in Ferizaj bestimmt wieder." } },
  { apt: "mountain-view", when: "2024-09", from: { en:"Switzerland", sq:"Zvicër", de:"Schweiz" },
    q: { en:"It was a very clean and nice place to stay. I felt very comfortable. Check-in and check-out times were flexible. Happy to come back!",
         sq:"Ishte një vend shumë i pastër dhe i bukur për të qëndruar. U ndjeva shumë rehat. Oraret e hyrjes dhe daljes ishin fleksibile. Me kënaqësi do të kthehem!",
         de:"Eine sehr saubere und schöne Unterkunft. Ich habe mich sehr wohlgefühlt. Die Check-in- und Check-out-Zeiten waren flexibel. Gerne wieder!" } },
  { apt: "centrum", when: "2026-05", from: null,
    q: { en:"The location is central — the Old Town and The Village, with shops, cafés and very good restaurants, are only a few minutes away on foot. We felt very comfortable from minute one.",
         sq:"Vendndodhja është qendrore – qyteti i vjetër dhe The Village, me dyqane, kafene dhe restorante shumë të mira, janë vetëm disa minuta në këmbë. U ndjemë shumë rehat që nga minuta e parë.",
         de:"Die Lage ist zentral – die Altstadt und The Village mit Geschäften, Cafés und sehr guten Restaurants sind nur wenige Gehminuten entfernt. Wir haben uns von der ersten Minute an sehr wohlgefühlt." } },
];

const FAQ = [
  { q: { en:"Where in Ferizaj are the apartments?", sq:"Ku ndodhen apartamentet në Ferizaj?", de:"Wo in Ferizaj liegen die Wohnungen?" },
    a: { en:"Centrum is in the city centre, a few minutes' walk from the square and The Village shopping centre. Panorama is about a 7-minute walk (500 m) from The Village. Mountain View is about 15 minutes on foot (3 minutes by car) from the centre.",
         sq:"Centrum është në qendër të qytetit, disa minuta në këmbë nga sheshi dhe qendra tregtare The Village. Panorama është rreth 7 minuta në këmbë (500 m) nga The Village. Mountain View është rreth 15 minuta në këmbë (3 minuta me makinë) nga qendra.",
         de:"Centrum liegt im Stadtzentrum, wenige Gehminuten vom Platz und dem Einkaufszentrum The Village. Panorama ist etwa 7 Gehminuten (500 m) von The Village entfernt. Mountain View liegt ca. 15 Gehminuten (3 Minuten mit dem Auto) vom Zentrum." } },
  { q: { en:"How do I book, and how do I pay?", sq:"Si rezervoj dhe si paguaj?", de:"Wie buche und bezahle ich?" },
    a: { en:"Choose your dates and send a request — you pay nothing yet. We confirm within the hour. Then you pay a 30% deposit by bank transfer or Western Union; the rest is paid on arrival, in cash or by transfer.",
         sq:"Zgjidhni datat dhe dërgoni kërkesën – nuk paguani asgjë ende. Ne konfirmojmë brenda orës. Pastaj paguani 30% kapar me transfer bankar ose Western Union; pjesa tjetër paguhet në mbërritje, me para në dorë ose me transfer.",
         de:"Wählen Sie Ihre Daten und senden Sie eine Anfrage – Sie zahlen noch nichts. Wir bestätigen innerhalb einer Stunde. Danach zahlen Sie 30 % an, per Banküberweisung oder Western Union; den Rest bei Ankunft, bar oder per Überweisung." } },
  { q: { en:"Why is it cheaper than on Airbnb?", sq:"Pse është më lirë se në Airbnb?", de:"Warum ist es günstiger als bei Airbnb?" },
    a: { en:"When you book directly there are no platform fees — Airbnb adds up to about 20% on top of the nightly price. Stays of 7 nights or more get 10% off, and 28 nights or more get 20% off.",
         sq:"Kur rezervoni direkt nuk ka tarifa platforme – Airbnb shton deri në rreth 20% mbi çmimin për natë. Për 7 netë e më shumë keni 10% zbritje, për 28 netë e më shumë 20%.",
         de:"Bei einer Direktbuchung fallen keine Plattformgebühren an – Airbnb schlägt bis zu etwa 20 % auf den Übernachtungspreis auf. Ab 7 Nächten gibt es 10 % Rabatt, ab 28 Nächten 20 %." } },
  { q: { en:"What are the check-in and check-out times?", sq:"Në çfarë ore është hyrja dhe dalja?", de:"Wann sind Check-in und Check-out?" },
    a: { en:"Check-in is from 15:00 and check-out is by 11:00. We meet you in person when you arrive.",
         sq:"Hyrja është nga ora 15:00 dhe dalja deri në ora 11:00. Ju presim personalisht kur mbërrini.",
         de:"Check-in ab 15:00, Check-out bis 11:00. Wir empfangen Sie persönlich bei der Ankunft." } },
  { q: { en:"Is there parking?", sq:"A ka parking?", de:"Gibt es Parkplätze?" },
    a: { en:"Yes, parking is free at all three apartments: a reserved space in the building's garage at Centrum, and in front of the building at Panorama and Mountain View.",
         sq:"Po, parkimi është falas te të tri apartamentet: vend i rezervuar në garazhin e ndërtesës te Centrum, dhe para ndërtesës te Panorama dhe Mountain View.",
         de:"Ja, Parken ist bei allen drei Wohnungen kostenlos: ein reservierter Platz in der Tiefgarage bei Centrum, vor dem Gebäude bei Panorama und Mountain View." } },
  { cars: true, q: { en:"Can you pick me up at Prishtina Airport, or rent me a car?", sq:"A mund të më merrni në aeroportin e Prishtinës ose të më jepni makinë me qira?", de:"Können Sie mich am Flughafen Prishtina abholen oder mir ein Auto vermieten?" },
    a: { en:"Yes. We rent automatic VW Golf 6 and Golf 7 cars and a family van for 8–9 people. Pick-up in Ferizaj is free; we can also meet you at Prishtina Airport for a fee — just ask.",
         sq:"Po. Japim me qira VW Golf 6 dhe Golf 7 automatike dhe një furgon familjar për 8–9 persona. Marrja në Ferizaj është falas; mund t'ju presim edhe në aeroportin e Prishtinës me pagesë – vetëm na pyetni.",
         de:"Ja. Wir vermieten automatische VW Golf 6 und Golf 7 sowie einen Familienvan für 8–9 Personen. Die Übergabe in Ferizaj ist kostenlos; gegen Aufpreis treffen wir Sie auch am Flughafen Prishtina – fragen Sie einfach." } },
  { q: { en:"What is the cancellation policy?", sq:"Cila është politika e anulimit?", de:"Wie sind die Stornobedingungen?" },
    a: { en:"Full refund of the deposit up to 30 days before check-in, 50% between 30 and 7 days before, and no refund in the last 7 days.",
         sq:"Kapari kthehet plotësisht deri 30 ditë para hyrjes, 50% nga 30 deri 7 ditë para, dhe pa kthim në 7 ditët e fundit.",
         de:"Volle Rückerstattung der Anzahlung bis 30 Tage vor Anreise, 50 % zwischen 30 und 7 Tagen vorher, danach keine Rückerstattung." } },
];

/* Photo tour: rooms and their details, as on the Airbnb listings */
const ROOM_T = {
  "Living room":       { sq:"Dhoma e ndenjes", de:"Wohnzimmer" },
  "Full kitchen":      { sq:"Kuzhinë e plotë", de:"Voll ausgestattete Küche" },
  "Dining area":       { sq:"Hapësira e ngrënies", de:"Essbereich" },
  "Bedroom":           { sq:"Dhoma e gjumit", de:"Schlafzimmer" },
  "Bedroom 1":         { sq:"Dhoma e gjumit 1", de:"Schlafzimmer 1" },
  "Bedroom 2":         { sq:"Dhoma e gjumit 2", de:"Schlafzimmer 2" },
  "Full bathroom":     { sq:"Banjo e plotë", de:"Badezimmer" },
  "Workspace":         { sq:"Hapësirë pune", de:"Arbeitsplatz" },
  "Patio":             { sq:"Tarracë", de:"Terrasse" },
  "Backyard":          { sq:"Oborr", de:"Garten" },
  "Balcony":           { sq:"Ballkon", de:"Balkon" },
  "Exterior":          { sq:"Pamja e jashtme", de:"Außenansicht" },
  "Additional photos": { sq:"Foto të tjera", de:"Weitere Fotos" },
  // room details
  "Double bed":        { sq:"Shtrat dopio", de:"Doppelbett" },
  "Queen bed":         { sq:"Shtrat i madh (queen)", de:"Queen-Size-Bett" },
  "Sofa bed":          { sq:"Divan-shtrat", de:"Schlafsofa" },
  "2 single beds":     { sq:"2 shtretër teke", de:"2 Einzelbetten" },
  "Bed linens":        { sq:"Çarçafë", de:"Bettwäsche" },
  "Clothing storage":  { sq:"Hapësirë për rroba", de:"Kleiderschrank" },
  "Hangers":           { sq:"Varëse", de:"Kleiderbügel" },
  "Heating":           { sq:"Ngrohje", de:"Heizung" },
  "Iron":              { sq:"Hekur rrobash", de:"Bügeleisen" },
  "Cooking basics":    { sq:"Bazat e gatimit", de:"Grundausstattung zum Kochen" },
  "Dishes and silverware": { sq:"Pjata dhe takëm", de:"Geschirr und Besteck" },
  "Dishwasher":        { sq:"Pjatalarëse", de:"Geschirrspüler" },
  "Freezer":           { sq:"Ngrirës", de:"Gefrierfach" },
  "Hot water kettle":  { sq:"Ketël uji", de:"Wasserkocher" },
  "Refrigerator":      { sq:"Frigorifer", de:"Kühlschrank" },
  "Stove":             { sq:"Sobë gatimi", de:"Herd" },
  "Bidet":             { sq:"Bide", de:"Bidet" },
  "Hair dryer":        { sq:"Tharëse flokësh", de:"Haartrockner" },
  "Hot water":         { sq:"Ujë i ngrohtë", de:"Warmwasser" },
};
// tour(slug, cover, [[room, [details], [photo numbers]], ...]) -> { photos, rooms }
// photos: the cover photo first, then room by room; rooms keep Airbnb's order
const photoUrl = (slug, n) => `/photos/${slug}/${String(n).padStart(2, "0")}.jpg`;
const tour = (slug, cover, rooms) => ({
  photos: [cover, ...rooms.flatMap(r => r[2]).filter(n => n !== cover)].map(n => photoUrl(slug, n)),
  rooms: rooms.map(([name, items, nums]) => ({ name, items, photos: nums.map(n => photoUrl(slug, n)) })),
});

const localPhotos = (slug, n) => Array.from({ length: n }, (_, i) => `/photos/${slug}/${String(i + 1).padStart(2, "0")}.jpg`);
// small (800px) copy of our own photos; Airbnb-hosted photos have no small copy
const small = u => u.startsWith("/photos/") ? u.replace(/.jpg$/, "-sm.jpg") : u;

const PROPERTIES = [
  {
    id: "centre-one-bedroom",   // internal id (calendar links, bookings) — don't change
    slug: "centrum",
    building: { name: "Arch Point", floor: 4, floors: 12, year: 2020, lifts: 2, bigLifts: true, parking: "garage", stepFree: true, ac: "living" },
    lat: 42.371094, lng: 21.153847,   // map position (from Google Maps)
    name: "Centrum",
    subtitle: { en:"one-bedroom in the heart of Ferizaj", sq:"apartament me një dhomë gjumi në zemër të Ferizajt", de:"Wohnung mit Schlafzimmer im Herzen von Ferizaj" },
    guests: 3, bedrooms: 1, beds: 2, baths: 1,
    price: 35,  // € per night
    rating: 4.88, reviews: 78, guestFavorite: true,
    airbnb: "https://www.airbnb.com/rooms/555045357724911595",
    // same photos as on Airbnb, room by room (resized copies in /photos/arch-point); 1 = main photo
    ...tour("arch-point", 1, [
      ["Living room", [], [19, 7, 18, 1, 20, 21, 4]],
      ["Full kitchen", [], [22, 9, 2]],
      ["Dining area", [], [8, 6]],
      ["Bedroom", ["Double bed", "Sofa bed"], [12, 23, 11]],
      ["Full bathroom", [], [24, 15, 25]],
      ["Workspace", [], [26]],
      ["Patio", [], [5]],
    ]),
    description: {
      en: ["A recently renovated one-bedroom apartment right in the city centre, just a few minutes' walk from the city square and the Village shopping centre, on a quiet street.",
           "A spacious living room opens onto a fully equipped modern kitchen, with a dining and work area. The bedroom has a large double bed, the living room a sofa bed, and the bathroom a walk-in shower. Heating and fast Wi-Fi throughout."],
      sq: ["Apartament me një dhomë gjumi, i rinovuar së fundmi, në qendër të qytetit, në një rrugë të qetë vetëm pak minuta në këmbë nga sheshi dhe qendra tregtare Village.",
           "Dhoma e madhe e ndenjes lidhet me një kuzhinë moderne plotësisht të pajisur, me hapësirë për ngrënie dhe punë. Dhoma e gjumit ka një shtrat të madh dopio, dhoma e ndenjes një divan-shtrat, ndërsa banjoja ka kabinë dushi. Ngrohje dhe Wi-Fi i shpejtë në të gjithë apartamentin."],
      de: ["Frisch renovierte Wohnung mit einem Schlafzimmer mitten im Stadtzentrum – in einer ruhigen Straße, nur wenige Gehminuten vom Stadtplatz und dem Einkaufszentrum Village entfernt.",
           "Das geräumige Wohnzimmer geht in eine voll ausgestattete moderne Küche mit Ess- und Arbeitsbereich über. Im Schlafzimmer steht ein großes Doppelbett, im Wohnzimmer ein Schlafsofa; das Bad hat eine Duschkabine. Heizung und schnelles WLAN in der ganzen Wohnung."],
    },
    sleeping: [
      { en:"Bedroom: 1 double bed", sq:"Dhoma e gjumit: 1 shtrat dopio", de:"Schlafzimmer: 1 Doppelbett" },
      { en:"Living room: 1 sofa bed", sq:"Dhoma e ndenjes: 1 divan-shtrat", de:"Wohnzimmer: 1 Schlafsofa" },
    ],
    amenities: ["kitchen","wifi","work","parking","tvNetflix","washerIn","balcony","heating"],
    missing: ["coAlarm"],
    scores: { clean:4.9, accuracy:4.9, checkin:5.0, comm:5.0, location:5.0, value:4.9 },
    booked: []   // extra manual blocks; taken dates normally come from the server
  },
  {
    id: "cozy-two-bedroom",
    slug: "panorama",
    building: { name: "Intercon", floor: 12, floors: 14, lifts: 2, parking: "front", ac: "yes", cot: true },
    whereText: { en:"Residential area on the west side of Ferizaj: about a 7-minute walk (500 m) to The Village Shopping & Fun; the city centre is about 15 minutes on foot or 3 minutes by car.", sq:"Zonë banimi në pjesën perëndimore të Ferizajt: rreth 7 minuta në këmbë (500 m) deri te The Village Shopping & Fun; qendra e qytetit rreth 15 minuta në këmbë ose 3 minuta me makinë.", de:"Wohngebiet im Westen von Ferizaj: ca. 7 Gehminuten (500 m) bis zum The Village Shopping & Fun; ins Stadtzentrum ca. 15 Minuten zu Fuß oder 3 Minuten mit dem Auto." },
    lat: 42.371465, lng: 21.139560,   // map position (from Google Maps)
    name: "Panorama",
    subtitle: { en:"sunny 2-bedroom flat with city view", sq:"apartament me diell me dy dhoma gjumi dhe pamje nga qyteti", de:"sonnige Wohnung mit zwei Schlafzimmern und Stadtblick" },
    guests: 5, bedrooms: 2, beds: 4, baths: 1,
    minNights: 3,   // minimum stay (as on Airbnb)
    price: 40,  // € per night
    rating: 4.8, reviews: 5,
    airbnb: "https://www.airbnb.com/rooms/1677017208208577053",
    // same photos as on Airbnb, room by room (resized copies in /photos/intercon); 20 = main photo
    ...tour("intercon", 20, [
      ["Living room", ["Sofa bed"], [20, 23, 8, 21, 22, 24, 1]],
      ["Dining area", [], [25, 10, 31]],
      ["Bedroom 1", ["Queen bed"], [12, 26, 13, 3]],
      ["Bedroom 2", ["2 single beds", "Bed linens", "Clothing storage", "Hangers", "Heating", "Iron"], [15, 27, 4, 14]],
      ["Full bathroom", [], [28, 29]],
      ["Balcony", [], [5]],
      ["Exterior", [], [19]],
      ["Additional photos", [], [30]],
    ]),
    description: {
      en: ["A bright, modern two-bedroom apartment on the 12th floor with a private balcony and city view — air conditioning, heating, fast Wi-Fi and free parking. About a 7-minute walk (500 m) to The Village Shopping & Fun. Ideal for families, friends, visits home and business trips.",
           "The living room has an L-shaped sofa bed, an armchair, a smart TV and the door to the balcony. The kitchen has a fridge-freezer, oven, hob, kettle, cookware and a round dining table for four. Bedroom 1 has a queen bed, a large wardrobe and a vanity with mirror; bedroom 2 has two single beds with bedside lamps and a wardrobe.",
           "The bathroom has a walk-in rain shower, hair dryer and towels. On the balcony: a small table and two chairs. Also: washing machine and iron. The whole apartment and balcony are yours alone."],
      sq: ["Apartament i ndritshëm dhe modern me dy dhoma gjumi në katin e 12-të, me ballkon privat dhe pamje nga qyteti – klimë, ngrohje, Wi-Fi i shpejtë dhe parking falas. Rreth 7 minuta në këmbë (500 m) deri te The Village Shopping & Fun. Ideal për familje, shoqëri, vizita në vendlindje dhe udhëtime pune.",
           "Dhoma e ndenjes ka një divan-shtrat në formë L, një kolltuk, Smart TV dhe derën për në ballkon. Kuzhina ka frigorifer me ngrirës, furrë, pllakë gatimi, ibrik, enë gatimi dhe tavolinë të rrumbullakët për katër persona. Dhoma 1 ka shtrat të madh (queen), gardërobë të madhe dhe tavolinë me pasqyrë; dhoma 2 ka dy shtretër teke me llamba anash dhe gardërobë.",
           "Banjoja ka dush me shi, tharëse flokësh dhe peshqirë. Në ballkon: një tavolinë e vogël dhe dy karrige. Gjithashtu: lavatriçe dhe hekur rrobash. I gjithë apartamenti dhe ballkoni janë vetëm për ju."],
      de: ["Helle, moderne Wohnung mit zwei Schlafzimmern im 12. Stock mit privatem Balkon und Stadtblick – Klimaanlage, Heizung, schnelles WLAN und kostenloses Parken. Ca. 7 Gehminuten (500 m) bis zum The Village Shopping & Fun. Ideal für Familien, Freunde, Heimatbesuche und Geschäftsreisen.",
           "Im Wohnzimmer gibt es ein L-förmiges Schlafsofa, einen Sessel, einen Smart-TV und den Zugang zum Balkon. Die Küche hat Kühl-Gefrier-Kombination, Backofen, Kochfeld, Wasserkocher, Kochgeschirr und einen runden Esstisch für vier. Schlafzimmer 1 hat ein Queen-Size-Bett, einen großen Kleiderschrank und einen Schminktisch mit Spiegel; Schlafzimmer 2 hat zwei Einzelbetten mit Nachttischlampen und einen Kleiderschrank.",
           "Das Bad hat eine begehbare Regendusche, Föhn und Handtücher. Auf dem Balkon: ein kleiner Tisch und zwei Stühle. Außerdem: Waschmaschine und Bügeleisen. Die ganze Wohnung und der Balkon gehören Ihnen allein."],
    },
    sleeping: [
      { en:"Bedroom 1: 1 queen bed", sq:"Dhoma 1: 1 shtrat i madh (queen)", de:"Schlafzimmer 1: 1 Queen-Size-Bett" },
      { en:"Bedroom 2: 2 single beds", sq:"Dhoma 2: 2 shtretër teke", de:"Schlafzimmer 2: 2 Einzelbetten" },
      { en:"Living room: 1 sofa bed (L-shaped)", sq:"Dhoma e ndenjes: 1 divan-shtrat (në formë L)", de:"Wohnzimmer: 1 Schlafsofa (L-förmig)" },
    ],
    amenities: ["kitchen","wifi","work","parking","smartTv","ac","heating","balcony","lift","washer","iron","hairdryer","crib"],
    // rules on top of the house rules every apartment has
    rulesExtra: [
      { icon:"🌙", en:"Minimum stay: 3 nights", sq:"Qëndrim minimal: 3 netë", de:"Mindestaufenthalt: 3 Nächte" },
      { icon:"🚫", en:"No parties or events", sq:"Nuk lejohen festa apo evente", de:"Keine Partys oder Veranstaltungen" },
      { icon:"🤫", en:"Quiet hours 23:00–07:00", sq:"Orët e qetësisë 23:00–07:00", de:"Ruhezeiten 23:00–07:00" },
      { icon:"🏗️", en:"New buildings are going up nearby, so some daytime construction noise is possible.", sq:"Afër po ndërtohen objekte të reja, ndaj gjatë ditës mund të ketë zhurmë ndërtimi.", de:"In der Nähe wird neu gebaut, tagsüber ist daher etwas Baulärm möglich." },
    ],
    missing: ["coAlarm"],
    scores: { clean:5.0, accuracy:4.8, checkin:4.8, comm:5.0, location:4.8, value:4.6 },
    booked: []
  },
  {
    id: "modern-one-bedroom",
    slug: "mountain-view",
    building: { name: "Dream Palace", floor: 3, floors: 13, lifts: 2, parking: "front", ac: "yes" },
    whereText: { en:"Quiet residential area on the west side of Ferizaj, about a 15-minute walk (3 minutes by car) to the city centre and The Village shopping centre.", sq:"Zonë e qetë banimi në pjesën perëndimore të Ferizajt, rreth 15 minuta në këmbë (3 minuta me makinë) deri në qendër të qytetit dhe në qendrën tregtare Village.", de:"Ruhiges Wohngebiet im Westen von Ferizaj, ca. 15 Gehminuten (3 Minuten mit dem Auto) bis zum Stadtzentrum und zum Einkaufszentrum Village." },
    lat: 42.370497, lng: 21.137826,   // map position (from Google Maps)
    name: "Mountain View",
    subtitle: { en:"modern 1-bedroom with balcony", sq:"apartament modern me një dhomë gjumi dhe ballkon", de:"moderne Wohnung mit Schlafzimmer und Balkon" },
    guests: 3, bedrooms: 1, beds: 2, baths: 1,
    price: 36,  // € per night
    rating: 4.84, reviews: 25,
    airbnb: "https://www.airbnb.com/rooms/955832812626776693",
    // same photos as on Airbnb, room by room (resized copies in /photos/dream-palace); 6 = main photo
    ...tour("dream-palace", 6, [
      ["Living room", ["Queen bed", "Sofa bed"], [1, 2, 3, 4, 5, 6, 7, 8, 9]],
      ["Full kitchen", ["Cooking basics", "Dishes and silverware", "Dishwasher", "Freezer", "Hot water kettle", "Refrigerator", "Stove"], [10]],
      ["Bedroom", [], [11, 12, 13, 14]],
      ["Full bathroom", ["Bidet", "Hair dryer", "Heating", "Hot water"], [15]],
      ["Backyard", [], [16, 17]],
      ["Balcony", [], [18, 19]],
      ["Exterior", [], [20]],
    ]),
    description: {
      en: ["A contemporary apartment for solo travellers, couples or a small family who want to explore Ferizaj like locals — about a 15-minute walk (3 minutes by car) to the centre.",
           "Open-plan living, dining and kitchen with a dishwasher and oven, a sofa and flat-screen TV, and a private balcony with mountain views. No smoking inside (ashtray provided on the balcony)."],
      sq: ["Apartament bashkëkohor për udhëtarë të vetëm, çifte ose familje të vogla që duan ta njohin Ferizajin si vendasit – rreth 15 minuta në këmbë (3 minuta me makinë) deri në qendër.",
           "Hapësirë e hapur ndenjeje, ngrënieje dhe kuzhine me pjatalarëse dhe furrë, divan dhe TV, si dhe ballkon privat me pamje nga malet. Ndalohet duhani brenda (tavëll në ballkon)."],
      de: ["Zeitgemäße Wohnung für Alleinreisende, Paare oder kleine Familien, die Ferizaj wie Einheimische erleben möchten – ca. 15 Gehminuten (3 Minuten mit dem Auto) ins Zentrum.",
           "Offener Wohn-, Ess- und Küchenbereich mit Geschirrspüler und Backofen, Sofa und Flachbildfernseher sowie ein privater Balkon mit Bergblick. Rauchen nur auf dem Balkon (Aschenbecher vorhanden)."],
    },
    sleeping: [
      { en:"Living area: 1 queen bed, 1 sofa bed", sq:"Hapësira e ndenjes: 1 shtrat i madh (queen), 1 divan-shtrat", de:"Wohnbereich: 1 Queen-Size-Bett, 1 Schlafsofa" },
    ],
    amenities: ["mountain","kitchenDw","wifi","work","parking","balcony"],
    missing: ["coAlarm"],
    scores: { clean:4.7, accuracy:4.8, checkin:4.8, comm:5.0, location:4.6, value:4.8 },
    booked: []
  },
];

/* ===== Translations ===== */
const T = {
  en: {
    avMin:n => `Min. ${n} nights`, minNote:n => `minimum stay ${n} nights`, errMin:n => `The minimum stay for this apartment is ${n} nights.`,
    bTitle:"The building", bName: n => `In the ${n} building`, rTitle:"House rules",
    bFloor:(f, of, y) => `${(n => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ({1:"st",2:"nd",3:"rd"}[n % 10] || "th")))(f)} floor of ${of}${y ? ` · modern building from ${y}` : ""}`,
    bLifts:(n, big) => `${n} lifts${big ? ", room for prams and large suitcases" : ""}`,
    bGarage:"Free parking in the basement garage, reserved for guests", bFront:"Free parking in front of the building",
    bStepFree:"No steps at the entrance or inside", bAcLiving:"Air conditioning in the living room (also heats in winter)", bAc:"Air conditioning",
    rules:["Personal welcome: we meet you on arrival", "Check-in from 15:00 · check-out by 11:00", "Smoking on the balcony only", "No pets", "No baby cot or high chair available"], cotYes:"Baby cot available on request",
    tag:(f, garage) => `${(n => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ({1:"st",2:"nd",3:"rd"}[n % 10] || "th")))(f)} floor · lift · ${garage ? "free garage parking" : "free parking"}`,
    navGuide:"Things to do", guideTeaser:"Things to do in Ferizaj & around", guideTeaserText:"Mosque and church side by side, the Kaçanik Gorge, Brezovica, Prizren and more — our tips for your stay.", guideBtn:"See our tips", mapBtn:"Map", backHome:"← Apartments", guideCta:"Find your apartment",
    payTitle:"Payment & cancellation", payList:["No payment when you send a request.", "After we confirm, you pay a 30% deposit by bank transfer or Western Union — we send the details on WhatsApp.", "The rest (70%) is paid on arrival, in cash or by transfer.", "Cancellation (firm): full refund of the deposit up to 30 days before check-in, 50% between 30 and 7 days before, no refund in the last 7 days."],
    allPhotos:"Show all photos", close:"Close", photoTour:"Photo tour", photosN:"photos",
    mapTitle:"Where the apartments are", approxLoc:"Check-in details are sent after booking.", gmaps:"Open in Google Maps", mapLink:"View apartment",
    intro:"Three calm, carefully kept apartments close to the centre of Ferizaj — booked directly with your host, without platform fees.", seeApts:"See the apartments", viewApt:"View & book", ctaBtn:"Book your stay", where2:"Ferizaj · Kosovo",
    faqTitle:"Questions & answers", revTitle:"What guests say", revSub:"5-star reviews from our Airbnb guests", revGuest:"Airbnb guest", revNote:"Guest names hidden for privacy · reviews translated where needed", months:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], whyTitle:"Why book direct", why1t:"No booking fees", why1:"You pay the nightly price — Airbnb adds up to ~20% on top.",
    why2t:"Superhost, 4.87 ★", why2:"Five years of hosting and more than 100 happy guests.",
    why3t:"Reply within the hour", why3:"Write to us on WhatsApp in English, German or Albanian.",
    why4t:"Car on request", why4:"Golf or family van, with pick-up at Prishtina Airport.",
    ctaTitle:"Your stay in Ferizaj starts here", ctaText:"Pick your dates, send a request — we confirm within the hour.",
    footAbout:"Three apartments in Ferizaj, Kosovo — booked directly with your host.", footStay:"Stay", footHelp:"Contact",
    pageTitle: "Ferizaj Stays · Apartments in Ferizaj, Kosovo",
    metaDesc: "Book apartments in the heart of Ferizaj, Kosovo directly with a Superhost. No platform fees, reply within an hour.",
    aptTitle: (name, sub) => `${name} – ${sub} | Ferizaj Stays`,
    navStays:"Apartments", navAbout:"About", navContact:"Contact",
    heroTitle:"Your home in the heart of Ferizaj",
    heroText:"Three apartments run by a Superhost with 5 years of hosting. Book directly with us and skip the platform fees.",
    badgeRating:"★ 4.87 from 108 reviews", badgeReply:"Replies within an hour",
    ourApts:"Our apartments", aboutTitle:"Your hosts in Ferizaj", aboutEyebrow:"Superhost team",
    aboutP1:"We're a small local team who've welcomed guests to Ferizaj for five years. All three apartments are on quiet streets: Centrum a few minutes' walk from the city square and The Village, Panorama and Mountain View about 15 minutes' walk away.",
    aboutP2:"Booking here works just like on the big platforms: pick your dates, send a request, and we'll confirm within the hour.",
    fact1:"5 yrs", fact1t:"hosting", fact2t:"response rate", fact3:"4.87", fact3t:"guest rating", fact4:"5–15 min", fact4t:"walk to centre",
    phone:"WhatsApp / phone", back:"← All apartments", photo:"photo",
    type:"Entire apartment", hostedBy:"hosted by a Superhost", reviews:"reviews", guestFav:"Guest favourite",
    sleep:"Where you'll sleep", offers:"What this place offers", where:"Where you'll be",
    whereText:"Quiet neighbourhood, about a 5-minute walk to the city centre and the Village shopping centre.",
    perNight:"/ night", checkin:"Check-in", checkout:"Checkout", addDate:"Add date", guestsLbl:"Guests", max:"Max",
    selectDates:"Select dates", requestBook:"Request to book",
    fName:"Full name", fPhone:"Phone / WhatsApp", fEmail:"Email", fMsg:"Arrival time, questions… (optional)",
    send:"Send booking request", sending:"Sending…", fine:"Nothing to pay now. After we confirm, you pay a 30% deposit; the rest on arrival.", deposit:"Deposit after confirmation", onArrival:"On arrival",
    pickIn:"Choose your check-in date", pickOut:"Choose your checkout date", taken:"crossed-out dates are taken",
    cleaning:"Cleaning fee", service:"Service fee", total:"Total",
    errMissing:"Please add your name and a phone number or email.",
    errTaken:"Sorry, those dates were just booked. Please choose other dates.",
    errGeneric:"Something went wrong. Please try again or message us on WhatsApp.",
    errNetwork:"Couldn't reach the server. Please try again or message us on WhatsApp.",
    sentTitle:"Request sent", sentText:"We'll confirm your booking within the hour. Want a faster reply?", waBtn:"Message on WhatsApp",
    waMsg:(p,d,tot,n,ph,em,m) => `Hi, I'd like to book "${p}"\n${d}\nTotal: €${tot}\nName: ${n}\nPhone: ${ph||"-"}\nEmail: ${em||"-"}\n${m}`,
    scores:{ clean:"Cleanliness", accuracy:"Accuracy", checkin:"Check-in", comm:"Communication", location:"Location", value:"Value" },
    n:{ night:["night","nights"], guest:["guest","guests"], bedroom:["bedroom","bedrooms"], bed:["bed","beds"], bath:["bath","baths"] },
  },
  sq: {
    avMin:n => `Min. ${n} netë`, minNote:n => `qëndrim minimal ${n} netë`, errMin:n => `Qëndrimi minimal për këtë apartament është ${n} netë.`,
    bTitle:"Ndërtesa", bName: n => `Në ndërtesën ${n}`, rTitle:"Rregullat e shtëpisë",
    bFloor:(f, of, y) => `Kati ${f} nga ${of}${y ? ` · ndërtesë moderne e vitit ${y}` : ""}`,
    bLifts:(n, big) => `${n} ashensorë${big ? ", me vend për karroca fëmijësh dhe valixhe të mëdha" : ""}`,
    bGarage:"Parking falas në garazhin nëntokësor, i rezervuar për mysafirët", bFront:"Parking falas para ndërtesës",
    bStepFree:"Pa shkallë në hyrje apo brenda", bAcLiving:"Klimë në dhomën e ndenjes (ngroh edhe në dimër)", bAc:"Klimë",
    rules:["Pritje personale: ju presim kur mbërrini", "Hyrja nga ora 15:00 · dalja deri në ora 11:00", "Duhani lejohet vetëm në ballkon", "Nuk lejohen kafshët shtëpiake", "Nuk ofrojmë krevat bebeje apo karrige për fëmijë"], cotYes:"Krevat bebeje në dispozicion sipas kërkesës",
    tag:(f, garage) => `Kati ${f} · ashensor · ${garage ? "parking falas në garazh" : "parking falas"}`,
    navGuide:"Çfarë të bëni", guideTeaser:"Çfarë të bëni në Ferizaj dhe rrethinë", guideTeaserText:"Xhamia dhe kisha krah për krah, Gryka e Kaçanikut, Brezovica, Prizreni e më shumë – këshillat tona për qëndrimin tuaj.", guideBtn:"Shikoni këshillat", mapBtn:"Harta", backHome:"← Apartamentet", guideCta:"Gjeni apartamentin tuaj",
    payTitle:"Pagesa & anulimi", payList:["Asnjë pagesë kur dërgoni kërkesën.", "Pas konfirmimit paguani 30% kapar me transfer bankar ose Western Union – detajet jua dërgojmë në WhatsApp.", "Pjesa tjetër (70%) paguhet në mbërritje, me para në dorë ose me transfer.", "Anulimi: kapari kthehet plotësisht deri 30 ditë para hyrjes, 50% nga 30 deri 7 ditë para, pa kthim në 7 ditët e fundit."],
    allPhotos:"Shiko të gjitha fotot", close:"Mbyll", photoTour:"Turi i fotove", photosN:"foto",
    mapTitle:"Ku ndodhen apartamentet", approxLoc:"Detajet e hyrjes ju dërgohen pas rezervimit.", gmaps:"Hape në Google Maps", mapLink:"Shiko apartamentin",
    intro:"Tri apartamente të qeta dhe të mirëmbajtura me kujdes, afër qendrës së Ferizajt – të rezervuara direkt te mikpritësi, pa tarifa platformash.", seeApts:"Shikoni apartamentet", viewApt:"Shiko & rezervo", ctaBtn:"Rezervoni qëndrimin", where2:"Ferizaj · Kosovë",
    faqTitle:"Pyetje & përgjigje", revTitle:"Çfarë thonë mysafirët", revSub:"Vlerësime me 5 yje nga mysafirët tanë në Airbnb", revGuest:"Mysafir në Airbnb", revNote:"Emrat e mysafirëve janë fshehur për privatësi · vlerësimet janë përkthyer", months:["jan","shk","mar","pri","maj","qer","korr","gush","sht","tet","nën","dhj"], whyTitle:"Pse të rezervoni direkt", why1t:"Pa tarifa rezervimi", why1:"Paguani vetëm çmimin për natë – Airbnb shton deri në ~20%.",
    why2t:"Superhost, 4.87 ★", why2:"Pesë vjet mikpritje dhe mbi 100 mysafirë të kënaqur.",
    why3t:"Përgjigje brenda orës", why3:"Na shkruani në WhatsApp në shqip, gjermanisht ose anglisht.",
    why4t:"Makinë sipas kërkesës", why4:"Golf ose furgon familjar, me marrje në aeroportin e Prishtinës.",
    ctaTitle:"Qëndrimi juaj në Ferizaj fillon këtu", ctaText:"Zgjidhni datat, dërgoni kërkesën – ne konfirmojmë brenda orës.",
    footAbout:"Tri apartamente në Ferizaj, Kosovë – të rezervuara direkt te mikpritësi.", footStay:"Qëndrimi", footHelp:"Kontakti",
    pageTitle: "Ferizaj Stays · Apartamente me qira ditore në Ferizaj",
    metaDesc: "Rezervoni apartamente në qendër të Ferizajt direkt te Superhost-i. Pa tarifa platformash, përgjigje brenda një ore.",
    aptTitle: (name, sub) => `${name} – ${sub} | Ferizaj Stays`,
    navStays:"Apartamentet", navAbout:"Rreth nesh", navContact:"Kontakti",
    heroTitle:"Shtëpia juaj në zemër të Ferizajt",
    heroText:"Tri apartamente të menaxhuara nga një Superhost me 5 vjet përvojë. Rezervoni direkt me ne, pa tarifat e platformave.",
    badgeRating:"★ 4,87 nga 108 vlerësime", badgeReply:"Përgjigjemi brenda një ore",
    ourApts:"Apartamentet tona", aboutTitle:"Mikpritësit tuaj në Ferizaj", aboutEyebrow:"Ekip Superhost",
    aboutP1:"Jemi një ekip i vogël vendor që mirëpret mysafirë në Ferizaj prej pesë vjetësh. Të tria apartamentet ndodhen në rrugë të qeta: Centrum pak minuta në këmbë nga sheshi dhe Village, Panorama dhe Mountain View rreth 15 minuta larg.",
    aboutP2:"Rezervimi këtu funksionon si në platformat e mëdha: zgjidhni datat, dërgoni kërkesën dhe ne jua konfirmojmë brenda një ore.",
    fact1:"5 vjet", fact1t:"mikpritje", fact2t:"shkalla e përgjigjes", fact3:"4,87", fact3t:"vlerësimi i mysafirëve", fact4:"5–15 min", fact4t:"në këmbë deri në qendër",
    phone:"WhatsApp / telefon", back:"← Të gjitha apartamentet", photo:"foto",
    type:"Apartament i tërë", hostedBy:"mikpritës Superhost", reviews:"vlerësime", guestFav:"I preferuar nga mysafirët",
    sleep:"Ku do të flini", offers:"Çfarë ofron ky vend", where:"Ku do të jeni",
    whereText:"Lagje e qetë, rreth 5 minuta në këmbë nga qendra e qytetit dhe qendra tregtare Village.",
    perNight:"/ natë", checkin:"Hyrja", checkout:"Dalja", addDate:"Zgjidhni datën", guestsLbl:"Mysafirë", max:"Maks.",
    selectDates:"Zgjidhni datat", requestBook:"Kërko rezervim",
    fName:"Emri dhe mbiemri", fPhone:"Telefoni / WhatsApp", fEmail:"Email", fMsg:"Ora e mbërritjes, pyetje… (opsionale)",
    send:"Dërgo kërkesën", sending:"Duke dërguar…", fine:"Asgjë për të paguar tani. Pas konfirmimit paguani 30% kapar; pjesën tjetër në mbërritje.", deposit:"Kapari pas konfirmimit", onArrival:"Në mbërritje",
    pickIn:"Zgjidhni datën e hyrjes", pickOut:"Zgjidhni datën e daljes", taken:"datat e vijëzuara janë të zëna",
    cleaning:"Pastrimi", service:"Tarifa e shërbimit", total:"Gjithsej",
    errMissing:"Ju lutemi shkruani emrin dhe një numër telefoni ose email.",
    errTaken:"Na vjen keq, këto data sapo u rezervuan. Ju lutemi zgjidhni data të tjera.",
    errGeneric:"Diçka shkoi keq. Provoni përsëri ose na shkruani në WhatsApp.",
    errNetwork:"Nuk u lidhëm me serverin. Provoni përsëri ose na shkruani në WhatsApp.",
    sentTitle:"Kërkesa u dërgua", sentText:"Do ta konfirmojmë rezervimin brenda një ore. Doni përgjigje më të shpejtë?", waBtn:"Shkruani në WhatsApp",
    waMsg:(p,d,tot,n,ph,em,m) => `Përshëndetje, dua të rezervoj "${p}"\n${d}\nGjithsej: €${tot}\nEmri: ${n}\nTelefoni: ${ph||"-"}\nEmail: ${em||"-"}\n${m}`,
    scores:{ clean:"Pastërtia", accuracy:"Saktësia", checkin:"Hyrja", comm:"Komunikimi", location:"Vendndodhja", value:"Vlera" },
    n:{ night:["natë","netë"], guest:["mysafir","mysafirë"], bedroom:["dhomë gjumi","dhoma gjumi"], bed:["shtrat","shtretër"], bath:["banjo","banjo"] },
  },
  de: {
    avMin:n => `Mind. ${n} Nächte`, minNote:n => `Mindestaufenthalt ${n} Nächte`, errMin:n => `Der Mindestaufenthalt für diese Wohnung beträgt ${n} Nächte.`,
    bTitle:"Das Gebäude", bName: n => `Im Gebäude ${n}`, rTitle:"Hausregeln",
    bFloor:(f, of, y) => `${f}. Stock von ${of}${y ? ` · modernes Gebäude von ${y}` : ""}`,
    bLifts:(n, big) => `${n} Aufzüge${big ? ", Platz für Kinderwagen und große Koffer" : ""}`,
    bGarage:"Kostenloser Parkplatz in der Tiefgarage, reserviert für Gäste", bFront:"Kostenloses Parken vor dem Gebäude",
    bStepFree:"Keine Stufen am Eingang oder in der Wohnung", bAcLiving:"Klimaanlage im Wohnzimmer (heizt auch im Winter)", bAc:"Klimaanlage",
    rules:["Persönlicher Empfang: Wir begrüßen Sie bei der Ankunft", "Check-in ab 15:00 · Check-out bis 11:00", "Rauchen nur auf dem Balkon", "Keine Haustiere", "Kein Babybett oder Hochstuhl vorhanden"], cotYes:"Babybett auf Anfrage verfügbar",
    tag:(f, garage) => `${f}. Stock · Aufzug · ${garage ? "kostenlose Tiefgarage" : "kostenloser Parkplatz"}`,
    navGuide:"Ausflugstipps", guideTeaser:"Ausflugstipps: Ferizaj & Umgebung", guideTeaserText:"Moschee und Kirche Seite an Seite, die Kaçanik-Schlucht, Brezovica, Prizren und mehr – unsere Tipps für Ihren Aufenthalt.", guideBtn:"Zu den Tipps", mapBtn:"Karte", backHome:"← Wohnungen", guideCta:"Wohnung finden",
    payTitle:"Zahlung & Stornierung", payList:["Bei der Anfrage zahlen Sie nichts.", "Nach unserer Bestätigung zahlen Sie 30 % an – per Banküberweisung oder Western Union. Die Daten schicken wir Ihnen per WhatsApp.", "Der Rest (70 %) wird bei Ankunft bezahlt, bar oder per Überweisung.", "Stornierung: volle Rückerstattung der Anzahlung bis 30 Tage vor Anreise, 50 % zwischen 30 und 7 Tagen vorher, danach keine Rückerstattung."],
    allPhotos:"Alle Fotos anzeigen", close:"Schließen", photoTour:"Fototour", photosN:"Fotos",
    mapTitle:"Wo die Wohnungen liegen", approxLoc:"Die Check-in-Infos erhalten Sie nach der Buchung.", gmaps:"In Google Maps öffnen", mapLink:"Wohnung ansehen",
    intro:"Drei ruhige, liebevoll gepflegte Wohnungen nahe dem Zentrum von Ferizaj – direkt beim Gastgeber gebucht, ohne Plattformgebühren.", seeApts:"Wohnungen ansehen", viewApt:"Ansehen & buchen", ctaBtn:"Aufenthalt buchen", where2:"Ferizaj · Kosovo",
    faqTitle:"Fragen & Antworten", revTitle:"Das sagen unsere Gäste", revSub:"5-Sterne-Bewertungen unserer Airbnb-Gäste", revGuest:"Airbnb-Gast", revNote:"Namen der Gäste aus Datenschutzgründen verborgen · Bewertungen übersetzt", months:["Jan.","Feb.","März","Apr.","Mai","Juni","Juli","Aug.","Sep.","Okt.","Nov.","Dez."], whyTitle:"Warum direkt buchen", why1t:"Keine Buchungsgebühren", why1:"Sie zahlen nur den Übernachtungspreis – Airbnb schlägt bis zu ~20 % auf.",
    why2t:"Superhost, 4,87 ★", why2:"Fünf Jahre Gastgeber und über 100 zufriedene Gäste.",
    why3t:"Antwort innerhalb einer Stunde", why3:"Schreiben Sie uns auf WhatsApp – auf Deutsch, Englisch oder Albanisch.",
    why4t:"Auto auf Wunsch", why4:"Golf oder Familienvan, Abholung am Flughafen Prishtina.",
    ctaTitle:"Ihr Aufenthalt in Ferizaj beginnt hier", ctaText:"Daten wählen, Anfrage senden – wir bestätigen innerhalb einer Stunde.",
    footAbout:"Drei Wohnungen in Ferizaj, Kosovo – direkt beim Gastgeber gebucht.", footStay:"Aufenthalt", footHelp:"Kontakt",
    pageTitle: "Ferizaj Stays · Ferienwohnungen in Ferizaj, Kosovo",
    metaDesc: "Ferienwohnungen im Zentrum von Ferizaj direkt beim Superhost buchen. Keine Plattformgebühren, Antwort innerhalb einer Stunde.",
    aptTitle: (name, sub) => `${name} – Ferienwohnung in Ferizaj: ${sub} | Ferizaj Stays`,
    navStays:"Wohnungen", navAbout:"Über uns", navContact:"Kontakt",
    heroTitle:"Ihr Zuhause im Herzen von Ferizaj",
    heroText:"Drei Wohnungen, betreut von einem Superhost mit 5 Jahren Erfahrung. Buchen Sie direkt bei uns – ohne Plattformgebühren.",
    badgeRating:"★ 4,87 aus 108 Bewertungen", badgeReply:"Antwort innerhalb einer Stunde",
    ourApts:"Unsere Wohnungen", aboutTitle:"Ihre Gastgeber in Ferizaj", aboutEyebrow:"Superhost-Team",
    aboutP1:"Wir sind ein kleines lokales Team und empfangen seit fünf Jahren Gäste in Ferizaj. Alle drei Wohnungen liegen in ruhigen Straßen: Centrum wenige Gehminuten vom Stadtplatz und dem Village, Panorama und Mountain View ca. 15 Gehminuten entfernt.",
    aboutP2:"Die Buchung funktioniert wie auf den großen Plattformen: Daten wählen, Anfrage senden – wir bestätigen innerhalb einer Stunde.",
    fact1:"5 Jahre", fact1t:"Gastgeber", fact2t:"Antwortrate", fact3:"4,87", fact3t:"Gästebewertung", fact4:"5–15 Min.", fact4t:"zu Fuß ins Zentrum",
    phone:"WhatsApp / Telefon", back:"← Alle Wohnungen", photo:"Foto",
    type:"Gesamte Wohnung", hostedBy:"Gastgeber: Superhost", reviews:"Bewertungen", guestFav:"Gäste-Favorit",
    sleep:"Schlafmöglichkeiten", offers:"Ausstattung", where:"Lage",
    whereText:"Ruhige Wohngegend, ca. 5 Gehminuten vom Stadtzentrum und dem Einkaufszentrum Village.",
    perNight:"/ Nacht", checkin:"Check-in", checkout:"Check-out", addDate:"Datum wählen", guestsLbl:"Gäste", max:"max.",
    selectDates:"Daten wählen", requestBook:"Buchung anfragen",
    fName:"Vor- und Nachname", fPhone:"Telefon / WhatsApp", fEmail:"E-Mail", fMsg:"Ankunftszeit, Fragen … (optional)",
    send:"Anfrage senden", sending:"Wird gesendet …", fine:"Jetzt nichts zu zahlen. Nach unserer Bestätigung zahlen Sie 30 % an, den Rest bei Ankunft.", deposit:"Anzahlung nach Bestätigung", onArrival:"Bei Ankunft",
    pickIn:"Check-in-Datum wählen", pickOut:"Check-out-Datum wählen", taken:"durchgestrichene Tage sind belegt",
    cleaning:"Reinigung", service:"Servicegebühr", total:"Gesamt",
    errMissing:"Bitte geben Sie Ihren Namen und eine Telefonnummer oder E-Mail an.",
    errTaken:"Diese Daten wurden leider gerade gebucht. Bitte wählen Sie andere Daten.",
    errGeneric:"Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie uns auf WhatsApp.",
    errNetwork:"Keine Verbindung zum Server. Bitte versuchen Sie es erneut oder schreiben Sie uns auf WhatsApp.",
    sentTitle:"Anfrage gesendet", sentText:"Wir bestätigen Ihre Buchung innerhalb einer Stunde. Schneller geht's per WhatsApp:", waBtn:"Auf WhatsApp schreiben",
    waMsg:(p,d,tot,n,ph,em,m) => `Hallo, ich möchte "${p}" buchen\n${d}\nGesamt: €${tot}\nName: ${n}\nTelefon: ${ph||"-"}\nE-Mail: ${em||"-"}\n${m}`,
    scores:{ clean:"Sauberkeit", accuracy:"Genauigkeit", checkin:"Check-in", comm:"Kommunikation", location:"Lage", value:"Preis-Leistung" },
    n:{ night:["Nacht","Nächte"], guest:["Gast","Gäste"], bedroom:["Schlafzimmer","Schlafzimmer"], bed:["Bett","Betten"], bath:["Bad","Bäder"] },
  },
};
/* ===== "Things to do in Ferizaj & around" guide =====
   Times are approximate driving times from Ferizaj. "q" is what the map button searches for. */
const GUIDE = {
  slug: "things-to-do",
  // top photo; null = no photo. Licence requires the credit line.
  photo: { src: "/photos/arch-point/01.jpg" },   // own photo; for a licensed photo add author, licence, licenceUrl, source (shown as credit)
  title: { en:"Things to do in Ferizaj & around", sq:"Çfarë të bëni në Ferizaj dhe rrethinë", de:"Ausflugstipps: Ferizaj & Umgebung" },
  lead: {
    en:"Our favourite places in town, in the mountains nearby and for day trips — tips from your hosts. Driving times are approximate.",
    sq:"Vendet tona të preferuara në qytet, në malet përreth dhe për udhëtime njëditore – këshilla nga mikpritësit tuaj. Kohët e udhëtimit janë të përafërta.",
    de:"Unsere Lieblingsorte in der Stadt, in den Bergen ringsum und für Tagesausflüge – Tipps von Ihren Gastgebern. Die Fahrzeiten sind ungefähre Angaben.",
  },
  metaDesc: {
    en:"Things to do in Ferizaj, Kosovo and nearby: mosque and church side by side, Nerodime river bifurcation, Kaçanik Gorge, Brezovica, Prizren, Prishtina and airports.",
    sq:"Çfarë të bëni në Ferizaj dhe afër: xhamia dhe kisha krah për krah, bifurkacioni i Nerodimes, Gryka e Kaçanikut, Brezovica, Prizreni, Prishtina dhe aeroportet.",
    de:"Ausflugstipps für Ferizaj und Umgebung: Moschee und Kirche Seite an Seite, Flussgabelung der Nerodime, Kaçanik-Schlucht, Brezovica, Prizren, Prishtina und Flughäfen.",
  },
  sections: [
    { title: { en:"In Ferizaj", sq:"Në Ferizaj", de:"In Ferizaj" }, items: [
      { name: { en:"Mosque and church side by side", sq:"Xhamia dhe kisha krah për krah", de:"Moschee und Kirche Seite an Seite" },
        time: { en:"Town centre", sq:"Qendra e qytetit", de:"Stadtzentrum" }, q:"Xhamia e Madhe Ferizaj",
        text: { en:"In the town centre, the Great Mosque and the Orthodox Church of St. Uroš stand right next to each other — a well-known symbol of Ferizaj, about 300 m from the train station.",
                sq:"Në qendër të qytetit, Xhamia e Madhe dhe Kisha Ortodokse e Shën Uroshit qëndrojnë njëra pranë tjetrës – një simbol i njohur i Ferizajt, rreth 300 m nga stacioni i trenit.",
                de:"Im Stadtzentrum stehen die Große Moschee und die orthodoxe Kirche des Hl. Uroš direkt nebeneinander – ein bekanntes Wahrzeichen von Ferizaj, etwa 300 m vom Bahnhof." } },
      { name: { en:"The Village Shopping & Fun", sq:"The Village Shopping & Fun", de:"The Village Shopping & Fun" },
        time: { en:"Town centre", sq:"Qendra e qytetit", de:"Stadtzentrum" }, q:"The Village Shopping & Fun Ferizaj",
        text: { en:"Shopping centre on Ahmet Kaçiku street with shops, cafés and restaurants — handy for groceries and a coffee.",
                sq:"Qendër tregtare në rrugën Ahmet Kaçiku me dyqane, kafene dhe restorante – e përshtatshme për pazar dhe një kafe.",
                de:"Einkaufszentrum an der Ahmet-Kaçiku-Straße mit Geschäften, Cafés und Restaurants – praktisch für Einkäufe und einen Kaffee." } },
      { name: { en:"Cafés and evening walks", sq:"Kafene dhe shëtitje mbrëmjeve", de:"Cafés und Abendspaziergang" },
        time: { en:"Town centre", sq:"Qendra e qytetit", de:"Stadtzentrum" }, q:"Ferizaj city centre",
        text: { en:"Ferizaj is a young, lively town. On summer evenings the streets around the centre fill up with people and the cafés stay busy until late.",
                sq:"Ferizaji është qytet i ri dhe plot jetë. Në mbrëmjet e verës rrugët rreth qendrës mbushen me njerëz dhe kafenetë punojnë deri vonë.",
                de:"Ferizaj ist eine junge, lebendige Stadt. An Sommerabenden sind die Straßen rund ums Zentrum voller Menschen und die Cafés bis spät geöffnet." } },
    ]},
    { title: { en:"Nature nearby", sq:"Natyra përreth", de:"Natur in der Nähe" }, items: [
      { name: { en:"Nerodime river bifurcation", sq:"Bifurkacioni i Nerodimes", de:"Flussgabelung der Nerodime" },
        time: { en:"Edge of town", sq:"Në dalje të qytetit", de:"Am Stadtrand" }, q:"Bifurkacioni i Nerodimes",
        text: { en:"A protected nature reserve where the Nerodime river splits in two: one branch flows towards the Black Sea, the other towards the Aegean — a rare natural phenomenon. How much water flows depends on the season.",
                sq:"Rezervat natyror i mbrojtur ku lumi Nerodime ndahet në dy degë: njëra rrjedh drejt Detit të Zi, tjetra drejt Detit Egje – një dukuri e rrallë natyrore. Sasia e ujit varet nga stina.",
                de:"Ein geschütztes Naturreservat, in dem sich die Nerodime teilt: Ein Arm fließt Richtung Schwarzes Meer, der andere Richtung Ägäis – ein seltenes Naturphänomen. Die Wassermenge hängt von der Jahreszeit ab." } },
      { name: { en:"Kaçanik Gorge", sq:"Gryka e Kaçanikut", de:"Kaçanik-Schlucht" },
        time: { en:"About 20 min", sq:"Rreth 20 min", de:"Ca. 20 Min." }, q:"Gryka e Kaçanikut",
        text: { en:"A dramatic gorge where the road and railway cut through the mountains towards North Macedonia — a scenic drive with short hikes and birdwatching.",
                sq:"Grykë mbresëlënëse ku rruga dhe hekurudha kalojnë mes maleve drejt Maqedonisë së Veriut – udhëtim piktoresk, me shëtitje të shkurtra dhe vëzhgim zogjsh.",
                de:"Eine eindrucksvolle Schlucht, durch die Straße und Bahn Richtung Nordmazedonien führen – schöne Fahrt mit kurzen Wanderungen und Vogelbeobachtung." } },
      { name: { en:"Jezerc mountain village", sq:"Fshati malor Jezerc", de:"Bergdorf Jezerc" },
        time: { en:"About 30 min", sq:"Rreth 30 min", de:"Ca. 30 Min." }, q:"Jezerc Ferizaj",
        text: { en:"A village in the mountains above Ferizaj at more than 1,200 m — fresh air, forest walks and views over the plain.",
                sq:"Fshat në malet mbi Ferizaj, mbi 1.200 m lartësi – ajër i pastër, shëtitje në pyll dhe pamje mbi rrafsh.",
                de:"Ein Dorf in den Bergen über Ferizaj auf über 1.200 m – frische Luft, Waldspaziergänge und Blick über die Ebene." } },
      { name: { en:"Brezovica ski resort", sq:"Qendra e skijimit Brezovica", de:"Skigebiet Brezovica" },
        time: { en:"45–60 min", sq:"45–60 min", de:"45–60 Min." }, q:"Brezovica ski resort",
        text: { en:"Kosovo's best-known ski resort, in the Sharr mountains: skiing in winter, hiking and mountain air in summer.",
                sq:"Qendra më e njohur e skijimit në Kosovë, në malet e Sharrit: skijim në dimër, ecje dhe ajër malor në verë.",
                de:"Das bekannteste Skigebiet des Kosovo im Šar-Gebirge: im Winter Skifahren, im Sommer Wandern und Bergluft." } },
    ]},
    { title: { en:"Day trips", sq:"Udhëtime njëditore", de:"Tagesausflüge" }, items: [
      { name: { en:"Prishtina", sq:"Prishtina", de:"Prishtina" },
        time: { en:"About 40 min", sq:"Rreth 40 min", de:"Ca. 40 Min." }, q:"NEWBORN monument Prishtina",
        text: { en:"Kosovo's capital: the NEWBORN monument, the striking National Library, Mother Teresa Boulevard and plenty of cafés.",
                sq:"Kryeqyteti i Kosovës: monumenti NEWBORN, Biblioteka Kombëtare me arkitekturë të veçantë, Bulevardi Nëna Terezë dhe shumë kafene.",
                de:"Die Hauptstadt des Kosovo: das NEWBORN-Denkmal, die markante Nationalbibliothek, der Mutter-Teresa-Boulevard und viele Cafés." } },
      { name: { en:"Gadime Marble Cave", sq:"Shpella e Gadimes", de:"Marmorhöhle Gadime" },
        time: { en:"About 30 min", sq:"Rreth 30 min", de:"Ca. 30 Min." }, q:"Shpella e Gadimes",
        text: { en:"A marble cave near Lipjan with crystal formations, visited with a guide.",
                sq:"Shpellë mermeri afër Lipjanit me formacione kristalore, që vizitohet me guidë.",
                de:"Eine Marmorhöhle bei Lipjan mit Kristallformationen, Besichtigung mit Führung." } },
      { name: { en:"Prizren", sq:"Prizreni", de:"Prizren" },
        time: { en:"About 1 h", sq:"Rreth 1 orë", de:"Ca. 1 Std." }, q:"Prizren old town",
        text: { en:"Kosovo's most beautiful old town: the Stone Bridge, Sinan Pasha Mosque and the fortress with views over the city. In August: the DokuFest film festival.",
                sq:"Qyteti i vjetër më i bukur i Kosovës: Ura e Gurit, Xhamia e Sinan Pashës dhe Kalaja me pamje mbi qytet. Në gusht: festivali i filmit DokuFest.",
                de:"Die schönste Altstadt des Kosovo: die Steinbrücke, die Sinan-Pascha-Moschee und die Festung mit Blick über die Stadt. Im August: das Filmfestival DokuFest." } },
      { name: { en:"Skopje", sq:"Shkupi", de:"Skopje" },
        time: { en:"About 1 h", sq:"Rreth 1 orë", de:"Ca. 1 Std." }, q:"Old Bazaar Skopje",
        text: { en:"Capital of North Macedonia, with its Old Bazaar and Stone Bridge. Take your passport or ID card for the border.",
                sq:"Kryeqyteti i Maqedonisë së Veriut, me Çarshinë e Vjetër dhe Urën e Gurit. Merrni pasaportën ose letërnjoftimin për kufirin.",
                de:"Hauptstadt Nordmazedoniens mit Altem Basar und Steinbrücke. Reisepass oder Ausweis für die Grenze mitnehmen." } },
    ]},
    { title: { en:"Getting here", sq:"Si të vini", de:"Anreise" }, items: [
      { name: { en:"Prishtina Airport (PRN)", sq:"Aeroporti i Prishtinës (PRN)", de:"Flughafen Prishtina (PRN)" },
        time: { en:"About 45 min", sq:"Rreth 45 min", de:"Ca. 45 Min." }, q:"Prishtina International Airport Adem Jashari",
        text: { en:"The closest airport, with many flights from Germany, Switzerland and Austria. Need a transfer? Ask us on WhatsApp.",
                sq:"Aeroporti më i afërt, me shumë fluturime nga Gjermania, Zvicra dhe Austria. Ju duhet transport? Na shkruani në WhatsApp.",
                de:"Der nächste Flughafen, mit vielen Flügen aus Deutschland, der Schweiz und Österreich. Transfer gewünscht? Schreiben Sie uns auf WhatsApp." } },
      { name: { en:"Skopje Airport (SKP)", sq:"Aeroporti i Shkupit (SKP)", de:"Flughafen Skopje (SKP)" },
        time: { en:"About 1 h 15 min", sq:"Rreth 1 orë e 15 min", de:"Ca. 1 Std. 15 Min." }, q:"Skopje International Airport",
        text: { en:"A good alternative, often with low-cost flights. The drive includes the border crossing — take your passport or ID card.",
                sq:"Alternativë e mirë, shpesh me fluturime të lira. Rruga përfshin kalimin e kufirit – merrni pasaportën ose letërnjoftimin.",
                de:"Eine gute Alternative, oft mit günstigen Flügen. Die Fahrt führt über die Grenze – Reisepass oder Ausweis mitnehmen." } },
      { name: { en:"By bus", sq:"Me autobus", de:"Mit dem Bus" },
        time: { en:"Bus station in town", sq:"Stacioni në qytet", de:"Busbahnhof in der Stadt" }, q:"Stacioni i autobusëve Ferizaj",
        text: { en:"Buses run from Ferizaj bus station to Prishtina, Prizren and Skopje.",
                sq:"Nga stacioni i autobusëve në Ferizaj ka linja për Prishtinë, Prizren dhe Shkup.",
                de:"Vom Busbahnhof Ferizaj fahren Busse nach Prishtina, Prizren und Skopje." } },
    ]},
  ],
};

/* ===== Rent a car =====
   units = how many cars of that model (a date shows as taken only when all are booked).
   photoCredit: the example photos are from Wikimedia Commons and their licence requires this credit;
   set photoCredit to null once you use photos of your own cars. */
const CAR_FEATURES = {
  automatic: { en:"Automatic transmission", sq:"Kambio automatike", de:"Automatikgetriebe" },
  seats5:    { en:"5 seats", sq:"5 ulëse", de:"5 Sitze" },
  seats9:    { en:"8–9 seats", sq:"8–9 ulëse", de:"8–9 Sitze" },
  three:     { en:"3 cars of this model", sq:"3 makina të këtij modeli", de:"3 Fahrzeuge dieses Modells" },
  luggage:   { en:"Room for family luggage", sq:"Vend për bagazhet e familjes", de:"Platz für Familiengepäck" },
  ferizaj:   { en:"Free pick-up in Ferizaj", sq:"Marrje falas në Ferizaj", de:"Kostenlose Übergabe in Ferizaj" },
  airport:   { en:"Prishtina Airport on request", sq:"Aeroporti i Prishtinës sipas kërkesës", de:"Flughafen Prishtina auf Anfrage" },
};
const GOLF_TEXT = {
  en:"Automatic and easy to drive — comfortable and economical for the city, the airport and day trips around Kosovo.",
  sq:"Automatik dhe i lehtë për t'u ngarë – i rehatshëm dhe ekonomik për qytetin, aeroportin dhe udhëtime njëditore nëpër Kosovë.",
  de:"Automatik und einfach zu fahren – komfortabel und sparsam für Stadt, Flughafen und Tagesausflüge im Kosovo.",
};
const CARS = [
  {
    id: "car-golf-7", slug: "golf-7", kind: "car", units: 3, price: 30,
    name: { en:"VW Golf 7", sq:"VW Golf 7", de:"VW Golf 7" },
    subtitle: { en:"automatic, 5 seats", sq:"automatik, 5 ulëse", de:"Automatik, 5 Sitze" },
    seatsLabel: "seats5",
    description: GOLF_TEXT,
    features: ["automatic", "seats5", "three", "ferizaj", "airport"],
    photos: ["/photos/golf-7/01.jpg"],   // example photo from Unsplash; replace with your own car
    example: true,
    photoCredit: null,
  },
  {
    id: "car-golf-6", slug: "golf-6", kind: "car", units: 3, price: 25,
    name: { en:"VW Golf 6", sq:"VW Golf 6", de:"VW Golf 6" },
    subtitle: { en:"automatic, 5 seats", sq:"automatik, 5 ulëse", de:"Automatik, 5 Sitze" },
    seatsLabel: "seats5",
    description: GOLF_TEXT,
    features: ["automatic", "seats5", "three", "ferizaj", "airport"],
    photos: ["/photos/golf-6/01.jpg"],   // example photo from Unsplash; replace with your own car
    example: true,
    photoCredit: null,
  },
  {
    id: "car-family-van", slug: "family-van", kind: "car", units: 1, price: 60,
    name: { en:"Family van", sq:"Furgon familjar", de:"Familienbus" },
    subtitle: { en:"8–9 seats", sq:"8–9 ulëse", de:"8–9 Sitze" },
    seatsLabel: "seats9",
    description: {
      en:"Room for 8–9 people plus luggage — ideal for families, airport runs and day trips to Prizren or Brezovica.",
      sq:"Vend për 8–9 persona dhe bagazhe – ideal për familje, transfer nga aeroporti dhe udhëtime për në Prizren ose Brezovicë.",
      de:"Platz für 8–9 Personen samt Gepäck – ideal für Familien, Flughafenfahrten und Ausflüge nach Prizren oder Brezovica.",
    },
    features: ["seats9", "luggage", "ferizaj", "airport"],
    photos: ["/photos/family-van/01.jpg"],   // example photo from Unsplash; replace with your own car
    example: true,
    photoCredit: null,
  },
];
const CAR_T = {
  en: { carsBack:"← Rent a car", photoSoon:"Photo coming soon", carsNav:"Rent a car", carsEyebrow:"Cars & family van", carsTitle:"Rent a car", carsLead:"Automatic VW Golfs and a family van for 8–9 people. Free pick-up in Ferizaj, or we meet you at Prishtina Airport.",
        perDay:"/ day", carType:"Car rental", carIncl:"What you get", carPickTitle:"Pick-up & return",
        carPickList:["Free pick-up and return in Ferizaj.", "Pick-up or return at Prishtina Airport on request (extra fee).", "Valid driving licence and ID or passport required."],
        pickup:"Pick-up", ret:"Return", place:"Pick-up place", placeFerizaj:"Ferizaj (free)", placeAirport:"Prishtina Airport (fee on request)",
        carPickIn:"Choose your pick-up date", carPickOut:"Choose your return date", example:"Example photo", photoBy:"Example photo",
        carFine:"Nothing to pay now. We confirm availability and any airport fee on WhatsApp.", airportFee:"Airport pick-up", onRequest:"on request",
        carTitle:(n, s) => `${n} for rent in Ferizaj – ${s} | Ferizaj Stays`, carView:"View & book",
        days:["day","days"], placeWord:"Pick-up" },
  sq: { carsBack:"← Makina me qira", photoSoon:"Foto së shpejti", carsNav:"Makina me qira", carsEyebrow:"Makina dhe furgon familjar", carsTitle:"Makina me qira", carsLead:"Golf automatik dhe një furgon familjar për 8–9 persona. Marrja falas në Ferizaj, ose ju presim në Aeroportin e Prishtinës.",
        perDay:"/ ditë", carType:"Makinë me qira", carIncl:"Çfarë merrni", carPickTitle:"Marrja & kthimi",
        carPickList:["Marrja dhe kthimi falas në Ferizaj.", "Marrja ose kthimi në Aeroportin e Prishtinës sipas kërkesës (me tarifë shtesë).", "Kërkohet patentë shoferi e vlefshme dhe letërnjoftim ose pasaportë."],
        pickup:"Marrja", ret:"Kthimi", place:"Vendi i marrjes", placeFerizaj:"Ferizaj (falas)", placeAirport:"Aeroporti i Prishtinës (tarifë sipas kërkesës)",
        carPickIn:"Zgjidhni datën e marrjes", carPickOut:"Zgjidhni datën e kthimit", example:"Foto ilustruese", photoBy:"Foto ilustruese",
        carFine:"Asgjë për të paguar tani. Disponueshmërinë dhe tarifën e aeroportit (nëse ka) i konfirmojmë në WhatsApp.", airportFee:"Marrja në aeroport", onRequest:"sipas kërkesës",
        carTitle:(n, s) => `${n} me qira në Ferizaj – ${s} | Ferizaj Stays`, carView:"Shiko & rezervo",
        days:["ditë","ditë"], placeWord:"Marrja" },
  de: { carsBack:"← Mietwagen", photoSoon:"Foto folgt", carsNav:"Mietwagen", carsEyebrow:"Autos & Familienbus", carsTitle:"Mietwagen", carsLead:"VW Golf mit Automatik und ein Familienbus für 8–9 Personen. Kostenlose Übergabe in Ferizaj, oder wir treffen Sie am Flughafen Prishtina.",
        perDay:"/ Tag", carType:"Mietwagen", carIncl:"Das bekommen Sie", carPickTitle:"Abholung & Rückgabe",
        carPickList:["Kostenlose Übergabe und Rückgabe in Ferizaj.", "Übergabe oder Rückgabe am Flughafen Prishtina auf Anfrage (gegen Aufpreis).", "Gültiger Führerschein und Ausweis oder Reisepass erforderlich."],
        pickup:"Abholung", ret:"Rückgabe", place:"Übergabeort", placeFerizaj:"Ferizaj (kostenlos)", placeAirport:"Flughafen Prishtina (Gebühr auf Anfrage)",
        carPickIn:"Abholdatum wählen", carPickOut:"Rückgabedatum wählen", example:"Beispielfoto", photoBy:"Beispielfoto",
        carFine:"Jetzt nichts zu zahlen. Verfügbarkeit und ggf. Flughafengebühr bestätigen wir per WhatsApp.", airportFee:"Übergabe am Flughafen", onRequest:"auf Anfrage",
        carTitle:(n, s) => `${n} mieten in Ferizaj – ${s} | Ferizaj Stays`, carView:"Ansehen & buchen",
        days:["Tag","Tage"], placeWord:"Übergabe" },
};

for (const l of Object.keys(CAR_T)) Object.assign(T[l], CAR_T[l]);

/* ===== Long-stay discounts and the "book direct" saving =====
   LONG_STAY: biggest matching discount applies (apartments only).
   AIRBNB_FEE_PCT: roughly what Airbnb adds in fees; used for the "you save about €X" estimate. */
const LONG_STAY = [ { min: 28, pct: 20, key: "monthly" }, { min: 7, pct: 10, key: "weekly" } ];
const AIRBNB_FEE_PCT = 20;

/* ===== Prices from the host dashboard (Prices page; saved on the server) =====
   For each apartment the host enters the nightly price set in Airbnb (plus special prices for date ranges).
   Website price = what the guest pays on Airbnb, minus the part of Airbnb's fees the host gives away:
     guest pays on Airbnb   = price × (1 + guest fee)
     Airbnb's fees in total = price × (guest fee + host fee)
     website price          = guest price − fees × (1 − keep)      keep = share of the fees the host keeps (50%)
   Without saved prices, the prices written in PROPERTIES / CARS are used as they are. */
let PRICING = null;
const isoDay = d => typeof d === "string" ? d.slice(0, 10)
  : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDay = (iso, n) => { const d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const airbnbGuest = P => P * (1 + PRICING.fees.guest / 100);
function webPrice(P) {
  if (!PRICING) return P;
  const f = PRICING.fees, fees = P * (f.guest + f.host) / 100;
  return Math.round(airbnbGuest(P) - fees * (1 - f.keep / 100));
}
// how much cheaper than Airbnb the website is, in % (for the "cheaper than Airbnb" lines)
const savePct = () => PRICING ? Math.round((1 - webPrice(100) / airbnbGuest(100)) * 100) : AIRBNB_FEE_PCT;
function applyPrices(cfg) {
  PRICING = cfg && cfg.fees ? cfg : null;
  for (const p of PROPERTIES) {
    if (p.codePrice === undefined) { p.codePrice = p.price; p.codeMinNights = p.minNights || 1; }
    const it = (cfg && cfg.items && cfg.items[p.id]) || {};
    p.airbnbPrice = PRICING ? (it.airbnb || p.codePrice) : null;
    p.price = PRICING ? webPrice(p.airbnbPrice) : p.codePrice;
    p.minNights = it.minNights || p.codeMinNights;
    p.ranges = PRICING ? (it.ranges || []).map(r => ({ from: r.from, to: r.to, airbnb: r.price, price: webPrice(r.price) })) : [];
  }
  for (const c of CARS) {
    if (c.codePrice === undefined) c.codePrice = c.price;
    c.price = (cfg && cfg.cars && cfg.cars[c.id]) || c.codePrice;
  }
}
// website and Airbnb price for one night (special date prices win; the last matching one counts)
function nightPrices(p, iso) {
  const r = (p.ranges || []).filter(r => r.from <= iso && iso <= r.to).pop();
  return r ? { price: r.price, airbnb: r.airbnb } : { price: p.price, airbnb: p.airbnbPrice };
}

// price of a stay; start (Date or "YYYY-MM-DD") makes it use the prices of those exact nights
function stayPrice(p, nights, start) {
  const per = Array.from({ length: nights }, (_, i) => start ? nightPrices(p, addDay(isoDay(start), i)) : { price: p.price, airbnb: p.airbnbPrice });
  const sub = per.reduce((n, x) => n + x.price, 0);
  const d = LONG_STAY.find(x => nights >= x.min);
  const disc = d ? Math.round(sub * d.pct / 100) : 0;
  const total = sub - disc + CLEANING_FEE;
  const prices = per.map(x => x.price);
  // saving: what the same nights cost a guest on Airbnb (same long-stay discount assumed) minus our price
  const saving = PRICING
    ? Math.max(0, Math.round(per.reduce((n, x) => n + airbnbGuest(x.airbnb), 0) * (1 - (d ? d.pct : 0) / 100) - (sub - disc)))
    : Math.round(total * AIRBNB_FEE_PCT / 100);
  return { sub, disc, pct: d ? d.pct : 0, key: d ? d.key : null, total, saving,
    min: Math.min(...prices), max: Math.max(...prices) };
}

const FEAT_T = {
  en: { sArrive:"Arrival", sLeave:"Departure", sBtn:"Search", sClear:"Clear search", sErrDates:"Please choose your arrival and departure dates.",
        sFree:(n, all, d) => `${n} of ${all} apartments free · ${d}`, sNone:"No apartment is free for these dates — message us on WhatsApp, we often find a solution.",
        avOk:"Available", avNo:"Booked for these dates", avTooMany:n => `Max. ${n} guests`, stayTotal:(tot, n) => `€${tot} total for ${n}`,
        directBadge:"No booking fees", cardSave:x => `${PRICING ? "About" : "Up to"} ${x}% cheaper than on Airbnb`, directLine:x => `Book direct: no booking fees — about ${x}% less than on Airbnb.`,
        saveVs:x => `You save about €${x} compared with Airbnb`, weekly:p => `Weekly discount (−${p}%)`, monthly:p => `Monthly discount (−${p}%)`,
        longHint:"−10% from 7 nights · −20% from 28 nights. Longer stay or a big family?", askWa:"Ask us on WhatsApp",
        addCar:"Add a car for your stay", pkgCar:"Car", pkgFull:"booked", carLine:(name, n) => `${name} · ${n}`, totalWithCar:"Total incl. car",
        carSent:"Car request sent too.", carNotFree:"The car you chose isn't free for these dates — we'll suggest another one on WhatsApp.", pkgNote:apt => `Package with stay at ${apt}` },
  sq: { sArrive:"Mbërritja", sLeave:"Largimi", sBtn:"Kërko", sClear:"Pastro kërkimin", sErrDates:"Ju lutemi zgjidhni datat e mbërritjes dhe të largimit.",
        sFree:(n, all, d) => `${n} nga ${all} apartamente të lira · ${d}`, sNone:"Asnjë apartament nuk është i lirë për këto data – na shkruani në WhatsApp, shpesh gjejmë zgjidhje.",
        avOk:"I lirë", avNo:"I zënë për këto data", avTooMany:n => `Maks. ${n} mysafirë`, stayTotal:(tot, n) => `€${tot} gjithsej për ${n}`,
        directBadge:"Pa tarifa rezervimi", cardSave:x => `${PRICING ? "Rreth" : "Deri në"} ${x}% më lirë se në Airbnb`, directLine:x => `Rezervim direkt: pa tarifa rezervimi – rreth ${x}% më lirë se në Airbnb.`,
        saveVs:x => `Kurseni rreth €${x} krahasuar me Airbnb`, weekly:p => `Zbritje javore (−${p}%)`, monthly:p => `Zbritje mujore (−${p}%)`,
        longHint:"−10% nga 7 netë · −20% nga 28 netë. Qëndrim më i gjatë apo familje e madhe?", askWa:"Na pyetni në WhatsApp",
        addCar:"Shtoni një makinë për qëndrimin", pkgCar:"Makina", pkgFull:"e zënë", carLine:(name, n) => `${name} · ${n}`, totalWithCar:"Gjithsej me makinë",
        carSent:"U dërgua edhe kërkesa për makinë.", carNotFree:"Makina që zgjodhët nuk është e lirë për këto data – do t'ju propozojmë një tjetër në WhatsApp.", pkgNote:apt => `Paketë me qëndrim në ${apt}` },
  de: { sArrive:"Anreise", sLeave:"Abreise", sBtn:"Suchen", sClear:"Suche zurücksetzen", sErrDates:"Bitte wählen Sie An- und Abreisedatum.",
        sFree:(n, all, d) => `${n} von ${all} Wohnungen frei · ${d}`, sNone:"Für diese Daten ist keine Wohnung frei – schreiben Sie uns auf WhatsApp, oft finden wir eine Lösung.",
        avOk:"Frei", avNo:"Für diese Daten belegt", avTooMany:n => `Max. ${n} Gäste`, stayTotal:(tot, n) => `€${tot} gesamt für ${n}`,
        directBadge:"Keine Buchungsgebühren", cardSave:x => `${PRICING ? "Etwa" : "Bis zu"} ${x} % günstiger als bei Airbnb`, directLine:x => `Direkt buchen: keine Buchungsgebühren – etwa ${x} % günstiger als bei Airbnb.`,
        saveVs:x => `Sie sparen ca. €${x} gegenüber Airbnb`, weekly:p => `Wochenrabatt (−${p} %)`, monthly:p => `Monatsrabatt (−${p} %)`,
        longHint:"−10 % ab 7 Nächten · −20 % ab 28 Nächten. Längerer Aufenthalt oder große Familie?", askWa:"Auf WhatsApp fragen",
        addCar:"Mietwagen für Ihren Aufenthalt dazubuchen", pkgCar:"Auto", pkgFull:"belegt", carLine:(name, n) => `${name} · ${n}`, totalWithCar:"Gesamt inkl. Auto",
        carSent:"Die Anfrage für das Auto wurde ebenfalls gesendet.", carNotFree:"Das gewählte Auto ist für diese Daten nicht frei – wir schlagen Ihnen per WhatsApp ein anderes vor.", pkgNote:apt => `Paket mit Aufenthalt in ${apt}` },
};

for (const l of Object.keys(FEAT_T)) Object.assign(T[l], FEAT_T[l]);   // car texts join the main translations

const LANGS = ["sq","de","en"];
const LOCALE = { sq:"sq-AL", de:"de-DE", en:"en-GB" };
// Albanian month/day names are built in, because many browsers have no Albanian date data
const SQ_MONTHS = ["janar","shkurt","mars","prill","maj","qershor","korrik","gusht","shtator","tetor","nëntor","dhjetor"];
const SQ_MON_SHORT = ["jan","shk","mar","pri","maj","qer","korr","gush","sht","tet","nën","dhj"];
const SQ_DOWS = ["Hë","Ma","Më","En","Pr","Sh","Di"];

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ITEMS = [...PROPERTIES, ...CARS];
const bySlug = slug => ITEMS.find(p => p.slug === slug && (CARS_ON || p.kind !== "car"));
const byId = id => ITEMS.find(p => p.id === id);

/* Helpers and page templates for one language */
function make(lang) {
  const t = k => T[lang][k] ?? T.en[k];
  const tr = o => typeof o === "string" ? o : (o[lang] ?? o.en);
  const room = name => (ROOM_T[name] && ROOM_T[name][lang]) || name;
  // "Centrum – Living room" (from the photo tour), else "Centrum – photo 3"
  const photoAlt = (p, u) => {
    const r = (p.rooms || []).find(r => r.photos.includes(u));
    if (!r) return `${p.name} – ${t("photo")} ${p.photos.indexOf(u) + 1}`;
    return `${p.name}, Ferizaj – ${room(r.name)}${r.photos.length > 1 ? `, ${t("photo")} ${r.photos.indexOf(u) + 1}` : ""}`;
  };
  const reviewsHTML = slug => REVIEWS.filter(r => !slug || r.apt === slug).map((r, i) => {
    const p = PROPERTIES.find(x => x.slug === r.apt), [y, m] = r.when.split("-");
    const fake = ["Xxxxxx", "Xxxxx", "Xxxxxxx"][i % 3];
    return `<figure class="rv"><div class="rv-stars" aria-label="5/5">★★★★★</div><blockquote>“${esc(tr(r.q))}”</blockquote>
      <figcaption><span class="rv-av" aria-hidden="true"></span><span><b class="rv-name" aria-hidden="true">${fake}</b><span class="sr">${t("revGuest")}</span>
      <small>${[r.from ? tr(r.from) : t("revGuest"), T[lang].months[+m - 1] + " " + y, slug ? "" : p ? p.name : ""].filter(Boolean).map(esc).join(" · ")}</small></span></figcaption></figure>`;
  }).join("");
  const faqHTML = () => FAQ.filter(f => CARS_ON || !f.cars).map(f => `<details class="faq"><summary>${esc(tr(f.q))}</summary><p>${esc(tr(f.a))}</p></details>`).join("");
  // "Photo tour" on the apartment page: one card per room (its first photo, name, details)
  const tourHTML = p => !p.rooms ? "" : `
    <section class="sec tour"><h2>${t("photoTour")}</h2>
      <div class="tour-row">${p.rooms.map((r, i) => `
        <button class="tour-card" type="button" data-room="${i}">
          <img src="${small(r.photos[0])}" alt="${esc(p.name + " – " + room(r.name))}" width="380" height="260" loading="lazy">
          <b>${esc(room(r.name))}</b>
          <span>${r.items.length ? esc(r.items.map(room).join(" · ")) : `${r.photos.length} ${t("photosN")}`}</span>
        </button>`).join("")}
      </div>
    </section>`;
  // decimal comma for sq/de without relying on the device having locale data
  const num = (v, min = 1, max = 2) => {
    const s = (Math.round(v * 10 ** max) / 10 ** max).toFixed(max).replace(/0+$/, "");
    const fixed = Number(s).toFixed(Math.max(min, (s.split(".")[1] || "").length));
    return lang === "en" ? fixed : fixed.replace(".", ",");
  };
  const pl = (n, k) => `${n} ${T[lang].n[k][n === 1 ? 0 : 1]}`;
  const title = p => `${p.name} — ${tr(p.subtitle)}`;
  const facts = p => [pl(p.guests,"guest"), pl(p.bedrooms,"bedroom"), pl(p.beds,"bed"), pl(p.baths,"bath")].join(" · ");
  const url = p => `/${lang}/${p.slug}`;

  const cardHTML = p => `
    <a class="card" href="${url(p)}" data-id="${p.id}">
      <div class="imgwrap">
        <img class="img" src="${small(p.photos[0])}" srcset="${small(p.photos[0])} 800w, ${p.photos[0]} 1600w" sizes="(max-width:860px) 100vw, 400px" alt="${esc(title(p))}" loading="lazy" width="1600" height="1067">
        ${p.guestFavorite ? `<span class="chip fav">${t("guestFav")}</span>` : ""}
        <span class="chip rate">★ ${num(p.rating)}</span>
      </div>
      <div class="body">
        <div class="eyebrow">${facts(p)}</div>
        <h3>${esc(p.name)} <span>${esc(tr(p.subtitle))}</span></h3>
        ${p.building ? `<div class="btag">${T[lang].tag(p.building.floor, p.building.parking === "garage")}</div>` : ""}
        <div class="row">
          <span class="price"><b>€${p.price}</b> ${t("perNight")} · ★ ${num(p.rating)} (${p.reviews})<em class="savetag">${T[lang].cardSave(savePct())}</em></span>
          <span class="more"><i></i>${t("viewApt")}</span>
        </div>
      </div>
    </a>`;

  // top gallery: the main photo, then the first photo of each other room (topped up in tour order)
  const galleryPhotos = p => {
    const coverRoom = (p.rooms || []).find(r => r.photos.includes(p.photos[0]));
    const firsts = (p.rooms || []).filter(r => r !== coverRoom).map(r => r.photos[0]);
    return [...new Set([p.photos[0], ...firsts, ...p.photos])].slice(0, 5);
  };
  const detailHTML = p => `
    <h1>${esc(title(p))}</h1>
    <div class="meta">★ ${num(p.rating)} · ${p.reviews} ${t("reviews")}${p.guestFavorite ? " · " + t("guestFav") : ""} · Ferizaj, Kosovo</div>
    <div class="gallery">${galleryPhotos(p).map((u,i) => `<img src="${i ? small(u) : u}" alt="${esc(photoAlt(p, u))}" width="${i ? 800 : 1600}" height="${i ? 533 : 1067}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} data-photo="${p.photos.indexOf(u)}">`).join("")}
      ${p.photos.length > 5 ? `<button class="allbtn" id="allPhotos" type="button">▦ ${t("allPhotos")} (${p.photos.length})</button>` : ""}</div>
    ${tourHTML(p)}
    <div class="layout">
      <div>
        <h2 style="font-size:22px">${t("type")} · ${t("hostedBy")}</h2>
        <div class="facts-line">${facts(p)}</div>
        <div class="block">${tr(p.description).map(x => `<p style="margin-bottom:10px">${x}</p>`).join("")}</div>
        <div class="block"><h2>${t("sleep")}</h2>${p.sleeping.map(s => `<div>${tr(s)}</div>`).join("")}</div>
        <div class="block"><h2>${t("offers")}</h2><ul class="amen">
          ${p.amenities.map(a => `<li>${tr(A[a])}</li>`).join("")}${p.missing.map(a => `<li class="no">${tr(A[a])}</li>`).join("")}
        </ul></div>
        <div class="block"><h2>★ ${num(p.rating)} · ${p.reviews} ${t("reviews")}</h2><div class="scores">
          ${Object.entries(p.scores).map(([k,v]) => `<div><b>${num(v,1,1)}</b>${T[lang].scores[k]}</div>`).join("")}
        </div></div>
        ${p.building ? (() => { const b = p.building, L = T[lang]; const rows = [
            b.name ? ["📍", L.bName(b.name)] : null,
            ["🏢", L.bFloor(b.floor, b.floors, b.year)],
            b.lifts ? ["🛗", L.bLifts(b.lifts, b.bigLifts)] : null,
            ["🅿️", b.parking === "garage" ? L.bGarage : L.bFront],
            b.stepFree ? ["♿", L.bStepFree] : null,
            b.ac ? ["❄️", b.ac === "living" ? L.bAcLiving : L.bAc] : null,
          ].filter(Boolean);
          return `<div class="block"><h2>${L.bTitle}</h2><ul class="infolist">${rows.map(([i, x]) => `<li><span aria-hidden="true">${i}</span>${x}</li>`).join("")}</ul></div>`; })() : ""}
        ${REVIEWS.some(r => r.apt === p.slug) ? `<div class="block"><h2>${t("revTitle")}</h2><div class="rv-grid rv-one">${reviewsHTML(p.slug)}</div><p class="rv-note">${t("revNote")}</p></div>` : ""}
        <div class="block"><h2>${t("rTitle")}</h2><ul class="infolist">${T[lang].rules.map((x, i) => `<li><span aria-hidden="true">${["🔑","🕒","🚭","🐾","👶"][i]}</span>${i === 4 && p.building && p.building.cot ? T[lang].cotYes : x}</li>`).join("")}${(p.rulesExtra || []).map(r => `<li><span aria-hidden="true">${r.icon}</span>${tr(r)}</li>`).join("")}</ul></div>
        <div class="block"><h2>${t("payTitle")}</h2><ul class="paylist">${T[lang].payList.map(x => `<li>${x}</li>`).join("")}</ul></div>
        <div class="block" style="border:0"><h2>${t("where")}</h2><p>${p.whereText ? tr(p.whereText) : t("whereText")}</p>${MAPS_ON ? `
          <div class="aptmap" id="aptMap" role="region" aria-label="${t("where")}"></div><div class="maphint"><a href="https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}" target="_blank" rel="noopener">${t("gmaps")} ↗</a> · ${t("approxLoc")}</div>` : ""}</div>
      </div>

      <aside class="book">
        <div class="p">€${p.price} <small>${t("perNight")}</small></div>
        <div class="direct">✓ ${T[lang].directLine(savePct())}</div>
        <div class="dates">
          <button id="inBtn"><label>${t("checkin")}</label><span id="inTxt">${t("addDate")}</span></button>
          <button id="outBtn"><label>${t("checkout")}</label><span id="outTxt">${t("addDate")}</span></button>
        </div>
        <div class="cal" id="cal"></div>
        <div class="guests"><div><b>${t("guestsLbl")}</b><div class="meta" style="margin:0">${t("max")} ${p.guests}</div></div>
          <div class="step"><button id="gMinus" aria-label="−">−</button><span id="gNum">1</span><button id="gPlus" aria-label="+">+</button></div></div>
        ${CARS_ON ? `<label class="addcar"><input type="checkbox" id="pkgOn"> <span>🚗 ${t("addCar")}</span></label>
        <div class="pkg" id="pkg" hidden>
          <label><b>${t("pkgCar")}</b><select id="pkgCar">${CARS.map(c => `<option value="${c.id}">${esc(tr(c.name))} — €${c.price} ${t("perDay")}</option>`).join("")}</select></label>
          <label><b>${t("place")}</b><select id="pkgPlace"><option value="ferizaj">${t("placeFerizaj")}</option><option value="airport">${t("placeAirport")}</option></select></label>
        </div>` : ""}
        <div class="breakdown" id="breakdown"></div>
        <button class="btn" id="reserve" disabled>${t("selectDates")}</button>
        <div class="form" id="form">
          <input id="fName" placeholder="${t("fName")}" autocomplete="name">
          <input id="fPhone" placeholder="${t("fPhone")}" autocomplete="tel">
          <input id="fEmail" type="email" placeholder="${t("fEmail")}" autocomplete="email">
          <textarea id="fMsg" rows="3" placeholder="${t("fMsg")}"></textarea>
          <button class="btn" id="send">${t("send")}</button>
        </div>
        <div class="done" id="done"></div>
        <div class="fine" id="fine">${t("fine")}</div>
        <div class="longhint">${t("longHint")} <a href="https://wa.me/${HOST_WHATSAPP}" target="_blank" rel="noopener">${t("askWa")} ↗</a></div>
      </aside>
    </div>`;

  const guideHTML = () => `
    <section class="guide-hero${GUIDE.photo ? " has-photo" : ""}">${GUIDE.photo ? `
      <img class="gh-img" src="${GUIDE.photo.src}" srcset="${small(GUIDE.photo.src)} 800w, ${GUIDE.photo.src} 1600w" sizes="100vw" alt="${GUIDE.photo.alt || "Centrum"}" fetchpriority="high">
      ${GUIDE.photo.author ? `<div class="gh-credit">Photo: <a href="${GUIDE.photo.source}" target="_blank" rel="noopener">${GUIDE.photo.author}</a>, <a href="${GUIDE.photo.licenceUrl}" target="_blank" rel="noopener license">${GUIDE.photo.licence}</a>, Wikimedia Commons</div>` : ""}` : ""}
      <div class="wrap">
      <a class="back" href="/${lang}/">${t("backHome")}</a>
      <div class="eyebrow" style="margin-top:28px">${t("where2")}</div>
      <h1>${tr(GUIDE.title)}</h1>
      <p>${tr(GUIDE.lead)}</p>
    </div></section>
    ${GUIDE.sections.map(sec => `
    <section class="guide-sec"><div class="wrap">
      <h2>${tr(sec.title)}</h2>
      <div class="guide-grid">${sec.items.map(it => `
        <article class="tip">
          <div class="eyebrow">${tr(it.time)}</div>
          <h3>${tr(it.name)}</h3>
          <p>${tr(it.text)}</p>
          <a class="maplink" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(it.q)}" target="_blank" rel="noopener">${t("mapBtn")} ↗</a>
        </article>`).join("")}
      </div>
    </div></section>`).join("")}
    <section class="guide-sec"><div class="wrap" style="text-align:center">
      <a class="pill" href="/${lang}/#stays"><i></i>${t("guideCta")}</a>
    </div></section>`;

  const carName = c => tr(c.name);
  const carTitle = c => `${carName(c)} — ${tr(c.subtitle)}`;
  const plDays = n => `${n} ${T[lang].days[n === 1 ? 0 : 1]}`;
  const credit = c => c.photoCredit ? `${t("photoBy")}: <a href="${c.photoCredit.source}" target="_blank" rel="noopener">${esc(c.photoCredit.author)}</a>, <a href="${c.photoCredit.licenceUrl}" target="_blank" rel="noopener license">${c.photoCredit.licence}</a>, Wikimedia Commons` : "";

  const carSvg = c => c.seatsLabel === "seats9"
    ? `<svg viewBox="0 0 120 60" aria-hidden="true"><path d="M8 44V22c0-5 3-9 8-9h56c5 0 8 2 11 6l13 14c3 1 8 3 8 8v3c0 2-1 3-3 3h-6"/><path d="M8 44h7m22 0h44"/><circle cx="26" cy="45" r="7"/><circle cx="92" cy="45" r="7"/><path d="M16 20h16v12H16zM38 20h16v12H38zM60 20h14l9 12H60z"/></svg>`
    : `<svg viewBox="0 0 120 60" aria-hidden="true"><path d="M10 42v-8c0-3 2-5 5-6l14-4 12-10c3-2 6-3 10-3h20c4 0 7 1 10 4l11 11c6 1 12 3 14 5 2 2 2 4 2 7v4c0 2-1 3-3 3h-6"/><path d="M10 42h8m24 0h46"/><circle cx="30" cy="43" r="7"/><circle cx="96" cy="43" r="7"/><path d="M36 25l9-8c2-1 4-2 6-2h10v10zM66 25V15h9c2 0 4 1 5 2l8 8z"/></svg>`;
  const carPhoto = (c, cls) => c.photos.length
    ? `<img class="${cls}" src="${small(c.photos[0])}" srcset="${small(c.photos[0])} 800w, ${c.photos[0]} 1600w" sizes="(max-width:860px) 100vw, 400px" alt="${esc(carTitle(c))}" loading="lazy" width="1600" height="1067">`
    : `<div class="${cls} nophoto">${carSvg(c)}<span>${t("photoSoon")}</span></div>`;
  const carCardHTML = c => `
    <a class="card carcard" href="${url(c)}" data-id="${c.id}">
      <div class="imgwrap">${carPhoto(c, "img")}
        ${c.example || c.photoCredit ? `<span class="examplebadge">${t("example")}</span>` : ""}</div>
      <div class="body">
        <div class="eyebrow">${c.features.slice(0, c.units > 1 ? 3 : 2).map(f => tr(CAR_FEATURES[f])).join(" · ")}</div>
        <h3>${esc(carName(c))} <span>— ${esc(tr(c.subtitle))}</span></h3>
        <div class="row">
          <span class="price"><b>€${c.price}</b> ${t("perDay")}</span>
          <span class="more"><i></i>${t("carView")}</span>
        </div>
        ${c.photoCredit ? `<div class="credit">${t("photoBy")}: ${esc(c.photoCredit.author)}, ${c.photoCredit.licence}</div>` : ""}
      </div>
    </a>`;

  const carDetailHTML = c => `
    <h1>${esc(carTitle(c))}</h1>
    <div class="meta">${t("carType")} · Ferizaj, Kosovo</div>
    <div class="carhero">${c.photos.length ? `<img src="${c.photos[0]}" alt="${esc(carTitle(c))}">` : carPhoto(c, "big")}${c.example || c.photoCredit ? `<span class="examplebadge">${t("example")}</span>` : ""}</div>
    ${c.photoCredit ? `<div class="credit">${credit(c)}</div>` : ""}
    <div class="layout">
      <div>
        <h2 style="font-size:22px">${t("carType")} · ${t("hostedBy")}</h2>
        <div class="facts-line">${[tr(CAR_FEATURES[c.seatsLabel]), c.features.includes("automatic") ? tr(CAR_FEATURES.automatic) : null].filter(Boolean).join(" · ")}</div>
        <div class="block"><p>${tr(c.description)}</p></div>
        <div class="block"><h2>${t("carIncl")}</h2><ul class="amen">${c.features.map(f => `<li>${tr(CAR_FEATURES[f])}</li>`).join("")}</ul></div>
        <div class="block" style="border:0"><h2>${t("carPickTitle")}</h2><ul class="paylist">${T[lang].carPickList.map(x => `<li>${x}</li>`).join("")}</ul></div>
      </div>

      <aside class="book">
        <div class="p">€${c.price} <small>${t("perDay")}</small></div>
        <div class="dates">
          <button id="inBtn"><label>${t("pickup")}</label><span id="inTxt">${t("addDate")}</span></button>
          <button id="outBtn"><label>${t("ret")}</label><span id="outTxt">${t("addDate")}</span></button>
        </div>
        <div class="cal" id="cal"></div>
        <label class="placesel"><b>${t("place")}</b>
          <select id="fPlace"><option value="ferizaj">${t("placeFerizaj")}</option><option value="airport">${t("placeAirport")}</option></select></label>
        <div class="breakdown" id="breakdown"></div>
        <button class="btn" id="reserve" disabled>${t("selectDates")}</button>
        <div class="form" id="form">
          <input id="fName" placeholder="${t("fName")}" autocomplete="name">
          <input id="fPhone" placeholder="${t("fPhone")}" autocomplete="tel">
          <input id="fEmail" type="email" placeholder="${t("fEmail")}" autocomplete="email">
          <textarea id="fMsg" rows="3" placeholder="${t("fMsg")}"></textarea>
          <button class="btn" id="send">${t("send")}</button>
        </div>
        <div class="done" id="done"></div>
        <div class="fine" id="fine">${t("carFine")}</div>
      </aside>
    </div>`;

  return { lang, t, tr, room, photoAlt, faqHTML, reviewsHTML, tourHTML, num, pl, title, facts, url, cardHTML, detailHTML, guideHTML, carName, carTitle, plDays, carCardHTML, carDetailHTML };
}

const SHARED = { CARS_ON, applyPrices, nightPrices, savePct, webPrice, FAQ, ROOM_T, stayPrice, LONG_STAY, AIRBNB_FEE_PCT, CARS, CAR_FEATURES, ITEMS, GUIDE, DEPOSIT_PCT, MAPS_ON, small, HOST_WHATSAPP, CLEANING_FEE, A, PROPERTIES, T, LANGS, LOCALE, SQ_MONTHS, SQ_MON_SHORT, SQ_DOWS, esc, bySlug, byId, make };
if (typeof module !== "undefined" && module.exports) module.exports = SHARED;
else { root.SHARED = SHARED; if (root.PRICES) applyPrices(root.PRICES); }

})(typeof window !== "undefined" ? window : globalThis);
