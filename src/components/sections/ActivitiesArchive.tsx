import { GraduationCap } from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import JsonLd from '@/components/shared/JsonLd';
import ActivityCard from '@/components/cards/ActivityCard';
import EmptyState from '@/components/shared/EmptyState';
import { getPublishedActivities } from '@/lib/content';
import { breadcrumbJsonld, webPageJsonld } from '@/lib/seo';

const crumbs = [{ label: 'خانه', path: '/' }, { label: 'فعالیت‌های حرفه‌ای' }];

export default function ActivitiesArchive() {
  const activities = getPublishedActivities();

  return (
    <>
      <JsonLd
        data={[
          webPageJsonld(
            'فعالیت‌های حرفه‌ای',
            'آرشیو فعالیت‌های آموزشی و پژوهشی',
            '/activities/'
          ),
          breadcrumbJsonld(crumbs),
        ]}
      />

      <PageHero
        kicker="آرشیو فعالیت‌ها"
        title="فعالیت‌های حرفه‌ای"
        lead="کارگاه‌ها، سمینارها، همایش‌ها و فعالیت‌های آموزشی و پژوهشی که در آن‌ها شرکت کرده‌ام یا انجام داده‌ام."
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-x">
          {activities.length > 0 ? (
            <div className="grid gap-5">
              {activities.map((activity) => (
                <ActivityCard key={activity.slug} activity={activity} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={GraduationCap}
              title="فعالیت‌ها پس از تأیید، اینجا ثبت می‌شوند"
              description="هر کارگاه، سمینار یا دوره آموزشی با تاریخ، مکان و توضیحات دقیق در این آرشیو ثبت خواهد شد."
            />
          )}
        </div>
      </section>
    </>
  );
}
