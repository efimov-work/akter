'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';

const REVEAL_SELECTORS = [
  'main > section:not(#top)',
  'main > div > section',
  'main figure',
  'main article',
  'main form'
].join(', ');

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const progress = document.getElementById('scroll-progress');
    let raf = 0;

    const updateProgress = () => {
      raf = 0;
      if (!progress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const scheduleProgress = () => {
      if (!raf) raf = requestAnimationFrame(updateProgress);
    };

    window.addEventListener('scroll', scheduleProgress, { passive: true });
    window.addEventListener('resize', scheduleProgress, { passive: true });
    updateProgress();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('scroll', scheduleProgress);
        window.removeEventListener('resize', scheduleProgress);
      };
    }

    const vh = window.innerHeight;
    const animations: Animation[] = [];
    const seen = new Set<Element>();
    const waiting = new Map<Element, () => void>();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          const trigger = waiting.get(entry.target);
          if (trigger) {
            trigger();
            waiting.delete(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
    );

    const candidates = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS));

    candidates.forEach((el) => {
      if (seen.has(el) || el.closest('header') || el.closest('dialog')) return;
      const rect = el.getBoundingClientRect();
      if (rect.height === 0 || rect.top < vh * 1.05 || window.location.hash) return;
      seen.add(el);

      const parent = el.parentElement;
      const siblings = parent ? Array.from(parent.children).filter((child) => child.tagName === el.tagName) : [];
      const siblingIndex = siblings.length > 1 ? siblings.indexOf(el) : 0;
      const delay = Math.min(Math.max(siblingIndex, 0), 3) * 55;

      const anim = el.animate(
        [
          { opacity: 0.35, transform: 'translateY(14px)' },
          { opacity: 1, transform: 'none' }
        ],
        {
          duration: 540,
          delay,
          easing: EASE,
          fill: 'backwards'
        }
      );
      anim.pause();
      animations.push(anim);
      waiting.set(el, () => anim.play());
      io.observe(el);
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', scheduleProgress);
      window.removeEventListener('resize', scheduleProgress);
      io.disconnect();
      waiting.clear();
      animations.forEach((anim) => anim.cancel());
    };
  }, [pathname]);

  return <div id="scroll-progress" className="progress" aria-hidden="true" />;
}
