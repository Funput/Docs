import React, {useEffect, useId, useRef, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useMenuFocus from './useMenuFocus';
import useTermDocs from '../useTermDocs';
import {useColorMode, useHistorySelector} from '@docusaurus/theme-common';
import {useAlternatePageUtils} from '@docusaurus/theme-common/internal';
import NavbarLogo from '@theme/Navbar/Logo';
import NavbarMobileSidebarToggle from '@theme/Navbar/MobileSidebar/Toggle';
import SearchBar from '@theme/SearchBar';
import GitHubIcon from '@site/src/components/Help/GitHubIcon';
import {
  Check,
  ChevronDown,
  Download,
  Globe,
  Moon,
  Sun,
} from 'lucide-react';
import styles from './styles.module.css';

function LanguageMenu({
  label,
  name,
  children,
}: {
  label: ReactNode;
  name: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);
  return (
    <div
      ref={root}
      className={styles.dropdown}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        className={styles.control}
        type="button"
        ref={trigger}
        aria-label={name}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        {label}
        <ChevronDown size={14} aria-hidden />
      </button>
      <div
        id={id}
        className={styles.locales}
        hidden={!open}
        onClick={() => setOpen(false)}
      >
        {children}
      </div>
    </div>
  );
}

export default function NavbarContent() {
  useMenuFocus();
  const {i18n, siteConfig} = useDocusaurusContext();
  const vi = i18n.currentLocale === 'vi';
  const {githubUrl} = siteConfig.customFields as Record<
    string,
    string
  >;
  // Read the URL after hydration so a language switch retains the selected tab and section.
  const suffix = useHistorySelector(
    ({location}) => location.search + location.hash,
  );
  const term = useTermDocs();
  const ime = useBaseUrl('/docs/install/');
  const terminal = useBaseUrl('/docs/funput-term/install/');
  const alternate = useAlternatePageUtils();
  const {colorMode, setColorMode} = useColorMode();
  const dark = colorMode === 'dark';
  const themeLabel = dark
    ? vi
      ? 'Chuyển sang giao diện sáng'
      : 'Switch to light mode'
    : vi
      ? 'Chuyển sang giao diện tối'
      : 'Switch to dark mode';
  const install = vi ? 'Cài đặt' : 'Install';
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () =>
      bar.current?.toggleAttribute('data-scrolled', window.scrollY > 0);
    update();
    window.addEventListener('scroll', update, {passive: true});
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <div className={styles.bar} ref={bar}>
      <div className={styles.left}>
        <NavbarMobileSidebarToggle />
        <NavbarLogo />
      </div>
      <div className={styles.search}>
        <SearchBar />
      </div>
      <div className={styles.actions}>
        <a
          href={githubUrl}
          className={styles.control}
          aria-label="GitHub"
          title="GitHub"
        >
          <GitHubIcon />
        </a>
        <LanguageMenu
          name={vi ? 'VI · Tiếng Việt' : 'EN · English'}
          label={
            <>
              <Globe size={17} aria-hidden />
              {vi ? 'VI' : 'EN'}
            </>
          }
        >
          {i18n.locales.map((locale) => (
            <a
              key={locale}
              href={
                alternate.createUrl({locale, fullyQualified: false}) + suffix
              }
              lang={locale}
              hrefLang={locale}
              aria-current={locale === i18n.currentLocale ? 'true' : undefined}
            >
              {i18n.localeConfigs[locale].label}
              {locale === i18n.currentLocale && <Check size={16} aria-hidden />}
            </a>
          ))}
        </LanguageMenu>
        <button
          type="button"
          className={styles.control}
          aria-label={themeLabel}
          title={themeLabel}
          onClick={() => setColorMode(dark ? 'light' : 'dark')}
        >
          {dark ? (
            <Sun size={19} aria-hidden />
          ) : (
            <Moon size={19} aria-hidden />
          )}
        </button>
        <Link
          className={styles.install}
          to={term ? terminal : ime}
          aria-label={install}
        >
          <Download size={17} aria-hidden />
          <span className={styles.long}>{install}</span>
          <span className={styles.short}>{vi ? 'Cài' : 'Install'}</span>
        </Link>
      </div>
    </div>
  );
}
