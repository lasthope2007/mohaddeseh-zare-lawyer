import settings from '@/data/settings.json';

const SITE_URL = (settings.siteUrl || '').replace(/\/+$/, '');

/** Base path without a trailing slash (empty string for a root domain). */
export const BASE_PATH = (settings.basePath || '').replace(/\/+$/, '');

const EXTERNAL = /^(?:https?:)?\/\//i;

/**
 * Prefix a public asset or a raw link with the configured base path.
 * Use it for <img src>, favicons, fetch() URLs and plain <a href>.
 * next/link already adds the base path by itself.
 */
export function withBase(path: string): string {
  if (!path) return BASE_PATH || '/';
  if (EXTERNAL.test(path) || path.startsWith('#') || path.startsWith('mailto:') || path.startsWith('tel:')) {
    return path;
  }
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

/** Absolute canonical URL for metadata, JSON-LD and sharing. */
export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${withBase(path)}`;
}

export { SITE_URL, settings };
