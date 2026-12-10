'use client';

import { useRef, useState, type MouseEvent, type ReactNode } from 'react';

export type Photo = { img: string; alt: string; caption?: string };

export default function PhotoViewer({ photos, start = 0, label, className, children }: {
  photos: readonly Photo[];
  start?: number;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lastFocus = useRef<HTMLAnchorElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(start);
  const current = photos[index];

  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
    event.preventDefault();
    lastFocus.current = event.currentTarget;
    setIndex(start);
    dialog.current.showModal();
  }

  function step(delta: number) {
    setIndex((value) => (value + delta + photos.length) % photos.length);
  }

  return (
    <>
      <a className={`photo-open ${className ?? ''}`} href={photos[start].img} aria-label={label} onClick={open}>{children}</a>
      <dialog ref={dialog} className="photo-dialog" aria-label="Просмотр изображений"
        onClose={() => lastFocus.current?.focus({ preventScroll: true })}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (photos.length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
          event.preventDefault();
          step(event.key === 'ArrowLeft' ? -1 : 1);
        }}
      >
        <div className="photo-dialog-inner">
          <button type="button" className="photo-close" aria-label="Закрыть просмотр" onClick={() => dialog.current?.close()}>×</button>
          <figure
            onTouchStart={(event) => {
              const touch = event.touches[0];
              swipeStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
            }}
            onTouchCancel={() => { swipeStart.current = null; }}
            onTouchEnd={(event) => {
              const start = swipeStart.current;
              const last = event.changedTouches[0];
              swipeStart.current = null;
              if (!start || !last || photos.length < 2) return;
              const dx = last.clientX - start.x;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(last.clientY - start.y)) step(dx < 0 ? 1 : -1);
            }}
          >
            <img src={current.img} alt={current.alt} loading="lazy" />
            <figcaption aria-live="polite">{current.caption ?? current.alt}{photos.length > 1 ? ` · ${index + 1}/${photos.length}` : ''}</figcaption>
          </figure>
          {photos.length > 1 && <div className="photo-controls">
            <button type="button" aria-label="Предыдущее изображение" onClick={() => step(-1)}>←</button>
            <button type="button" aria-label="Следующее изображение" onClick={() => step(1)}>→</button>
          </div>}
        </div>
      </dialog>
    </>
  );
}
