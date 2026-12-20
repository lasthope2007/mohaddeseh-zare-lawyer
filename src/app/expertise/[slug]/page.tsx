import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BookOpen } from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import JsonLd from '@/components/shared/JsonLd';
import PostCard from '@/components/cards/PostCard';
import EmptyState from '@/components/shared/EmptyState';
import CategoryIcon from '@/components/ui/CategoryIcon';
import {
  getCategories,
  getCategory,
  getCategoryCounts,
  getPublishedArticles,
  getPublishedNotes,
} from '@/lib/content';
import { buildMetadata, breadcrumbJsonld, webPageJsonld } from '@/lib/seo';
import { faDigits } from '@/lib/format';

export const dynamicParams = false;

export function generateStaticParams() {
  return getCategories().map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: 'موضوع حقوقی | محدثه زارع' };
  return buildMetadata({
    title: `${category.title} | موضوعات حقوقی — محدثه زارع`,
    description: category.description,
    path: `/expertise/${slug}/`,
  });
}

export default async function ExpertiseCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const categoryArticles = getPublishedArticles().filter((a) => a.category === category.slug);
  const categoryNotes = getPublishedNotes().filter((n) => n.category === category.slug);
  const counts = getCategoryCounts();
  const hasContent = categoryArticles.length + categoryNotes.length > 0;

  const crumbs = [
    { label: 'خانه', path: '/' },
    { label: 'موضوعات حقوقی', path: '/expertise/' },
    { label: category.title },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageJsonld(category.title, category.description, `/expertise/${category.slug}/`),
          breadcrumbJsonld(crumbs),
        ]}
      />

      <PageHero
        kicker="موضوع حقوقی"
        title={category.title}
        lead={category.description}
        crumbs={crumbs}
        icon={
          <span className="grid size-16 shrink-0 place-items-center border border-brass-400/40 text-brass-300">
            <CategoryIcon name={category.icon} className="size-8" />
          </span>
        }
      >
        <p className="mt-5 text-sm text-forest-200">
          {faDigits(counts.articles[category.slug] ?? 0)} مقاله ·{' '}
          {faDigits(counts.notes[category.slug] ?? 0)} یادداشت
        </p>
      </PageHero>

      <section className="section">
        <div className="container-x">
          {hasContent ? (
            <div className="grid gap-14">
              {categoryArticles.length > 0 && (
                <div>
                  <p className="kicker mb-6">مقالات</p>
                  <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {categoryArticles.map((article) => (
                      <PostCard key={article.slug} post={article} />
                    ))}
                  </div>
                </div>
              )}

              {categoryNotes.length > 0 && (
                <div>
                  <p className="kicker mb-6">یادداشت‌های آموزشی</p>
                  <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {categoryNotes.map((note) => (
                      <PostCard key={note.slug} post={note} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <EmptyState
              icon={BookOpen}
              title="هنوز محتوایی در این موضوع منتشر نشده است"
              description="محتوای آموزشی این دسته در حال آماده‌سازی است. از صفحه تماس می‌توانید موضوع پیشنهادی خود را بفرستید."
            />
          )}
        </div>
      </section>
    </>
  );
}
