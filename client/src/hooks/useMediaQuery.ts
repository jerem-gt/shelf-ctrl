import { useCallback, useSyncExternalStore } from 'react';

/** Point de rupture `md:` de Tailwind 4 (`--breakpoint-md`, 48rem) : menu et contenu côte à côte. */
export const MD_QUERY = '(min-width: 48rem)';

/** Suit une media query CSS. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = globalThis.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => globalThis.matchMedia(query).matches);
}
