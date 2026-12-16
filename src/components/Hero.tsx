import { ArrowUpRight, MapPin } from 'lucide-react';
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { COMPLEX, HERO_ALT, HERO_STATS } from '@/lib/content';
import { requestHref } from '@/lib/interest';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.backdrop} aria-hidden="true">
        <img
          className={styles.photo}
          src={asset('/assets/hero-1200.webp')}
          srcSet={`${asset('/assets/hero-1200.webp')} 1200w, ${asset('/assets/hero.webp')} 1680w`}
          sizes="100vw"
          alt={HERO_ALT}
          width={1680}
          height={1118}
          fetchPriority="high"
          decoding="async"
        />
        <div className={styles.scrim} />
      </div>

      <div className={styles.inner}>
        <div className={styles.copy}>
          <div className={styles.meta}>
            <Link href="/location" className={styles.addrLink}>
              <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>{COMPLEX.locality}, {COMPLEX.street}</span>
            </Link>
          </div>

          <h1 id="hero-heading" className={styles.title}>
            Актёр Гэлакси — апартаменты у моря в Сочи
          </h1>

          <p className={styles.lead}>
            Deluxe-апартаменты на первой линии моря: собственный пляж 200 м, закрытый парк 6 га, SPA с бассейном и лоты от 35 до 500 м².
          </p>

          <div className={styles.actions}>
            <a className={styles.primary} href="#lots">
              Смотреть лоты
            </a>
            <Link className={styles.secondary} href={requestHref('Подборка актуальных лотов в Актёр Гэлакси')}>
              Получить подборку <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <dl className={styles.facts}>
          {HERO_STATS.map((item) => (
            <div key={item.label} className={styles.fact}>
              <dd>{item.value}</dd>
              <dt>{item.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
