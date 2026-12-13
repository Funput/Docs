import React, {useEffect, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CornerDownLeft,
  FileText,
  Search,
  SearchX,
  X,
} from 'lucide-react';
import {suggestions, type Choice} from './Suggestions';
import styles from './styles.module.css';
import {useLocation} from '@docusaurus/router';
import SearchTrigger, {
  SearchContext,
  SearchShortcut,
} from '@site/src/components/Help/SearchTrigger';
import Link from '@docusaurus/Link';

// EasyOps document fields. Search the original strings to support Vietnamese
// with and without tone marks, independently of the English Lunr stemmer.
type Entry = {u: string; h?: string; t: string; s?: string};
type Result = {url: string; title: string; page: string; text: string};
const fold = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');

function sections(groups: {documents: Entry[]}[]) {
  const pages = new Map(groups[0].documents.map((d) => [d.u, d.t]));
  const results = new Map<string, Result>();
  for (const {documents} of groups) {
    for (const {u, h, t, s} of documents) {
      const url = u + (h || '');
      const page = pages.get(u) || '';
      const result = results.get(url) || {
        url,
        title: s || t,
        page,
        text: fold(page),
      };
      result.text += ' ' + fold(t);
      results.set(url, result);
    }
  }
  return Array.from(results.values());
}

export default function SearchBar() {
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  const label = vi ? 'Tìm kiếm tài liệu' : 'Search docs';
  const home = useBaseUrl('/');
  const {pathname} = useLocation();
  if (pathname.replace(/\/$/, '') === home.replace(/\/$/, '')) return null;
  return (
    <SearchTrigger className="guide-search">
      <Search size={18} aria-hidden />
      <span>{label}</span>
      <SearchShortcut />
    </SearchTrigger>
  );
}

export function SearchProvider({children}: {children: React.ReactNode}) {
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  const label = vi ? 'Tìm kiếm tài liệu' : 'Search docs';
  const endpoint = useBaseUrl('/search-index.json');
  const docs = useBaseUrl('/docs/');
  const {topics, devices} = suggestions(vi, docs);
  const list = useRef<HTMLDivElement>(null);
  const [selection, setActive] = useState<number>();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<Result[]>();
  const [failed, setFailed] = useState(false);

  // Mobile keyboards can resize the visual viewport without changing CSS dvh.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const resize = () =>
      dialog.current?.style.setProperty(
        '--visible-height',
        viewport.height + 'px',
      );
    resize();
    viewport.addEventListener('resize', resize);
    return () => viewport.removeEventListener('resize', resize);
  }, []);

  const show = React.useCallback(
    (initial = '') => {
      setActive(undefined);
      setQuery(initial);
      if (list.current) list.current.scrollTop = 0;
      if (!dialog.current?.open) dialog.current?.showModal();
      input.current?.focus();
      if (!items) {
        setFailed(false);
        if (process.env.NODE_ENV === 'development') {
          import('./preview')
            .then(({preview}) => setItems(sections([{documents: preview(vi)}])))
            .catch(() => setFailed(true));
          return;
        }
        fetch(endpoint)
          .then((r) => r.json())
          .then(sections)
          .then(setItems)
          .catch(() => setFailed(true));
      }
    },
    [items, endpoint, vi],
  );
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (
        !e.isComposing &&
        !document.querySelector('dialog[open]') &&
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === 'k'
      ) {
        e.preventDefault();
        show();
      }
    }
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, [show]);

  const term = fold(query.trim());
  const words = term.split(/\s+/);
  function score({title, page}: Result) {
    const heading = fold(title);
    return (
      (heading === term ? 10 : heading.includes(term) ? 5 : 0) +
      (words.every((word) => heading.includes(word)) ? 4 : 0) +
      (page === title ? 2 : 0) +
      (page.includes('Funput Term') ? 0 : 1)
    );
  }
  const hits = !term
    ? undefined
    : items
        ?.filter((r) => words.every((w) => r.text.includes(w)))
        .sort((a, b) => score(b) - score(a))
        .slice(0, 10);
  const empty = hits?.length === 0;
  const suggest = !term || empty || failed;
  const choices = suggest ? [...topics, ...devices] : (hits ?? []);
  const active = selection ?? (term && suggest ? -1 : 0);
  const message = !term
    ? ''
    : failed
      ? vi
        ? 'Chưa tải được dữ liệu tìm kiếm.'
        : 'Search is unavailable.'
      : !hits
        ? vi
          ? 'Đang tìm…'
          : 'Searching…'
        : empty
          ? vi
            ? 'Không tìm thấy kết quả. Thử từ khóa khác hoặc chọn gợi ý bên dưới.'
            : 'No results. Try another search or pick a suggestion below.'
          : vi
            ? 'Kết quả tìm kiếm'
            : 'Search results';

  function change(value: string) {
    setQuery(value);
    setActive(undefined);
    if (list.current) list.current.scrollTop = 0;
  }

  function navigate(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing || !choices.length) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      list.current
        ?.querySelector<HTMLAnchorElement>('[aria-selected="true"]')
        ?.click();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next =
        active < 0 && e.key === 'ArrowUp'
          ? choices.length - 1
          : (active + (e.key === 'ArrowDown' ? 1 : -1) + choices.length) %
            choices.length;
      setActive(next);
      list.current
        ?.querySelectorAll('[role="option"]')
        [next]?.scrollIntoView({block: 'nearest'});
    }
  }

  function option(
    {title, url, icon: Icon = FileText, page, platform}: Choice,
    index: number,
  ) {
    const selected = index === active;
    return (
      <Link
        key={url}
        id={'search-choice-' + index}
        className={platform ? styles.device : styles.row}
        to={url}
        role="option"
        tabIndex={-1}
        aria-selected={selected}
        onMouseMove={() => setActive(index)}
        onClick={() => dialog.current?.close()}
      >
        {platform ? (
          <span
            className={styles.platform}
            aria-hidden
            style={{maskImage: 'url(/img/platform/' + platform + '.svg)'}}
          />
        ) : (
          <Icon size={19} aria-hidden />
        )}
        <span>
          {title}
          {page && page !== title && <small>{page}</small>}
        </span>
        {!platform &&
          (selected ? (
            <CornerDownLeft size={16} aria-hidden />
          ) : (
            <ArrowUpRight size={16} aria-hidden />
          ))}
      </Link>
    );
  }

  const popular = vi ? 'Thường tìm kiếm' : 'Popular searches';
  const install = vi ? 'Cài đặt theo thiết bị' : 'Install by device';
  return (
    <SearchContext.Provider value={show}>
      {children}
      <dialog
        className={styles.dialog}
        aria-label={label}
        ref={dialog}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className={styles.panel}>
          <div className={styles.field}>
            <Search size={22} aria-hidden />
            <input
              ref={input}
              role="combobox"
              aria-expanded="true"
              aria-controls="search-choices"
              aria-autocomplete="list"
              aria-activedescendant={
                choices.length && active >= 0
                  ? 'search-choice-' + active
                  : undefined
              }
              aria-label={label}
              placeholder={vi ? 'Tìm kiếm tài liệu…' : 'Search documentation…'}
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="go"
              value={query}
              onChange={(e) => change(e.target.value)}
              onKeyDown={navigate}
            />
            {query && (
              <button
                type="button"
                aria-label={vi ? 'Xóa từ khóa' : 'Clear search'}
                onClick={() => {
                  change('');
                  input.current?.focus();
                }}
              >
                <X size={17} aria-hidden />
              </button>
            )}
            <button
              type="button"
              className={styles.close}
              aria-keyshortcuts="Escape"
              title={vi ? 'Đóng' : 'Close'}
              onClick={() => dialog.current?.close()}
            >
              <kbd>Esc</kbd>
              <span>{vi ? 'Đóng' : 'Close'}</span>
            </button>
          </div>
          <div className={styles.body} ref={list}>
            <div role="status" className={styles.status}>
              {empty && <SearchX size={18} aria-hidden />}
              {message}
            </div>
            <div id="search-choices" role="listbox" aria-label={label}>
              {suggest ? (
                <>
                  <div role="group" aria-label={popular}>
                    <div className={styles.heading} aria-hidden>
                      {popular}
                    </div>
                    {topics.map(option)}
                  </div>
                  <div role="group" aria-label={install}>
                    <div className={styles.heading} aria-hidden>
                      {install}
                    </div>
                    <div role="presentation" className={styles.devices}>
                      {devices.map((device, i) =>
                        option(device, topics.length + i),
                      )}
                    </div>
                  </div>
                </>
              ) : (
                hits?.map(option)
              )}
            </div>
          </div>
          <div className={styles.keys} aria-hidden>
            <span>
              <kbd>
                <ArrowUp />
              </kbd>
              <kbd>
                <ArrowDown />
              </kbd>
              {vi ? 'Di chuyển' : 'Navigate'}
            </span>
            <span>
              <kbd>
                <CornerDownLeft />
              </kbd>
              {vi ? 'Mở' : 'Open'}
            </span>
            <span>
              <kbd>Esc</kbd>
              {vi ? 'Đóng' : 'Close'}
            </span>
          </div>
        </div>
      </dialog>
    </SearchContext.Provider>
  );
}
