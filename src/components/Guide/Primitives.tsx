import React, {type ReactNode} from 'react';
import {ChevronRight, Settings} from 'lucide-react';
import s from './styles.module.css';

type Content = {children: ReactNode};
export function Steps({children}: Content) {
  return <ol className={s.steps}>{children}</ol>;
}
export function Step({title, children}: Content & {title?: ReactNode}) {
  return (
    <li>
      {title && <strong className={s.stepTitle}>{title}</strong>}
      {children}
    </li>
  );
}
export function Keycap({children}: Content) {
  return <kbd className={s.key}>{children}</kbd>;
}
export function Shortcut({keys}: {keys: string[]}) {
  return (
    <span className={s.shortcut}>
      {keys.map((key, i) => (
        <React.Fragment key={i}>
          {i > 0 && ' + '}
          <Keycap>{key}</Keycap>
        </React.Fragment>
      ))}
    </span>
  );
}
export function SettingsPath({
  items,
  inline = false,
}: {
  items: string[];
  inline?: boolean;
}) {
  const List = inline ? 'span' : 'ol';
  const Item = inline ? 'span' : 'li';
  return (
    <List role="list" className={inline ? s.inlinePath : s.path}>
      {items.map((label, i) => (
        <Item key={i} role="listitem">
          {i === 0 ? (
            <Settings size={17} aria-hidden />
          ) : (
            <ChevronRight size={15} aria-hidden />
          )}
          {label}
        </Item>
      ))}
    </List>
  );
}

export function KeySequence({keys}: {keys: string}) {
  return (
    <span className={s.keySequence}>
      {Array.from(keys, (key, index) => (
        <Keycap key={index}>{key}</Keycap>
      ))}
    </span>
  );
}
