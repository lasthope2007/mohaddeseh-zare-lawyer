import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import JsonLd from '@/components/shared/JsonLd';
import ArchiveExplorer from '@/components/archive/ArchiveExplorer';
import { archiveItem, getAllTags, getArchive, getCategories } from '@/lib/content';
import { breadcrumbJsonld, webPageJsonld } from '@/lib/seo';
import { faDigits } from '@/lib/format';

const crumbs = [{ label: 'خانه', path: '/' }, { label: 'مجله حقوقی' }];

export default function ArticlesArchive() {
  const items = getArchive().map(archiveItem);
  const categories = getCategories().map((category) => ({
    slug: category.slug,
    title: category.title,
  }));
  const tags = getAllTags().slice(0, 12);

  return (
    <>
      <JsonLd
        data={[
          webPageJsonld('مجله حقوقی محدثه زارع', 'آرشیو مقالات آموزشی حقوقی', '/articles/'),
          breadcrumbJsonld(crumbs),
        ]}
      />

      <PageHero
        kicker="آرشیو آموزشی"
        title="مجله حقوقی"
        lead="مقالات آموزشی درباره مفاهیم و موضوعات حقوقی به زبان ساده؛ بدون پیچیدگی، با دقت و مسئولیت."
        crumbs={crumbs}
      >
        <p className="mt-5 text-sm text-forest-200">
          {faDigits(items.length)} مطلب منتشر‌شده ·{' '}
          <Link
            href="/search/"
            className="underline decoration-brass-400/50 underline-offset-4 hover:text-brass-300"
          >
            جست‌وجوی پیشرفته در سایت
          </Link>
        </p>
      </PageHero>

      <section className="section">
        <div className="container-x">
          <ArchiveExplorer
            items={items}
            categories={categories}
            emptyTitle="هنوز مقاله‌ای منتشر نشده است"
            emptyDescription="مقالات آموزشی پس از بازبینی دقیق منتشر می‌شوند. موضوع پیشنهادی خود را از صفحه تماس برایم بفرستید."
          />

          {tags.length > 0 && (
            <div className="mt-14 border-t border-forest-900/10 pt-8" data-reveal>
              <p className="kicker">برچسب‌های پرتکرار</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Link key={tag.slug} href={`/tags/${tag.slug}/`} className="chip">
                    {tag.tag}
                    <span className="text-brass-600">({faDigits(tag.count)})</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
