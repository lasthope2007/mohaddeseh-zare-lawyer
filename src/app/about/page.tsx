import Link from 'next/link';
import { ArrowLeft, GraduationCap, Info, Phone, User } from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import JsonLd from '@/components/shared/JsonLd';
import InstagramIcon from '@/components/ui/InstagramIcon';
import { bioParagraphs, profile } from '@/lib/settings';
import { settings, withBase } from '@/lib/urls';
import { buildMetadata, breadcrumbJsonld, personJsonld, webPageJsonld } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'درباره من | محدثه زارع — کارآموز وکالت',
  description:
    'آشنایی با محدثه زارع؛ کارآموز وکالت و دانشجوی مقطع کارشناسی در شیراز، نویسنده محتوای آموزشی حقوقی در این وب‌سایت.',
  path: '/about/',
});

const crumbs = [{ label: 'خانه', path: '/' }, { label: 'درباره من' }];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          personJsonld(),
          webPageJsonld('درباره محدثه زارع', 'معرفی محدثه زارع، کارآموز وکالت در شیراز', '/about/'),
          breadcrumbJsonld(crumbs),
        ]}
      />

      <PageHero
        kicker="آشنایی بیشتر"
        title="درباره من"
        lead="چه کسی این وب‌سایت را نوشته و چرا؟ این صفحه معرفی کوتاهی است از مسیر کنونی من و هدف این پلتفرم آموزشی."
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-x">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none" data-reveal>
              <div
                className="absolute -bottom-5 -start-5 hidden h-full w-full border border-brass-500/45 sm:block"
                aria-hidden="true"
              />
              <picture>
                <source
                  srcSet={withBase('/images/portrait/mohaddeseh-zare-portrait-square-600.avif')}
                  type="image/avif"
                />
                <img
                  src={withBase('/images/portrait/mohaddeseh-zare-portrait-square-600.webp')}
                  alt={profile.portraitAlt}
                  width={600}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="relative w-full border border-forest-900/10"
                />
              </picture>
            </div>

            <div className="lg:col-span-6 lg:col-start-7" data-reveal>
              <p className="kicker">معرفی</p>
              <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] leading-snug font-extrabold text-forest-950">
                {profile.name}؛ {profile.title}
              </h2>
              {bioParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="mt-4 text-[0.98rem] leading-[2.05] text-ink-soft">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-paper-100">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="post-card" data-reveal>
              <span className="chip chip-brass w-fit">
                <GraduationCap size={14} aria-hidden="true" />
                تحصیلات
              </span>
              <h2 className="post-card-title">{profile.education}</h2>
              <p className="post-card-desc">
                در حال گذراندن ترم‌های پایانی مقطع کارشناسی؛ همراه با مطالعه پیوسته منابع حقوقی و
                یادگیری عملی در قالب دوره کارآموزی.
              </p>
            </div>

            <div className="post-card" data-reveal>
              <span className="chip chip-brass w-fit">
                <User size={14} aria-hidden="true" />
                وضعیت حرفه‌ای کنونی
              </span>
              <h2 className="post-card-title">{profile.title}</h2>
              <p className="post-card-desc">
                کارآموز وکالت، بدون دفتر حقوقی و بدون ارائه خدمات وکالت در قالب این وب‌سایت؛ اینجا
                فقط محتوای آموزشی منتشر می‌شود.
              </p>
            </div>
          </div>

          <div className="mt-12" data-reveal>
            <p className="kicker">حوزه‌های مورد مطالعه و علاقه‌مندی</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.focusAreas.map((area) => (
                <span key={area} className="chip chip-brass">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="notice" data-reveal>
            <Info size={22} className="notice-icon" aria-hidden="true" />
            <div>
              <b>شفافیت مهم:</b> این وب‌سایت یک پلتفرم شخصی و آموزشی است و نه دفتر حقوقی است و نه
              ارائه‌دهنده خدمات وکالت. اطلاعات این صفحه صرفاً بر اساس وضعیت تحصیلی و حرفه‌ای کنونی
              نگارش آن است و هیچ ادعایی درباره سابقه پرونده‌ها، تخصص رسمی یا مدارک حرفه‌ای فراتر از
              عنوان «کارآموز وکالت» ندارد.
            </div>
          </div>

          <div className="cta-band mt-12" data-reveal>
            <div className="cta-arch" aria-hidden="true" />
            <div className="cta-arch-sm" aria-hidden="true" />
            <div className="relative">
              <p className="kicker kicker-on-dark">گفت‌وگو</p>
              <h2 className="mt-3 text-[clamp(1.8rem,3.6vw,2.7rem)] leading-tight font-extrabold text-paper-50">
                خوشحال می‌شوم در ارتباط باشیم
              </h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-loose text-forest-200">
                برای پیشنهاد موضوع، اشتراک دیدگاه یا سؤال درباره محتوای سایت، از راه‌های زیر در
                دسترسم هستم.
              </p>
            </div>
            <div className="relative flex flex-wrap gap-3">
              <a className="btn btn-brass" href={`tel:${settings.phoneIntl}`}>
                <Phone size={17} aria-hidden="true" />
                تماس تلفنی
              </a>
              <a
                className="btn btn-outline-light"
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon size={17} />
                <span dir="ltr">@{settings.instagram}</span>
              </a>
            </div>
          </div>

          <p className="mt-8">
            <Link href="/expertise/" className="inline-flex items-center gap-2 text-sm font-bold text-forest-900">
              <ArrowLeft size={15} aria-hidden="true" />
              <span className="underline decoration-brass-500/60 underline-offset-8">
                مرور موضوعات حقوقی
              </span>
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
