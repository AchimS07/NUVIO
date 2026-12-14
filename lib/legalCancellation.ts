import type { Locale } from './i18n';
import type { LegalDocument } from './legalTerms';

// Refund tiers are proposed defaults and must be confirmed by the business owner before going live.
// {placeholders} are replaced with the business details from Firestore (site/content).
export const CANCELLATION: Record<Locale, LegalDocument> = {
  ro: {
    intro:
      'Această politică explică ce se întâmplă dacă anulați, modificați sau nu vă prezentați la o rezervare la cabana NUVIO. Ea completează secțiunea „Tarife, plată și anulări” din Termenii și condițiile.',
    sections: [
      {
        title: 'Cum anulați sau modificați rezervarea',
        paragraphs: [
          'Anulările și modificările se fac telefonic, la {phone}, sau prin email, la {email}.',
          'Data anulării este data la care primim mesajul sau apelul dumneavoastră.',
        ],
      },
      {
        title: 'Rambursarea avansului',
        paragraphs: [
          'Dacă anulați cu cel puțin 14 zile înainte de check-in, avansul se rambursează integral.',
          'Dacă anulați cu mai puțin de 14 zile înainte de check-in, avansul nu se rambursează.',
          'Rambursarea se face în cel mult 7 zile lucrătoare de la confirmarea anulării, prin aceeași metodă de plată folosită pentru avans.',
        ],
      },
      {
        title: 'Neprezentarea și plecarea anticipată',
        paragraphs: [
          'Dacă nu vă prezentați la data sosirii și nu ne-ați anunțat, rezervarea se consideră anulată, iar avansul nu se rambursează.',
          'Nopțile neutilizate din cauza plecării mai devreme nu se rambursează.',
        ],
      },
      {
        title: 'Modificarea datelor',
        paragraphs: [
          'O singură modificare de dată este gratuită, dacă este solicitată cu cel puțin 14 zile înainte de sosire și dacă există disponibilitate.',
          'Modificările făcute mai târziu sunt tratate ca o anulare urmată de o rezervare nouă.',
        ],
      },
      {
        title: 'Situații de forță majoră',
        paragraphs: [
          'Dacă cabana nu poate fi folosită din motive independente de voința noastră (de exemplu dezastre naturale, drumuri închise din cauza condițiilor meteo sau restricții oficiale), vă oferim, la alegere, rambursarea integrală a avansului sau o altă dată.',
          'Dacă anularea se datorează unei urgențe medicale, vă rugăm să ne contactați cât mai curând. Fiecare caz se analizează individual.',
        ],
      },
    ],
    closing:
      'Prin confirmarea rezervării acceptați această politică. Vă mulțumim pentru înțelegere și vă așteptăm cu drag!',
  },
  en: {
    intro:
      'This policy explains what happens if you cancel, change, or do not arrive for a booking at the NUVIO cabin. It supplements the "Rates, payment and cancellations" section of the Terms and conditions.',
    sections: [
      {
        title: 'How to cancel or change a booking',
        paragraphs: [
          'Cancellations and changes are made by phone, at {phone}, or by email, at {email}.',
          'The cancellation date is the date on which we receive your message or call.',
        ],
      },
      {
        title: 'Refund of the advance',
        paragraphs: [
          'If you cancel at least 14 days before check-in, the advance is refunded in full.',
          'If you cancel less than 14 days before check-in, the advance is not refunded.',
          'Refunds are made within 7 working days of confirming the cancellation, using the same payment method used for the advance.',
        ],
      },
      {
        title: 'No-show and early departure',
        paragraphs: [
          'If you do not arrive on the check-in date and have not told us, the booking is considered cancelled and the advance is not refunded.',
          'Nights not used because you leave early are not refunded.',
        ],
      },
      {
        title: 'Changing dates',
        paragraphs: [
          'One date change is free if requested at least 14 days before arrival and subject to availability.',
          'Later changes are treated as a cancellation followed by a new booking.',
        ],
      },
      {
        title: 'Force majeure',
        paragraphs: [
          'If the cabin cannot be used for reasons beyond our control (for example natural disasters, roads closed due to weather, or official restrictions), we offer you, at your choice, a full refund of the advance or another date.',
          'If cancellation is due to a medical emergency, please contact us as soon as possible. Each case is reviewed individually.',
        ],
      },
    ],
    closing:
      'By confirming a booking you accept this policy. Thank you for your understanding, and we look forward to welcoming you!',
  },
  hu: {
    intro:
      'Ez a szabályzat leírja, mi történik, ha lemondja, módosítja vagy nem érkezik meg a NUVIO faházba foglalt időpontra. Kiegészíti az Általános szerződési feltételek „Árak, fizetés és lemondások” pontját.',
    sections: [
      {
        title: 'Hogyan mondhatja le vagy módosíthatja a foglalást',
        paragraphs: [
          'Lemondást és módosítást telefonon, a {phone} számon, vagy e-mailben, a {email} címen kérhet.',
          'A lemondás dátuma az az időpont, amikor üzenetét vagy hívását megkapjuk.',
        ],
      },
      {
        title: 'Az előleg visszatérítése',
        paragraphs: [
          'Ha legalább 14 nappal az érkezés előtt mond le, az előleget teljes egészében visszatérítjük.',
          'Ha az érkezés előtt kevesebb mint 14 nappal mond le, az előleget nem térítjük vissza.',
          'A visszatérítést a lemondás megerősítésétől számított 7 munkanapon belül intézzük, az előleg fizetésével megegyező módon.',
        ],
      },
      {
        title: 'Meg nem jelenés és korai távozás',
        paragraphs: [
          'Ha nem érkezik meg az érkezés napján, és nem jelezte felénk, a foglalást lemondottnak tekintjük, az előleget pedig nem térítjük vissza.',
          'A korábbi távozás miatt ki nem használt éjszakákat nem térítjük vissza.',
        ],
      },
      {
        title: 'Az időpont módosítása',
        paragraphs: [
          'Egy alkalommal az időpont módosítása ingyenes, ha legalább 14 nappal az érkezés előtt kéri, és van szabad kapacitás.',
          'A későbbi módosításokat lemondásnak és új foglalásnak tekintjük.',
        ],
      },
      {
        title: 'Vis maior',
        paragraphs: [
          'Ha a faház tőlünk független okok miatt nem használható (például természeti katasztrófa, időjárás miatt lezárt utak vagy hatósági korlátozások), Ön választása szerint az előleg teljes visszatérítését vagy másik időpontot ajánlunk.',
          'Ha a lemondás orvosi vészhelyzet miatt szükséges, kérjük, minél hamarabb vegye fel velünk a kapcsolatot. Minden esetet egyedileg vizsgálunk meg.',
        ],
      },
    ],
    closing:
      'A foglalás megerősítésével elfogadja ezt a szabályzatot. Köszönjük megértését, és szeretettel várjuk!',
  },
};
