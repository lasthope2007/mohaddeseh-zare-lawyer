import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ActivitiesArchive from '@/components/sections/ActivitiesArchive';
import ActivityDetail from '@/components/activities/ActivityDetail';
import { getActivityBySlug, getPublishedActivities } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { isoDate } from '@/lib/format';

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: [] as string[] },
    ...getPublishedActivities().map((activity) => ({ slug: [activity.slug] })),
  ];
}

function resolveSlug(slug?: string[]): string | null {
  if (!slug || slug.length === 0) return '';
  if (slug.length > 1) return null;
  return slug[0];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const key = resolveSlug(slug);

  if (key === '') {
    return buildMetadata({
      title: 'فعالیت‌های حرفه‌ای | محدثه زارع',
      description:
        'آرشیو فعالیت‌های حرفه‌ای محدثه زارع؛ کارگاه‌ها، سمینارها، همایش‌ها، دوره‌های آموزشی و فعالیت‌های پژوهشی.',
      path: '/activities/',
    });
  }

  const activity = key ? getActivityBySlug(key) : undefined;
  if (!activity) return { title: 'فعالیت پیدا نشد | محدثه زارع', robots: { index: false, follow: false } };

  return buildMetadata({
    title: `${activity.title} | فعالیت‌های حرفه‌ای محدثه زارع`,
    description: activity.summary,
    path: `/activities/${activity.slug}/`,
    ogType: 'article',
    ogImage: activity.image,
    publishedTime: isoDate(activity.date),
    section: 'فعالیت‌های حرفه‌ای',
  });
}

export default async function ActivitiesRoute({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const key = resolveSlug(slug);
  if (key === '') return <ActivitiesArchive />;

  const activity = key ? getActivityBySlug(key) : undefined;
  if (!activity) notFound();
  return <ActivityDetail activity={activity} />;
}
