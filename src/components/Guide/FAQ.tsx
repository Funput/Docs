import React, {useRef, useEffect, type ReactNode} from 'react';
import {useLocation} from '@docusaurus/router';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import styles from './styles.module.css';
export function FAQ({
  id,
  question,
  children,
}: {
  children: ReactNode;
  id: string;
  question: string;
}) {
  useBrokenLinks().collectAnchor(id);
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
