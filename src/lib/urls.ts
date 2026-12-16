import settings from '../data/settings.json';

/** مسیر پایه (BASE) که Astro از astro.config.mjs می‌خواند */
export const BASE = import.meta.env.BASE_URL;

/** آیا در حال ساخت نسخه نهایی (production) هستیم؟ در حالت dev پیش‌نویس‌ها هم دیده می‌شوند */
export const IS_PROD = import.meta.env.PROD;

const SITE_URL = (settings.siteUrl || '').replace(/\/+$/, '');

/**
 * افزودن مسیر پایه به نشانی‌های داخلی تا سایت هم در مخزن username.github.io
 * و هم در مخزن معمولی (مثل /repo-name) درست کار کند.
 */
export function withBase(path: string): string {
  if (!path) return BASE || '/';
  if (
    /^https?:\/\//i.test(path) ||
    path.startsWith('#') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:')
  ) {
    return path;
  }
  const clean = path.startsWith('/') ? path : `/${path}`;
  const base = (BASE || '/').replace(/\/+$/, ''); // '' یا '/repo'
  return `${base}${clean}`;
}

/** تبدیل مسیر داخلی به URL مطلق (برای canonical، og:url و JSON-LD) */
export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${withBase(path)}`;
}

export { settings };
