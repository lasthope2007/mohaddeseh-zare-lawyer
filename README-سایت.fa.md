# وب‌سایت شخصی محدثه زارع

وب‌سایت شخصی و حرفه‌ای «محدثه زارع» (کارآموز وکالت، شیراز) — یک پلتفرم آموزشی و سرمقاله‌ای حقوقی، ساخته‌شده با **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4**، با خروجی استاتیک کامل، آماده انتشار روی **GitHub Pages** و مدیریت محتوا با **Pages CMS**.

- شعار سایت: «آگاهی حقوقی، گامی به سوی انتخاب آگاهانه»
- معماری: سایت کاملاً استاتیک (`output: 'export'`) — بدون بک‌اند، دیتابیس یا سرویس پولی
- مدیریت محتوا: Pages CMS از طریق فایل `.pages.yml` — انتشار مقاله بدون دست‌زدن به کد
- استقرار: GitHub Actions با هر push به شاخه `main` (خروجی در پوشه `out/`)

---

## بخش‌های سایت

| بخش | مسیر | توضیح |
| --- | --- | --- |
| صفحه اصلی | `/` | هیرو با تصویر واقعی، معرفی، موضوعات، مقالات برگزیده، یادداشت‌ها، فعالیت‌ها و تماس |
| درباره من | `/about/` | معرفی، تحصیلات، وضعیت حرفه‌ای کنونی |
| موضوعات حقوقی | `/expertise/` | پنج دسته: مدنی، خانواده، کیفری، قراردادها، اصطلاحات |
| صفحه هر موضوع | `/expertise/{slug}/` | مقالات و یادداشت‌های همان موضوع |
| مجله حقوقی | `/articles/` | آرشیو همه مطالب منتشرشده (مقاله + یادداشت) با جست‌وجو و فیلتر موضوعی |
| متن کامل مقاله | `/articles/{slug}/` | متادیتای Article، زمان مطالعه، نوار پیشرفت مطالعه، اشتراک‌گذاری، مطالب مرتبط |
| یادداشت‌های حقوقی | `/notes/` | توضیح‌های کوتاه اصطلاحات و مفاهیم پایه |
| متن کامل یادداشت | `/notes/{slug}/` | همان تجربه خواندن مقاله (نوار پیشرفت، اشتراک‌گذاری، مطالب مرتبط) |
| فعالیت‌های حرفه‌ای | `/activities/` | آرشیو کارگاه، سمینار، همایش، دوره، پژوهش |
| صفحه هر فعالیت | `/activities/{slug}/` | جزئیات فعالیت |
| جست‌وجو | `/search/` | جست‌وجوی سمت کاربر روی فهرست از پیش ساخته‌شده (`/search-index.json`) |
| صفحه برچسب | `/tags/{tag}/` | آرشیو هر برچسب |
| تماس | `/contact/` | تلفن و اینستاگرام (بدون دفتر و آدرس حضوری) |
| حریم خصوصی | `/privacy/` | سیاست شفاف حریم خصوصی |
| 404 | `404.html` | صفحه «پیدا نشد» اختصاصی و برندشده |

### نشانی‌های قدیمی (تغییرمسیر خودکار)

| نشانی قدیمی | مقصد جدید |
| --- | --- |
| `/journal/` | `/articles/` |
| `/journal/{slug}/` | `/articles/{slug}/` |
| `/topics/` | `/expertise/` |
| `/topics/{slug}/` | `/expertise/{slug}/` |

این صفحه‌ها با `noindex` و canonical به نشانی جدید، بازدیدکننده را به‌صورت خودکار منتقل می‌کنند.

## شروع سریع (روی سیستم خودتان)

```bash
npm install
npm run dev        # محیط توسعه روی http://localhost:3000
npm run build      # ساخت خروجی استاتیک در پوشه out/
npm run preview    # پیش‌نمایش خروجی استاتیک روی http://127.0.0.1:4173/mohaddeseh-zare-lawyer/
npm run lint       # بررسی ESLint
npm run typecheck  # بررسی TypeScript
```

پیش‌نیاز: Node.js نسخه ۲۰.۱۹ یا جدیدتر (توصیه: نسخه ۲۲).

> در حالت `npm run dev` پیش‌نویس‌ها هم با برچسب «پیش‌نویس» دیده می‌شوند تا قبل از انتشار بازبینی شوند. خروجی `npm run build` هرگز پیش‌نویس‌ها را نشان نمی‌دهد.

## ساختار پروژه

```
├── .github/workflows/deploy.yml      ← استقرار خودکار روی GitHub Pages
├── .pages.yml                        ← تنظیمات Pages CMS (ریشه مخزن)
├── next.config.mjs                   ← output: export، basePath از settings.json، Turbopack root
├── cms/README.fa.md                  ← مدل محتوا و جریان کاری CMS
├── docs/                             ← راهنماهای فارسی + گزارش + مانیفست مهاجرت
├── tools/generate-og.mjs             ← ساخت تصویر اشتراک‌گذاری از دارایی‌های واقعی برند
├── tools/serve-out.mjs               ← سرور استاتیک محلی برای npm run preview (با basePath)
├── tools/verify-output.mjs           ← بررسی خروجی out/ (لینک‌ها، دارایی‌ها، نشت پیش‌نویس)
├── public/
│   ├── images/                       ← پرتره (AVIF/WebP)، نشان برند، تصاویر OG
│   ├── favicons/  favicon.ico
│   └── .nojekyll
└── src/
    ├── app/                          ← مسیرها (App Router)
    │   ├── layout.tsx  page.tsx  not-found.tsx
    │   ├── about/  contact/  privacy/  search/
    │   ├── expertise/page.tsx  expertise/[slug]/page.tsx
    │   ├── articles/[[...slug]]/page.tsx      ← آرشیو + متن مقاله
    │   ├── notes/[[...slug]]/page.tsx         ← آرشیو + متن یادداشت
    │   ├── activities/[[...slug]]/page.tsx    ← آرشیو + متن فعالیت
    │   ├── tags/[tag]/page.tsx
    │   ├── journal/[[...slug]]/  topics/[[...slug]]/   ← تغییرمسیر نشانی‌های قدیمی
    │   ├── sitemap.ts  robots.ts  manifest.ts
    │   └── search-index.json/route.ts
    ├── components/
    │   ├── layout/ (Header، Footer، RevealObserver)
    │   ├── sections/ (ExpertiseList، آرشیوها)
    │   ├── cards/ (PostCard، ActivityCard)
    │   ├── articles/ (PostArticle، ReadingProgress، ShareButtons)
    │   ├── archive/  search/  activities/
    │   ├── shared/ (PageHero، SectionHeading، Breadcrumbs، JsonLd، EmptyState، RedirectPage)
    │   └── ui/ (CategoryIcon، InstagramIcon)
    ├── content/
    │   ├── articles/  notes/  activities/  categories/   ← محتوای Markdown (CMS)
    ├── data/
    │   ├── profile.yml  settings.json  navigation.json   ← تنظیمات (CMS)
    ├── styles/globals.css            ← سیستم طراحی (توکن‌ها، تایپوگرافی، اجزای UI)
    ├── fonts/                        ← Vazirmatn Variable + Amiri (خودمیزبان)
    ├── lib/ (content، seo، format، settings، urls)
    └── types/content.ts
```

### چرا مسیرهای `[[...slug]]`؟

در خروجی استاتیک Next.js هر مسیر پویا باید حداقل یک صفحه تولید کند. چون فعلاً همه مقالات و فعالیت‌ها پیش‌نویس‌اند (صفر مورد منتشرشده)، آرشیو و متن مطلب در یک مسیر اختیاری ادغام شده‌اند: `/articles/` همیشه وجود دارد و به‌محض انتشار اولین مقاله، `/articles/{slug}/` هم به‌طور خودکار ساخته می‌شود. این کار رفتار «هیچ پیش‌نویسی در خروجی نیست» را حفظ می‌کند.

## مدیریت محتوا با Pages CMS

1. به [app.pagescms.org](https://app.pagescms.org) بروید و با حساب GitHub وارد شوید.
2. مخزن سایت را انتخاب کنید؛ CMS فایل `.pages.yml` را می‌خواند و پنل فارسی را نشان می‌دهد:
   - **محتوای سایت**: مقالات، یادداشت‌ها، فعالیت‌ها، دسته‌بندی‌ها
   - **اطلاعات و تنظیمات سایت**: پروفایل، تنظیمات و تماس، منوی اصلی
3. فیلد **«پیش‌نویس»** را تا پایان بازبینی روشن بگذارید. برای انتشار، آن را خاموش کنید و Save بزنید.
4. هر Save یک commit روی `main` است؛ GitHub Actions سایت را بازسازی می‌کند (معمولاً زیر سه دقیقه).
5. تصاویر از کتابخانه رسانه به `public/images/uploads` آپلود می‌شوند.

راهنمای کامل: [`docs/cms-guide.fa.md`](docs/cms-guide.fa.md) · مدل محتوا: [`cms/README.fa.md`](cms/README.fa.md)

## انتشار روی GitHub Pages

۱. مخزن فعلی از قبل برای Pages آماده است (Settings → Pages → Source = **GitHub Actions**).
۲. `src/data/settings.json` نشانی واقعی سایت را نگه می‌دارد: `siteUrl` و `basePath` (`/mohaddeseh-zare-lawyer`).
۳. هر push به `main` (از جمله ذخیره در CMS) این مراحل را اجرا می‌کند: نصب وابستگی‌ها → ESLint → TypeScript → `next build` → انتشار `out/` روی GitHub Pages.
۴. برای دامنه اختصاصی: `basePath` را خالی کنید، فایل `CNAME` بسازید و DNS را تنظیم کنید.

راهنمای کامل: [`docs/deployment-guide.fa.md`](docs/deployment-guide.fa.md)

## کیفیت، سئو و دسترس‌پذیری

- زبان `fa` و جهت `rtl` در سطح `<html>`؛ فونت‌های Vazirmatn (متن) و Amiri (نقل‌قول) خودمیزبان با `unicode-range`
- متادیتای یکتا (عنوان، توضیح، canonical، Open Graph، Twitter) برای هر صفحه
- داده‌های ساختاریافته: `Person`، `ProfilePage`، `WebSite`، `Article`، `WebPage`، `BreadcrumbList`
- `sitemap.xml`، `robots.txt`، `manifest.webmanifest` و `search-index.json` استاتیک
- تصاویر AVIF/WebP با `width`/`height`، `alt` معنادار، `fetchpriority` برای تصویر هیرو
- منوی موبایل دسترس‌پذیر (Escape، `aria-expanded`، قفل اسکرول)، لینک پرش به محتوا، فوکوس نمایان
- احترام به `prefers-reduced-motion` در همه انیمیشن‌ها (ظاهر شدن با اسکرول، نوار پیشرفت، هاورها)

## گزارش‌ها و راهنماها

- [`docs/REPORT.fa.md`](docs/REPORT.fa.md) — گزارش نهایی بازطراحی
- [`docs/migration-manifest.fa.md`](docs/migration-manifest.fa.md) — مانیفست مهاجرت محتوا و دارایی‌ها (قدیم → جدید)
- [`docs/content-guide.fa.md`](docs/content-guide.fa.md) — راهنمای نگارش محتوای حقوقی مسئولانه
- [`docs/cms-guide.fa.md`](docs/cms-guide.fa.md) — راهنمای Pages CMS
- [`docs/deployment-guide.fa.md`](docs/deployment-guide.fa.md) — راهنمای استقرار و دامنه اختصاصی
- [`docs/search-console-guide.fa.md`](docs/search-console-guide.fa.md) — ثبت در Google Search Console
