import React, {useEffect, useRef, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {telexExample} from './lessons';
import s from './invitation.module.css';

export default function Invitation() {
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(telexExample.length);
  useEffect(() => {
    if (
      !root.current ||
      !window.IntersectionObserver ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let index = 1;
        setStep(index);
        timer = window.setInterval(() => {
          setStep(++index);
          if (index === telexExample.length) window.clearInterval(timer);
        }, 460);
      },
      {threshold: 0.35},
    );
    observer.observe(root.current);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);
  return (
    <section className={s.banner} ref={root}>
      <div>
        <h2>{vi ? 'Luyện gõ tiếng Việt' : 'Practice Vietnamese typing'}</h2>
        <p>
          {vi
            ? 'Thử Telex, VNI và Telex nâng cao qua 36 bài tập ngắn.'
            : 'Try Telex, VNI and Advanced Telex in 36 short lessons.'}
        </p>
        <Link to="/docs/playground">
          {vi ? 'Luyện gõ ngay' : 'Start practicing'}
          <ArrowRight size={18} />
        </Link>
      </div>
      <div className={s.preview} aria-hidden="true">
        <strong lang="vi">{telexExample[step - 1].text}</strong>
        <div>
          {telexExample.map(({key}, i) => (
            <kbd key={i} data-active={step === i + 1}>
              {key}
            </kbd>
          ))}
        </div>
      </div>
    </section>
  );
}
