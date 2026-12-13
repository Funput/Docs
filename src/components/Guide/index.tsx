import React, {useEffect, useRef, type ReactNode} from 'react';
import {ArrowUpRight, FileArchive, Package, X, ZoomIn} from 'lucide-react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

type Content = {children: ReactNode};

export function Steps({children}: Content) {
  return <ol className={styles.steps}>{children}</ol>;
}

export function Step({children}: Content) {
  return <li>{children}</li>;
}

export function Keycap({children}: Content) {
  return <kbd className={styles.key}>{children}</kbd>;
}

export function DownloadCard({file, href, children}: Content & {file: string; href: string}) {
  const Icon = file.endsWith('.zip') ? FileArchive : Package;
  return (
    <a className={styles.download} href={href}>
      <Icon aria-hidden size={22}/>
      <strong>{file}</strong>
      <ArrowUpRight aria-hidden size={18}/>
      <span>{children}</span>
    </a>
  );
}

export function Screenshot({src, alt, caption}: {src: string; alt: string; caption?: string}) {
  const modal = useRef<HTMLDialogElement>(null);
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  return (
    <figure className={styles.shot}>
      <button onClick={() => modal.current?.showModal()} aria-label={vi ? 'Phóng to ' + alt : 'Enlarge ' + alt}>
        <img loading="lazy" src={src} alt={alt}/><ZoomIn aria-hidden/>
      </button>
      {caption && <figcaption>{caption}</figcaption>}
      <dialog aria-label={alt} ref={modal}>
        <button aria-label={vi ? 'Đóng' : 'Close'} onClick={() => modal.current?.close()}><X/></button>
        <img loading="lazy" src={src} alt={alt}/>
      </dialog>
    </figure>
  );
}

export function FAQ({id, question, children}: Content & {id: string; question: string}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const {hash} = useLocation();
  useEffect(() => {
    if (hash === '#' + id && ref.current) {
      ref.current.open = true;
      ref.current.scrollIntoView();
    }
  }, [hash, id]);
  return (
    <details ref={ref} id={id} className={styles.faq}>
      <summary>{question}</summary>
      {children}
    </details>
  );
}

export {default as Callout} from '@theme/Admonition';
