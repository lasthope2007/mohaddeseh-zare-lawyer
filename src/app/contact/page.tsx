import { Info, MapPin, Phone } from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import JsonLd from '@/components/shared/JsonLd';
import InstagramIcon from '@/components/ui/InstagramIcon';
import { settings } from '@/lib/urls';
import { buildMetadata, breadcrumbJsonld, webPageJsonld } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'تماس با محدثه زارع',
  description:
    'راه‌های ارتباط با محدثه زارع، کارآموز وکالت در شیراز؛ تلفن و اینستاگرام برای پیشنهاد موضوع آموزشی و سؤال درباره محتوای سایت.',
  path: '/contact/',
});

const crumbs = [{ label: 'خانه', path: '/' }, { label: 'تماس' }];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonld('تماس با محدثه زارع', 'راه‌های ارتباطی محدثه زارع', '/contact/'),
          breadcrumbJsonld(crumbs),
        ]}
      />

      <PageHero
        kicker="ارتباط"
        title="تماس با من"
        lead="برای پیشنهاد موضوع آموزشی، اشتراک دیدگاه یا سؤال درباره محتوای وب‌سایت می‌توانید از راه‌های زیر استفاده کنید."
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-3">
            <a className="contact-card" href={`tel:${settings.phoneIntl}`} data-reveal>
              <span className="grid size-12 place-items-center border border-brass-500/50 text-brass-600">
                <Phone size={22} aria-hidden="true" strokeWidth={1.7} />
              </span>
              <h2 className="text-lg font-extrabold text-forest-950">تماس تلفنی</h2>
              <p className="text-sm leading-loose text-ink-soft">
                <span dir="ltr" className="mb-2 block text-base font-bold text-forest-900">
                  {settings.phoneDisplay}
                </span>
                در ساعات کاری پاسخ‌گو هستم؛ در صورت عدم پاسخ، پیام بگذارید تا تماس بگیرم.
              </p>
            </a>

            <a
              className="contact-card"
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
            >
              <span className="grid size-12 place-items-center border border-brass-500/50 text-brass-600">
                <InstagramIcon size={22} />
              </span>
              <h2 className="text-lg font-extrabold text-forest-950">اینستاگرام</h2>
              <p className="text-sm leading-loose text-ink-soft">
                <span dir="ltr" className="mb-2 block text-base font-bold text-forest-900">
                  @{settings.instagram}
                </span>
                سریع‌ترین راه برای پیام کوتاه و اطلاع از یادداشت‌های تازه.
              </p>
            </a>

            <div className="contact-card" data-reveal>
              <span className="grid size-12 place-items-center border border-brass-500/50 text-brass-600">
                <MapPin size={22} aria-hidden="true" strokeWidth={1.7} />
              </span>
              <h2 className="text-lg font-extrabold text-forest-950">موقعیت</h2>
              <p className="text-sm leading-loose text-ink-soft">
                <span className="mb-2 block text-base font-bold text-forest-900">
                  {settings.location}
                </span>
                این وب‌سایت دفتر حقوقی ندارد؛ ملاقات حضوری در قالب خدمات وکالت انجام نمی‌شود.
              </p>
            </div>
          </div>

          <div className="notice mt-12" data-reveal>
            <Info size={22} className="notice-icon" aria-hidden="true" />
            <div>
              <b>درباره سؤال‌های حقوقی:</b> پاسخ به سؤال‌های حقوقی فردی در قالب مشاوره از طریق این
              وب‌سایت انجام نمی‌شود. اگر سؤال شما جنبه آموزشی دارد و موضوع یادداشت‌های بعدی سایت
              باشد، خوشحال می‌شوم آن را بررسی کنم. برای مسائل شخصی خود همیشه به وکیل یا مراجع
              رسمی مراجعه کنید.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
