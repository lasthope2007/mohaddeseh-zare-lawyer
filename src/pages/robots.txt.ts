import settings from '../data/settings.json';

const site = (settings.siteUrl || '').replace(/\/+$/, '');
const base = (settings.basePath || '').replace(/\/+$/, '');
const sitemapUrl = `${site}${base}/sitemap-index.xml`;

export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
