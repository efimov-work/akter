import Link from 'next/link';
import RouteFrame from '@/components/RouteFrame';
import { articlePath, groups, GUIDE_DESCRIPTION, GUIDE_PATH, GUIDE_TITLE, guideMetadata } from '@/lib/guide';
import GuideDirectory from './GuideDirectory';

export const metadata = guideMetadata(GUIDE_PATH, GUIDE_TITLE, GUIDE_DESCRIPTION, undefined, 'website');

const FALLBACK_THUMBS: Record<string, string> = {
  ceny: '/assets/lots/a110-1-sm.webp',
  'ot-sobstvennika': '/assets/lots/p286-3-sm.webp',
  dokumenty: '/assets/hero-1200.webp',
  parking: '/assets/gallery-park.webp',
  dohodnost: '/assets/gallery-sea-hd.webp',
  upravlenie: '/assets/gallery-terraces-hd.webp',
  rashody: '/assets/lots/a110-4-sm.webp',
  nalogi: '/assets/gallery-pool.webp',
  'sanatoriy-akter': '/assets/gallery-park.webp'
};

export default function GuidePage() {
  const topics = groups.map((group) => ({
    id: group.id,
    title: group.title,
    articles: group.articles.map((article) => ({
      path: articlePath(article.slug),
      title: article.title,
      description: article.description,
      headings: article.sections.map((s) => s.title),
      thumb: article.image?.thumb || article.image?.img || FALLBACK_THUMBS[article.slug] || '/assets/gallery-sea-hd.webp',
      plan: article.plan
    }))
  }));

  return (
    <RouteFrame className="guide-shell">
      <div className="guide-wrap">
        <nav className="guide-crumbs" aria-label="Путь по сайту">
          <Link href="/">Главная</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Гид покупателя</span>
        </nav>

        <header className="guide-index-hero">
          <h1>{GUIDE_TITLE}</h1>
          <p className="guide-lead">{GUIDE_DESCRIPTION}</p>
        </header>

        <GuideDirectory topics={topics} />
      </div>
    </RouteFrame>
  );
}
