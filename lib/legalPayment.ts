import type { Locale } from './i18n';
import type { LegalDocument } from './legalTerms';

// Online and card payments are not functional yet; the page says so and describes the planned rules.
// {placeholders} are replaced with the business details from Firestore (site/content).
export const PAYMENT: Record<Locale, LegalDocument> = {
  ro: {
    intro:
      'Această politică explică termenii și condițiile sub care se efectuează plățile pentru rezervările făcute la cabana NUVIO. Prin efectuarea unei rezervări, acceptați termenii și condițiile descrise mai jos.',
    sections: [
      {
        title: 'Metode de plată acceptate',
        paragraphs: [
          'Plățile cu cardul și plățile online nu sunt încă disponibile pe site. Până atunci, rezervările se fac telefonic, la {phone}.',
          'Transfer bancar: datele bancare vă vor fi furnizate la solicitarea rezervării.',
          'Plata cu cardul de credit sau debit (Visa, MasterCard, Maestro) va fi disponibilă în curând. Vă vom anunța când această opțiune devine activă.',
          'La NUVIO, la momentul rezervării se plătește un avans, iar restul sumei se plătește la check-in.',
        ],
      },
      {
        title: 'Plăți securizate',
        paragraphs: [
          'Când plata online va fi disponibilă, tranzacțiile vor fi procesate printr-un procesator de plăți securizat. Toate datele de plată vor fi criptate.',
          'NUVIO nu va stoca și nu va accesa datele complete ale cardului dumneavoastră de credit sau debit.',
        ],
      },
      {
        title: 'Rezervări pentru weekend',
        paragraphs: [
          'Pentru zilele de weekend (vineri–duminică), rezervarea este permisă doar pentru un sejur minim de 2 nopți.',
        ],
      },
      {
        title: 'Anulări și rambursări',
        paragraphs: [
          'Anulări: dacă anulați cu cel puțin 14 zile înainte de check-in, avansul se rambursează integral. Dacă anulați cu mai puțin de 14 zile înainte de check-in, avansul nu se rambursează. Pentru detalii, consultați Politica de anulare.',
          'Rambursările se procesează în termen de 7 zile lucrătoare de la confirmarea anulării și se efectuează prin aceeași metodă de plată folosită la plata inițială.',
        ],
      },
      {
        title: 'Neplată',
        paragraphs: [
          'Neplata avansului la momentul rezervării va duce la anularea automată a rezervării.',
        ],
      },
      {
        title: 'Taxe suplimentare',
        paragraphs: [
          'În funcție de metoda de plată folosită sau de banca dumneavoastră, pot fi aplicate taxe suplimentare (de exemplu taxe de schimb valutar sau comisioane bancare internaționale). NUVIO nu este responsabil pentru aceste taxe și nu le poate rambursa.',
        ],
      },
      {
        title: 'Dispute și rezolvarea problemelor de plată',
        paragraphs: [
          'Dacă întâmpinați probleme legate de plată sau doriți să contestați o tranzacție, vă rugăm să ne contactați imediat la {email}. Vom investiga problema și vom încerca să o soluționăm cât mai curând posibil.',
        ],
      },
      {
        title: 'Contact',
        paragraphs: [
          'Pentru întrebări suplimentare despre plăți, ne puteți contacta la:',
          'Email: {email}',
          'Telefon: {phone}',
        ],
      },
    ],
    closing:
      'Prin efectuarea rezervării acceptați aceste condiții de plată. Vă mulțumim și vă așteptăm cu drag!',
  },
  en: {
    intro:
      'This policy explains the terms under which payments are made for bookings at the NUVIO cabin. By making a booking, you accept the terms and conditions described below.',
    sections: [
      {
        title: 'Accepted payment methods',
        paragraphs: [
          'Card and online payments are not yet available on the site. Until then, bookings are made by phone, at {phone}.',
          'Bank transfer: the bank details will be provided when you request a booking.',
          'Credit or debit card payment (Visa, MasterCard, Maestro) will be available soon. We will let you know when this option is active.',
          'At NUVIO, an advance is paid at the time of booking, and the remaining amount is paid at check-in.',
        ],
      },
      {
        title: 'Secure payments',
        paragraphs: [
          'When online payment is available, transactions will be processed by a secure payment processor. All payment details will be encrypted.',
          'NUVIO will not store or access your full credit or debit card details.',
        ],
      },
      {
        title: 'Weekend bookings',
        paragraphs: [
          'For weekend days (Friday to Sunday), a booking is only allowed for a minimum stay of 2 nights.',
        ],
      },
      {
        title: 'Cancellations and refunds',
        paragraphs: [
          'Cancellations: if you cancel at least 14 days before check-in, the advance is refunded in full. If you cancel less than 14 days before check-in, the advance is not refunded. For details, see the Cancellation policy.',
          'Refunds are processed within 7 working days of confirming the cancellation, using the same payment method used for the original payment.',
        ],
      },
      {
        title: 'Non-payment',
        paragraphs: [
          'Failure to pay the advance at the time of booking will result in the booking being cancelled automatically.',
        ],
      },
      {
        title: 'Additional fees',
        paragraphs: [
          'Depending on the payment method you use or your bank, additional fees may apply (for example currency exchange fees or international bank charges). NUVIO is not responsible for these fees and cannot refund them.',
        ],
      },
      {
        title: 'Disputes and payment problems',
        paragraphs: [
          'If you have a problem with a payment or wish to dispute a transaction, please contact us immediately at {email}. We will investigate the issue and try to resolve it as soon as possible.',
        ],
      },
      {
        title: 'Contact',
        paragraphs: [
          'For further questions about payments, you can contact us at:',
          'Email: {email}',
          'Phone: {phone}',
        ],
      },
    ],
    closing:
      'By making a booking you accept these payment terms. Thank you, and we look forward to welcoming you!',
  },
  hu: {
    intro:
      'Ez a szabályzat leírja, milyen feltételekkel történnek a fizetések a NUVIO faházba foglalt időpontokért. Foglalás leadásával elfogadja az alábbi feltételeket.',
    sections: [
      {
        title: 'Elfogadott fizetési módok',
        paragraphs: [
          'Kártyás és online fizetés még nem érhető el az oldalon. Addig a foglalások telefonon történnek, a {phone} számon.',
          'Banki átutalás: a bankszámla adatait foglalási kérésre küldjük el.',
          'Bank- vagy hitelkártyás fizetés (Visa, MasterCard, Maestro) hamarosan elérhető lesz. Értesítjük, amint ez az opció aktív lesz.',
          'A NUVIO-nál a foglaláskor előleget fizetnek, a fennmaradó összeget pedig az érkezéskor.',
        ],
      },
      {
        title: 'Biztonságos fizetés',
        paragraphs: [
          'Amint az online fizetés elérhető lesz, a tranzakciókat biztonságos fizetésfeldolgozó rendszeren keresztül bonyolítjuk. Minden fizetési adat titkosítva lesz.',
          'A NUVIO nem tárolja és nem éri el a bankkártyája teljes adatait.',
        ],
      },
      {
        title: 'Hétvégi foglalások',
        paragraphs: [
          'Hétvégére (péntektől vasárnapig) a foglalás csak legalább 2 éjszakás tartózkodásra lehetséges.',
        ],
      },
      {
        title: 'Lemondás és visszatérítés',
        paragraphs: [
          'Lemondás: ha legalább 14 nappal az érkezés előtt mond le, az előleget teljes egészében visszatérítjük. Ha az érkezés előtt kevesebb mint 14 nappal mond le, az előleg nem térítendő vissza. A részleteket a Lemondási szabályzat tartalmazza.',
          'A visszatérítést a lemondás megerősítésétől számított 7 munkanapon belül intézzük, az eredeti fizetéssel megegyező módon.',
        ],
      },
      {
        title: 'Nem fizetés',
        paragraphs: [
          'Ha az előleget a foglalás időpontjában nem fizetik ki, a foglalást automatikusan töröljük.',
        ],
      },
      {
        title: 'További díjak',
        paragraphs: [
          'A használt fizetési módtól vagy bankjától függően további díjak merülhetnek fel (például valutaváltási díj vagy nemzetközi banki költség). Ezekért a NUVIO nem felel, és nem téríti vissza őket.',
        ],
      },
      {
        title: 'Viták és fizetési problémák',
        paragraphs: [
          'Ha fizetési problémája van, vagy vitatni szeretne egy tranzakciót, kérjük, azonnal vegye fel velünk a kapcsolatot a {email} címen. Kivizsgáljuk a problémát, és minél hamarabb megoldjuk.',
        ],
      },
      {
        title: 'Kapcsolat',
        paragraphs: [
          'A fizetésekkel kapcsolatos további kérdéseivel a következő elérhetőségeken kereshet minket:',
          'E-mail: {email}',
          'Telefon: {phone}',
        ],
      },
    ],
    closing:
      'A foglalás leadásával elfogadja ezeket a fizetési feltételeket. Köszönjük, és szeretettel várjuk!',
  },
};
