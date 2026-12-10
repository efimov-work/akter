import Link from 'next/link';
import RouteFrame from '@/components/RouteFrame';
import { articlePath, groups, guideMetadata } from '@/lib/guide';
import { NAVIGATION } from '@/lib/navigation';

export const metadata = guideMetadata('/site-map', 'Карта сайта', 'Разделы и статьи сайта «Актёр Гэлакси».', undefined, 'website');

export default function SiteMapPage() {
  return (
    <RouteFrame className="site-inner">
      <div className="wrap route-intro site-map">
        <h1 className="disp">Карта сайта</h1>
        <section><h2 className="disp">Разделы</h2><ul>{NAVIGATION.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></section>
        {groups.map(({ id, title, articles }) => <section key={id}><h2 className="disp">{title}</h2><ul>{articles.map(({ slug, title: articleTitle }) => <li key={slug}><Link href={articlePath(slug)}>{articleTitle}</Link></li>)}</ul></section>)}
      </div>
    </RouteFrame>
  );
}
