'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAVIGATION } from '@/lib/navigation';
import LogoMark from './LogoMark';

export default function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const home = path === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav site-nav${home && !scrolled ? '' : ' sc'}`}>
      <div className="wrap nav-in">
        <Link className="logo" href="/" aria-label="Актёр Гэлакси, главная">
          <LogoMark width={45} height={24} /> Актёр Гэлакси
        </Link>
        <nav className="links" aria-label="Основная навигация">
          {NAVIGATION.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={path === href ? 'page' : href === '/guide' && path.startsWith('/guide/') ? 'location' : undefined}>{label}</Link>
          ))}
        </nav>
        <Link className="btn sm site-nav-cta" href="/contacts#lead">Запросить подборку</Link>
      </div>
    </header>
  );
}
