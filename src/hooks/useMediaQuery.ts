'use client';
import { useEffect, useState } from 'react';

export const MOBILE_BREAKPOINT_PX = 768;

export function useMediaQuery(query: string): boolean {
  const getMatch = () => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(query).matches;
  };

  const [matches, setMatches] = useState<boolean>(getMatch);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia(query);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mql.matches);
    if (mql.addEventListener) {
      mql.addEventListener('change', handler);
      return () => mql.removeEventListener('change', handler);
    }
    mql.addListener(handler);
    return () => mql.removeListener(handler);
  }, [query]);

  return matches;
}

export function useIsMobile(breakpointPx: number = MOBILE_BREAKPOINT_PX): boolean {
  return useMediaQuery(`(max-width: ${breakpointPx - 1}px)`);
}

export default useMediaQuery;
