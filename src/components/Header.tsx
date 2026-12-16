'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAVIGATION } from '@/lib/navigation';
import { asset } from '@/lib/asset';
import styles from './Header.module.css';

export default function Header() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="Актёр Гэлакси — на главную">
          <img
            className={styles.logoMark}
            src={asset('/logo-mark.svg')}
            alt=""
            width={44}
            height={25}
          />
          <span className={styles.brandName}>Актёр Гэлакси</span>
        </Link>

        <nav id="main-nav" className={styles.nav} data-open={open} aria-label="Основная навигация">
          {NAVIGATION.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link className={styles.ctaBtn} href="/contacts">
            Подобрать
          </Link>
          <button
            ref={trigger}
            type="button"
            className={styles.menuBtn}
            aria-controls="main-nav"
            aria-expanded={open}
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={21} strokeWidth={1.8} aria-hidden /> : <Menu size={21} strokeWidth={1.8} aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}
