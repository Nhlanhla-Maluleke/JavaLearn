import { useState, useRef, useCallback, useEffect } from 'react';

const HIGHLIGHT_DURATION_MS = 1400;

/**
 * Makes left-nav items actually functional: clicking one scrolls that
 * section into view and briefly rings it with an accent border.
 *
 * @param {string[]} keys       - section keys, matching the nav item `key`s
 * @param {string}   initialKey - which section is active on first render
 */
export function useSectionNav(keys, initialKey = keys[0]) {
  const [activeNav, setActiveNav] = useState(initialKey);
  const [highlighted, setHighlighted] = useState(null);
  const timeoutRef = useRef(null);

  const sectionRefs = useRef(null);
  if (sectionRefs.current === null) {
    sectionRefs.current = keys.reduce((acc, key) => ({ ...acc, [key]: { current: null } }), {});
  }

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleNavigate = useCallback((key) => {
    setActiveNav(key);
    sectionRefs.current[key]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setHighlighted(key);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setHighlighted(null), HIGHLIGHT_DURATION_MS);
  }, []);

  const ringClass = useCallback(
    (key) =>
      highlighted === key
        ? 'ring-2 ring-[var(--accent-blue)] ring-offset-2 ring-offset-[var(--bg-primary)] rounded-2xl transition-shadow duration-300'
        : 'ring-2 ring-transparent rounded-2xl transition-shadow duration-300',
    [highlighted]
  );

  return { activeNav, sectionRefs: sectionRefs.current, handleNavigate, ringClass };
}
