'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { LOTS } from '@/lib/content';
import { requestHref } from '@/lib/interest';
import ImageGallery from './ImageGallery';
import styles from './Lots.module.css';

type CategoryFilter = 'all' | 'penthouse' | 'terrace' | 'apartment';

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'Все лоты' },
  { id: 'penthouse', label: 'Пентхаус' },
  { id: 'terrace', label: 'С террасой' },
  { id: 'apartment', label: 'С ремонтом' }
];

function LotCard({ lot }: { lot: (typeof LOTS)[number] }) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const url = requestHref(`Лот: ${lot.title}, ${lot.area} м², ${lot.price} млн ₽`);

  const images = lot.photos.map((photo) => ({
    src: photo.img,
    alt: photo.alt,
    label: `${lot.title} (${lot.area} м²)`,
    detail: `${lot.floor}, ${lot.rooms}. Ориентир стоимости: ${lot.price} млн ₽.`,
    requestUrl: url
  }));

  return (
    <article id={lot.id} className={styles.card}>
      <div className={styles.mediaCol}>
        <ImageGallery
          title={`${lot.title}, ${lot.area} м²`}
          images={images}
          selectedIndex={photoIndex}
          onSelect={setPhotoIndex}
          className={styles.mainList}
          thumbnailClassName={styles.mainTrigger}
          thumbnailWidth={900}
          thumbnailHeight={600}
          actionLabel="Запросить условия"
        />

        <div className={styles.thumbs} role="group" aria-label={`Фотографии: ${lot.title}`}>
          {lot.photos.map((photo, i) => (
            <button
              key={photo.img}
              type="button"
              className={styles.thumb}
              aria-label={`Показать фото ${i + 1}: ${photo.alt}`}
              aria-pressed={photoIndex === i}
              onClick={() => setPhotoIndex(i)}
            >
              <img src={photo.thumb} alt="" width={120} height={80} loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      <div className={styles.bodyCol}>
        <div className={styles.priceRow}>
          <strong className={styles.price}>{lot.price} млн ₽</strong>
          <span className={styles.floorBadge}>{lot.floor}</span>
        </div>

        <h3 className={styles.lotTitle}>{lot.title}</h3>

        <dl className={styles.specs}>
          <div>
            <dt>Площадь</dt>
            <dd>{lot.area} м²</dd>
          </div>
          <div>
            <dt>Формат</dt>
            <dd>{lot.rooms}</dd>
          </div>
        </dl>

        <p className={styles.text}>{lot.text}</p>

        <ul className={styles.tags}>
          {lot.tags.map((tag) => (
            <li key={tag}>
              <Check size={14} strokeWidth={2} aria-hidden />
              <span>{tag}</span>
            </li>
          ))}
        </ul>

        <div className={styles.footer}>
          <Link className={styles.cta} href={url}>
            Запросить условия <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Lots({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const visibleLots = filter === 'all' ? LOTS : LOTS.filter((lot) => lot.category === filter);

  return (
    <section id="lots" className={styles.section} aria-labelledby="lots-heading">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <div>
            <h2 id="lots-heading">Избранные лоты в комплексе</h2>
            <p className={styles.sub}>
              Актуальные предложения с прямыми видами на Чёрное море: от готовых видовых апартаментов до пентхауса с террасой и джакузи.
            </p>
          </div>
          {compact && (
            <Link className={styles.allLink} href="/apartments">
              Все лоты и планировки <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
            </Link>
          )}
        </div>

        <div className={styles.filterRow} role="group" aria-label="Фильтр лотов">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={styles.filterBtn}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className={styles.list}>
          {visibleLots.map((lot) => (
            <LotCard key={lot.id} lot={lot} />
          ))}
        </div>
      </div>
    </section>
  );
}
