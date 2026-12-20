# مانیفست مهاجرت محتوا و دارایی‌ها (نسخه Astro → نسخه Next.js)

این سند نقشه «محتوای قدیم کجا بود و در معماری جدید کجا قرار دارد» است. هیچ محتوایی حذف یا بازنویسی نشده است.

## ۱) محتوای ساختاریافته (Markdown)

| نوع | مسیر قدیم | مسار جدید | وضعیت |
| --- | --- | --- | --- |
| مقالات (۵ فایل، همه پیش‌نویس) | `src/content/articles/*.md` | `src/content/articles/*.md` (بدون تغییر فایل) | منتقل شد؛ در خروجی منتشرشده غایب (مطابق رفتار قبلی) |
| یادداشت‌ها (۴ فایل، منتشرشده) | `src/content/notes/*.md` | `src/content/notes/*.md` (بدون تغییر فایل) | منتقل شد؛ در `/notes/`، `/notes/{slug}/`، جست‌وجو و sitemap فعال |
| فعالیت‌ها (۳ فایل، همه پیش‌نویس) | `src/content/activities/*.md` | `src/content/activities/*.md` (بدون تغییر فایل) | منتقل شد؛ در خروجی منتشرشده غایب |
| دسته‌ها (۴ فایل فعال) | `src/content/categories/*.md` | `src/content/categories/*.md` | منتقل شد |
| دسته «حقوق خانواده» | در commit `666b306` از CMS حذف شده بود، اما مقاله «مهریه» و پروفایل هنوز به آن ارجاع می‌دهند | `src/content/categories/hoghoogh-khanevadeh.md` از تاریخچه git بازیابی شد (همان متن اصلی) | بازیابی شد تا ارجاع‌ها نشکنند و صفحه `/expertise/hoghoogh-khanevadeh/` درست کار کند |

### نگاشت فیلدها
فیلدهای front matter عیناً حفظ شدند (`slug`, `title`, `description`, `pubDate`, `updatedDate`, `category`, `tags`, `image`, `imageAlt`, `featured`, `draft`, `author`, `term`, `date`, `type`, `location`, `organizer`, `link`, `summary`, `icon`, `order`). اسکیمای اعتبارسنجی از `src/content.config.ts` (Astro/Zod) به `src/lib/content.ts` + `src/types/content.ts` (TypeScript) منتقل شد؛ قواعد پیش‌فرض قبلی (از جمله `draft: true` پیش‌فرض) حفظ شدند.

## ۲) داده‌ها و تنظیمات

| داده | مسیر قدیم | مسیر جدید | وضعیت |
| --- | --- | --- | --- |
| پروفایل | `src/data/profile.yml` | `src/data/profile.yml` | بدون تغییر |
| تنظیمات سایت/تماس | `src/data/settings.json` | `src/data/settings.json` | بدون تغییر ساختار؛ فقط `ogImage` به تصویر جدید `og-brand.jpg` اشاره می‌کند (تصاویر قبلی حفظ شدند) |
| منوی سایت | `src/data/navigation.json` | `src/data/navigation.json` | مسیرها به ساختار جدید به‌روز شد: `/journal/` → `/articles/`، `/topics/` → `/expertise/`، افزودن `/notes/` (همان ترتیب و برچسب‌ها) |

## ۳) تصاویر، نشان برند و فونت‌ها

| دارایی | مسیر | وضعیت |
| --- | --- | --- |
| پرتره (AVIF/WebP در ۴ اندازه + نسخه اصلی) | `public/images/portrait/*` و `brand-assets/original/mohaddeseh-zare-portrait-original.jpg` | حفظ شد؛ در هیرو، درباره من و صفحه اصلی استفاده می‌شود |
| نشان MZ سفید | `public/images/brand/logo-mark-white*.png`، `brand-assets/original/mohaddeseh-zare-logo-original.png` | حفظ شد؛ در هدر، فوتر، مدال پرتره و تصویر OG |
| تصاویر OG قبلی | `public/images/og/og-default.jpg` و `og-default.png` | حفظ شد (فایل‌ها حذف نشدند) |
| تصویر OG جدید | `public/images/og/og-brand.jpg` | ساخته شد از پرتره واقعی + نشان MZ + پالت جدید (با `tools/generate-og.mjs`) |
| Favicon ها | `public/favicon.ico`, `public/favicons/*` | حفظ شد؛ همان فایل‌ها مستقیماً ارجاع داده می‌شوند |
| فونت‌های فارسی | قبلاً از `@fontsource/vazirmatn` و `@fontsource/amiri` (بسته npm) | فایل‌های WOFF2 همان دو فونت به `src/fonts/` منتقل و خودمیزبان شدند (به‌همراه مجوز OFL) |

## ۴) متن‌ها و صفحات (قدیم → جدید)

| صفحه/محتوا | نشانی قدیم | نشانی جدید | یادداشت |
| --- | --- | --- | --- |
| صفحه اصلی | `/` | `/` | همه متن‌ها (هیرو، معرفی، بخش‌ها، CTA) عیناً منتقل شد |
| درباره من | `/about/` | `/about/` | همه پاراگراف‌ها، کارت‌های تحصیلات/وضعیت حرفه‌ای، باکس شفافیت و CTA حفظ شد |
| مجله حقوقی (آرشیو) | `/journal/` | `/articles/` | صفحه‌های پرشده؛ `/journal/` به `/articles/` تغییرمسیر می‌کند |
| متن مقاله | `/journal/{slug}/` | `/articles/{slug}/` | `/journal/{slug}/` تغییرمسیر می‌کند |
| موضوعات حقوقی | `/topics/` | `/expertise/` | `/topics/` به `/expertise/` تغییرمسیر می‌کند |
| صفحه موضوع | `/topics/{slug}/` | `/expertise/{slug}/` | `/topics/{slug}/` تغییرمسیر می‌کند |
| یادداشت‌ها | `/notes/` و `/notes/{slug}/` | بدون تغییر | همان نشانی‌ها حفظ شدند |
| فعالیت‌ها | `/activities/` و `/activities/{slug}/` | بدون تغییر | همان نشانی‌ها حفظ شدند |
| جست‌وجو + ایندکس | `/search/` و `/search-index.json` | بدون تغییر | ایندکس اکنون به مسیرهای جدید اشاره می‌کند (۹ آیتم: ۴ یادداشت + ۵ موضوع) |
| برچسب‌ها | `/tags/{tag}/` | بدون تغییر | همان الگو و نامک‌ها |
| تماس | `/contact/` | بدون تغییر | تلفن ۰۹۰۵۵۷۹۹۱۴۳ و اینستاگرام @mar0_0alm حفظ شد |
| حریم خصوصی | `/privacy/` | بدون تغییر | همه بخش‌ها حفظ شد |
| ۴۰۴ | `404.html` | `404.html` | متن و لینک‌ها حفظ شد |
| نقشه سایت | `sitemap-index.xml` | `sitemap.xml` | در `robots.txt` و Search Console به‌روزرسانی شود |

## ۵) مواردی که مهاجرت خودکار نشدند

- **پیش‌نویس‌ها (۵ مقاله و ۳ فعالیت نمونه):** طبق تنظیم خود مالک در CMS، این مطالب پیش‌نویس‌اند و در سایت منتشرشده نمایش داده نمی‌شوند. محتوایشان کامل در `src/content/` باقی است و پس از خاموش‌کردن پیش‌نویس در پنل، در build بعدی خودکار روی سایت می‌آیند.
- **صفحه‌بندی آرشیو (صفحه ۲ به بعد):** در ساختار قدیم برای آرشیوها صفحه‌بندی وجود داشت. در ساختار جدید، آرشیوها با جست‌وجو و فیلتر سمت کاربر نمایش داده می‌شوند. در حال حاضر تعداد مطالب منتشرشده (۴ یادداشت) کمتر از یک صفحه است؛ نشانی‌های `/journal/2/` و مانند آن در نسخه قدیم هم با محتوای خالی تولید می‌شدند و در خروجی جدید وجود ندارند.
- **دسته «حقوق خانواده»:** به‌جای حذف، از تاریخچه git بازیابی شد (بخش ۱ بالا).
