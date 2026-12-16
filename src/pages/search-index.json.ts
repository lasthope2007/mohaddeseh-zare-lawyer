import { getCollection } from 'astro:content';
import { IS_PROD, withBase } from '../lib/urls';
import { isoDate, tagSlug } from '../lib/format';
import { getCategories } from '../lib/content';

/**
 * فهرست جست‌وجو فقط شامل مطالب «منتشرشده» است؛ پیش‌نویس‌ها هرگز وارد این فهرست نمی‌شوند.
 */
export const GET = async () => {
  const filter = ({ data }: { data: { draft?: boolean } }) => (IS_PROD ? !data.draft : true);

  const [articles, notes, activities, categories] = await Promise.all([
    getCollection('articles', filter),
    getCollection('notes', filter),
    getCollection('activities', filter),
    getCategories(),
  ]);

  const items = [
    ...articles.map((a) => ({
      type: 'article',
      title: a.data.title,
      url: withBase(`/journal/${a.id}/`),
      desc: a.data.description,
      tags: (a.data.tags ?? []).map((t: string) => t),
      category: a.data.category,
      date: isoDate(a.data.pubDate),
    })),
    ...notes.map((n) => ({
      type: 'note',
      title: n.data.title,
      url: withBase(`/notes/${n.id}/`),
      desc: n.data.description,
      tags: (n.data.tags ?? []).map((t: string) => t),
      category: n.data.category ?? '',
      date: isoDate(n.data.pubDate),
    })),
    ...activities.map((a) => ({
      type: 'activity',
      title: a.data.title,
      url: withBase(`/activities/${a.id}/`),
      desc: a.data.summary,
      tags: [],
      category: a.data.type,
      date: isoDate(a.data.date),
    })),
    ...categories.map((c) => ({
      type: 'topic',
      title: c.data.title,
      url: withBase(`/topics/${c.id}/`),
      desc: c.data.description,
      tags: [c.data.title],
      category: '',
    })),
  ];

  return new Response(JSON.stringify(items, null, 0), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
