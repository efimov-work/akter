import Link from 'next/link';
import { asset } from '@/lib/asset';
import { COMPLEX, HERO_ALT } from '@/lib/content';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg">
        <div className="hero-photo">
          <img
            src={asset('/assets/hero.webp')}
            srcSet={`${asset('/assets/hero-1200.webp')} 1200w, ${asset('/assets/hero.webp')} 1680w`}
            sizes="100vw"
            alt={HERO_ALT}
            width={1680}
            height={1118}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="glow" aria-hidden="true" />
      </div>
      <div className="wrap" style={{ width: '100%' }}>
        <div className="hero-grid">
          <div>
            <p className="kick fade">
              {COMPLEX.locality}, {COMPLEX.street}
            </p>
            <h1 className="disp h1">
              <span className="ln"><span>Актёр Гэлакси</span></span>
              <span className="ln"><span><em>Апартаменты в Сочи</em></span></span>
            </h1>
            <p className="lead fade d2 hero-summary">Комплекс на Курортном проспекте. Планировки, покупка и расчёт аренды.</p>
            <div className="cta-row fade d3">
              <Link className="btn" href="/apartments">Посмотреть планировки <span className="arr" aria-hidden="true">→</span></Link>
              <Link className="btn ghost" href="/investment#calc">Рассчитать аренду</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
