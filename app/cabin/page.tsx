'use client';

import Reveal from '@/components/Reveal';
import { useI18n } from '@/lib/i18n';
import { useSiteData } from '@/lib/useSiteData';

const PLACEHOLDER_TILES = 6;

type AmenityIconName = 'heat' | 'kitchen' | 'wifi' | 'parking' | 'deck' | 'fire' | 'hottub' | 'gazebo' | 'grill' | 'oven' | 'sink' | 'table';

// Order matches t.cabin.amenities in lib/i18n.tsx.
const AMENITY_ICONS: AmenityIconName[] = [
  'heat',
  'kitchen',
  'wifi',
  'parking',
  'deck',
  'fire',
  'hottub',
  'gazebo',
  'grill',
  'oven',
  'sink',
  'table',
];

const AMENITY_PATHS: Record<AmenityIconName, string[]> = {
  heat: ['M14 14.76V4a2 2 0 0 0-4 0v10.76a4 4 0 1 0 4 0z', 'M12 17v-4'],
  kitchen: ['M4 3v6a3 3 0 0 0 3 3v9', 'M7 3v6', 'M10 3v6a3 3 0 0 1-3 3', 'M17 22V3c-2 1-3 4-3 8h3'],
  wifi: ['M2 8.8a15 15 0 0 1 20 0', 'M5 12.5a10 10 0 0 1 14 0', 'M8.5 16a5 5 0 0 1 7 0'],
  parking: ['M3 11l2.5-6h13L21 11v6H3z', 'M5 17v2', 'M19 17v2', 'M7 14h.01', 'M17 14h.01'],
  deck: ['M2 20L9 8l4 6 2.5-3L22 20z'],
  fire: ['M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z'],
  hottub: ['M3 11h18v4a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z', 'M7 7c1 1 1 2 0 3', 'M12 7c1 1 1 2 0 3', 'M17 7c1 1 1 2 0 3'],
  gazebo: ['M2 10L12 3l10 7', 'M4 10v10h16V10', 'M9 20v-5h6v5'],
  grill: ['M3 12h18a9 9 0 0 1-18 0z', 'M8 21l1-3', 'M16 21l-1-3'],
  oven: ['M3 20h18', 'M5 20v-6a7 7 0 0 1 14 0v6', 'M9 20v-4a3 3 0 0 1 6 0v4'],
  sink: ['M3 10h18', 'M5 10v3a5 5 0 0 0 5 5h4a5 5 0 0 0 5-5v-3', 'M12 3v4', 'M12 7h4v3'],
  table: ['M3 9h18', 'M5 9v11', 'M19 9v11', 'M8 3v3', 'M12 3v3', 'M16 3v3'],
};

function AmenityIcon({ name }: { name: AmenityIconName }) {
  return (
    <svg
      className="amenity-icon"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {AMENITY_PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export default function CabinPage() {
  const { t } = useI18n();
  const { photos } = useSiteData();

  return (
    <div className="container">
      <header className="page-header">
        <Reveal>
          <h1>{t.cabin.title}</h1>
          <p className="lead">{t.cabin.subtitle}</p>
        </Reveal>
      </header>

      <section className="section" style={{ paddingTop: 16 }}>
        <Reveal>
          <h2 style={{ fontSize: '1.3rem' }}>{t.cabin.galleryTitle}</h2>
          <div className="gallery">
            {photos.length > 0
              ? photos.map((url, index) => (
                  <figure className="gallery-item" key={url}>
                    {/* Photos come from Firebase Storage, so plain img is used for static export. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={url} alt={`NUVIO ${index + 1}`} loading="lazy" />
                  </figure>
                ))
              : Array.from({ length: PLACEHOLDER_TILES }, (_, index) => (
                  <figure className="gallery-item" key={index} aria-hidden="true" />
                ))}
          </div>
          {photos.length === 0 && <p className="muted small">{t.cabin.galleryEmpty}</p>}
        </Reveal>

        <Reveal>
          <h2 style={{ fontSize: '1.3rem', marginTop: 40 }}>{t.cabin.amenitiesTitle}</h2>
          <ul className="amenities">
            {t.cabin.amenities.map((item, index) => (
              <li key={item}>
                <AmenityIcon name={AMENITY_ICONS[index]} />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <h2 style={{ fontSize: '1.3rem', marginTop: 40 }}>{t.cabin.locationTitle}</h2>
          <p>{t.cabin.locationBody}</p>
        </Reveal>
      </section>
    </div>
  );
}
