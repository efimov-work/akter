import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import Link from 'next/link';
import Hero from '@/components/Hero';
import RequestForm from '@/components/RequestForm';
import { asset } from '@/lib/asset';
import { ARCH_FACTS, COMPLEX, DISTANCES, LOTS, MAP_LINKS, PLANS } from '@/lib/content';
import { buildJsonLd } from '@/lib/seo';
import RouteFrame from '@/components/RouteFrame';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <RouteFrame>
      <Hero />

      <section id="lots" className={styles.lotsPreview} aria-labelledby="lots-preview-heading">
        <div className={styles.wrap}>
          <div className={styles.sectionHeadDark}>
            <div>
              <h2 id="lots-preview-heading">Избранные предложения</h2>
              <p className={styles.leadDark}>
                Три флагманских апартамента из актуального предложения — с террасами, готовым ремонтом и панорамой Чёрного моря.
              </p>
            </div>
            <Link className={styles.ghostLink} href="/apartments">
              <span>Все лоты и фильтр</span>
              <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
            </Link>
          </div>

          <div className={styles.lotCards}>
            {LOTS.map((lot) => (
              <Link key={lot.id} href={`/apartments#${lot.id}`} className={styles.lotCard}>
                <div className={styles.lotThumb}>
                  <img
                    src={lot.photos[0].img}
                    alt={lot.photos[0].alt}
                    width={960}
                    height={640}
                    loading="lazy"
                  />
                </div>
                <div className={styles.lotBody}>
                  <div className={styles.lotMeta}>
                    <span className={styles.lotPrice}>{lot.price} млн ₽</span>
                    <span className={styles.lotSize}>{lot.area} м²</span>
                  </div>
                  <h3 className={styles.lotTitle}>{lot.title}</h3>
                  <p className={styles.lotFloor}>{lot.floor}</p>
                  <span className={styles.lotMore}>
                    Смотреть галерею и параметры <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.formatsStrip} aria-labelledby="formats-strip-heading">
        <div className={styles.wrap}>
          <div className={styles.sectionHeadLight}>
            <div>
              <h2 id="formats-strip-heading">Типовые форматы от 71 до 112 м²</h2>
              <p className={styles.leadLight}>
                Выберите подходящую площадь и откройте поэтажные схемы, габариты комнат и ценовые ориентиры в каталоге.
              </p>
            </div>
            <Link className={styles.darkLink} href="/apartments#plans">
              <span>Открыть планировки</span>
              <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
            </Link>
          </div>

          <div className={styles.formatGrid}>
            {PLANS.map((plan) => (
              <Link key={plan.id} href="/apartments#plans" className={styles.formatCard}>
                <strong className={styles.formatArea}>{plan.short}</strong>
                <span className={styles.formatType}>{plan.type}</span>
                <span className={styles.formatPrice}>{plan.priceHint}</span>
                <span className={styles.formatAction}>
                  Чертеж и детали <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.highlight} aria-labelledby="arch-highlight-heading">
        <div className={styles.wrap}>
          <div className={styles.highlightGrid}>
            <div className={styles.archMedia}>
              <img
                src={asset('/assets/arch-dome-hd.webp')}
                alt="Комплекс «Актёр Гэлакси» с остеклённым куполом атриума вечером"
                width={1440}
                height={1440}
                loading="lazy"
              />
            </div>

            <div className={styles.archBody}>
              <h2 id="arch-highlight-heading">Архитектура у моря и парк 6 га</h2>
              <p className={styles.leadDark}>
                Каскадный корпус с волнообразными террасами обращён к Чёрному морю, а центр здания образует просторный крытый атриум со стеклянной кровлей. Вокруг комплекса — закрытый парк, собственный пляж, SPA и 4-уровневый подземный паркинг.
              </p>

              <dl className={styles.archFacts}>
                {ARCH_FACTS.map((item) => (
                  <div key={item.label} className={styles.archFact}>
                    <dd>{item.value}</dd>
                    <dt>{item.label}</dt>
                  </div>
                ))}
              </dl>

              <dl className={styles.distances}>
                {DISTANCES.map((d) => (
                  <div key={d.name}>
                    <dt>{d.name}</dt>
                    <dd>{d.time}</dd>
                  </div>
                ))}
              </dl>

              <div className={styles.linksRow}>
                <Link className={styles.champagneBtn} href="/complex">
                  Архитектура и инфраструктура <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
                </Link>
                <Link className={styles.ghostLink} href="/location">
                  <Compass size={16} strokeWidth={1.8} aria-hidden />
                  <span>Карта побережья</span>
                </Link>
                <Link className={styles.ghostLink} href="/investment">
                  <span>Калькулятор аренды</span>
                  <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.consult} aria-labelledby="consult-heading">
        <div className={styles.wrap}>
          <div className={styles.consultGrid}>
            <div className={styles.consultInfo}>
              <h2 id="consult-heading">Подбор и показ апартаментов</h2>
              <p className={styles.consultLead}>
                Подберём актуальные лоты с готовым ремонтом или в черновой отделке, подготовим расчёт доходности и организуем очный или онлайн-просмотр.
              </p>

              <div className={styles.consultMeta}>
                <div className={styles.metaRow}>
                  <MapPin size={18} strokeWidth={1.8} aria-hidden />
                  <span>{COMPLEX.locality}, {COMPLEX.district}, {COMPLEX.street}</span>
                </div>
                <div className={styles.metaLinks}>
                  <a href={MAP_LINKS.yandex} target="_blank" rel="noopener noreferrer">
                    Яндекс Карты <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden />
                  </a>
                  <a href={MAP_LINKS.gis} target="_blank" rel="noopener noreferrer">
                    2ГИС <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden />
                  </a>
                  <Link href="/guide">
                    Гид покупателя (30 статей) <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden />
                  </Link>
                </div>
              </div>
            </div>

            <div className={styles.consultForm}>
              <RequestForm />
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c') }}
      />
    </RouteFrame>
  );
}
