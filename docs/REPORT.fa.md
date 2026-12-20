# گزارش نهایی بازطراحی — وب‌سایت محدثه زارع

تاریخ گزارش: آذر ۱۴۰۵ (دسامبر ۲۰۲۶)
نسخه: 2.0.0 — Next.js 16 (App Router) + TypeScript + Tailwind CSS 4، خروجی استاتیک، Pages CMS، GitHub Actions

---

## ۱) یافته‌های معماری قبلی

- **چارچوب:** Astro 5 با `@astrojs/sitemap`، `@fontsource/vazirmatn` و `@fontsource/amiri`؛ خروجی `dist/` روی GitHub Pages؛ Pages CMS از طریق `.pages.yml`.
- **محتوا:** ۵ مقاله (همه `draft: true` با متن «نمونه آزمایشی»)، ۴ یادداشت منتشرشده، ۳ فعالیت (همه پیش‌نویس نمونه)، ۴ دسته‌بندی فعال. دسته «حقوق خانواده» در commit `666b306` از CMS حذف شده بود، در حالی که مقاله «مهریه» و پروفایل هنوز به آن ارجاع می‌دادند.
- **دارایی‌ها:** پرتره واقعی در ۴ اندازه (AVIF/WebP)، نشان MZ، faviconها، تصاویر OG قدیمی، نسخه‌های اصلی در `brand-assets/original/`.
- **کارکردها:** هیرو، معرفی، ویژگی‌های کلی، آرشیو مقالات (خالی در خروجی)، آرشیو یادداشت‌ها، آرشیو فعالیت‌ها (خالی)، موضوعات، برچسب‌ها، جست‌وجوی سمت کاربر، تماس، حریم خصوصی، ۴۰۴، RSS نداشت، JSON-LD کامل بود.
- **مسائل:** جفت‌شدن محتوای صفحه‌ها با قالب Astro؛ صفحه‌بندی آرشیو فقط یک صفحه‌ای؛ سایدبار آرشیو؛ CSS یکپارچه ۱۸۱۳ خطی با پالت سرمه‌ای/طلایی؛ وابستگی فونت به CSS بسته npm بدون بهینه‌سازی subset.

## ۲) معماری جدید

- **پایه:** Next.js 16.5.3 (App Router، Turbopack)، React 19.3.1، TypeScript 5.9 (strict)، Tailwind CSS 4.3.5 (CSS-first tokens)، `lucide-react` برای آیکون‌ها.
- **استاتیک:** `output: 'export'`، `trailingSlash: true`، `basePath` از `src/data/settings.json`، `turbopack.root`، خروجی `out/`؛ `public/.nojekyll`.
- **محتوا:** همان فایل‌های Markdown و تنظیمات قبلی (`src/content/*` و `src/data/*`) بدون جابه‌جایی؛ خواندن در زمان build با `gray-matter` + `markdown-it` (HTML خام غیرفعال).
- **ساختار کد:** `src/app` (مسیرها)، `src/components/{layout,sections,cards,articles,archive,search,activities,shared,ui}`، `src/lib/{content,seo,format,settings,urls}`، `src/types`، `src/styles/globals.css`، `src/fonts`.
- **مسیرهای پویا:** آرشیو + متن مطلب در `articles/[[...slug]]`، `notes/[[...slug]]`، `activities/[[...slug]]` ادغام شدند تا خروجی استاتیک حتی با صفر مقاله منتشرشده معتبر بماند و با انتشار اولین مطلب، صفحه جزئیات خودکار ساخته شود.
- **تغییرمسیرها:** `journal/[[...slug]]` → `/articles/...` و `topics/[[...slug]]` → `/expertise/...` با `noindex` و canonical.
- **حذف وابستگی‌های اضافه:** Astro و sitemap آن حذف شدند؛ فونت‌ها به‌صورت فایل WOFF2 خودمیزبان در `src/fonts` (با مجوز OFL) باندل شدند؛ `sharp` فقط ابزار توسعه برای ساخت تصویر OG است.

## ۳) سیستم طراحی و جهت بصری

- **جهت:** MODERN INSTITUTION + ARCHITECTURAL EDITORIAL + CONTEMPORARY LUXURY + BOLD TYPOGRAPHY.
- **پالت (توکن‌های CSS/Tailwind):** سبز معماری عمیق `forest 950→100`، کاغذ گرم `paper 50→400`، برنج مات `brass 200→600`، سه‌گانه متن `ink / ink-soft / ink-mute`.
- **تایپوگرافی:** Vazirmatn Variable (وزن ۱۰۰ تا ۹۰۰، subset عربی/لاتین با `unicode-range`، `font-display: swap`) برای همه متن‌ها؛ Amiri برای نقل‌قول‌های سرمقاله‌ای و شعار؛ مقیاس‌های `clamp()` برای تیترها.
- **امضای بصری:** هیروی نامتقارن با نام بسیار بزرگ، قاب قوسی پرتره واقعی با حاشیه برنجی و خط قوسی دوم، واترمارک خطی `MZ`، شبکه ستون‌های کم‌رنگ، مدال نشان MZ، نوار واقعیت‌های شغلی؛ بخش‌های روشن/کاغذی متناوب؛ فهرست شماره‌دار موضوعات به‌جای کارت‌های تکراری؛ کارت‌های لبه‌تیز با خط بالایی برنجی؛ نوار CTA تیره با قوس‌های معماری؛ فوتر تیره با واترمارک نام.
- **اجزای پایه:** `.btn` (برنجی/جنگلی/خطی/خطی روشن)، `.chip`، `.kicker`، `.field`، `.filter-pill`، `.notice`، `.empty-state`، `.prose-fa`، هدر چسبان با انیمیشن خط زیر لینک، منوی کشویی تمام‌صفحه موبایل.
- **حرکت:** ظاهر شدن با اسکرول با `IntersectionObserver` و تأخیر پله‌ای؛ نوار پیشرفت مطالعه؛ هاورهای ملایم؛ احترام کامل به `prefers-reduced-motion` (هم در CSS و هم در JS) و نمایش کامل محتوا بدون جاوااسکریپت.

## ۴) صفحات پیاده‌سازی‌شده

`/` · `/about/` · `/expertise/` · `/expertise/{slug}/` (۵ موضوع) · `/articles/` (آرشیو با جست‌وجو و فیلتر نوع/موضوع) · `/articles/{slug}/` · `/notes/` · `/notes/{slug}/` (۴ یادداشت) · `/activities/` · `/activities/{slug}/` · `/tags/{tag}/` (۱۱ برچسب) · `/search/` · `/contact/` · `/privacy/` · `404.html` · تغییرمسیرهای `/journal/`، `/journal/{slug}/`، `/topics/`، `/topics/{slug}/` · `sitemap.xml` · `robots.txt` · `manifest.webmanifest` · `search-index.json`.

## ۵) محتوای منتقل‌شده

- همه متن‌های صفحات قبلی (هیرو، معرفی، درباره من، تماس، حریم خصوصی، ۴۰۴، حالت‌های خالی، یادآوری‌های آموزشی) عیناً به اجزای جدید منتقل شدند؛ فقط نشانی‌ها به‌روز شدند.
- ۵ مقاله، ۴ یادداشت، ۳ فعالیت، ۵ دسته (شامل «حقوق خانواده» بازیابی‌شده از تاریخچه git) و ۱۱ برچسب در خروجی/مخزن حفظ شدند. پیش‌نویس‌ها طبق تنظیم مالک همچنان منتشر نمی‌شوند.
- نگاشت کامل قدیم → جدید در [`migration-manifest.fa.md`](migration-manifest.fa.md).

## ۶) تصاویر و دارایی‌ها

- همه فایل‌های `public/images/**`، `public/favicons/**`، `public/favicon.ico` و `brand-assets/original/**` حفظ شدند.
- پرتره واقعی در هیرو (AVIF/WebP با `srcset`، `fetchpriority="high"`)، معرفی صفحه اصلی و صفحه درباره من استفاده می‌شود.
- نشان MZ در هدر، فوتر، مدال پرتره و تصویر OG؛ تصویر OG جدید `public/images/og/og-brand.jpg` از پرتره واقعی + نشان + پالت جدید ساخته شد (اسکریپت `tools/generate-og.mjs`)؛ تصاویر OG قدیمی حذف نشدند.
- فونت‌های Vazirmatn و Amiri به `src/fonts` منتقل و با fingerprint و basePath در `out/_next/static/media` باندل شدند.

## ۷) تغییرات CMS

- `.pages.yml` در ریشه حفظ شد؛ مسیر همه مجموعه‌ها و فایل‌ها بدون تغییر است، بنابراین محتوای فعلی و workflow مالک دست‌نخورده می‌ماند. تنها توضیح فیلد منو به مسیرهای جدید به‌روز شد.
- مدل داده، فیلدها و مقدار پیش‌فرض «پیش‌نویس» یکسان است؛ مستندات در `cms/README.fa.md` و `docs/cms-guide.fa.md` بازنویسی شد.
- منوی سایت (`navigation.json`) به مسیرهای جدید اشاره می‌کند.

## ۸) بهبودهای سئو

- عنوان/توضیح یکتا، canonical، Open Graph و Twitter برای همه صفحات با نشانی مطلق درست (siteUrl + basePath).
- JSON-LD: `Person`، `ProfilePage`، `WebSite` (با SearchAction)، `Article` (برای مقالات و یادداشت‌ها)، `WebPage`، `BreadcrumbList`.
- `sitemap.xml` (همه صفحات منتشرشده، بدون پیش‌نویس/جست‌وجو/تغییرمسیر)، `robots.txt` با لینک sitemap، `manifest.webmanifest`، `lang="fa" dir="rtl"`.
- ساختار سلسله‌مراتبی تیترها، پرش به محتوا، `alt` معنادار، لینک‌های داخلی به موضوعات و برچسب‌ها.
- تغییرمسیر نشانی‌های قدیمی با canonical به مقصد جدید.

## ۹) نتایج عملکرد (اندازه‌گیری‌شده)

- خروجی کاملاً استاتیک؛ جاوااسکریپت سمت کلاینت فقط برای منوی موبایل، جست‌وجو/فیلتر، نوار پیشرفت، اشتراک‌گذاری و ظاهر شدن با اسکرول.
- فونت‌ها: ۵ فایل WOFF2 (Vazirmatn عربی/لاتین/لاتین‌افزوده + Amiri عربی ۴۰۰/۷۰۰)، مجموعاً حدود ۳۰۴ کیلوبایت (۳۱۱٬۲۲۰ بایت)، با `unicode-range` و `display: swap`.
- CSS خروجی حدود ۴۷ کیلوبایت و کل chunkهای JS خروجی حدود ۶۲۵ کیلوبایت است (فقط بخشی از آن در هر صفحه بارگذاری می‌شود).
- محتوای صفحه اول (هیرو و بخش‌های اول) بدون جاوااسکریپت هم دیده می‌شود؛ انیمیشن ظاهر شدن با اسکرول فقط برای بخش‌های پایین‌تر صفحه و پس از hydration اعمال می‌شود.
- تصویر هیرو: `fetchpriority="high"`، AVIF/WebP، ابعاد صریح (بدون جابه‌جایی چیدمان).
- Lighthouse در این محیط اجرا نشد؛ اعداد Lighthouse ادعا نمی‌شود. معیارهای ساختاری (HTML استاتیک، حداقل JS، فونت خودمیزبان، ابعاد صریح تصاویر) رعایت شده‌اند.

## ۱۰) نتایج بررسی‌ها

| بررسی | نتیجه |
| --- | --- |
| `tsc --noEmit` | موفق (۰ خطا) |
| `eslint .` | موفق (۰ خطا/۰ هشدار) |
| `next build` | ۴۲ صفحه استاتیک ساخته شد؛ همه مسیرها و فایل‌های ویژه (`sitemap.xml`، `robots.txt`، `manifest.webmanifest`، `search-index.json`، `404.html`) تولید شدند |
| `node tools/verify-output.mjs` | بدون لینک داخلی شکسته، بدون دارایی گم‌شده، بدون نشت پیش‌نویس |
| نشت پیش‌نویس | صفر مورد در HTML/JSON/XML خروجی |
| ایندکس جست‌وجو | ۹ آیتم (۴ یادداشت + ۵ موضوع) با مسیرهای درست basePath |
| تغییرمسیرها | `/journal/`، `/topics/` و زیرمسیرها با canonical/`noindex` تولید شدند |
| فونت‌ها در CSS | ۵ قاعده `@font-face` با urlهای نسبی hash‌دار در `out/_next/static/media` |
| بررسی مرورگر روی خروجی استاتیک (Chromium) | هیرو و بخش‌ها در دسکتاپ و موبایل (۳۹۰px) بدون سرریز افقی؛ منوی موبایل باز/بسته و بسته شدن با ناوبری؛ جست‌وجو و فیلتر آرشیو (۴ → ۱ نتیجه → حالت خالی → پاک کردن)؛ صفحه `/search/` با `?q=` و فیلتر نوع؛ اشتراک‌گذاری با نشانی مطلق درست؛ نوار پیشرفت مطالعه؛ تغییرمسیر `/journal/` → `/articles/`؛ صفحه پیش‌نویس در خروجی ۴۰۴ |

> یادداشت محیط: در یکی از buildهای اولیه روی ویندوز با Node 24.16، پس از نوشتن کامل خروجی، خطای teardown مربوط به libuv (`UV_HANDLE_CLOSING`) در خروج از پردازش دیده شد (کد خروج ۱۲۷). در buildهای نهایی کد خروج ۰ بود و خروجی کامل و معتبر است. CI پروژه روی Ubuntu با Node 22 اجرا می‌شود.

## ۱۱) تاریخچه commit

۱. `chore: establish new architecture` — حذف Astro، راه‌اندازی Next.js/TypeScript/Tailwind، توکن‌ها و کتابخانه محتوا
۲. `feat: migrate existing website content` — حفظ محتوا، بازیابی دسته خانواده، تصویر OG جدید، مانیفست مهاجرت
۳. `feat: implement premium visual design` — سیستم طراحی، هدر/فوتر، هیرو، اجزای UI
۴. `feat: implement all website pages` — همه صفحات، جست‌وجو، آرشیو، تغییرمسیرها
۵. `feat: implement CMS and content workflow` — `.pages.yml`، مستندات CMS، منوی جدید
۶. `perf: optimize SEO and performance` — متادیتای هر صفحه، JSON-LD، sitemap/robots/manifest، فونت‌ها و تصاویر
۷. `fix: resolve final QA issues` — رفع خطاهای lint/type و بررسی خروجی
۸. `fix: repair YAML syntax in deploy workflow` — اصلاح نام مرحله build (کاراکتر دونقطه در YAML) تا workflow معتبر شود و استقرار اجرا شود

## ۱۲) وضعیت استقرار

- شاخه `main` مخزن `lasthope2007/mohaddeseh-zare-lawyer` به‌روزرسانی و push شد (بدون force).
- workflow `.github/workflows/deploy.yml` برای Next.js به‌روز شد (lint + typecheck + build + انتشار `out/`) و روی GitHub Actions اجرا شد: هر دو job (build و deploy) موفق بودند.
- نسخه زنده در `https://lasthope2007.github.io/mohaddeseh-zare-lawyer/` بررسی شد: صفحه اصلی، `/about/`، `/expertise/`، `/articles/`، `/notes/dadkhast-chist/`، `/search/` و `sitemap.xml` پاسخ ۲۰۰ دادند و مسیر یک مقاله پیش‌نویس ۴۰۴ برگرداند.
- GitHub Pages با Source = GitHub Actions منتشر می‌شود (همان تنظیم قبلی).

## ۱۳) موارد باقی‌مانده

- ۵ مقاله و ۳ فعالیت همچنان پیش‌نویس‌اند و منتظر محتوای واقعی مالک هستند (طبق سیاست «هیچ محتوای ساختگی/جای‌نگهدار منتشر نشود»).
- صفحه‌بندی قدیمی آرشیو حذف و با جست‌وجو/فیلتر جایگزین شده است.
- ثبت `sitemap.xml` جدید در Google Search Console توصیه می‌شود.
- اندازه‌گیری Lighthouse با ابزار مرورگر واقعی انجام نشده است.
