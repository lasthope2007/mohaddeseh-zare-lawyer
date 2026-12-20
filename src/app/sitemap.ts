import type { MetadataRoute } from 'next';
import {
  getAllTags,
  getCategories,
  getPublishedActivities,
  getPublishedArticles,
  getPublishedNotes,
  postPath,
} from '@/lib/content';
import { absoluteUrl } from '@/lib/urls';

export const dynamic = 'force-static';

type ChangeFrequency = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';

const staticRoutes: { path: string; priority: number; changeFrequency: ChangeFrequency }[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/about/', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/expertise/', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/articles/', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/notes/', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/activities/', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/contact/', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/privacy/', priority: 0.3, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  for (const category of getCategories()) {
    entries.push({
      url: absoluteUrl(`/expertise/${category.slug}/`),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  for (const article of getPublishedArticles()) {
    entries.push({
      url: absoluteUrl(postPath(article)),
      lastModified: new Date(`${article.updatedDate ?? article.pubDate}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }

  for (const note of getPublishedNotes()) {
    entries.push({
      url: absoluteUrl(postPath(note)),
      lastModified: new Date(`${note.updatedDate ?? note.pubDate}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.6,
    });
  }

  for (const activity of getPublishedActivities()) {
    entries.push({
      url: absoluteUrl(`/activities/${activity.slug}/`),
      lastModified: new Date(`${activity.date}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.5,
    });
  }

  for (const tag of getAllTags()) {
    entries.push({
      url: absoluteUrl(`/tags/${tag.slug}/`),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.3,
    });
  }

  return entries;
}
