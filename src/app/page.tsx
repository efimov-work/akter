import Link from 'next/link';
import Hero from '@/components/Hero';
import RouteFrame from '@/components/RouteFrame';
import { ARCH_PHOTOS, LOCATION_PHOTO, PLANS } from '@/lib/content';
import { buildJsonLd } from '@/lib/seo';

const topics = [
  { href: '/apartments', title: 'Планировки и примеры лотов', description: 'Сравните площади, число комнат и схемы.', image: PLANS[1], plan: true },
  { href: '/complex', title: 'Комплекс', description: 'Архитектура, фотографии и инфраструктура.', image: ARCH_PHOTOS.inset, plan: false },
  { href: '/location', title: 'Хостинский район', description: 'Адрес, побережье и ориентиры поблизости.', image: LOCATION_PHOTO, plan: false }
];

export default function Page() {
  return (
    <RouteFrame>
      <Hero />
      <section className="sec" aria-labelledby="home-topics">
        <div className="wrap">
          <h2 className="disp h2" id="home-topics">Апартаменты и комплекс</h2>
          <div className="home-topics">
            {topics.map(({ href, title, description, image, plan }) => (
              <Link key={href} className="site-card rv" href={href}>
                <img src={image.img} alt="" loading="lazy" decoding="async" className={plan ? 'site-card-plan' : undefined} />
                <div><h3 className="disp">{title}</h3><p>{description}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sec light home-actions">
        <div className="wrap">
          <div>
            <h2 className="disp h2">Аренда и расходы</h2>
            <p>Оцените сценарий посуточной аренды и узнайте, о чём спросить управляющую компанию.</p>
            <Link className="btn dark" href="/investment">Открыть калькулятор</Link>
          </div>
          <div>
            <h2 className="disp h2">Как купить</h2>
            <p>Чек-лист осмотра, список документов и вопросы продавцу.</p>
            <Link className="btn dark" href="/guide/kupit-apartamenty">Прочитать гид</Link>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c') }} />
    </RouteFrame>
  );
}
