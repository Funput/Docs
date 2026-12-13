import React from 'react';
import {CircleHelp, Compass, Keyboard, MonitorSmartphone, type LucideIcon} from 'lucide-react';
import LinkItem from '@theme/Footer/LinkItem';
import type {Props} from '@theme/Footer/Links/MultiColumn';

const icons: Record<string, LucideIcon> = {
  install: MonitorSmartphone,
  typing: Keyboard,
  support: CircleHelp,
  explore: Compass,
};

export default function FooterColumns({columns}: Props) {
  return (
    <div className="footer__links">
      {columns.map(({title, className, items}) => {
        const Icon = icons[className ?? ''];
        return (
          <section className="footer__col" key={title}>
            <h2 className="footer__title">
              {Icon && <Icon size={18} strokeWidth={1.8} aria-hidden />}
              {title}
            </h2>
            <ul className="footer__items clean-list">
              {items.map((item) => (
                <li className="footer__item" key={item.to ?? item.href}>
                  <LinkItem item={item} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
