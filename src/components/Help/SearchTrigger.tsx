import React, {createContext, useContext, type ReactNode} from 'react';

export const SearchContext = createContext<((query: string) => void) | null>(
  null,
);

export default function SearchTrigger({
  children,
  query = '',
  className,
}: {
  children: ReactNode;
  query?: string;
  className: string;
}) {
  const open = useContext(SearchContext);
  if (!open) throw new Error('SearchTrigger requires SearchProvider');
  return (
    <button
      type="button"
      className={className}
      aria-keyshortcuts={query ? undefined : 'Meta+k Control+k'}
      aria-haspopup="dialog"
      onClick={() => open(query)}
    >
      {children}
    </button>
  );
}
