import type { CSSProperties } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  BookMarked,
  GraduationCap,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';
import ExpertiseList from '@/components/sections/ExpertiseList';
import PostCard from '@/components/cards/PostCard';
import ActivityCard from '@/components/cards/ActivityCard';
import EmptyState from '@/components/shared/EmptyState';
import JsonLd from '@/components/shared/JsonLd';
import InstagramIcon from '@/components/ui/InstagramIcon';
import { bioParagraphs, profile } from '@/lib/settings';
import { settings, withBase } from '@/lib/urls';
import {
  getCategoryCounts,
  getCategories,
  getPublishedActivities,
  getPublishedArticles,
  getPublishedNotes,
} from '@/lib/content';
import { buildMetadata, profilePageJsonld, websiteJsonld } from '@/lib/seo';

export const metadata = buildMetadata({
  title: settings.siteTitleLong,
  description: settings.siteDescription,
  path: '/',
});

const facts = [
  { label: 'عنوان حرفه‌ای', value: profile.title, icon: User },
  { label: 'موقعیت', value: profile.location, icon: MapPin },
  { label: 'وضعیت تحصیلی', value: profile.education, icon: GraduationCap },
  { label: 'تمرکز این وب‌سایت', value: 'آموزش عمومی حقوق', icon: BookOpen },
];

export default function HomePage() {
  const articles = getPublishedArticles();
  const notes = getPublishedNotes();
  const activities = getPublishedActivities();
  const categories = getCategories();
  const counts = getCategoryCounts();

  const featured = articles.filter((article) => article.featured).slice(0, 3);
  const latestNotes = notes.slice(0, 3);
  const latestActivities = activities.slice(0, 3);

  return (
    <>
      <JsonLd data={[profilePageJsonld(), websiteJsonld()]} />

      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="hero">
        <div className="hero-grid-lines" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <span className="hero-watermark" aria-hidden="true">
          MZ
        </span>

        <div className="container-x relative pt-14 pb-10 md:pt-20 lg:pt-24">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7 lg:pe-8" data-reveal>
              <p className="kicker kicker-on-dark">
                {profile.title} — {profile.location}
              </p>

              <h1 className="mt-6 text-[clamp(3.3rem,9vw,7.2rem)] leading-[1.08] font-black tracking-[-0.02em] text-paper-50">
                {profile.name}
              </h1>

              <p className="mt-6 font-quote text-[clamp(1.3rem,2.4vw,1.9rem)] leading-relaxed text-brass-300">
                «{profile.tagline}»
              </p>

              <p className="mt-6 max-w-xl text-[0.98rem] leading-[2.05] text-forest-100/85 md:text-base">
                این وب‌سایت خانه‌ی شخصی و آموزشی من است؛ جایی برای یادداشت‌کردن آنچه در مسیر حقوق
                می‌آموزم: از معنای ساده‌ترین اصطلاح‌ها تا نکات کاربردی قراردادها. اگر به فهم بهتر
                مسائل حقوقی اهمیت می‌دهید، امیدوارم اینجا برای شما مفید باشد.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="/articles/" className="btn btn-brass">
                  مطالعه مجله حقوقی
                  <ArrowLeft size={17} aria-hidden="true" />
                </Link>
                <Link href="/contact/" className="btn btn-outline-light">
                  تماس با من
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2.5 text-xs text-forest-100">
                <span className="inline-flex items-center gap-2 border border-paper-50/15 px-3 py-1.5">
                  <MapPin size={14} className="text-brass-300" aria-hidden="true" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-2 border border-paper-50/15 px-3 py-1.5">
                  <GraduationCap size={14} className="text-brass-300" aria-hidden="true" />
                  {profile.education}
                </span>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-paper-50/15 px-3 py-1.5 transition hover:border-brass-400/60 hover:text-brass-200"
                >
                  <InstagramIcon size={14} className="text-brass-300" />
                  <span dir="ltr">@{settings.instagram}</span>
                </a>
              </div>
            </div>

            <figure
              className="relative mx-auto w-full max-w-[21rem] lg:col-span-5 lg:max-w-none"
              data-reveal
              style={{ '--reveal-delay': '150ms' } as CSSProperties}
            >
              <div className="arch-frame">
                <div className="arch-outline" aria-hidden="true" />
                <div className="arch-media">
                  <picture>
                    <source
                      srcSet={`${withBase('/images/portrait/mohaddeseh-zare-portrait-800.avif')} 800w, ${withBase('/images/portrait/mohaddeseh-zare-portrait.avif')} 1200w`}
                      sizes="(max-width: 1024px) 82vw, 34vw"
                      type="image/avif"
                    />
                    <source
                      srcSet={`${withBase('/images/portrait/mohaddeseh-zare-portrait-800.webp')} 800w, ${withBase('/images/portrait/mohaddeseh-zare-portrait.webp')} 1200w`}
                      sizes="(max-width: 1024px) 82vw, 34vw"
                      type="image/webp"
                    />
                    <img
                      src={withBase('/images/portrait/mohaddeseh-zare-portrait-800.webp')}
                      alt={profile.portraitAlt}
                      width={800}
                      height={1000}
                      fetchPriority="high"
                      decoding="async"
                    />
                  </picture>
                </div>
                <div className="medallion" aria-hidden="true">
                  <span>
                    <img
                      src={withBase('/images/brand/logo-mark-white-256.png')}
                      alt=""
                      width={26}
                      height={26}
                    />
                  </span>
                </div>
              </div>
              <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-paper-50/10 pt-3 text-[0.72rem] text-forest-200">
                <span>
                  {profile.name} — {profile.title}
                </span>
                <span lang="en" dir="ltr" className="tracking-[0.18em] text-forest-300/80">
                  MOHADDESEH ZARE
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Quick facts */}
          <div
            className="mt-14 grid grid-cols-2 gap-x-5 gap-y-7 border-t border-paper-50/10 pt-8 md:mt-20 lg:grid-cols-4"
            data-reveal
          >
            {facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <span className="fact-icon">
                  <fact.icon size={16} aria-hidden="true" strokeWidth={1.7} />
                </span>
                <span className="flex flex-col">
                  <b className="text-[0.72rem] font-semibold text-forest-300/85">{fact.label}</b>
                  <span className="mt-1 text-sm leading-relaxed font-bold text-paper-50">
                    {fact.value}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Short introduction                                               */}
      {/* ---------------------------------------------------------------- */}
      <section className="section">
        <div className="container-x">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="relative lg:col-span-5" data-reveal>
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
                  alt="تصویر شخصی محدثه زارع، کارآموز وکالت"
                  width={600}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="relative w-full border border-forest-900/10"
                />
              </picture>
            </div>

            <div className="lg:col-span-6 lg:col-start-7" data-reveal>
              <p className="kicker">آشنایی کوتاه</p>
              <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] leading-tight font-extrabold text-forest-950">
                سلام؛ خوش آمدید
              </h2>
              <p className="mt-5 text-[0.98rem] leading-[2.05] text-ink-soft">{bioParagraphs[0]}</p>

              <div className="mt-6 flex flex-wrap gap-2" aria-label="حوزه‌های مورد مطالعه">
                {profile.focusAreas.map((area) => (
                  <span key={area} className="chip chip-brass">
                    {area}
                  </span>
                ))}
              </div>

              <Link href="/about/" className="btn btn-forest mt-8">
                بیشتر درباره من
                <ArrowLeft size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Legal topics                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section className="section bg-paper-100">
        <div className="container-x">
          <SectionHeading
            kicker="موضوعات حقوقی"
            title="دسته‌بندی موضوعی"
            lead="محتوای سایت بر اساس موضوع دسته‌بندی می‌شود تا پیدا کردن مطلب مورد نظر ساده‌تر باشد."
            more={{ label: 'همه موضوعات', href: '/expertise/' }}
          />
          <ExpertiseList
            categories={categories}
            articleCounts={counts.articles}
            noteCounts={counts.notes}
          />
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Featured articles                                                */}
      {/* ---------------------------------------------------------------- */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            kicker="مجله حقوقی"
            title="مقالات برگزیده"
            more={{ label: 'همه مقالات', href: '/articles/' }}
          />
          {featured.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((article) => (
                <PostCard key={article.slug} post={article} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={BookOpen}
              title="مقالات برگزیده به‌زودی منتشر می‌شوند"
              description="مقالات آموزشی پس از بازبینی دقیق از طریق پنل مدیریت منتشر خواهند شد. می‌توانید تا آن زمان یادداشت‌های آموزشی را بخوانید."
            />
          )}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Latest notes                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section className="section bg-paper-100">
        <div className="container-x">
          <SectionHeading
            kicker="یادداشت‌های حقوقی"
            title="تازه‌ترین یادداشت‌ها"
            lead="توضیح‌های کوتاه درباره اصطلاح‌ها و مفاهیم پایه حقوقی."
            more={{ label: 'همه یادداشت‌ها', href: '/notes/' }}
          />
          {latestNotes.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {latestNotes.map((note) => (
                <PostCard key={note.slug} post={note} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={BookMarked}
              title="یادداشتی منتشر نشده است"
              description="اولین یادداشت‌های آموزشی به‌زودی در این بخش قرار می‌گیرند."
            />
          )}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Professional activities                                          */}
      {/* ---------------------------------------------------------------- */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            kicker="فعالیت‌های حرفه‌ای"
            title="تازه‌ترین فعالیت‌ها"
            lead="کارگاه‌ها، سمینارها و فعالیت‌های آموزشی و پژوهشی."
            more={{ label: 'آرشیو فعالیت‌ها', href: '/activities/' }}
          />
          {latestActivities.length > 0 ? (
            <div className="grid gap-5">
              {latestActivities.map((activity) => (
                <ActivityCard key={activity.slug} activity={activity} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={GraduationCap}
              title="فعالیت‌ها پس از تأیید، اینجا ثبت می‌شوند"
              description="هر کارگاه، سمینار یا فعالیت آموزشی که در آن شرکت کنم، با جزئیات کامل در آرشیو فعالیت‌های حرفه‌ای ثبت خواهد شد."
            />
          )}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Contact call to action                                           */}
      {/* ---------------------------------------------------------------- */}
      <section className="section pt-0!">
        <div className="container-x">
          <div className="cta-band" data-reveal>
            <div className="cta-arch" aria-hidden="true" />
            <div className="cta-arch-sm" aria-hidden="true" />
            <div className="relative">
              <p className="kicker kicker-on-dark">ارتباط و گفت‌وگو</p>
              <h2 className="mt-3 text-[clamp(1.8rem,3.6vw,2.8rem)] leading-tight font-extrabold text-paper-50">
                سؤال یا پیشنهادی دارید؟
              </h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-loose text-forest-200">
                برای پیشنهاد موضوع آموزشی، اطلاع از فعالیت‌ها یا هر سؤال دیگر، از طریق تلفن یا
                اینستاگرام در تماس باشید.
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
        </div>
      </section>
    </>
  );
}
