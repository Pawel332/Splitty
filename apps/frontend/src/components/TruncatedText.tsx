'use client';

import type { CSSProperties } from 'react';

type TruncatedTextProps = {
  text: string;
  className?: string;
  style?: CSSProperties;
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'span';
};

export function TruncatedText({
  text,
  className = '',
  style,
  as: Component = 'div',
}: TruncatedTextProps) {
  return (
    <Component
      className={className}
      title={text}
      aria-label={text}
      style={{
        minWidth: 0,
        maxWidth: '100%',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {text}
    </Component>
  );
}
