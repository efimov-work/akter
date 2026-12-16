import { ArrowUpRight, MapPin } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Architecture from '@/components/Architecture';
import Calculator from '@/components/Calculator';
import Gallery from '@/components/Gallery';
import Infrastructure from '@/components/Infrastructure';
import Location from '@/components/Location';
import Lots from '@/components/Lots';
import Plans from '@/components/Plans';
import RequestForm from '@/components/RequestForm';
import RouteFrame from '@/components/RouteFrame';
import { asset } from '@/lib/asset';
import { COMPLEX, MAP_LINKS } from '@/lib/content';
import { guideMetadata } from '@/lib/guide';
import styles from './section.module.css';

const pages = {
  apartments: {
    label: 'Апартаменты',
    title: 'Планировки и лоты «Актёр Гэлакси»',
    description: 'Четыре типовые планировки (71–112 м²) и флагманские видовые лоты от 82 до 230 млн ₽ с панорамой Чёрного моря.',
    image: '/assets/lots/p300-3.webp',
    imageAlt: 'Гостиная пентхауса с окнами на море'
  },
  complex: {
    label: 'Комплекс',
    title: 'Комплекс «Актёр Гэлакси»',
    description: 'Апарт-комплекс Deluxe на Курортном проспекте в Сочи. Собственный пляж 200 м, закрытый парк 6 га, SPA-центр и атриум под стеклянной кровлей.',
    image: '/assets/arch-dome-hd.webp',
    imageAlt: 'Комплекс «Актёр Гэлакси» с остеклённым куполом атриума'
  },
  location: {
    label: 'Район',
    title: 'Курортный проспект, 105',
    description: 'Первая береговая линия в микрорайоне Приморье между центром Сочи и Мацестой. Ориентиры, маршруты и выезд к морю.',
    image: '/assets/location-aerial.webp',
    imageAlt: 'Побережье Сочи в районе Приморье с воздуха'
  },
  investment: {
    label: 'Аренда',
    title: 'Аренда апартаментов и доходность',
    description: 'Сценарный расчёт доходности при разных ставках, годовой загрузке и расходах на доверительное управление.',
    image: '/assets/gallery-terraces-hd.webp',
    imageAlt: 'Террасы комплекса с видом на море'
  },
  contacts: {
    label: 'Контакты',
    title: 'Подбор и просмотр апартаментов',
    description: 'Оставьте заявку, чтобы получить актуальную подборку лотов, запросить планировки или согласовать просмотр в Сочи.'
  }
} as const;

type PageKey = keyof typeof pages;
type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}

async function getPage(params: Props['params']) {
  const { section } = await params;
  if (!Object.hasOwn(pages, section)) notFound();
  return section as PageKey;
}

export async function generateMetadata({ params }: Props) {
  const section = await getPage(params);
  const page = pages[section];
  return guideMetadata(
    `/${section}`,
    page.title,
    page.description,
    'image' in page ? { img: asset(page.image), alt: page.imageAlt } : undefined,
    'website'
  );
}

function Related({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <section className={styles.related}>
      <div className={styles.wrap}>
        <h2>{title}</h2>
        <ul>
          {links.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default async function SectionPage({ params }: Props) {
  const section = await getPage(params);
  const page = pages[section];

  return (
    <RouteFrame>
      <section className={styles.intro}>
        <div className={styles.wrap}>
          <nav className={styles.crumbs} aria-label="Путь по сайту">
            <Link href="/">Главная</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{page.label}</span>
          </nav>

          <div className={`${styles.introGrid} ${'image' in page ? styles.hasPhoto : ''}`}>
            <div>
              <h1>{page.title}</h1>
              <p className={styles.lead}>{page.description}</p>
              <nav className={styles.jumps} aria-label="На странице">
                {section === 'apartments' && (
                  <>
                    <a href="#lots">Избранные лоты</a>
                    <a href="#plans">Схемы планировок</a>
                    <Link href="/contacts">Запросить подборку</Link>
                  </>
                )}
                {section === 'complex' && (
                  <>
                    <a href="#arch">Архитектура</a>
                    <a href="#infra">Инфраструктура</a>
                    <a href="#gallery">Галерея</a>
                  </>
                )}
                {section === 'investment' && (
                  <>
                    <a href="#calc">Калькулятор</a>
                    <Link href="/guide/pod-sdachu">Как выбрать апартамент под сдачу</Link>
                  </>
                )}
                {section === 'location' && (
                  <>
                    <a href="#location">Карта и ориентиры</a>
                    <Link href="/guide/kak-dobratsya">Как добраться</Link>
                  </>
                )}
              </nav>
            </div>

            {'image' in page && (
              <div className={styles.introMedia}>
                <img src={asset(page.image)} alt={page.imageAlt} width={960} height={600} fetchPriority="high" />
              </div>
            )}
          </div>
        </div>
      </section>

      {section === 'apartments' && (
        <>
          <Lots />
          <Plans />
          <Related
            title="Перед просмотром"
            links={[
              { href: '/guide/ceny', label: 'Как сравнивать цены апартаментов' },
              { href: '/guide/planirovki', label: 'Как читать планировку' },
              { href: '/guide/osmotr', label: 'Чек-лист осмотра' }
            ]}
          />
        </>
      )}

      {section === 'complex' && (
        <>
          <Architecture />
          <Infrastructure />
          <Gallery />
        </>
      )}

      {section === 'location' && (
        <>
          <Location />
          <Related
            title="Пешком и на транспорте"
            links={[
              { href: '/guide/primorye', label: 'Микрорайон Приморье' },
              { href: '/guide/plyazh', label: 'Маршрут к пляжу 200 м' },
              { href: '/complex#gallery', label: 'Фотографии комплекса' }
            ]}
          />
        </>
      )}

      {section === 'investment' && (
        <>
          <Calculator />
          <Related
            title="Что заложить в расчёт"
            links={[
              { href: '/guide/rashody', label: 'Расходы владельца' },
              { href: '/guide/upravlenie', label: 'Доверительное управление' },
              { href: '/guide/posutochno', label: 'Особенности посуточной аренды' }
            ]}
          />
        </>
      )}

      {section === 'contacts' && (
        <>
          <section className={styles.contactsBand}>
            <div className={styles.wrap}>
              <div className={styles.contactsGrid}>
                <div className={styles.contactCard}>
                  <h2>Адрес и просмотр</h2>
                  <p>
                    Апарт-комплекс {COMPLEX.name} расположен на первой линии Чёрного моря. Организуем очный осмотр лотов или видеопоказ с презентацией планировок.
                  </p>
                  <div className={styles.contactItem}>
                    <MapPin size={18} strokeWidth={1.8} aria-hidden />
                    <span>{COMPLEX.locality}, {COMPLEX.district}, {COMPLEX.street}</span>
                  </div>
                  <div className={styles.contactLinks}>
                    <a href={MAP_LINKS.yandex} target="_blank" rel="noopener noreferrer">
                      Яндекс Карты <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden />
                    </a>
                    <a href={MAP_LINKS.gis} target="_blank" rel="noopener noreferrer">
                      2ГИС <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden />
                    </a>
                  </div>
                </div>

                <div className={styles.formCard}>
                  <h2>Оставить заявку</h2>
                  <RequestForm />
                </div>
              </div>
            </div>
          </section>

          <Related
            title="Покупка в готовом комплексе"
            links={[
              { href: '/guide/kupit-apartamenty', label: 'Порядок покупки апартаментов' },
              { href: '/guide/dokumenty', label: 'Какие документы проверить' },
              { href: '/location', label: `${COMPLEX.street} на карте` }
            ]}
          />
        </>
      )}
    </RouteFrame>
  );
}
