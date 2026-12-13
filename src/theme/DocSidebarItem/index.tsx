import React, {useEffect, useId, useState} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {isSamePath} from '@docusaurus/theme-common/internal';
import type {Props} from '@theme/DocSidebarItem';
import OriginalItem from '@theme-original/DocSidebarItem';
import DocSidebarItems from '@theme/DocSidebarItems';
import {
  BookOpen,
  ChevronDown,
  CircleHelp,
  CirclePlay,
  Download,
  Keyboard,
  Layers,
  Terminal,
} from 'lucide-react';
import useDevice from '@site/src/components/Help/useDevice';
import styles from './styles.module.css';

const icons = {
  book: BookOpen,
  download: Download,
  keyboard: Keyboard,
  advanced: Layers,
  practice: CirclePlay,
  support: CircleHelp,
  terminal: Terminal,
};
const sections = {
  install: ['Cài đặt', 'Installation'],
  usage: ['Sử dụng Funput', 'Using Funput'],
  help: ['Hỗ trợ', 'Support'],
  term: ['Sử dụng', 'Usage'],
};

type Entry = Exclude<Props['item'], {type: 'html'}>;
type EntryProps = Omit<Props, 'item'> & {item: Entry};

export default function DocSidebarItem(props: Props) {
  const {item} = props;
  if (
    item.type === 'html' ||
    !item.href ||
    !(item.customProps?.icon || item.customProps?.platform)
  ) {
    return <OriginalItem {...props} />;
  }
  return <NavigationEntry {...props} item={item} />;
}

function NavigationEntry({
  item,
  activePath,
  onItemClick,
  level,
  tabIndex,
}: EntryProps) {
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  const device = useDevice();
  const {section, icon, platform} = item.customProps as {
    section?: keyof typeof sections;
    icon?: keyof typeof icons;
    platform?: string;
  };
  const Icon = icon && icons[icon];
  const current = isSamePath(item.href, activePath);
  const category = item.type === 'category' ? item : undefined;
  const active =
    current ||
    category?.items.some(
      (child) => child.type !== 'html' && isSamePath(child.href, activePath),
    );
  const [open, setOpen] = useState(
    Boolean(active || category?.collapsed === false),
  );
  const groupId = useId();
  useEffect(() => {
    if (active) setOpen(true);
  }, [activePath, active]);

  return (
    <li className={styles.entry}>
      {section && (
        <div className={styles.section} role="heading" aria-level={2}>
          {sections[section][vi ? 0 : 1]}
        </div>
      )}
      <div className={styles.row}>
        <Link
          className={styles.link}
          to={item.href}
          tabIndex={tabIndex}
          aria-current={current ? 'page' : undefined}
          onClick={() => onItemClick?.(item)}
        >
          {Icon && <Icon size={18} strokeWidth={1.8} aria-hidden />}
          {platform && (
            <span
              className={styles.platform}
              aria-hidden
              style={{
                maskImage:
                  'url(/img/platform/' +
                  (platform === 'macos' ? 'apple' : platform) +
                  '.svg)',
              }}
            />
          )}
          <span>{item.label}</span>
          {platform && device === platform && (
            <small className={styles.badge} data-device={platform}>
              {vi ? 'Máy này' : 'This device'}
            </small>
          )}
        </Link>
        {category && (
          <button
            className={styles.toggle}
            type="button"
            aria-controls={groupId}
            aria-expanded={open}
            aria-label={vi ? 'Hướng dẫn Linux' : 'Linux guides'}
            onClick={() => setOpen((value) => !value)}
          >
            <ChevronDown size={16} aria-hidden />
          </button>
        )}
      </div>
      {category && (
        <ul className={styles.children} id={groupId} hidden={!open}>
          <DocSidebarItems
            items={category.items}
            level={level + 1}
            activePath={activePath}
            onItemClick={onItemClick}
          />
        </ul>
      )}
    </li>
  );
}
