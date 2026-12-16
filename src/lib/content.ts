import { getCollection, type CollectionEntry } from 'astro:content';
import { IS_PROD } from './urls';
import { tagSlug } from './format';

export type Article = CollectionEntry<'articles'>;
export type Note = CollectionEntry<'notes'>;
export type Activity = CollectionEntry<'activities'>;
export type Category = CollectionEntry<'categories'>;

/**
 * انتشار: در نسخه نهایی فقط مطالب غیرپیش‌نویس؛ در حالت dev همه مطالب
 * (تا پیش‌نویس‌ها قبل از انتشار قابل بررسی باشند).
 */
export function getPublishedArticles(): Promise<Article[]> {
  return getCollection('articles', ({ data }) => (IS_PROD ? !data.draft : true));
}

export function getPublishedNotes(): Promise<Note[]> {
  return getCollection('notes', ({ data }) => (IS_PROD ? !data.draft : true));
}

export function getPublishedActivities(): Promise<Activity[]> {
  return getCollection('activities', ({ data }) => (IS_PROD ? !data.draft : true));
}

export function getCategories(): Promise<Category[]> {
  return getCollection('categories').then((list) =>
    list.sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99))
  );
}

const byDateDesc = <T extends { data: { pubDate?: Date; date?: Date } }>(a: T, b: T) => {
  const da = (a.data.pubDate ?? a.data.date ?? new Date(0)).getTime();
  const db = (b.data.pubDate ?? b.data.date ?? new Date(0)).getTime();
  return db - da;
};

export async function sortedArticles(): Promise<Article[]> {
  return (await getPublishedArticles()).sort(byDateDesc);
}

export async function sortedNotes(): Promise<Note[]> {
  return (await getPublishedNotes()).sort(byDateDesc);
}

export async function sortedActivities(): Promise<Activity[]> {
  return (await getPublishedActivities()).sort(byDateDesc);
}

export async function featuredArticles(): Promise<Article[]> {
  return (await sortedArticles()).filter((a) => a.data.featured);
}

export async function articleCounts(): Promise<Record<string, number>> {
  const counts: Record<string, number> = {};
  for (const a of await getPublishedArticles()) {
    counts[a.data.category] = (counts[a.data.category] ?? 0) + 1;
  }
  return counts;
}

export async function noteCounts(): Promise<Record<string, number>> {
  const counts: Record<string, number> = {};
  for (const n of await getPublishedNotes()) {
    if (!n.data.category) continue;
    counts[n.data.category] = (counts[n.data.category] ?? 0) + 1;
  }
  return counts;
}

/** همه برچسب‌های منتشرشده همراه با تعداد */
export async function allTags(): Promise<{ tag: string; count: number }[]> {
  const [articles, notes] = await Promise.all([getPublishedArticles(), getPublishedNotes()]);
  const map = new Map<string, number>();
  for (const item of [...articles, ...notes]) {
    for (const t of item.data.tags ?? []) {
      map.set(t, (map.get(t) ?? 0) + 1);
    }
  }
  return [...map.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'fa'));
}

/** مقالات مرتبط: اول همان دسته، سپس تازه‌ترین‌ها */
export async function relatedArticles(current: Article, limit = 3): Promise<Article[]> {
  const posts = await sortedArticles();
  const sameCategory = posts.filter(
    (p) => p.id !== current.id && p.data.category === current.data.category
  );
  const others = posts.filter(
    (p) => p.id !== current.id && p.data.category !== current.data.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

/** نام دسته فارسی از روی نامک */
export async function categoryTitleMap(): Promise<Record<string, string>> {
  const map: Record<string, string> = {};
  for (const c of await getCategories()) {
    map[c.id] = c.data.title;
  }
  return map;
}

export const typeLabels: Record<string, string> = {
  workshop: 'کارگاه آموزشی',
  seminar: 'سمینار',
  conference: 'همایش',
  course: 'دوره آموزشی',
  research: 'پژوهش',
  achievement: 'دستاورد',
  other: 'سایر فعالیت‌ها',
};

export { tagSlug };
