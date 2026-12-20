# راهنمای استقرار روی GitHub Pages و دامنه اختصاصی

این راهنما انتشار سایت Next.js (خروجی استاتیک) را روی GitHub Pages توضیح می‌دهد. مخزن فعلی از قبل تنظیم شده است؛ این سند برای بازبینی و تغییرات آینده است.

---

## خلاصه معماری استقرار

- `next.config.mjs` خروجی را در حالت `output: 'export'` می‌سازد (پوشه `out/`).
- `basePath` و `siteUrl` از `src/data/settings.json` خوانده می‌شوند؛ برای مخزن فعلی: `basePath = /mohaddeseh-zare-lawyer` و `siteUrl = https://lasthope2007.github.io`.
- workflow فایل `.github/workflows/deploy.yml` با هر push به `main` اجرا می‌شود:
  1. Node.js 22 و `npm ci`
  2. `npm run lint`
  3. `npm run typecheck`
  4. `npm run build` (خروجی در `out/`)
  5. `actions/upload-pages-artifact` با مسیر `./out`
  6. `actions/deploy-pages`

## بخش اول: مخزن معمولی (`username.github.io/repo-name`)

1. تنظیم `src/data/settings.json`:

   ```json
   "siteUrl": "https://YOUR-USERNAME.github.io",
   "basePath": "/mohaddeseh-zare-lawyer"
   ```

   `basePath` باید با `/` شروع شود و `/` انتهایی نداشته باشد. همه لینک‌های داخلی، تصاویر، فونت‌ها، faviconها، sitemap و canonical از همین مقدار پیروی می‌کنند.

2. در GitHub: **Settings → Pages → Build and deployment → Source** را روی **GitHub Actions** بگذارید.
3. هر push روی `main` (از جمله ذخیره در Pages CMS) سایت را بازسازی و منتشر می‌کند.

نکته: فایل خالی `public/.nojekyll` در خروجی وجود دارد تا پوشه `_next` روی GitHub Pages نادیده گرفته نشود.

## بخش دوم: مخزن `username.github.io`

1. `basePath` را خالی (`""`) بگذارید و `siteUrl` را `https://YOUR-USERNAME.github.io` قرار دهید.
2. یک push انجام دهید تا canonical و sitemap به‌روز شوند.

## بخش سوم: دامنه اختصاصی (مثل `mohaddesehzare.ir`)

1. در `src/data/settings.json`:

   ```json
   "siteUrl": "https://mohaddesehzare.ir",
   "basePath": ""
   ```

2. در ریشه مخزن فایل `CNAME` بسازید که فقط دامنه در آن باشد (یا از Settings → Pages → Custom domain).
3. DNS:
   - رکوردهای A برای دامنه ریشه: `185.199.108.153`، `185.199.109.153`، `185.199.110.153`، `185.199.111.153`
   - رکورد CNAME برای `www` به `YOUR-USERNAME.github.io`
4. بعد از پایدارشدن DNS، در Settings → Pages گزینه **Enforce HTTPS** را فعال کنید.

## بخش چهارم: چک‌لیست پس از استقرار

- [ ] سایت روی نشانی نهایی باز می‌شود و فونت‌ها (Vazirmatn/Amiri) درست بارگذاری می‌شوند.
- [ ] در تب Actions، آخرین اجرای Deploy سبز است.
- [ ] `https://نشانی-سایت/sitemap.xml` و `https://نشانی-سایت/robots.txt` باز می‌شوند و لینک sitemap درست است.
- [ ] `/search-index.json` و `/manifest.webmanifest` در دسترس‌اند.
- [ ] یک نشانی ناموجود (مثل `/xyz/`) صفحه اختصاصی ۴۰۴ را نشان می‌دهد.
- [ ] پیش‌نویس‌ها در سایت زنده دیده نمی‌شوند.
- [ ] نشانی‌های قدیمی `/journal/` و `/topics/` به `/articles/` و `/expertise/` منتقل می‌شوند.
- [ ] در Google Search Console، نقشه سایت جدید (`sitemap.xml`) ثبت شود ([راهنما](search-console-guide.fa.md)).
- [ ] تغییر آزمایشی در Pages CMS ذخیره شود و پس از build خودکار در سایت دیده شود.

## عیب‌یابی

| مشکل | علت رایج | راه‌حل |
| --- | --- | --- |
| صفحه 404 برای همه مسیرها | Source روی GitHub Actions نیست | Settings → Pages → Source → GitHub Actions |
| خطای `npm ci` در Actions | ناهماهنگی `package-lock.json` | `npm install` محلی، commit کردن lock، Node 22 |
| لینک‌های داخلی ۴۰۴ می‌دهند | `basePath` اشتباه | مقدار دقیق نام مخزن با `/` ابتدا و بدون `/` انتها |
| تصویر یا favicon لود نمی‌شود | مسیر بدون `withBase` در کد اضافه شده | `src/lib/urls.ts` را ببینید: همه دارایی‌های `public/` باید با `withBase()` ارجاع شوند |
| خطای `generateStaticParams` هنگام build | مسیر پویا بدون هیچ مطلب منتشرشده | آرشیوها و جزئیات در `[[...slug]]` ادغام شده‌اند؛ ساختار مسیرها را تغییر ندهید |
| تغییر CMS در سایت نیست | build تمام نشده یا خطا داشته | تب Actions را ببینید |
| فونت‌ها با تأخیر ظاهر می‌شوند | کش مرورگر | Ctrl+F5 |
