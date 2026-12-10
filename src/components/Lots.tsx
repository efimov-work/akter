'use client';

import Link from 'next/link';
import { useState } from 'react';
import { LOTS } from '@/lib/content';
import { requestHref } from '@/lib/interest';
import PhotoViewer from './PhotoViewer';

type Lot = (typeof LOTS)[number];

function LotCard({ lot, featured }: { lot: Lot; featured?: boolean }) {
  const [cur, setCur] = useState(0);
  const name = `${lot.title}, ${lot.area} м²`;

  return (
    <article className={`lot rv${featured ? ' lot-day' : ''}`}>
      <div className="lot-ph">
        <PhotoViewer photos={lot.photos} start={cur} label={`Открыть фото: ${lot.title}`}>
          <img src={lot.photos[cur].img} alt={lot.photos[cur].alt} width={1000} height={667} loading="lazy" decoding="async" />
        </PhotoViewer>
        <div className="lot-thumbs" role="group" aria-label={`Фото: ${name}`}>
          {lot.photos.map((p, i) => (
            <button type="button" key={p.thumb} className={i === cur ? 'on' : ''} onClick={() => setCur(i)} aria-label={p.alt} aria-pressed={i === cur}>
              <img src={p.thumb} alt="" width={360} height={240} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>
      <div className="lot-body">
        <h3 className="disp lot-title">{lot.title}</h3>
        <dl className="lot-spec">
          <div>
            <dt>Площадь</dt>
            <dd>{lot.area} м²</dd>
          </div>
          <div>
            <dt>Этаж</dt>
            <dd>{lot.floor}</dd>
          </div>
          <div>
            <dt>Планировка</dt>
            <dd>{lot.rooms}</dd>
          </div>
        </dl>
        <p className="lot-text">{lot.text}</p>
        <ul className="lot-tags">
          {lot.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <Link className="btn" href={requestHref(`Пример лота: ${name}`)}>
          Запросить похожий лот <span className="arr" aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default function Lots() {
  const [day, ...rest] = LOTS;
  return (
    <section className="sec" id="lots">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2 className="disp h2 rv">Примеры апартаментов</h2>
          </div>
          <p className="lead rv r3">Фотографии и характеристики из подборки. Актуальность, комплектацию и цену подтверждают по конкретному лоту.</p>
        </div>
        <LotCard lot={day} featured />
        <div className="lots">
          {rest.map((l) => (
            <LotCard lot={l} key={l.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
