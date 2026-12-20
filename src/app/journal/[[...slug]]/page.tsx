import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RedirectPage from '@/components/shared/RedirectPage';
import { getPublishedArticles } from '@/lib/content';
import { absoluteUrl } from '@/lib/urls';

export const dynamicParams = false;

/** Legacy /journal/ URLs now live under /articles/. */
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
  const target = key ? `/articles/${key}/` : '/articles/';
  return {
    title: 'مجله حقوقی | محدثه زارع',
    robots: { index: false, follow: true },
    alternates: { canonical: absoluteUrl(target) },
  };
}

export default async function LegacyJournalRoute({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const key = resolveSlug(slug);

  if (key === '') {
    return <RedirectPage to="/articles/" label="مجله حقوقی اکنون در نشانی «/articles/» قرار دارد." />;
  }
  if (!key || !getPublishedArticles().some((article) => article.slug === key)) notFound();

  return (
    <RedirectPage
      to={`/articles/${key}/`}
      label="این مقاله اکنون در بخش مجله حقوقی قرار دارد."
    />
  );
}
