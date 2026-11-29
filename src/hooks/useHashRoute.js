import { useState, useEffect, useCallback } from 'react';

/**
 * Normalizes window.location.hash into a clean path starting with '/'.
 * Examples:
 *   "" or "#" or "#/" -> "/"
 *   "#/services/ai-development" -> "/services/ai-development"
 */
function parseHash() {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '') return '/';
  const pathOnly = raw.split('?')[0];
  return pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
}

export function useHashRoute() {
  const [path, setPath] = useState(() => parseHash());

  useEffect(() => {
    const handleHashChange = () => {
      const nextPath = parseHash();
      setPath(nextPath);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((to) => {
    const normalized = to.startsWith('/') ? to : `/${to}`;
    if (window.location.hash === `#${normalized}`) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }
    window.location.hash = `#${normalized}`;
  }, []);

  return { path, navigate };
}