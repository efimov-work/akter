import Link from 'next/link';
import RouteFrame from '@/components/RouteFrame';
import { articlePath, groups, guideMetadata } from '@/lib/guide';
import { NAVIGATION } from '@/lib/navigation';
import styles from '../[section]/section.module.css';

export const metadata = guideMetadata('/site-map', 'Карта сайта', 'Разделы и статьи сайта «Актёр Гэлакси».', undefined, 'website');

export default function SiteMapPage() {
  return (
    <RouteFrame>
      <section className={styles.intro}>
        <div className={styles.wrap}>
          <nav className={styles.crumbs} aria-label="Путь по сайту">
            <Link href="/">Главная</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Карта сайта</span>
          </nav>
          <h1>Карта сайта</h1>
          <p className={styles.lead}>Все разделы и 30 материалов гида покупателя комплекса «Актёр Гэлакси».</p>
        </div>
      </section>

      <div style={{ background: '#EEF2F5', color: '#0F1D29', padding: '36px 0 64px' }}>
        <div className={styles.wrap}>
          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontFamily: 'var(--fd)', fontWeight: 400, margin: '0 0 12px' }}>Основные разделы</h2>
            <ul className={styles.related} style={{ background: 'transparent', border: 0, padding: 0 }}>
              {NAVIGATION.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} style={{ color: '#0F1D29' }}>{label}</Link>
                </li>
              ))}
            </ul>
          </section>

          {groups.map(({ id, title, articles }) => (
            <section key={id} style={{ marginTop: 28, paddingTop: 22, borderTop: '1px solid rgba(15, 29, 41, 0.14)' }}>
              <h2 style={{ fontFamily: 'var(--fd)', fontWeight: 400, margin: '0 0 12px' }}>{title}</h2>
              <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 24px', listStyle: 'none', margin: 0, padding: 0 }}>
                {articles.map(({ slug, title: articleTitle }) => (
                  <li key={slug}>
                    <Link href={articlePath(slug)} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 42, color: '#0F1D29', textDecoration: 'underline', textUnderlineOffset: 4 }}>
                      {articleTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </RouteFrame>
  );
}
