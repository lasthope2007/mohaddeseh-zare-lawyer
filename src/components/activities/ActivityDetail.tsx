import Link from 'next/link';
import {
  CalendarDays,
  ExternalLink,
  MapPin,
  Users,
} from 'lucide-react';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import JsonLd from '@/components/shared/JsonLd';
import ActivityCard from '@/components/cards/ActivityCard';
import ShareButtons from '@/components/articles/ShareButtons';
import { getPublishedActivities, typeLabels } from '@/lib/content';
import type { Activity } from '@/types/content';
import { absoluteUrl, withBase } from '@/lib/urls';
import { faDate, isoDate } from '@/lib/format';
import { breadcrumbJsonld, webPageJsonld } from '@/lib/seo';

export default function ActivityDetail({ activity }: { activity: Activity }) {
  const canonicalPath = `/activities/${activity.slug}/`;
  const crumbs = [
    { label: 'خانه', path: '/' },
    { label: 'فعالیت‌های حرفه‌ای', path: '/activities/' },
    { label: activity.title },
  ];
  const others = getPublishedActivities()
    .filter((item) => item.slug !== activity.slug)
    .slice(0, 3);
  const typeLabel = typeLabels[activity.type] ?? 'فعالیت';

  return (
    <>
      <JsonLd
        data={[
          webPageJsonld(activity.title, activity.summary, canonicalPath),
          breadcrumbJsonld(crumbs),
        ]}
      />

      <article>
        <header className="page-hero">
          <div className="hero-grid-lines" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <span className="page-hero-watermark" aria-hidden="true">
            MZ
          </span>
          <div className="container-x relative">
            <Breadcrumbs items={crumbs} />

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <span className="chip chip-brass">{typeLabel}</span>
              {activity.draft && (
                <span className="chip border-brass-400/60! text-brass-300!">پیش‌نویس</span>
              )}
            </div>

            <h1 className="mt-5 max-w-4xl text-[clamp(1.85rem,4.4vw,3.2rem)] leading-[1.4] font-black tracking-tight text-paper-50">
              {activity.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-loose text-forest-200">
              {activity.summary}
            </p>

            <div className="article-meta mt-7">
              <span>
                <CalendarDays size={14} aria-hidden="true" />
                <time dateTime={isoDate(activity.date)}>{faDate(activity.date)}</time>
              </span>
              {activity.location && (
                <span>
                  <MapPin size={14} aria-hidden="true" />
                  {activity.location}
                </span>
              )}
              {activity.organizer && (
                <span>
                  <Users size={14} aria-hidden="true" />
                  {activity.organizer}
                </span>
              )}
            </div>
          </div>
        </header>

        <div className="section">
          <div className="container-x">
            <div className="mx-auto max-w-3xl">
              {activity.image && (
                <figure className="mb-10">
                  <img
                    src={withBase(activity.image)}
                    alt={activity.imageAlt ?? activity.title}
                    width={1200}
                    height={675}
                    className="w-full border border-forest-900/10"
                  />
                  {activity.imageAlt && (
                    <figcaption className="mt-3 text-xs text-ink-mute">
                      {activity.imageAlt}
                    </figcaption>
                  )}
                </figure>
              )}

              <div className="prose-fa" dangerouslySetInnerHTML={{ __html: activity.html }} />

              {activity.link && (
                <p className="mt-8">
                  <a
                    className="btn btn-outline"
                    href={activity.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    مشاهده لینک مرتبط
                  </a>
                </p>
              )}

              <ShareButtons url={absoluteUrl(canonicalPath)} title={activity.title} />
            </div>
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="section bg-paper-100">
          <div className="container-x">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="kicker">سایر فعالیت‌ها</p>
                <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold text-forest-950">
                  فعالیت‌های دیگر
                </h2>
              </div>
              <Link
                href="/activities/"
                className="text-sm font-bold text-forest-900 underline decoration-brass-500/60 underline-offset-8"
              >
                همه فعالیت‌ها
              </Link>
            </div>
            <div className="grid gap-5">
              {others.map((item) => (
                <ActivityCard key={item.slug} activity={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
