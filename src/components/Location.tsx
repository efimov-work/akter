'use client';

import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { useState } from 'react';
import { COMPLEX, DIRECTIONS, DISTANCES, LOCATION_PHOTO, MAP_LINKS, NEARBY, SPOTS } from '@/lib/content';
import styles from './Location.module.css';

export default function Location() {
  const [activeId, setActiveId] = useState<string>(SPOTS[0].id);
  const current = SPOTS.find((spot) => spot.id === activeId) ?? SPOTS[0];

  return (
    <section id="location" className={styles.section} aria-labelledby="location-heading">
      <div className={styles.wrap}>
        <div className={styles.grid}>
          <div className={styles.mapCol}>
            <div className={styles.aerialBox}>
              <img
                src={LOCATION_PHOTO.img}
                alt={LOCATION_PHOTO.alt}
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
              />
              <div className={styles.aerialShade} aria-hidden="true" />

              {SPOTS.map((spot) => {
                const isSelected = spot.id === current.id;
                const alignRight = spot.x > 60;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    className={`${styles.pin} ${spot.main ? styles.pinMain : ''} ${isSelected ? styles.pinActive : ''} ${alignRight ? styles.pinLeft : ''}`}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-pressed={isSelected}
                    onClick={() => setActiveId(spot.id)}
                  >
                    <span className={styles.pinDot} aria-hidden="true" />
                    <span className={styles.pinTag}>{spot.name}</span>
                  </button>
                );
              })}

              <div className={styles.spotBanner} aria-live="polite">
                <strong>{current.name}</strong>
                <span>{current.meta}</span>
              </div>
            </div>

            <div className={styles.dirStrip} aria-label="Направления по побережью">
              {DIRECTIONS.map((dir) => (
                <div key={dir.name} className={styles.dirItem}>
                  <Compass size={15} strokeWidth={1.8} aria-hidden />
                  <span>{dir.name}</span>
                  <small>{dir.meta}</small>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.infoCol}>
            <h2 id="location-heading">{COMPLEX.street}</h2>
            <p className={styles.lead}>
              Микрорайон Приморье в Хостинском районе Сочи — парковая береговая линия между центром города и Мацестой, в окружении санаториев и отелей.
            </p>

            <dl className={styles.distances}>
              {DISTANCES.map((d) => (
                <div key={d.name}>
                  <dt>{d.name}</dt>
                  <dd>{d.time}</dd>
                </div>
              ))}
            </dl>

            <div className={styles.nearby}>
              <span>Рядом с комплексом:</span>
              <p>{NEARBY.join(', ')}</p>
            </div>

            <div className={styles.mapActions}>
              <a className={styles.mapBtn} href={MAP_LINKS.yandex} target="_blank" rel="noopener noreferrer">
                <MapPin size={16} strokeWidth={1.8} aria-hidden />
                <span>Яндекс Карты</span>
                <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden />
              </a>
              <a className={styles.mapBtnGhost} href={MAP_LINKS.gis} target="_blank" rel="noopener noreferrer">
                <span>2ГИС</span>
                <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
