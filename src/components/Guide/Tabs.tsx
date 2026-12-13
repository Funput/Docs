import React, {
  Children,
  isValidElement,
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from 'react';
import {useHistory, useLocation} from '@docusaurus/router';
import {
  useTabsContextValue,
  TabsProvider,
} from '@docusaurus/theme-common/internal';
import {Store, FileArchive, Terminal, Monitor} from 'lucide-react';
import s from './tabs.module.css';

const icons = {
  store: Store,
  portable: FileArchive,
  terminal: Terminal,
  desktop: Monitor,
};
type Item = {
  value: string;
  label: string;
  icon?: keyof typeof icons;
  children: ReactNode;
};
export function TabItem({children}: Item) {
  return <>{children}</>;
}

type Props = {
  children: ReactNode;
  defaultValue?: string;
  queryString?: string;
  label: string;
};
export function Tabs({children, defaultValue, queryString, label}: Props) {
  const items = Children.toArray(children).filter((c) =>
    isValidElement<Item>(c),
  );
  const tabs = useTabsContextValue({children, defaultValue, queryString});
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const history = useHistory();
  const {hash, pathname} = useLocation();
  // Legacy heading URLs take priority over an unrelated query selection.
  useEffect(() => {
    if (!hash) return;
    let anchor: string;
    try {
      anchor = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(anchor);
    if (!target || !root.current?.contains(target)) return;
    const panel = target.closest<HTMLElement>('[role=tabpanel]');
    if (panel?.dataset.value) tabs.selectValue(panel.dataset.value);
    const frame = requestAnimationFrame(() =>
      target.scrollIntoView({block: 'start'}),
    );
    return () => cancelAnimationFrame(frame);
  }, [hash, pathname]);
  function choose(value: string) {
    if (history.location.hash) history.replace({...history.location, hash: ''});
    tabs.selectValue(value);
  }
  return (
    <TabsProvider value={tabs}>
      <div ref={root} className={s.root}>
        <div className={s.list} role="tablist" aria-label={label}>
          {items.map(({props: {value, label, icon}}, i) => {
            const selected = value === tabs.selectedValue;
            const Icon = icon && icons[icon];
            return (
              <button
                id={id + '-tab-' + i}
                key={value}
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                aria-controls={id + '-panel-' + i}
                onClick={() => choose(value)}
                onKeyDown={(e) => {
                  const n = items.length;
                  const positions: Record<string, number> = {
                    Home: 0,
                    End: n - 1,
                    ArrowRight: (i + 1) % n,
                    ArrowLeft: (i + n - 1) % n,
                  };
                  const next = positions[e.key];
                  if (typeof next !== 'number') return;
                  e.preventDefault();
                  choose(items[next].props.value);
                  document.getElementById(id + '-tab-' + next)?.focus();
                }}
              >
                {Icon && <Icon size={17} aria-hidden />}
                {label}
              </button>
            );
          })}
        </div>
        {items.map(({props: {value, children}}, i) => (
          <div
            key={value}
            data-value={value}
            role="tabpanel"
            tabIndex={0}
            id={id + '-panel-' + i}
            aria-labelledby={id + '-tab-' + i}
            hidden={tabs.selectedValue !== value}
            className={s.panel}
          >
            {children}
          </div>
        ))}
      </div>
    </TabsProvider>
  );
}
