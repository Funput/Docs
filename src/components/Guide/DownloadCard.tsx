import React, {type ReactNode} from 'react';
import {
  ArrowUpRight,
  FileArchive,
  Package,
  Smartphone,
  Monitor,
} from 'lucide-react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import s from './styles.module.css';

export function DownloadGrid({children}: {children: ReactNode}) {
  return <div className={s.downloads}>{children}</div>;
}

type Props = {
  file: string;
  href: string;
  children: ReactNode;
  recommended?: boolean;
  permission?: string;
  platform?: 'mobile' | 'desktop';
};
export function DownloadCard({
  file,
  href,
  children,
  recommended,
  permission,
  platform,
}: Props) {
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  const Icon =
    platform === 'mobile'
      ? Smartphone
      : platform === 'desktop'
        ? Monitor
        : file.endsWith('.zip')
          ? FileArchive
          : Package;
  return (
    <a className={s.download} href={href}>
      <Icon aria-hidden size={22} />
      <strong>{file}</strong>
      <ArrowUpRight aria-hidden size={18} />
      {recommended && <small>{vi ? 'Khuyên dùng' : 'Recommended'}</small>}
      <span>{children}</span>
      {permission && <span>{permission}</span>}
    </a>
  );
}
