import { Suspense } from 'react';
import PageHero from '@/components/shared/PageHero';
import JsonLd from '@/components/shared/JsonLd';
import SearchExplorer from '@/components/search/SearchExplorer';
import { buildMetadata, breadcrumbJsonld, webPageJsonld } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'جست‌وجو در سایت | محدثه زارع',
  description:
    'جست‌وجو در مقالات، یادداشت‌های آموزشی، موضوعات حقوقی و فعالیت‌های وب‌سایت محدثه زارع.',
  path: '/search/',
  noindex: true,
});

const crumbs = [{ label: 'خانه', path: '/' }, { label: 'جست‌وجو' }];

export default function SearchPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonld('جست‌وجو', 'جست‌وجو در وب‌سایت', '/search/'),
          breadcrumbJsonld(crumbs),
        ]}
      />

      <PageHero
        kicker="جست‌وجو"
        title="جست‌وجو در سایت"
        lead="عبارت مورد نظر را بنویسید؛ در عنوان، خلاصه و برچسب همه مطالب منتشرشده جست‌وجو می‌شود."
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-x max-w-3xl">
          <Suspense fallback={<p className="text-sm text-ink-mute">در حال آماده‌سازی جست‌وجو…</p>}>
            <SearchExplorer />
          </Suspense>
        </div>
      </section>
    </>
  );
}
