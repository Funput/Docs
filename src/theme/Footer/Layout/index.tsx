import type {ReactNode} from 'react';
import clsx from 'clsx';
import Translate from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type {Props} from '@theme/Footer/Layout';

import styles from './styles.module.css';

import GitHubIcon from '@site/src/components/Help/GitHubIcon';
import Link from '@docusaurus/Link';
import {ArrowUp, Download} from 'lucide-react';
import useBaseUrl from '@docusaurus/useBaseUrl';

const FACEBOOK_ICON_PATH =
  'M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.5-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z';

export default function FooterLayout({links}: Props): ReactNode {
  const {siteConfig, i18n} = useDocusaurusContext();
  const vi = i18n.currentLocale === 'vi';
  const {websiteUrl, githubUrl, facebookUrl} =
    siteConfig.customFields as Record<string, string>;
  const home = websiteUrl + (vi ? '/' : '/en/');
  const downloads = useBaseUrl('/docs/install/') + (vi ? '#downloads' : '#download');
  const logo = useBaseUrl('/img/funput-horizontal-lockup.webp');
  function backToTop() {
    document
      .querySelector<HTMLElement>('.navbar__brand')
      ?.focus({preventScroll: true});
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  }
  return (
    <footer className={clsx('footer', styles.footer)}>
      <div className={styles.wrap}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <svg className={styles.ribbon} viewBox="0 0 540 200" aria-hidden>
              <defs>
                <linearGradient id="footer-silk">
                  <stop stopColor="#20beff" stopOpacity="0" />
                  <stop offset=".24" stopColor="#20aaff" />
                  <stop offset=".5" stopColor="#a448ff" />
                  <stop offset=".74" stopColor="#ff3187" />
                  <stop offset="1" stopColor="#ffa43f" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 135 C118 32 203 202 355 82 Q461 -4 540 72 Q446 50 365 101 C183 217 119 68 0 193Z"
                fill="url(#footer-silk)"
                opacity=".12"
              />
              <path
                d="M0 135 C118 32 203 202 355 82 Q461 -4 540 72"
                stroke="url(#footer-silk)"
                strokeWidth="1.3"
                fill="none"
                opacity=".32"
              />
            </svg>
            <a className={styles.logo} href={home}>
              <img src={logo} width="168" height="56" alt="Funput" />
            </a>
            <p>
              <Translate id="footer.tagline">
                Bộ gõ tiếng Việt mã nguồn mở.
              </Translate>
            </p>
            <div className={styles.socials}>
              <Link className={styles.download} to={downloads}>
                <Download size={16} aria-hidden />
                {vi ? 'Tải Funput' : 'Download Funput'}
              </Link>
              <a href={githubUrl} aria-label="GitHub">
                <GitHubIcon />
              </a>
              <a href={facebookUrl} aria-label="Facebook">
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d={FACEBOOK_ICON_PATH} />
                </svg>
              </a>
            </div>
          </div>
          <nav
            className={styles.links}
            aria-label={vi ? 'Liên kết cuối trang' : 'Footer links'}
          >
            {links}
          </nav>
        </div>
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Funput</span>
          <a href={home + 'privacy/'}>{vi ? 'Quyền riêng tư' : 'Privacy'}</a>
          <a href={githubUrl + '/blob/main/LICENSE'}>
            {vi ? 'Giấy phép MIT' : 'MIT License'}
          </a>
          <button type="button" onClick={backToTop}>
            {vi ? 'Đầu trang' : 'Back to top'} <ArrowUp size={16} aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
}
