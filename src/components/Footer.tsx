import Link from 'next/link';
import { COMPLEX } from '@/lib/content';
import { NAVIGATION } from '@/lib/navigation';
import LogoMark from './LogoMark';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in site-footer">
        <div>
          <span><LogoMark /> Актёр Гэлакси</span>
          <p>{COMPLEX.locality}, {COMPLEX.street}</p>
        </div>
        <nav aria-label="Разделы сайта">
          {NAVIGATION.slice(1).map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
          <Link href="/site-map">Карта сайта</Link>
          <Link href="/privacy">Обработка данных</Link>
        </nav>
      </div>
    </footer>
  );
}
