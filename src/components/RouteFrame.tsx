'use client';

import { usePathname } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';

export default function RouteFrame({ children, className }: { children: ReactNode; className?: string }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname]);

  return (
    <main key={pathname} className={`page-stage${className ? ` ${className}` : ''}`} id="content">
      {children}
    </main>
  );
}
