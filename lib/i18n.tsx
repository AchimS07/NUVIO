'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Locale = 'ro' | 'en' | 'hu';

export const LOCALES: Locale[] = ['ro', 'en', 'hu'];

const STORAGE_KEY = 'nuvio-locale';

const ro = {
  common: {
    callToBook: 'Rezervă telefonic',
    bookNow: 'Rezervă acum',
    openMenu: 'Deschide meniul',
    closeMenu: 'Închide meniul',
    language: 'Limba',
    rights: 'Toate drepturile rezervate.',
    directions: 'Indicații de drum',
    perNight: 'RON / noapte',
    whatsapp: 'Scrie-ne pe WhatsApp',
    previousSlide: 'Imaginea anterioară',
    nextSlide: 'Imaginea următoare',
    slideLabel: 'Imaginea',
  },
  nav: {
    home: 'Acasă',
    about: 'Despre noi',
    tariffs: 'Tarife',
    cabin: 'Cabana',
    contact: 'Contact',
  },
  home: {
    heroTitle: 'NUVIO',
    heroSubtitle: 'Aer curat și priveliști sălbatice de munte, la doar 1h10min de Cluj. Un refugiu pentru weekend sau vacanță.',
    seeTariffs: 'Vezi tarifele',
    introTitle: 'Bine ai venit la NUVIO',
    introBody:
      'Cabana noastră este aproape de centrul satului, dar se deschide spre o priveliște largă și sălbatică asupra munților. Nimic nu îți blochează vederea, nici copacii. Rezervările se fac direct, telefonic.',
    highlights: [
      { title: 'Aproape de sat', body: 'Acces ușor și centrul satului la câțiva pași de drum, cu peisajul în jurul tău.' },
      { title: 'Natură', body: 'Priveliști sălbatice și nestingherite, aer curat și drumeții chiar de la ușă.' },
      { title: 'Confort', body: 'Spații calde și primitoare, pregătite pentru familie sau prieteni.' },
    ],
    ctaTitle: 'Gata să rezervi?',
    ctaBody: 'Sună-ne și îți confirmăm disponibilitatea în câteva minute.',
  },
  about: {
    title: 'Despre noi',
    paragraphs: [
      'NUVIO începe cu o priveliște.',
      'În Măguri, în Munții Apuseni, construim o cabană cu ferestre mari, deschise către dealuri și cer. Ne place gândul că peisajul va face parte din fiecare zi petrecută aici. Din cafeaua de dimineață, dintr-o după-amiază cu jocuri în living, din momentele în care cineva întrerupe conversația cu un simplu „uite afară”.',
      'NUVIO prinde contur cu familiile și prietenii în minte. Cu copii care au mereu ceva de descoperit, cu mese la care mai rămâne lumea la povești și cu dimineți în care fiecare își găsește ritmul.',
      'Ne imaginăm lucrurile mici pe care le vei ține minte după plecare. Locul preferat lângă geam. Un nor urmărit de copii până dispare după deal. Lumina care schimbă camera spre seară. O conversație care a avut, în sfârșit, timp.',
      'Numele NUVIO este creat din asocierea dintre cer, lumină și priveliște. Îi dăm sens prin casa pe care o construim și prin felul în care ne dorim să te simți aici.',
      'La NUVIO, priveliștea se împarte cu ai tăi.',
    ],
  },
  tariffs: {
    title: 'Tarife',
    subtitle: 'Prețuri pe noapte, în funcție de sezon și de ziua sejurului',
    colSeason: 'Sezon',
    colWeekday: 'Luni – Joi',
    colWeekend: 'Vineri – Duminică',
    notesTitle: 'Informații utile',
    notes: [
      'Prețurile sunt exprimate în RON pe noapte.',
      'Șederea minimă poate varia în funcție de perioadă.',
      'Pentru date și disponibilitate, sună-ne.',
    ],
    callForDates: 'Verifică disponibilitatea',
  },
  cabin: {
    title: 'Cabana',
    subtitle: 'Un spațiu cald și primitor, înconjurat de munte',
    galleryTitle: 'Galerie foto',
    galleryEmpty: 'Fotografiile vor apărea aici în curând.',
    amenitiesTitle: 'Facilități',
    amenities: ['Încălzire și apă caldă', 'Bucătărie complet utilată și dotată', 'Wi-Fi Starlink', 'Parcare în curte', 'Deck de 60 mp cu priveliște fără obstacole', 'Fire Pit', 'Ciubăr electric', 'Foișor panoramic închis', 'Grătar', 'Cuptor de pizza', 'Chiuvetă și masă de lucru', 'Masă pentru 12 persoane'],
    locationTitle: 'Locație',
    locationBody: 'Cabana se află aproape de centrul satului, cu acces ușor și o priveliște sălbatică spre munte, nestingherită de copaci.',
  },
  contact: {
    title: 'Contact',
    subtitle: 'Sună-ne pentru rezervări sau pentru orice întrebare',
    phone: 'Telefon',
    address: 'Adresă',
    hours: 'Program rezervări',
    hoursValue: 'Zilnic, 09:00 – 21:00',
    mapTitle: 'Harta locației cabanei NUVIO',
    mapHint: 'Vezi locația pe hartă',
    bookNote: 'Rezervările se fac exclusiv telefonic.',
  },
  footer: {
    tagline: 'Cabană de închiriat în munte. Rezervări telefonic.',
    terms: 'Termeni și condiții',
    cookies: 'Politica cookies',
    cancellation: 'Politica de anulare',
    payment: 'Cum plătesc',
    dispute: 'Soluționarea alternativă a litigiilor',
    comingSoon: 'Textul acestei pagini va fi adăugat în curând.',
  },
  cookieBanner: {
    text: 'Folosim cookie-uri esențiale și reținem limba aleasă. Dacă apăsați „Am înțeles”, acceptați și măsurarea vizitelor și a performanței site-ului (Firebase Analytics și Performance). Harta Google din pagina Contact poate plasa propriile cookie-uri.',
    learnMore: 'Află mai multe',
    accept: 'Am înțeles',
  },
};

export type Dict = typeof ro;

const en: Dict = {
  common: {
    callToBook: 'Book by phone',
    bookNow: 'Book now',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    rights: 'All rights reserved.',
    directions: 'Get directions',
    perNight: 'RON / night',
    whatsapp: 'Message us on WhatsApp',
    previousSlide: 'Previous photo',
    nextSlide: 'Next photo',
    slideLabel: 'Photo',
  },
  nav: {
    home: 'Home',
    about: 'About Us',
    tariffs: 'Tariffs',
    cabin: 'The Cabin',
    contact: 'Contact',
  },
  home: {
    heroTitle: 'NUVIO',
    heroSubtitle: 'Clean air and wild mountain views, just 1h10min from Cluj. A retreat for a weekend or a holiday.',
    seeTariffs: 'See tariffs',
    introTitle: 'Welcome to NUVIO',
    introBody:
      'Our cabin is close to the village centre, yet it opens onto a wide, wild view of the mountains. Nothing blocks the view, not even trees. Bookings are made directly, by phone.',
    highlights: [
      { title: 'Close to the village', body: 'Easy access and the village centre nearby, with the landscape all around you.' },
      { title: 'Nature', body: 'Wild, unobstructed views and clean air, with hikes right from the door.' },
      { title: 'Comfort', body: 'Warm, welcoming spaces ready for family or friends.' },
    ],
    ctaTitle: 'Ready to book?',
    ctaBody: 'Give us a call and we will confirm availability within minutes.',
  },
  about: {
    title: 'About Us',
    paragraphs: [
      'NUVIO begins with a view.',
      'In Măguri, in the Apuseni Mountains, we are building a cabin with large windows that open onto the hills and the sky. We like the thought that the landscape will be part of every day spent here. From the morning coffee, from an afternoon of games in the living room, from the moments when someone interrupts a conversation with a simple "look outside".',
      'NUVIO takes shape with families and friends in mind. With children who always have something new to discover, with meals where people linger over stories, and with mornings in which everyone finds their own rhythm.',
      'We imagine the small things you will remember after you leave. Your favourite spot by the window. A cloud the children follow until it disappears behind the hill. The light that changes the room towards evening. A conversation that finally had time.',
      'The name NUVIO comes from the combination of sky, light and view. We give it meaning through the house we are building and through the way we want you to feel here.',
      'At NUVIO, the view is shared with your loved ones.',
    ],
  },
  tariffs: {
    title: 'Tariffs',
    subtitle: 'Nightly prices by season and by day of stay',
    colSeason: 'Season',
    colWeekday: 'Mon – Thu',
    colWeekend: 'Fri – Sun',
    notesTitle: 'Good to know',
    notes: [
      'Prices are in RON per night.',
      'Minimum stay may vary depending on the period.',
      'For dates and availability, give us a call.',
    ],
    callForDates: 'Check availability',
  },
  cabin: {
    title: 'The Cabin',
    subtitle: 'A warm, welcoming space surrounded by the mountains',
    galleryTitle: 'Photo gallery',
    galleryEmpty: 'Photos will appear here soon.',
    amenitiesTitle: 'Amenities',
    amenities: ['Heating and hot water', 'Fully equipped kitchen', 'Starlink Wi-Fi', 'Parking in the courtyard', '60 m² deck with an unobstructed view', 'Fire pit', 'Electric hot tub', 'Enclosed panoramic gazebo', 'Grill', 'Pizza oven', 'Sink and work counter', 'Table for 12 people'],
    locationTitle: 'Location',
    locationBody: 'The cabin is close to the village centre, with easy access and a wild, unobstructed view of the mountains.',
  },
  contact: {
    title: 'Contact',
    subtitle: 'Call us for bookings or any question',
    phone: 'Phone',
    address: 'Address',
    hours: 'Booking hours',
    hoursValue: 'Daily, 09:00 – 21:00',
    mapTitle: 'Map of the NUVIO cabin location',
    mapHint: 'See the location on the map',
    bookNote: 'Bookings are made exclusively by phone.',
  },
  footer: {
    tagline: 'Mountain cabin for rent. Bookings by phone.',
    terms: 'Terms and conditions',
    cookies: 'Cookie policy',
    cancellation: 'Cancellation policy',
    payment: 'How to pay',
    dispute: 'Alternative dispute resolution',
    comingSoon: 'The text of this page will be added soon.',
  },
  cookieBanner: {
    text: 'We use essential cookies and remember your chosen language. If you press "Got it", you also agree to visit and performance measurement (Firebase Analytics and Performance). The Google Maps embed on the Contact page may set its own cookies.',
    learnMore: 'Learn more',
    accept: 'Got it',
  },
};

const hu: Dict = {
  common: {
    callToBook: 'Foglalás telefonon',
    bookNow: 'Foglalj most',
    openMenu: 'Menü megnyitása',
    closeMenu: 'Menü bezárása',
    language: 'Nyelv',
    rights: 'Minden jog fenntartva.',
    directions: 'Útvonaltervezés',
    perNight: 'RON / éjszaka',
    whatsapp: 'Írj nekünk WhatsApp-on',
    previousSlide: 'Előző kép',
    nextSlide: 'Következő kép',
    slideLabel: 'Kép',
  },
  nav: {
    home: 'Főoldal',
    about: 'Rólunk',
    tariffs: 'Árak',
    cabin: 'A faház',
    contact: 'Kapcsolat',
  },
  home: {
    heroTitle: 'NUVIO',
    heroSubtitle: 'Tiszta levegő és vad hegyi panoráma, mindössze 1 óra 10 percre Kolozsvártól. Menedék hétvégére vagy nyaralásra.',
    seeTariffs: 'Árak megtekintése',
    introTitle: 'Üdvözöljük a NUVIO-ban',
    introBody:
      'Faházunk a falu központja közelében található, mégis széles, vad panorámára nyílik a hegyek felé. Semmi nem takarja a kilátást, még fa sem. A foglalás közvetlenül, telefonon történik.',
    highlights: [
      { title: 'Falu közelben', body: 'Könnyű megközelítés, a falu központja közel van, a táj pedig körülötted.' },
      { title: 'Természet', body: 'Vad, akadálytalan kilátás és tiszta levegő, túrázás közvetlenül az ajtónál.' },
      { title: 'Kényelem', body: 'Meleg, barátságos terek családnak vagy barátoknak.' },
    ],
    ctaTitle: 'Készen áll a foglalásra?',
    ctaBody: 'Hívjon minket, és perceken belül megerősítjük a szabad időpontokat.',
  },
  about: {
    title: 'Rólunk',
    paragraphs: [
      'A NUVIO egy kilátással kezdődik.',
      'Măguriban, a Bihari-hegységben egy olyan kabint építünk, amelynek nagy ablakai a dombok és az égbolt felé nyílnak. Szeretjük azt a gondolatot, hogy a táj része lesz minden itt töltött napnak. A reggeli kávétól, egy nappali társasjátékos délutánjától addig a pillanatig, amikor valaki egy egyszerű „nézz ki!” szóval megszakítja a beszélgetést.',
      'A NUVIO a családokat és a barátokat tartva szem előtt formálódik. Olyan gyerekekkel, akiknek mindig van mit felfedezniük, olyan asztaloknál, ahol az emberek szívesen maradnak a történetek mellett, és olyan reggelekkel, amikor mindenki megtalálja a maga ritmusát.',
      'Elképzeljük azokat az apró dolgokat, amelyekre a távozásod után is emlékezni fogsz. A kedvenc hely az ablak mellett. Egy felhő, amelyet a gyerekek addig követnek, míg el nem tűnik a domb mögött. Az estébe hajló fény, amely átformálja a szobát. Egy beszélgetés, amelynek végre jutott idő.',
      'A NUVIO név az ég, a fény és a kilátás összekapcsolásából született. A jelentést az épített házon keresztül adjuk neki, és azon keresztül, ahogyan szeretnénk, hogy itt jól érezd magad.',
      'A NUVIO-ban a kilátást a szeretteiddel osztod meg.',
    ],
  },
  tariffs: {
    title: 'Árak',
    subtitle: 'Éjszakánkénti árak szezon és a tartózkodás napja szerint',
    colSeason: 'Szezon',
    colWeekday: 'Hétfő – Csütörtök',
    colWeekend: 'Péntek – Vasárnap',
    notesTitle: 'Hasznos tudnivalók',
    notes: [
      'Az árak RON-ban, éjszakánként értendők.',
      'A minimum tartózkodás az időszaktól függően változhat.',
      'Dátumokért és szabad helyekért hívjon minket.',
    ],
    callForDates: 'Szabad időpontok ellenőrzése',
  },
  cabin: {
    title: 'A faház',
    subtitle: 'Meleg, barátságos tér a hegyek ölelésében',
    galleryTitle: 'Fotógaléria',
    galleryEmpty: 'A fotók hamarosan megjelennek itt.',
    amenitiesTitle: 'Felszereltség',
    amenities: ['Fűtés és meleg víz', 'Teljesen felszerelt konyha', 'Starlink Wi-Fi', 'Parkolás az udvarban', '60 m²-es terasz akadálytalan kilátással', 'Fire pit', 'Elektromos hordókád', 'Zárt panorámás pavilon', 'Grill', 'Pizzasütő kemence', 'Mosogató és munkaasztal', 'Asztal 12 személyre'],
    locationTitle: 'Helyszín',
    locationBody: 'A faház a falu központja közelében, könnyű megközelítéssel áll, vad, akadálytalan hegyi panorámával.',
  },
  contact: {
    title: 'Kapcsolat',
    subtitle: 'Hívjon foglalásért vagy bármilyen kérdésben',
    phone: 'Telefon',
    address: 'Cím',
    hours: 'Foglalási idő',
    hoursValue: 'Naponta, 09:00 – 21:00',
    mapTitle: 'A NUVIO faház helyszíne a térképen',
    mapHint: 'A helyszín megtekintése a térképen',
    bookNote: 'A foglalás kizárólag telefonon lehetséges.',
  },
  footer: {
    tagline: 'Hegyi faház kiadó. Foglalás telefonon.',
    terms: 'Általános szerződési feltételek',
    cookies: 'Sütikezelési szabályzat',
    cancellation: 'Lemondási szabályzat',
    payment: 'Fizetési módok',
    dispute: 'Alternatív vitarendezés',
    comingSoon: 'Az oldal szövege hamarosan elkészül.',
  },
  cookieBanner: {
    text: 'Elengedhetetlen sütiket használunk, és megjegyezzük a kiválasztott nyelvet. A „Rendben” gombra kattintva hozzájárul a látogatások és a teljesítmény méréséhez (Firebase Analytics és Performance). A Kapcsolat oldal Google Térképe saját sütiket helyezhet el.',
    learnMore: 'Tudj meg többet',
    accept: 'Rendben',
  },
};

export const dictionaries: Record<Locale, Dict> = { ro, en, hu };

export const LOCALE_LABELS: Record<Locale, string> = { ro: 'RO', en: 'EN', hu: 'HU' };

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dict;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('ro');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (saved && LOCALES.includes(saved)) setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = useMemo(() => ({ locale, setLocale, t: dictionaries[locale] }), [locale, setLocale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
