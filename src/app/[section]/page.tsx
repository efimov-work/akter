import Link from 'next/link';
import { notFound } from 'next/navigation';
import Architecture from '@/components/Architecture';
import Calculator from '@/components/Calculator';
import Gallery from '@/components/Gallery';
import Infrastructure from '@/components/Infrastructure';
import Location from '@/components/Location';
import Lots from '@/components/Lots';
import Plans from '@/components/Plans';
import Request from '@/components/Request';
import RouteFrame from '@/components/RouteFrame';
import { asset } from '@/lib/asset';
import { COMPLEX } from '@/lib/content';
import { guideMetadata } from '@/lib/guide';

const pages = {
  apartments: {
    label: 'Апартаменты', title: 'Планировки «Актёр Гэлакси»',
    description: 'Схемы апартаментов и примеры лотов. Для покупки уточните доступность, состав отделки и цену конкретного объекта.',
    image: '/assets/lots/p300-3.webp', imageAlt: 'Гостиная пентхауса с окнами на море'
  },
  complex: {
    label: 'Комплекс', title: 'Комплекс «Актёр Гэлакси»',
    description: 'Апарт-комплекс на Курортном проспекте в Хостинском районе Сочи. Архитектура SPEECH, террасы и остеклённый атриум.',
    image: '/assets/arch-facade.webp', imageAlt: 'Каскад террас фасада «Актёр Гэлакси»'
  },
  location: {
    label: 'Район', title: 'Курортный проспект, 105',
    description: 'Комплекс расположен в Приморье, на побережье между центром Сочи и Мацестой. Посмотрите расположение, подъезд и ориентиры района.',
    image: '/assets/location-aerial.webp', imageAlt: 'Побережье Сочи в районе Приморье с воздуха'
  },
  investment: {
    label: 'Аренда', title: 'Аренда апартаментов и доходность',
    description: 'Проверьте, как меняется расчёт при разных ставках, загрузке и расходах, и сравните его с реальными данными по лоту.',
    image: '/assets/gallery-terraces.webp', imageAlt: 'Террасы комплекса с видом на море'
  },
  contacts: {
    label: 'Контакты', title: 'Подбор и просмотр апартаментов',
    description: 'Оставьте заявку, чтобы уточнить доступные варианты, запросить условия по лоту или согласовать просмотр.'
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
  return guideMetadata(`/${section}`, page.title, page.description, 'image' in page ? { img: asset(page.image), alt: page.imageAlt } : undefined, 'website');
}

function Related({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="sec"><div className="wrap site-related"><h2 className="disp h2">{title}</h2><ul>{children}</ul></div></section>;
}

export default async function SectionPage({ params }: Props) {
  const section = await getPage(params);
  const page = pages[section];
  return (
    <RouteFrame className="site-inner">
      <div className="wrap route-intro">
        <nav className="site-crumbs" aria-label="Путь по сайту"><Link href="/">Главная</Link><span aria-current="page">{page.label}</span></nav>
        <div className={`route-intro-grid${'image' in page ? ' has-photo' : ''}`}>
          <div>
            <h1 className="disp">{page.title}</h1>
            <p className="lead">{page.description}</p>
            <nav className="route-jumps" aria-label="На странице">
              {section === 'apartments' && <><a href="#plans">Схемы планировок</a><a href="#lots">Примеры лотов</a><Link href="/contacts#lead">Уточнить наличие</Link></>}
              {section === 'complex' && <><a href="#gallery">Галерея</a><Link href="/location">Адрес и район</Link></>}
              {section === 'investment' && <><a href="#calc">Калькулятор</a><Link href="/guide/pod-sdachu">Как выбрать апартамент под сдачу</Link></>}
              {section === 'location' && <><a href="#location">Карта и ориентиры</a><Link href="/guide/kak-dobratsya">Как добраться</Link></>}
              {section === 'contacts' && <a href="#lead">К форме заявки</a>}
            </nav>
          </div>
          {'image' in page && <img src={asset(page.image)} alt={page.imageAlt} fetchPriority="high" />}
        </div>
      </div>
      {section === 'apartments' && <>
        <Plans />
        <Lots />
        <Related title="Перед просмотром">
          <li><Link href="/guide/ceny">Как сравнивать цены апартаментов</Link></li>
          <li><Link href="/guide/planirovki">Как читать планировку</Link></li>
          <li><Link href="/guide/osmotr">Чек-лист осмотра</Link></li>
        </Related>
      </>}
      {section === 'complex' && <><Architecture /><Infrastructure /><Gallery /></>}
      {section === 'location' && <><Location /><Related title="Пешком и на транспорте">
        <li><Link href="/guide/primorye">Микрорайон Приморье</Link></li>
        <li><Link href="/guide/plyazh">Как проверить маршрут к пляжу</Link></li>
        <li><Link href="/complex#gallery">Фотографии комплекса</Link></li>
      </Related></>}
      {section === 'investment' && <><Calculator /><Related title="Что заложить в расчёт">
        <li><Link href="/guide/rashody">Расходы владельца</Link></li>
        <li><Link href="/guide/upravlenie">Что спросить у управляющей компании</Link></li>
        <li><Link href="/guide/posutochno">Особенности посуточной аренды</Link></li>
      </Related></>}
      {section === 'contacts' && <><Request /><Related title="Покупка в готовом комплексе">
        <li><Link href="/guide/kupit-apartamenty">Порядок покупки апартаментов</Link></li>
        <li><Link href="/guide/dokumenty">Какие документы проверить</Link></li>
        <li><Link href="/location">{COMPLEX.street} на карте</Link></li>
      </Related></>}
    </RouteFrame>
  );
}
