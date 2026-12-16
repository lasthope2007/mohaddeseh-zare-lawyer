import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// تنظیمات سایت از فایل قابل‌ویرایش توسط CMS خوانده می‌شود
const settings = JSON.parse(
  readFileSync(new URL('./src/data/settings.json', import.meta.url), 'utf-8')
);

export default defineConfig({
  // نشانی نهایی سایت (مثال: https://username.github.io یا دامنه اختصاصی)
  site: settings.siteUrl,
  // مسیر پایه؛ برای مخزن username.github.io خالی باشد و برای مخزن معمولی مثل /repo-name
  base: settings.basePath || '/',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  integrations: [sitemap()],
});
