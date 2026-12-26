import React, {useRef, useState, useEffect} from 'react';
import {ChevronLeft, ChevronRight, ZoomIn, ZoomOut, X} from 'lucide-react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import s from './screenshot.module.css';

type Shot = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
  variant?: 'iphone' | 'android' | 'macos' | 'windows' | 'plain';
};
type Images = {images: Shot[]};
const origin = {x: 0, y: 0};

// Keep the original PNG for the zoomable viewer and as a fallback.
function Preview({src, alt, width, height}: Shot) {
  if (
    !/^\/img\/(ios\/step[123]|ios\/step4-[12]|android\/(keyboard|settings|typing)|funput-(vni|telex))\.png$/.test(
      src,
    )
  ) {
    return (
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
    );
  }
  return (
    <picture>
      <source type="image/webp" srcSet={src.replace(/\.png$/, '.webp')} />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        fetchPriority="low"
        decoding="async"
        width={src.includes('/android/') ? 606 : 622}
        height={1350}
      />
    </picture>
  );
}

function Lightbox({
  images,
  start,
  close: onClose,
}: Images & {start: number; close: () => void}) {
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  const dialog = useRef<HTMLDialogElement>(null);
  const picture = useRef<HTMLImageElement>(null);
  const drag = useRef<{x: number; y: number; id: number} | null>(null);
  const [index, setIndex] = useState(start);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState(origin);
  const image = images[index];
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    const reset = () => setOffset(origin);
    window.addEventListener('resize', reset);
    return () => {
      window.removeEventListener('resize', reset);
      el.close();
    };
  }, []);
  function close() {
    dialog.current?.close();
    onClose();
  }
  function scale(n: number) {
    setZoom(n);
    setOffset(origin);
  }
  function move(delta: number) {
    setIndex((i) => (i + delta + images.length) % images.length);
    scale(1);
  }
  const many = images.length > 1;
  return (
    <dialog
      className={s.modal}
      ref={dialog}
      aria-label={vi ? 'Xem ảnh' : 'Image viewer'}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onKeyDown={(e) => {
        if (many && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
          e.preventDefault();
          move(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <header>
        {many && (
          <>
            <button
              aria-label={vi ? 'Ảnh trước' : 'Previous image'}
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            <span>
              {index + 1} / {images.length}
            </span>
            <button
              aria-label={vi ? 'Ảnh sau' : 'Next image'}
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
          </>
        )}
        <button
          disabled={zoom === 1}
          aria-label={vi ? 'Thu nhỏ' : 'Zoom out'}
          onClick={() => scale(zoom - 0.5)}
        >
          <ZoomOut />
        </button>
        <button
          aria-label={vi ? 'Đặt lại mức zoom' : 'Reset zoom'}
          onClick={() => scale(1)}
        >
          {zoom * 100}%
        </button>
        <button
          disabled={zoom === 4}
          aria-label={vi ? 'Phóng to' : 'Zoom in'}
          onClick={() => scale(zoom + 0.5)}
        >
          <ZoomIn />
        </button>
        <button aria-label={vi ? 'Đóng' : 'Close'} onClick={close}>
          <X />
        </button>
      </header>
      <div
        className={s.stage}
        onPointerDown={(e) => {
          if (!e.isPrimary) return;
          drag.current = {x: e.clientX, y: e.clientY, id: e.pointerId};
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const prev = drag.current,
            img = picture.current;
          if (!prev || prev.id !== e.pointerId || zoom === 1 || !img) return;
          const limitX = Math.max(
            0,
            (img.offsetWidth * zoom - e.currentTarget.clientWidth) / 2,
          );
          const limitY = Math.max(
            0,
            (img.offsetHeight * zoom - e.currentTarget.clientHeight) / 2,
          );
          const dx = e.clientX - prev.x,
            dy = e.clientY - prev.y;
          setOffset((p) => ({
            x: Math.min(limitX, Math.max(-limitX, p.x + dx)),
            y: Math.min(limitY, Math.max(-limitY, p.y + dy)),
          }));
          prev.x = e.clientX;
          prev.y = e.clientY;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onPointerUp={(e) => {
          const prev = drag.current;
          if (!prev || prev.id !== e.pointerId) return;
          drag.current = null;
          const dx = e.clientX - prev.x,
            dy = e.clientY - prev.y;
          if (zoom !== 1) return;
          if (many && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
            move(dx < 0 ? 1 : -1);
            return;
          }
          if (
            Math.hypot(dx, dy) < 6 &&
            document.elementFromPoint(e.clientX, e.clientY) === e.currentTarget
          )
            close();
        }}
      >
        <img
          ref={picture}
          src={image.src}
          alt={image.alt}
          draggable={false}
          style={{
            cursor: zoom > 1 ? 'grab' : 'default',
            transform:
              'translate(' +
              offset.x +
              'px,' +
              offset.y +
              'px) scale(' +
              zoom +
              ')',
          }}
        />
      </div>
      <footer aria-live="polite">{image.caption || image.alt}</footer>
    </dialog>
  );
}

export function Gallery({images}: Images) {
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  const [active, setActive] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);
  const trigger = useRef<HTMLButtonElement | null>(null);
  if (!images.length) return null;
  return (
    <div className={s.group}>
      <div
        className={images.length > 1 ? s.gallery : undefined}
        onScroll={(e) => {
          const list = e.currentTarget;
          const range = list.scrollWidth - list.clientWidth;
          setCurrent(
            range
              ? Math.round((list.scrollLeft / range) * (images.length - 1))
              : 0,
          );
        }}
      >
        {images.map(({src, alt, caption, variant = 'plain', width, height}, i) => (
          <figure key={src + i}>
            <button
              className={s.frame}
              data-frame={variant}
              aria-label={(vi ? 'Phóng to ' : 'Enlarge ') + alt}
              aria-haspopup="dialog"
              onClick={(e) => {
                trigger.current = e.currentTarget;
                setActive(i);
              }}
            >
              {['macos', 'windows'].includes(variant) && (
                <span className={s.bar} aria-hidden>
                  {variant === 'macos' ? '● ● ●' : '−　□　×'}
                </span>
              )}
              <Preview src={src} alt={alt} width={width} height={height} />
              <ZoomIn aria-hidden />
            </button>
            {caption && <figcaption>{caption}</figcaption>}
          </figure>
        ))}
      </div>
      {images.length > 1 && (
        <div className={s.counter}>
          {current + 1} / {images.length}
        </div>
      )}
      {active !== null && (
        <Lightbox
          images={images}
          start={active}
          close={() => {
            setActive(null);
            trigger.current?.focus({preventScroll: true});
          }}
        />
      )}
    </div>
  );
}
export function Screenshot(props: Shot) {
  return <Gallery images={[props]} />;
}
