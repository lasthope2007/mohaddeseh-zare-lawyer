import { BookMarked } from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import JsonLd from '@/components/shared/JsonLd';
import PostCard from '@/components/cards/PostCard';
import EmptyState from '@/components/shared/EmptyState';
import { getPublishedNotes } from '@/lib/content';
import { breadcrumbJsonld, webPageJsonld } from '@/lib/seo';

const crumbs = [{ label: 'خانه', path: '/' }, { label: 'یادداشت‌های حقوقی' }];

export default function NotesArchive() {
  const notes = getPublishedNotes();

  return (
    <>
      <JsonLd
        data={[
          webPageJsonld('یادداشت‌های حقوقی', 'یادداشت‌های کوتاه آموزشی حقوقی', '/notes/'),
          breadcrumbJsonld(crumbs),
        ]}
      />

      <PageHero
        kicker="آموزش کوتاه"
        title="یادداشت‌های حقوقی"
        lead="توضیح‌های کوتاه و روان درباره اصطلاح‌ها و مفاهیم پایه حقوقی؛ برای شناخت بهتر دنیای حقوق."
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-x">
          {notes.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {notes.map((note) => (
                <PostCard key={note.slug} post={note} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={BookMarked}
              title="یادداشتی منتشر نشده است"
              description="یادداشت‌های آموزشی به‌زودی در این بخش قرار می‌گیرند."
            />
          )}
        </div>
      </section>
    </>
  );
}
