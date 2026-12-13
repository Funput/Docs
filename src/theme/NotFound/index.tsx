import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {ArrowRight, Download, House, LifeBuoy, Search} from 'lucide-react';
import SearchTrigger, {
  SearchShortcut,
} from '@site/src/components/Help/SearchTrigger';
import styles from './styles.module.css';

export default function NotFound() {
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  const title = vi ? 'Không tìm thấy trang' : 'Page not found';
  const links = [
    {to: '/', icon: House, label: vi ? 'Trung tâm trợ giúp' : 'Help Center'},
    {
      to: '/docs/install/',
      icon: Download,
      label: vi ? 'Tải và cài đặt' : 'Download and install',
    },
    {
      to: '/docs/troubleshooting',
      icon: LifeBuoy,
      label: vi ? 'Xử lý sự cố' : 'Troubleshooting',
    },
  ];
  return (
    <Layout title={title}>
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <main className={styles.page}>
        <img
          width="144"
          height="48"
          src={useBaseUrl('/img/funput-horizontal-lockup.webp')}
          alt="Funput"
        />
        <div className={styles.code}>404</div>
        <h1>{title}</h1>
        <p>
          {vi
            ? 'Liên kết có thể đã thay đổi. Hãy tìm hướng dẫn bạn cần hoặc chọn một mục bên dưới.'
            : 'This link may have changed. Search for a guide or choose a topic below.'}
        </p>
        <SearchTrigger className={styles.search}>
          <Search size={20} aria-hidden />
          {vi ? 'Tìm kiếm tài liệu…' : 'Search documentation…'}
          <SearchShortcut />
        </SearchTrigger>
        <nav aria-label={vi ? 'Liên kết hữu ích' : 'Helpful links'}>
          {links.map(({to, icon: Icon, label}) => (
            <Link key={to} to={to}>
              <Icon size={19} aria-hidden />
              {label}
              <ArrowRight size={17} aria-hidden />
            </Link>
          ))}
        </nav>
      </main>
    </Layout>
  );
}
