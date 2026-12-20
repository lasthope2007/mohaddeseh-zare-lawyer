import { CalendarDays } from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import JsonLd from '@/components/shared/JsonLd';
import { settings } from '@/lib/urls';
import { jalaliYear } from '@/lib/format';
import { buildMetadata, breadcrumbJsonld, webPageJsonld } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'سیاست حفظ حریم خصوصی | محدثه زارع',
  description:
    'سیاست حفظ حریم خصوصی وب‌سایت محدثه زارع؛ نوع اطلاعاتی که این سایت جمع‌آوری نمی‌کند، استفاده از لینک‌های بیرونی و هاستینگ.',
  path: '/privacy/',
});

const crumbs = [{ label: 'خانه', path: '/' }, { label: 'حریم خصوصی' }];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonld('سیاست حفظ حریم خصوصی', 'سیاست حفظ حریم خصوصی وب‌سایت', '/privacy/'),
          breadcrumbJsonld(crumbs),
        ]}
      />

      <PageHero
        kicker="حریم خصوصی"
        title="سیاست حفظ حریم خصوصی"
        lead="این صفحه به زبان ساده توضیح می‌دهد که هنگام بازدید از این وب‌سایت با اطلاعات شما چه می‌شود."
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-x">
          <div className="prose-fa" data-reveal>
            <h2>جمع‌آوری اطلاعات</h2>
            <p>
              این وب‌سایت هیچ فرم ثبت‌نام، حساب کاربری، فروشگاه یا سامانه تحلیل بازدید ندارد و هیچ
              کوکی ردیابی قرار نمی‌دهد. مرور شما در این سایت به‌صورت عادی انجام می‌شود و اطلاعات
              هویتی شما ذخیره نمی‌شود.
            </p>

            <h2>لاگ‌های میزبانی</h2>
            <p>
              این وب‌سایت روی سرویس GitHub Pages میزبانی می‌شود. مطابق رویه معمول هر وب‌سرور، ممکن
              است نشانی IP و اطلاعات فنی مرورگر شما در لاگ‌های کوتاه‌مدت سرویس میزبان ثبت شود.
              مدیریت این لاگ‌ها بر عهده GitHub است و این وب‌سایت به آن‌ها دسترسی یا کنترلی ندارد.
              برای جزئیات بیشتر می‌توانید{' '}
              <a
                href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement"
                target="_blank"
                rel="noopener noreferrer"
              >
                بیانیه حریم خصوصی GitHub
              </a>{' '}
              را مطالعه کنید.
            </p>

            <h2>لینک‌های بیرونی و اشتراک‌گذاری</h2>
            <p>
              در این سایت لینک شبکه‌های اجتماعی (مانند اینستاگرام) و دکمه‌های اشتراک‌گذاری وجود
              دارد. وقتی روی این دکمه‌ها کلیک می‌کنید، از سایت خارج می‌شوید و سیاست حریم خصوصی آن
              سرویس بر تعامل شما حاکم است. توجه کنید که دکمه‌های اشتراک‌گذاری به‌صورت لینک ساده
              پیاده‌سازی شده‌اند و هیچ کد ردیابی از سرویس‌های ثالث در این سایت اجرا نمی‌شود.
            </p>

            <h2>ارتباط با من</h2>
            <p>
              اگر از طریق شماره تلفن یا اینستاگرام با من تماس بگیرید، اطلاعات ارسالی شما در همان
              سرویس (تلفن یا اینستاگرام) مدیریت می‌شود. این اطلاعات صرفاً برای پاسخ‌گویی به پیام شما
              استفاده می‌شود و در این وب‌سایت منتشر یا ذخیره نمی‌شود.
            </p>

            <h2>داده‌های کودکان</h2>
            <p>
              این وب‌سایت برای عموم علاقه‌مندان به آگاهی حقوقی تهیه شده است و به‌طور عمد اطلاعات
              هویتی از هیچ کاربر — از جمله کودکان — جمع‌آوری نمی‌کند.
            </p>

            <h2>تغییرات این سیاست</h2>
            <p>
              اگر در آینده بخشی به سایت اضافه شود که با این سیاست تغییر کند (مثلاً افزودن فرم تماس
              یا سامانه آماری)، همین صفحه به‌روزرسانی می‌شود و تاریخ آخرین بازنگری در انتهای صفحه
              قرار می‌گیرد.
            </p>

            <h2>تماس درباره حریم خصوصی</h2>
            <p>
              برای هر سؤال درباره این سیاست می‌توانید از طریق شماره{' '}
              <a href={`tel:${settings.phoneIntl}`} dir="ltr">
                {settings.phoneDisplay}
              </a>{' '}
              یا اینستاگرام{' '}
              <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" dir="ltr">
                @{settings.instagram}
              </a>{' '}
              اقدام کنید.
            </p>
          </div>

          <p className="mt-10 inline-flex items-center gap-2 text-xs text-ink-mute">
            <CalendarDays size={14} aria-hidden="true" />
            آخرین بازنگری: سال {jalaliYear()}
          </p>
        </div>
      </section>
    </>
  );
}
