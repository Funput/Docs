import React, {useRef} from 'react';
import {X, ZoomIn} from 'lucide-react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';
export function Screenshot({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  return (
    <figure className={styles.shot}>
      <button
        onClick={() => modal.current?.showModal()}
        aria-label={vi ? 'Phóng to ' + alt : 'Enlarge ' + alt}
      >
        <img loading="lazy" src={src} alt={alt} />
        <ZoomIn aria-hidden />
      </button>
      {caption && <figcaption>{caption}</figcaption>}
      <dialog aria-label={alt} ref={modal}>
        <button
          aria-label={vi ? 'Đóng' : 'Close'}
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        <img loading="lazy" src={src} alt={alt} />
      </dialog>
    </figure>
  );
}
