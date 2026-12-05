import { useEffect } from 'react';

const BASE = 'Explore Sri Lanka';

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${BASE}` : `${BASE} – Discover More. Travel Better.`;
  }, [title]);
}
