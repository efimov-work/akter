'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PLAN_SPECS, PLANS } from '@/lib/content';
import { requestHref } from '@/lib/interest';
import PhotoViewer from './PhotoViewer';

export default function Plans() {
  const [plan, setPlan] = useState(0);
  const cur = PLANS[plan];

  return (
    <section className="sec light" id="plans">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2 className="disp h2 rv">Примеры планировок</h2>
          </div>
          <p className="lead rv r3">Схемы помогают сравнить помещения. Фактическую площадь, вид и перепланировки проверьте на осмотре.</p>
        </div>
        <div className="tabs rv" role="tablist" aria-label="Планировки">
          {PLANS.map((p, i) => (
            <button
              type="button"
              key={p.label}
              id={`plan-tab-${i}`}
              className={i === plan ? 'tab on' : 'tab'}
              role="tab"
              aria-selected={i === plan}
              aria-controls="plan-panel"
              tabIndex={i === plan ? 0 : -1}
              onKeyDown={(event) => {
                const target = event.key === 'Home' ? 0 : event.key === 'End' ? PLANS.length - 1
                  : event.key === 'ArrowRight' ? (i + 1) % PLANS.length
                  : event.key === 'ArrowLeft' ? (i - 1 + PLANS.length) % PLANS.length : null;
                if (target === null) return;
                event.preventDefault();
                setPlan(target);
                document.getElementById(`plan-tab-${target}`)?.focus();
              }}
              onClick={() => setPlan(i)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="plan rv" id="plan-panel" role="tabpanel" aria-labelledby={`plan-tab-${plan}`}>
          <figure className="plan-img">
            <PhotoViewer photos={PLANS} start={plan} label={`Увеличить: ${cur.label}`}>
              <img src={cur.img} alt={cur.alt} width={672} height={672} loading="lazy" decoding="async" />
            </PhotoViewer>
          </figure>
          <div>
            <div className="plan-area num" key={cur.area}>
              {cur.area}
              <small>м²</small>
            </div>
            <dl className="spec" key={`spec-${cur.area}`}>
              <div className="spec-row">
                <dt>Тип</dt>
                <dd>{cur.type}</dd>
              </div>
              {PLAN_SPECS.map(([k, v]) => (
                <div className="spec-row" key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <Link className="btn dark" href={requestHref(`Планировка: ${cur.label}`)} style={{ marginTop: 32 }}>
              Запросить цену <span className="arr" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
