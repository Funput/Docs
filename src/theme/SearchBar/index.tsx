import React, {useEffect, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {Search, X, ArrowUpRight} from 'lucide-react';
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
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<Result[]>();
  const [failed, setFailed] = useState(false);

  const show = React.useCallback(
    (initial = '') => {
      setQuery(initial);
      dialog.current?.showModal();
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
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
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
  const hits = items
    ?.filter((r) => words.every((w) => r.text.includes(w)))
    .sort((a, b) => score(b) - score(a))
    .slice(0, 10);
  return (
    <SearchContext.Provider value={show}>
      {children}
      <dialog
        className="guide-dialog"
        aria-label={label}
        ref={dialog}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <header>
            <Search size={20} />
            <input
              ref={input}
              aria-label={label}
              placeholder={label}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                const first = dialog.current?.querySelector('a');
                if (e.key === 'Enter') first?.click();
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  first?.focus();
                }
              }}
            />
            <button
              aria-label={vi ? 'Đóng' : 'Close'}
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </header>
          <div role="status">
            {failed
              ? vi
                ? 'Không tải được dữ liệu tìm kiếm.'
                : 'Search unavailable.'
              : !hits
                ? '…'
                : !term
                  ? vi
                    ? 'Nhập từ khóa, có dấu hoặc không dấu.'
                    : 'Type a keyword to search.'
                  : !hits.length
                    ? vi
                      ? 'Không tìm thấy kết quả.'
                      : 'No results.'
                    : null}
          </div>
          {term &&
            hits?.map((r) => (
              <Link
                key={r.url}
                to={r.url}
                onClick={() => dialog.current?.close()}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    const next =
                      e.key === 'ArrowDown'
                        ? e.currentTarget.nextElementSibling
                        : e.currentTarget.previousElementSibling;
                    if (next instanceof HTMLAnchorElement) next.focus();
                    else input.current?.focus();
                  }
                }}
              >
                <ArrowUpRight size={18} />
                {r.title}
                {r.page !== r.title && <small>{r.page}</small>}
              </Link>
            ))}
        </div>
      </dialog>
    </SearchContext.Provider>
  );
}
