'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { PLAN_SPECS, PLANS } from '@/lib/content';
import { requestHref } from '@/lib/interest';
import ImageGallery from './ImageGallery';
import styles from './Plans.module.css';

export default function Plans({ compact = false }: { compact?: boolean }) {
  const [index, setIndex] = useState(0);
  const current = PLANS[index];

  const images = PLANS.map((plan) => ({
    src: plan.img,
    alt: plan.alt,
    label: `${plan.type}, ${plan.area} м²`,
    detail: `${plan.roomsDetail} ${plan.priceHint}.`,
    requestUrl: requestHref(`Планировка: ${plan.type}, ${plan.area} м²`)
  }));

  return (
    <section id="plans" className={styles.section} aria-labelledby="plans-heading">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <div>
            <h2 id="plans-heading">Планировки апартаментов</h2>
            <p className={styles.sub}>
              Четыре типовые планировки с выходом на видовые террасы. Нажмите на схему, чтобы открыть её в полном размере.
            </p>
          </div>
          {compact && (
            <Link className={styles.allLink} href="/apartments">
              Каталог и реальные лоты <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
            </Link>
          )}
        </div>

        <div className={styles.board}>
          <div className={styles.info}>
            <div className={styles.tabs} role="group" aria-label="Выбрать планировку">
              {PLANS.map((plan, i) => (
                <button
                  key={plan.id}
                  type="button"
                  className={styles.tab}
                  aria-pressed={index === i}
                  onClick={() => setIndex(i)}
                >
                  {plan.short}
                </button>
              ))}
            </div>

            <div className={styles.areaBlock} aria-live="polite">
              <strong key={current.area} className={styles.areaValue}>
                {current.area} м²
              </strong>
              <span className={styles.areaSub}>{current.type}</span>
              <span className={styles.priceHint}>{current.priceHint}</span>
            </div>

            <p className={styles.desc}>{current.roomsDetail}</p>

            <dl className={styles.specs}>
              {PLAN_SPECS.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className={styles.actions}>
              <Link className={styles.primaryBtn} href={images[index].requestUrl}>
                Запросить наличие <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
              </Link>
            </div>
          </div>

          <div className={styles.blueprintCol}>
            <ImageGallery
              title={`${current.type}, ${current.area} м²`}
              images={images}
              selectedIndex={index}
              onSelect={setIndex}
              className={styles.sheetList}
              thumbnailClassName={styles.sheet}
              thumbnailWidth={672}
              thumbnailHeight={672}
              actionLabel="Запросить наличие"
              isPlan
            />
          </div>
        </div>
      </div>
    </section>
  );
}
