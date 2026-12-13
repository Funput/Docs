import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {ArrowUpRight} from 'lucide-react';
import styles from './platform.module.css';

function detectDevice() {
  const agent = navigator.userAgent;
  if (/Android/i.test(agent)) return 'android';
  if (
    /iPhone|iPad|iPod/i.test(agent) ||
    (/Macintosh/i.test(agent) && navigator.maxTouchPoints > 1)
  )
    return 'ios';
  if (/Macintosh/i.test(agent)) return 'macos';
  if (/Windows/i.test(agent)) return 'windows';
  if (/Linux/i.test(agent)) return 'linux';
}

export default function PlatformGrid() {
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  const [device, setDevice] = useState<string>();
  useEffect(() => setDevice(detectDevice()), []);
  const platforms = [
    ['iOS', vi ? 'iPhone và iPad' : 'iPhone and iPad'],
    ['Android', vi ? 'Điện thoại và máy tính bảng' : 'Phones and tablets'],
    ['macOS', 'Apple Silicon & Intel'],
    ['Windows', 'Microsoft Store & Portable'],
    ['Linux', 'Fcitx5 & IBus'],
  ];
  return (
    <div className={styles.grid}>
      {platforms.map(([name, detail]) => {
        const id = name.toLowerCase();
        return (
          <Link
            key={id}
            to={'/docs/install/' + id}
            className={styles.card}
            data-device={id === device}
          >
            <span
              className={styles.icon}
              style={{
                maskImage:
                  'url(/img/platform/' +
                  (id === 'macos' ? 'apple' : id) +
                  '.svg)',
              }}
            />
            <ArrowUpRight size={17} aria-hidden />
            <strong>{name}</strong>
            <span>{detail}</span>
            {id === device && (
              <small>{vi ? 'Thiết bị của bạn' : 'Your device'}</small>
            )}
          </Link>
        );
      })}
    </div>
  );
}
