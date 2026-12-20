# مدیریت محتوا — مدل محتوا و جریان کاری CMS

سایت با **Pages CMS** مدیریت می‌شود. فایل تنظیمات، `.pages.yml` در ریشه مخزن است (Pages CMS فقط در ریشه مخزن آن را می‌خواند) و ساختار پوشه‌های محتوا در مهاجرت به Next.js **عیناً حفظ شده** تا هیچ محتوایی جابه‌جا نشود.

## نقشه فایل‌ها

| بخش در پنل | فایل‌ها | مسیر | مصرف در سایت |
| --- | --- | --- | --- |
| مقاله‌های حقوقی | `*.md` | `src/content/articles/` | `/articles/` و `/articles/{slug}/` |
| یادداشت‌ها و اصطلاحات | `*.md` | `src/content/notes/` | `/notes/` و `/notes/{slug}/` |
| فعالیت‌ها | `*.md` | `src/content/activities/` | `/activities/` و `/activities/{slug}/` |
| دسته‌بندی‌ها | `*.md` | `src/content/categories/` | `/expertise/` و `/expertise/{slug}/` |
| معرفی (پروفایل) | `profile.yml` | `src/data/` | صفحه اصلی، درباره من، هدر، فوتر، JSON-LD |
| تنظیمات سایت و تماس | `settings.json` | `src/data/` | متادیتا، canonical، OG، فوتر، صفحه تماس |
| منوی سایت | `navigation.json` | `src/data/` | منوی هدر، منوی موبایل، فوتر |
| رسانه‌ها | تصاویر | `public/images/uploads/` | آدرس عمومی `/images/uploads/...` |

## مدل داده (فیلدهای مهم)

### مقاله (`src/content/articles/{slug}.md`)
`slug` (نامک انگلیسی = آدرس صفحه)، `title`، `description`، `pubDate`، `updatedDate`، `category` (یکی از دسته‌ها)، `tags[]`، `image`، `imageAlt`، `featured`، `draft` (پیش‌فرض: روشن)، `author`، و متن Markdown.

### یادداشت (`src/content/notes/{slug}.md`)
`slug`، `title`، `term` (اصطلاح)، `description`، `pubDate`، `updatedDate`، `category`، `tags[]`، `draft` (پیش‌فرض: روشن)، و متن.

### فعالیت (`src/content/activities/{slug}.md`)
`slug`، `title`، `description`، `date`، `type` (workshop / seminar / conference / course / research / achievement / other)، `location`، `organizer`، `link`، `image`، `imageAlt`، `summary`، `draft` (پیش‌فرض: روشن)، و متن.

### دسته‌بندی (`src/content/categories/{slug}.md`)
`slug`، `title`، `icon` (`civil` | `family` | `criminal` | `contract` | `term`)، `order`، `description`.

## قاعده انتشار

- **پیش‌نویس روشن** = مطلب در خروجی منتشرشده (`npm run build`) در هیچ‌جا دیده نمی‌شود: نه آرشیوها، نه صفحه اصلی، نه `sitemap.xml`، نه `/search-index.json` و نه صفحات جزئیات.
- **پیش‌نویس خاموش** = مطلب منتشر می‌شود و صفحه اختصاصی آن به‌طور خودکار در build بعدی ساخته می‌شود (برای مقالات و فعالیت‌ها، مسیر `[[...slug]]` صفحه را تولید می‌کند).
- در `npm run dev` پیش‌نویس‌ها با برچسب «پیش‌نویس» نمایش داده می‌شوند تا قبل از انتشار بازبینی شوند.

## اعتبارسنجی محتوا هنگام build

`src/lib/content.ts` هنگام ساخت سایت فایل‌ها را می‌خواند و فیلدهای اجباری (`title`، `description`، `pubDate`/`date`، `category` برای مقاله، `summary` برای فعالیت) را بررسی می‌کند. اگر فیلد اجباری خالی باشد، build با پیام روشن متوقف می‌شود (`Content error: "title" is required in "....md"`).

## نکات مهم برای ویرایشگر

1. نامک‌ها انگلیسی بمانند؛ نامک بعد از انتشار تغییر نکند (آدرس صفحه عوض می‌شود).
2. مسیرهای منو فقط از مسیرهای موجود باشند: `/`, `/about/`, `/expertise/`, `/articles/`, `/notes/`, `/activities/`, `/contact/`.
3. برای افزودن دسته جدید، علاوه بر ساخت دسته، نامک آن را در `.pages.yml` به گزینه‌های فیلد `category` هم اضافه کنید.
4. تاریخ‌ها میلادی وارد می‌شوند؛ نمایش در سایت خودکار شمسی است.
5. متن‌ها Markdown هستند (تیتر `##`، فهرست، `**تأکید**`، نقل‌قول `>`). HTML خام به‌صورت امن غیرفعال است.
6. تصویر شاخص را از کتابخانه رسانه آپلود کنید و «متن جایگزین» را همیشه پر کنید.

## استقرار مجدد

اکشن «انتشار دوباره سایت» در پنل، همان workflow فایل `.github/workflows/deploy.yml` را اجرا می‌کند. مراحل این workflow: نصب → ESLint → TypeScript → `next build` → انتشار `out/` روی GitHub Pages.
