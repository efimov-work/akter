import { MapPin } from 'lucide-react';
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { COMPLEX } from '@/lib/content';
import { NAVIGATION } from '@/lib/navigation';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link href="/" className="site-footer__logo" aria-label={`${COMPLEX.name} — на главную`}>
            <img
              className="site-footer__logo-mark"
              src={asset('/logo-mark.svg')}
              alt=""
              width={46}
              height={26}
            />
            <span>{COMPLEX.name}</span>
          </Link>
          <p className="site-footer__meta">
            <MapPin size={16} strokeWidth={1.8} aria-hidden />
            <span>
              {COMPLEX.locality}, {COMPLEX.district}, {COMPLEX.street}
            </span>
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="Разделы сайта">
          {NAVIGATION.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <Link href="/site-map">Карта сайта</Link>
          <Link href="/privacy">Обработка данных</Link>
        </nav>
      </div>
    </footer>
  );
}
