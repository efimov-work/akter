'use client';

import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import Link from 'next/link';
import { useId, useRef, useState, type KeyboardEvent, type MouseEvent, type TouchEvent } from 'react';
import styles from './ImageGallery.module.css';

export type GalleryImage = {
  src: string;
  alt: string;
  detail?: string;
  label?: string;
  requestUrl?: string;
};

type Props = {
  images: readonly GalleryImage[];
  title: string;
  className: string;
  thumbnailClassName: string;
  thumbnailWidth: number;
  thumbnailHeight: number;
  selectedIndex?: number;
  onSelect?: (index: number) => void;
  actionLabel?: string;
  isPlan?: boolean;
};

export default function ImageGallery({
  images,
  title,
  className,
  thumbnailClassName,
  thumbnailWidth,
  thumbnailHeight,
  selectedIndex,
  onSelect,
  actionLabel = 'Запросить условия',
  isPlan = false
}: Props) {
  const headingId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [localIndex, setLocalIndex] = useState(0);
  const [dir, setDir] = useState<-1 | 0 | 1>(0);
  const index = selectedIndex ?? localIndex;
  const setIndex = onSelect ?? setLocalIndex;
  const current = images[index];
  const multiple = images.length > 1;
  const isStacked = selectedIndex !== undefined;

  if (!current) return null;

  function step(direction: number) {
    setDir(direction >= 0 ? 1 : -1);
    setIndex((index + direction + images.length) % images.length);
  }

  function open(event: MouseEvent<HTMLAnchorElement>, imageIndex: number) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!dialog.current || typeof dialog.current.showModal !== 'function') return;

    event.preventDefault();
    opener.current = event.currentTarget;
    setDir(0);
    setIndex(imageIndex);
    dialog.current.showModal();
  }

  function navigate(event: KeyboardEvent<HTMLDialogElement>) {
    if (!multiple || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    const end = event.changedTouches[0];
    if (!start || !end || !multiple || event.touches.length) return;
    const deltaX = end.clientX - start.x;
    if (Math.abs(deltaX) >= 45 && Math.abs(deltaX) > Math.abs(end.clientY - start.y)) {
      step(deltaX < 0 ? 1 : -1);
    }
  }

  return (
    <>
      <ul className={isStacked ? `${className} ${styles.stack}` : className}>
        {images.map(({ src, alt, label, requestUrl }, imageIndex) => {
          const active = imageIndex === index;
          return (
            <li
              key={src}
              data-active={isStacked && active ? 'true' : undefined}
              aria-hidden={isStacked && !active ? true : undefined}
              className={requestUrl && !isStacked ? styles.withAction : undefined}
            >
              <a
                className={thumbnailClassName}
                href={src}
                tabIndex={isStacked && !active ? -1 : undefined}
                aria-label={`Увеличить: ${label ?? alt}`}
                onClick={(event) => open(event, imageIndex)}
              >
                <img src={src} alt={isStacked ? alt : ''} width={thumbnailWidth} height={thumbnailHeight} loading="lazy" decoding="async" />
                {isStacked && <ZoomIn size={20} strokeWidth={1.8} aria-hidden className={styles.zoom} />}
                {label && !isStacked && <span className={styles.thumbLabel}>{label}</span>}
              </a>
              {requestUrl && !isStacked && (
                <Link className={styles.requestLink} href={requestUrl} aria-label={`${actionLabel}: ${label ?? alt}`}>
                  {actionLabel}
                </Link>
              )}
            </li>
          );
        })}
      </ul>

      <dialog
        className={styles.viewer}
        data-plan={isPlan ? true : undefined}
        ref={dialog}
        aria-labelledby={headingId}
        onKeyDown={navigate}
        onClose={() => {
          const target = opener.current;
          const li = target?.closest('li');
          if (isStacked && !li?.dataset.active) {
            target?.closest('ul')?.querySelector<HTMLAnchorElement>("li[data-active='true'] a")?.focus({ preventScroll: true });
          } else {
            target?.focus({ preventScroll: true });
          }
          opener.current = null;
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className={styles.panel}>
          <div className={styles.toolbar}>
            <h2 id={headingId}>{title}</h2>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Закрыть просмотр">
              <X size={24} strokeWidth={1.8} aria-hidden />
            </button>
          </div>
          <figure
            className={styles.figure}
            onTouchStart={(event) => {
              const touch = event.touches[0];
              touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
            }}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStart.current = null;
            }}
          >
            <img key={current.src} className={styles.photo} data-dir={dir} src={current.src} alt={current.alt} loading="lazy" decoding="async" />
            <figcaption key={`${current.src}-cap`} className={styles.caption} aria-live="polite" aria-atomic="true">
              <span>{current.label ?? current.alt}</span>
              {current.detail && <span className={styles.detail}>{current.detail}</span>}
            </figcaption>
          </figure>
          <div className={styles.controls}>
            {multiple && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Предыдущее изображение">
                  <ChevronLeft size={28} strokeWidth={1.8} aria-hidden />
                </button>
                <span aria-live="polite" className={styles.count}>
                  {index + 1} из {images.length}
                </span>
                <button type="button" onClick={() => step(1)} aria-label="Следующее изображение">
                  <ChevronRight size={28} strokeWidth={1.8} aria-hidden />
                </button>
              </>
            )}
            {current.requestUrl && (
              <Link className={styles.requestLink} href={current.requestUrl} onClick={() => dialog.current?.close()}>
                {actionLabel}
              </Link>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
