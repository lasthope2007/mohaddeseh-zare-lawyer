import PageHero from '@/components/shared/PageHero';
import JsonLd from '@/components/shared/JsonLd';
import ExpertiseList from '@/components/sections/ExpertiseList';
import { profile } from '@/lib/settings';
import { getCategories, getCategoryCounts } from '@/lib/content';
import { buildMetadata, breadcrumbJsonld, webPageJsonld } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'موضوعات حقوقی | محدثه زارع',
  description:
    'فهرست دسته‌بندی‌های موضوعی وب‌سایت محدثه زارع؛ حقوق مدنی، حقوق خانواده، حقوق کیفری، قراردادها و اصطلاحات حقوقی.',
  path: '/expertise/',
});

const crumbs = [{ label: 'خانه', path: '/' }, { label: 'موضوعات حقوقی' }];

export default function ExpertisePage() {
  const categories = getCategories();
  const counts = getCategoryCounts();

  return (
    <>
      <JsonLd
        data={[
          webPageJsonld('موضوعات حقوقی', 'دسته‌بندی موضوعات آموزشی', '/expertise/'),
          breadcrumbJsonld(crumbs),
        ]}
      />

      <PageHero
        kicker="دسته‌بندی موضوعی"
        title="موضوعات حقوقی"
        lead="محتوای آموزشی این وب‌سایت بر اساس موضوع دسته‌بندی شده است. این دسته‌بندی صرفاً برای سازمان‌دهی مطالب آموزشی است و بیانگر تخصص رسمی نیست."
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-x">
          <ExpertiseList
            categories={categories}
            articleCounts={counts.articles}
            noteCounts={counts.notes}
          />

          <div className="mt-12" data-reveal>
            <p className="kicker">حوزه‌های مورد مطالعه و علاقه‌مندی</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.focusAreas.map((area) => (
                <span key={area} className="chip chip-brass">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
