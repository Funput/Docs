import React from 'react';
import Original from '@theme-original/CodeBlock';
import type {Props} from '@theme/CodeBlock';
import clsx from 'clsx';

export default function CodeBlock({className, metastring, ...props}: Props) {
  const output = metastring?.split(/\s+/).includes('output');
  return (
    <Original
      {...props}
      className={clsx(className, output && 'guide-output')}
      metastring={metastring}
    />
  );
}
