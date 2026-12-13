import React from 'react';
import {
  Info,
  Lightbulb,
  NotebookPen,
  TriangleAlert,
  CircleAlert,
} from 'lucide-react';
import type {Props} from '@theme/Admonition/Layout';
import clsx from 'clsx';
import s from './styles.module.css';

const icons = {
  note: NotebookPen,
  info: Info,
  tip: Lightbulb,
  warning: TriangleAlert,
  danger: CircleAlert,
};
const aliases: Record<string, string> = {
  secondary: 'note',
  important: 'info',
  success: 'tip',
  caution: 'warning',
};
export default function Callout({type, title, children, id, className}: Props) {
  const variant = aliases[type] ?? type;
  const Icon = icons[variant as keyof typeof icons] ?? Info;
  return (
    <div
      id={id}
      className={clsx(
        'theme-admonition',
        'theme-admonition-' + type,
        className,
        s.box,
      )}
      data-tone={variant}
    >
      <div className={s.heading}>
        <Icon size={21} aria-hidden />
        {title}
      </div>
      <div className={s.content}>{children}</div>
    </div>
  );
}
