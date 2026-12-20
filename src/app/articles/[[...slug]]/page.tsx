import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticlesArchive from '@/components/sections/ArticlesArchive';
import ArticleDetail from '@/components/articles/ArticleDetail';
import { categoryTitle, getArticleBySlug, getPublishedArticles } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { isoDate } from '@/lib/format';

export const dynamicParams = false;

/**
 * Optional catch-all route: /articles/ is the archive and /articles/{slug}/
 * is an article. Merging both keeps the static export valid even when every
 * article is still a draft (no dynamic route with zero params).
 */
export function generateStaticParams() {
  return [
    { slug: [] as string[] },
    ...getPublishedArticles().map((article) => ({ slug: [article.slug] })),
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
      title: 'مجله حقوقی | محدثه زارع',
      description:
        'آرشیو کامل مقالات آموزشی حقوقی محدثه زارع؛ حقوق مدنی، خانواده، کیفری، قراردادها و اصطلاحات حقوقی به زبان ساده.',
      path: '/articles/',
    });
  }

  const post = key ? getArticleBySlug(key) : undefined;
  if (!post) return { title: 'مقاله پیدا نشد | محدثه زارع', robots: { index: false, follow: false } };

  return buildMetadata({
    title: `${post.title} | مجله حقوقی محدثه زارع`,
    description: post.description,
    path: `/articles/${post.slug}/`,
    ogType: 'article',
    ogImage: post.image,
    publishedTime: isoDate(post.pubDate),
    modifiedTime: isoDate(post.updatedDate ?? post.pubDate),
    section: categoryTitle(post.category),
    tags: post.tags,
  });
}

export default async function ArticlesRoute({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const key = resolveSlug(slug);
  if (key === '') return <ArticlesArchive />;

  const post = key ? getArticleBySlug(key) : undefined;
  if (!post) notFound();
  return <ArticleDetail post={post} />;
}
