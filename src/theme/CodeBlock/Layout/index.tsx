import React, {useEffect, useRef, useState} from 'react';
import {Check, Copy, WrapText, TriangleAlert} from 'lucide-react';
import {useCodeBlockContext} from '@docusaurus/theme-common/internal';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Container from '@theme/CodeBlock/Container';
import Content from '@theme/CodeBlock/Content';
import type {Props} from '@theme/CodeBlock/Layout';
import clsx from 'clsx';
import s from './styles.module.css';

function CopyButton({code, vi}: {code: string; vi: boolean}) {
  const [state, setState] = useState<'idle' | 'ok' | 'failed'>('idle');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(code);
      setState('ok');
    } catch {
      setState('failed');
    }
    timer.current = window.setTimeout(() => setState('idle'), 2500);
  }
  const Icon = state === 'idle' ? Copy : state === 'ok' ? Check : TriangleAlert;
  const messages = vi
    ? {idle: 'Sao chép', ok: 'Đã chép', failed: 'Không chép được'}
    : {idle: 'Copy', ok: 'Copied', failed: 'Copy failed'};
  return (
    <button onClick={copy}>
      <Icon size={16} aria-hidden />
      <span aria-live="polite">{messages[state]}</span>
    </button>
  );
}

export default function Layout({className}: Props) {
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  const {metadata: m, wordWrap} = useCodeBlockContext();
  const output = m.className.split(' ').includes('guide-output');
  const shell = ['bash', 'sh', 'shell', 'powershell'].includes(m.language);
  const ps = m.language === 'powershell';
  const label = output
    ? vi
      ? 'Kết quả'
      : 'Output'
    : ps
      ? 'PowerShell'
      : shell
        ? 'Terminal'
        : m.language;
  const prompt =
    shell &&
    !output &&
    !m.code.trim().includes('\n') &&
    !/^\s*(#|\$ |PS> )/.test(m.code);
  return (
    <Container as="div" className={clsx(s.block, className, m.className)}>
      <div className={s.toolbar}>
        {shell && !output && <span className={s.dots} aria-hidden />}
        <span className={s.title}>{m.title || label}</span>
        {(wordWrap.isEnabled || wordWrap.isCodeScrollable) && (
          <button
            aria-label={vi ? 'Ngắt dòng' : 'Wrap lines'}
            aria-pressed={wordWrap.isEnabled}
            onClick={() => wordWrap.toggle()}
          >
            <WrapText size={16} />
          </button>
        )}
        <CopyButton code={m.code} vi={vi} />
      </div>
      <div
        className={s.content}
        data-prompt={prompt ? (ps ? 'PS>' : '$') : undefined}
      >
        <Content />
      </div>
    </Container>
  );
}
