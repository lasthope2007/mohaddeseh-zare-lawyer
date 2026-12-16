import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * شناسه هر مطلب از فیلد «slug» داخل فایل ساخته می‌شود (همان نامکی که
 * در Pages CMS به‌عنوان نام فایل هم استفاده می‌شود) تا نشانی صفحات
 * همیشه تمیز و بدون پسوند باشد.
 */
const slugifyId =
  () =>
  ({ data, entry }: { data: { slug?: string }; entry: string }) =>
    data.slug ?? entry.replace(/\.md$/, '');

const categoryValues = [
  'hoghoogh-madani',
  'hoghoogh-khanevadeh',
  'hoghoogh-keyfari',
  'gharardadhha',
  'estelahat-hoghooghi',
] as const;

const activityTypes = [
  'workshop',
  'seminar',
  'conference',
  'course',
  'research',
  'achievement',
  'other',
] as const;

const iconValues = ['civil', 'family', 'criminal', 'contract', 'term'] as const;

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles', generateId: slugifyId() }),
  schema: z.object({
    slug: z.string().optional(),
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(categoryValues),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(true),
    author: z.string().default('محدثه زارع'),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes', generateId: slugifyId() }),
  schema: z.object({
    slug: z.string().optional(),
    title: z.string(),
    term: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(categoryValues).optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
  }),
});

const activities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/activities', generateId: slugifyId() }),
  schema: z.object({
    slug: z.string().optional(),
    title: z.string(),
    date: z.coerce.date(),
    type: z.enum(activityTypes),
    location: z.string().optional(),
    organizer: z.string().optional(),
    link: z.string().url().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    summary: z.string(),
    draft: z.boolean().default(true),
  }),
});

const categories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/categories', generateId: slugifyId() }),
  schema: z.object({
    slug: z.string().optional(),
    title: z.string(),
    icon: z.enum(iconValues),
    description: z.string(),
    order: z.number().default(99),
  }),
});

export const collections = { articles, notes, activities, categories };
