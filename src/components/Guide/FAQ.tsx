import React, {useRef, useEffect, type ReactNode} from 'react';
import {useLocation} from '@docusaurus/router';
type Content = {children: ReactNode};
import styles from './styles.module.css';
export function FAQ({
  id,
  question,
  children,
}: Content & {id: string; question: string}) {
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
