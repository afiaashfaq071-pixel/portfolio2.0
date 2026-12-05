import { useSyncExternalStore } from 'react';

/**
 * Tiny hash router. The site has two views: the single-page home and the project archive.
 *   #/projects           → the archive
 *   #/projects/<id>      → the archive, scrolled to that project
 *   anything else        → home (including in-page anchors such as #skills)
 * A hash router needs no server rewrites, so it works on any static host.
 */
export type Route = { name: 'home' } | { name: 'projects'; focus: string | null };

const ARCHIVE_PATTERN = /^#\/projects(?:\/([\w-]+))?\/?$/;

export function parseRoute(hash: string): Route {
  const match = ARCHIVE_PATTERN.exec(hash);
  return match ? { name: 'projects', focus: match[1] ?? null } : { name: 'home' };
}

export function projectHref(id?: string): string {
  return id ? `#/projects/${id}` : '#/projects';
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

const getHash = (): string => window.location.hash;
const getServerHash = (): string => '';

/** The current location hash, kept in sync with the browser. */
export function useHash(): string {
  return useSyncExternalStore(subscribe, getHash, getServerHash);
}
