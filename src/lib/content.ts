import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import type {
  Activity,
  ActivityType,
  ArchiveItem,
  Article,
  Category,
  Note,
  Post,
  SearchItem,
} from '@/types/content';
import { faDate, isoDate, readingLabel, readingMinutes, tagSlug } from './format';
import { withBase } from './urls';

const CONTENT_ROOT = path.join(process.cwd(), 'src', 'content');

/** Drafts are hidden in production builds, but visible while running `next dev`. */
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const md = new MarkdownIt({ html: false, linkify: true, breaks: false });
const defaultLinkOpen =
  md.renderer.rules.link_open ??
  ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));

// External links in markdown open in a new tab with a safe rel value.
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  const href = String(token.attrGet('href') ?? '');
  if (/^https?:\/\//i.test(href)) {
    token.attrSet('target', '_blank');
    token.attrSet('rel', 'noopener noreferrer');
  }
  return defaultLinkOpen(tokens, idx, options, env, self);
};

interface RawEntry {
  slug: string;
  data: Record<string, unknown>;
  body: string;
}

function readCollection(dir: string): RawEntry[] {
  const full = path.join(CONTENT_ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => {
      const raw = fs.readFileSync(path.join(full, file), 'utf-8');
      const parsed = matter(raw);
      const data = parsed.data as Record<string, unknown>;
      const slug =
        typeof data.slug === 'string' && data.slug.trim()
          ? data.slug.trim()
          : file.replace(/\.md$/, '');
      return { slug, data, body: parsed.content };
    });
}

function requireString(data: Record<string, unknown>, key: string, slug: string): string {
  const value = data[key];
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`Content error: "${key}" is required in "${slug}.md"`);
  }
  return value.trim();
}

function optionalString(data: Record<string, unknown>, key: string): string | undefined {
  const value = data[key];
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function optionalDate(data: Record<string, unknown>, key: string): string | undefined {
  const value = data[key];
  if (value === undefined || value === null || value === '') return undefined;
  return isoDate(value as Date | string);
}

function requireDate(data: Record<string, unknown>, key: string, slug: string): string {
  const value = data[key];
  if (value === undefined || value === null || value === '') {
    throw new Error(`Content error: "${key}" is required in "${slug}.md"`);
  }
  return isoDate(value as Date | string);
}

function stringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === 'string' ? item.trim() : String(item)))
    .filter(Boolean);
}

/** Old schema defaulted `draft` to true; keep that behaviour. */
function draftFlag(value: unknown): boolean {
  return value === undefined ? true : value === true;
}

function mapArticle(raw: RawEntry): Article {
  const d = raw.data;
  const title = requireString(d, 'title', raw.slug);
  const description = requireString(d, 'description', raw.slug);
  return {
    kind: 'article',
    slug: raw.slug,
    title,
    description,
    pubDate: requireDate(d, 'pubDate', raw.slug),
    updatedDate: optionalDate(d, 'updatedDate'),
    category: requireString(d, 'category', raw.slug),
    tags: stringArray(d.tags),
    image: optionalString(d, 'image'),
    imageAlt: optionalString(d, 'imageAlt'),
    featured: d.featured === true,
    draft: draftFlag(d.draft),
    author: optionalString(d, 'author') ?? 'محدثه زارع',
    body: raw.body,
    html: md.render(raw.body),
    readingMinutes: readingMinutes(raw.body),
  };
}

function mapNote(raw: RawEntry): Note {
  const d = raw.data;
  return {
    kind: 'note',
    slug: raw.slug,
    title: requireString(d, 'title', raw.slug),
    term: optionalString(d, 'term'),
    description: requireString(d, 'description', raw.slug),
    pubDate: requireDate(d, 'pubDate', raw.slug),
    updatedDate: optionalDate(d, 'updatedDate'),
    category: optionalString(d, 'category'),
    tags: stringArray(d.tags),
    draft: draftFlag(d.draft),
    body: raw.body,
    html: md.render(raw.body),
    readingMinutes: readingMinutes(raw.body),
  };
}

function mapActivity(raw: RawEntry): Activity {
  const d = raw.data;
  return {
    slug: raw.slug,
    title: requireString(d, 'title', raw.slug),
    description: optionalString(d, 'description'),
    date: requireDate(d, 'date', raw.slug),
    type: (optionalString(d, 'type') ?? 'other') as ActivityType,
    location: optionalString(d, 'location'),
    organizer: optionalString(d, 'organizer'),
    link: optionalString(d, 'link'),
    image: optionalString(d, 'image'),
    imageAlt: optionalString(d, 'imageAlt'),
    summary: requireString(d, 'summary', raw.slug),
    draft: draftFlag(d.draft),
    body: raw.body,
    html: md.render(raw.body),
  };
}

function mapCategory(raw: RawEntry): Category {
  const d = raw.data;
  return {
    slug: raw.slug,
    title: requireString(d, 'title', raw.slug),
    icon: optionalString(d, 'icon') ?? 'term',
    description: optionalString(d, 'description') ?? '',
    order: typeof d.order === 'number' ? d.order : 99,
  };
}

const byNewest = (a: { pubDate: string; title: string }, b: { pubDate: string; title: string }) =>
  a.pubDate < b.pubDate ? 1 : a.pubDate > b.pubDate ? -1 : a.title.localeCompare(b.title, 'fa');

const allArticles: Article[] = readCollection('articles').map(mapArticle).sort(byNewest);
const allNotes: Note[] = readCollection('notes').map(mapNote).sort(byNewest);
const allActivities: Activity[] = readCollection('activities')
  .map(mapActivity)
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title, 'fa')));
const categories: Category[] = readCollection('categories')
  .map(mapCategory)
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'fa'));

const isVisible = (item: { draft: boolean }): boolean => (IS_PRODUCTION ? !item.draft : true);

export function getPublishedArticles(): Article[] {
  return allArticles.filter(isVisible);
}

export function getPublishedNotes(): Note[] {
  return allNotes.filter(isVisible);
}

export function getPublishedActivities(): Activity[] {
  return allActivities.filter(isVisible);
}

export function getCategories(): Category[] {
  return categories;
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function categoryTitle(slug: string | undefined): string {
  if (!slug) return 'یادداشت آموزشی';
  return categories.find((c) => c.slug === slug)?.title ?? slug;
}

/** All published legal content (articles + notes), newest first. */
export function getArchive(): Post[] {
  const items: Post[] = [...getPublishedArticles(), ...getPublishedNotes()];
  return items.sort((a, b) =>
    a.pubDate < b.pubDate ? 1 : a.pubDate > b.pubDate ? -1 : a.title.localeCompare(b.title, 'fa')
  );
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getPublishedArticles().find((a) => a.slug === slug);
}

export function getNoteBySlug(slug: string): Note | undefined {
  return getPublishedNotes().find((n) => n.slug === slug);
}

export function getActivityBySlug(slug: string): Activity | undefined {
  return getPublishedActivities().find((a) => a.slug === slug);
}

export function postPath(post: Post): string {
  return post.kind === 'article' ? `/articles/${post.slug}/` : `/notes/${post.slug}/`;
}

export function getCategoryCounts(): { articles: Record<string, number>; notes: Record<string, number> } {
  const articles: Record<string, number> = {};
  const notes: Record<string, number> = {};
  for (const a of getPublishedArticles()) {
    articles[a.category] = (articles[a.category] ?? 0) + 1;
  }
  for (const n of getPublishedNotes()) {
    if (!n.category) continue;
    notes[n.category] = (notes[n.category] ?? 0) + 1;
  }
  return { articles, notes };
}

/** Persian count summary, e.g. «۲ مقاله · ۱ یادداشت» or «به‌زودی». */
export function categoryCountLabel(articleCount: number, noteCount: number): string {
  const parts: string[] = [];
  const fa = (n: number) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
  if (articleCount > 0) parts.push(`${fa(articleCount)} مقاله`);
  if (noteCount > 0) parts.push(`${fa(noteCount)} یادداشت`);
  return parts.length > 0 ? parts.join(' · ') : 'به‌زودی';
}

/** Related posts: same kind and category first, then shared tags, then the rest. */
export function getRelatedPosts(current: Post, limit = 3): Post[] {
  const pool = getArchive().filter((p) => !(p.kind === current.kind && p.slug === current.slug));
  const scored = pool.map((p) => {
    let score = 0;
    if (p.kind === current.kind) score += 2;
    if (current.category && p.category === current.category) score += 4;
    score += p.tags.filter((tag) => current.tags.includes(tag)).length;
    return { post: p, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        (a.post.pubDate < b.post.pubDate ? 1 : a.post.pubDate > b.post.pubDate ? -1 : 0)
    )
    .slice(0, limit)
    .map((s) => s.post);
}

export function getAllTags(): { tag: string; slug: string; count: number }[] {
  const map = new Map<string, number>();
  for (const item of getArchive()) {
    for (const tag of item.tags) {
      map.set(tag, (map.get(tag) ?? 0) + 1);
    }
  }
  return [...map.entries()]
    .map(([tag, count]) => ({ tag, slug: tagSlug(tag), count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'fa'));
}

export function getPostsByTagSlug(slug: string): Post[] {
  return getArchive().filter((p) => p.tags.some((tag) => tagSlug(tag) === slug));
}

export function archiveItem(post: Post): ArchiveItem {
  return {
    id: `${post.kind}:${post.slug}`,
    kind: post.kind,
    title: post.title,
    description: post.description,
    url: withBase(postPath(post)),
    category: post.category,
    categoryTitle: post.kind === 'article' ? categoryTitle(post.category) : post.term ?? categoryTitle(post.category),
    kindLabel: post.kind === 'article' ? 'مقاله' : 'یادداشت',
    tags: post.tags,
    dateLabel: faDate(post.pubDate),
    dateTime: isoDate(post.pubDate),
    readingLabel: readingLabel(post.body),
  };
}

export function getSearchIndex(): SearchItem[] {
  return [
    ...getPublishedArticles().map((a) => ({
      type: 'article' as const,
      title: a.title,
      url: withBase(postPath(a)),
      desc: a.description,
      tags: a.tags,
      category: a.category,
      date: isoDate(a.pubDate),
    })),
    ...getPublishedNotes().map((n) => ({
      type: 'note' as const,
      title: n.title,
      url: withBase(postPath(n)),
      desc: n.description,
      tags: n.tags,
      category: n.category ?? '',
      date: isoDate(n.pubDate),
    })),
    ...getPublishedActivities().map((a) => ({
      type: 'activity' as const,
      title: a.title,
      url: withBase(`/activities/${a.slug}/`),
      desc: a.summary,
      tags: [],
      category: a.type,
      date: isoDate(a.date),
    })),
    ...categories.map((c) => ({
      type: 'topic' as const,
      title: c.title,
      url: withBase(`/expertise/${c.slug}/`),
      desc: c.description,
      tags: [c.title],
      category: '',
    })),
  ];
}

export const typeLabels: Record<ActivityType, string> = {
  workshop: 'کارگاه آموزشی',
  seminar: 'سمینار',
  conference: 'همایش',
  course: 'دوره آموزشی',
  research: 'پژوهش',
  achievement: 'دستاورد',
  other: 'سایر فعالیت‌ها',
};

export { IS_PRODUCTION };
