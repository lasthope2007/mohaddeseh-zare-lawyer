import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RedirectPage from '@/components/shared/RedirectPage';
import { getCategories, getCategory } from '@/lib/content';
import { absoluteUrl } from '@/lib/urls';

export const dynamicParams = false;

/** Legacy /topics/ URLs now live under /expertise/. */
export function generateStaticParams() {
  return [
    { slug: [] as string[] },
    ...getCategories().map((category) => ({ slug: [category.slug] })),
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
  const category = key ? getCategory(key) : undefined;
  const target = category ? `/expertise/${category.slug}/` : '/expertise/';
  return {
    title: category
      ? `${category.title} | موضوعات حقوقی — محدثه زارع`
      : 'موضوعات حقوقی | محدثه زارع',
    robots: { index: false, follow: true },
    alternates: { canonical: absoluteUrl(target) },
  };
}

export default async function LegacyTopicsRoute({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const key = resolveSlug(slug);

  if (key === '') {
    return (
      <RedirectPage to="/expertise/" label="موضوعات حقوقی اکنون در نشانی «/expertise/» قرار دارد." />
    );
  }

  const category = key ? getCategory(key) : undefined;
  if (!category) notFound();

  return (
    <RedirectPage
      to={`/expertise/${category.slug}/`}
      label={`موضوع «${category.title}» اکنون در بخش موضوعات حقوقی قرار دارد.`}
    />
  );
}
