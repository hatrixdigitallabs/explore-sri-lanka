import { useCallback, useSyncExternalStore } from 'react';

/**
 * Tiny versioned LocalStorage store shared across components and browser tabs.
 * Keys are namespaced so Phase 2 can migrate them into a user account on login.
 */
const PREFIX = 'esl:v1:';
const listeners = new Set<() => void>();

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw == null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function writeStored<T>(key: string, value: T) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* storage full or disabled — app keeps working in memory */
  }
  cache.delete(key);
  listeners.forEach((l) => l());
}

// Cache parsed values so useSyncExternalStore gets a stable snapshot.
const cache = new Map<string, unknown>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key?.startsWith(PREFIX)) {
      cache.clear();
      cb();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}

export function useStored<T>(key: string, fallback: T): [T, (v: T | ((prev: T) => T)) => void] {
  const getSnapshot = () => {
    if (!cache.has(key)) cache.set(key, read(key, fallback));
    return cache.get(key) as T;
  };
  const value = useSyncExternalStore(subscribe, getSnapshot, () => fallback);
  const set = useCallback(
    (v: T | ((prev: T) => T)) => {
      const prev = (cache.has(key) ? cache.get(key) : read(key, fallback)) as T;
      writeStored(key, typeof v === 'function' ? (v as (p: T) => T)(prev) : v);
    },
    // fallback is a literal at call sites; key is what identifies the value
    [key],
  );
  return [value, set];
}

export function useFavourites() {
  const [ids, setIds] = useStored<string[]>('favourites', []);
  const isFav = useCallback((id: string) => ids.includes(id), [ids]);
  const toggle = useCallback(
    (id: string) => setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    [setIds],
  );
  return { ids, isFav, toggle, clear: () => setIds([]) };
}
