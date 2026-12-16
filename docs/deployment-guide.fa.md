# راهنمای استقرار روی GitHub Pages و دامنه اختصاصی

این راهنما قدم‌به‌قدم کل فرایند انتشار سایت را توضیح می‌دهد: از ساخت مخزن تا دامنه اختصاصی.

---

## بخش اول: انتشار با مخزن `username.github.io` (ساده‌ترین حالت)

۱. **ساخت مخزن**
   - در GitHub حساب خود وارد شوید و مخزن جدیدی با نام دقیق `YOUR-USERNAME.github.io` بسازید (`YOUR-USERNAME` یعنی نام کاربری شما).
   - مخزن را **Public** بسازید (برای GitHub Pages رایگان، public بودن لازم است).

۲. **انتقال کد به مخزن**
   ```bash
   cd mohaddeseh-zare-site
   git init
   git add .
   git commit -m "Initial release"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
   git push -u origin main
   ```

۳. **تنظیم فایل settings.json (مهم‌ترین مرحله)**
   - فایل `src/data/settings.json` را باز کنید:
     ```json
     "siteUrl": "https://YOUR-USERNAME.github.io",
     "basePath": ""
     ```
   - مقدار `siteUrl` را با نشانی واقعی سایت جایگزین کنید، مثلاً `https://mohaddeseh-zare.github.io`.
   - `basePath` در این حالت باید خالی بماند.
   - این مقادیر در URL کانونی، متادیتای Open Graph، نقشه سایت و robots.txt استفاده می‌شوند؛ بدون این تنظیم، سئو ناقص می‌ماند.
   - تغییر را commit و push کنید.

۴. **فعال‌سازی GitHub Pages**
   - در مخزن: **Settings → Pages → Build and deployment → Source** را روی **GitHub Actions** بگذارید.
   - همین تنظیم کافی است؛ فایل `.github/workflows/deploy.yml` از قبل آماده است.

۵. **نتیجه**
   - با هر push به شاخه `main` (از جمله ذخیره‌های Pages CMS)، workflow زیر اجرا می‌شود:
     1. نصب Node.js 22 و وابستگی‌ها
     2. `npm run build` (ساخت خروجی استاتیک)
     3. انتشار پوشه `dist` روی GitHub Pages
   - اولین اجرا حدود دو تا سه دقیقه طول می‌کشد. وضعیت را در تب **Actions** ببینید.

## بخش دوم: انتشار با مخزن معمولی (مثل `mohaddeseh-zare-website`)

اگر مخزن را با نام دیگری می‌سازید، سایت زیر مسیر فرعی ارائه می‌شود: `https://YOUR-USERNAME.github.io/mohaddeseh-zare-website/`

تنها تفاوت، تنظیم `basePath` در `src/data/settings.json` است:

```json
"siteUrl": "https://YOUR-USERNAME.github.io",
"basePath": "/mohaddeseh-zare-website"
```

مقدار `basePath` باید دقیقاً نام مخزن با `/` در ابتدا و بدون `/` در انتها باشد. همه لینک‌های داخلی، تصاویر و نقشه سایت به‌طور خودکار از این مقدار پیروی می‌کنند (کد سایت این را مدیریت می‌کند).

## بخش سوم: دامنه اختصاصی (مثل `mohaddesehzare.ir`)

۱. **تنظیم settings.json**
   ```json
   "siteUrl": "https://mohaddesehzare.ir",
   "basePath": ""
   ```
   با دامنه اختصاصی، `basePath` همیشه خالی است.

۲. **ساخت فایل CNAME**
   - در ریشه مخزن، فایلی به نام `CNAME` بسازید و فقط دامنه را داخلش بنویسید:
     ```
     mohaddesehzare.ir
     ```
   - (میتوانید از طریق خود GitHub هم انجام دهید: Settings → Pages → Custom domain → بنویسید دامنه را و Save.)

۳. **تنظیم DNS نزد ارائه‌دهنده دامنه**
   - برای دامنه ریشه (`mohaddesehzare.ir`): چهار رکورد A به این IPها:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```
   - برای زیردامنه (`www.mohaddesehzare.ir`): یک رکورد CNAME به `YOUR-USERNAME.github.io`
   - تغییرات DNS بین چند دقیقه تا ۴۸ ساعت طول می‌کشد.

۴. **فعال‌سازی HTTPS**
   - بعد از اینکه DNS درست شد، در Settings → Pages تیک **Enforce HTTPS** را بزنید.
   - صدور گواهی ممکن است چند ساعت طول بکشد؛ عجله نکنید.

## بخش چهارم: چک‌لیست پس از استقرار

- [ ] صفحه اصلی سایت با نشانی نهایی باز می‌شود.
- [ ] در تب Actions مخزن، آخرین اجرای Deploy سبز است.
- [ ] `siteUrl` و `basePath` در `src/data/settings.json` با نشانی واقعی تنظیم شده‌اند و بعد از آن یک push دیگر انجام شده است (تا canonical و sitemap به‌روز شوند).
- [ ] نشانی `https://دامنه‌شما/sitemap-index.xml` باز می‌شود.
- [ ] نشانی `https://دامنه‌شما/robots.txt` باز می‌شود و لینک sitemap در آن درست است.
- [ ] یک صفحه ناموجود باز کنید (مثلاً `/xyz/`)؛ باید صفحه اختصاصی «۴۰۴» دیده شود.
- [ ] از Pages CMS یک تغییر آزمایشی ذخیره کنید و مطمئن شوید پس از build خودکار، در سایت ظاهر می‌شود.
- [ ] در Google Search Console مالکیت سایت را تأیید و نقشه سایت را ثبت کنید ([راهنمای مربوطه](search-console-guide.fa.md)).

## عیب‌یابی

| مشکل | علت رایج | راه‌حل |
| --- | --- | --- |
| صفحه 404 در همه مسیرها | تنظیم نشدن Source روی GitHub Actions | Settings → Pages → Source → GitHub Actions |
| اجرای workflow با خطای npm ci | ناهماهنگی package-lock | نسخه Node محلی و CI را یکسان کنید (22) |
| لینک‌های داخلی 404 می‌دهند | basePath تنظیم نشده | بخش دوم این راهنما |
| canonical/og نشانی اشتباه دارند | siteUrl هنوز placeholder است | settings.json را اصلاح و push کنید |
| تغییری در CMS ذخیره شده ولی در سایت نیست | build هنوز تمام نشده یا خطا داشته | تب Actions را ببینید |
| فونت‌ها یا تصویر لود نمی‌شوند | کش مرورگر یا CDN | Ctrl+F5 بزنید |
