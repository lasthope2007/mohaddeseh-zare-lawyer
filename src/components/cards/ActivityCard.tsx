import Link from 'next/link';
import { ArrowLeft, MapPin, Users } from 'lucide-react';
import type { Activity } from '@/types/content';
import { typeLabels } from '@/lib/content';
import { faDateShort } from '@/lib/format';

export default function ActivityCard({ activity }: { activity: Activity }) {
  const { day, monthYear } = faDateShort(activity.date);

  return (
    <article className="activity-card" data-reveal>
      <div className="activity-date" aria-hidden="true">
        <span className="activity-day">{day}</span>
        <span className="activity-month">{monthYear}</span>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip chip-brass">{typeLabels[activity.type] ?? 'فعالیت'}</span>
        </div>

        <h3 className="post-card-title">
          <Link
            href={`/activities/${activity.slug}/`}
            className="post-card-link transition-colors hover:text-forest-700"
          >
            {activity.title}
          </Link>
        </h3>

        <p className="post-card-desc">{activity.summary}</p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-ink-mute">
          {activity.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} aria-hidden="true" />
              {activity.location}
            </span>
          )}
          {activity.organizer && (
            <span className="inline-flex items-center gap-1.5">
              <Users size={13} aria-hidden="true" />
              {activity.organizer}
            </span>
          )}
          <ArrowLeft size={16} className="post-arrow ms-auto" aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}
