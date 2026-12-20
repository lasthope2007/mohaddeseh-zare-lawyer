import PostArticle from '@/components/articles/PostArticle';
import JsonLd from '@/components/shared/JsonLd';
import { categoryTitle, getRelatedPosts } from '@/lib/content';
import type { Note } from '@/types/content';
import { articleJsonld, breadcrumbJsonld } from '@/lib/seo';

export default function NoteDetail({ note }: { note: Note }) {
  const canonicalPath = `/notes/${note.slug}/`;
  const label = note.term ?? categoryTitle(note.category);
  const crumbs = [
    { label: 'خانه', path: '/' },
    { label: 'یادداشت‌های حقوقی', path: '/notes/' },
    { label: note.title },
  ];
  const related = getRelatedPosts(note, 3);

  return (
    <>
      <JsonLd
        data={[
          articleJsonld(note, canonicalPath, 'یادداشت‌های حقوقی'),
          breadcrumbJsonld(crumbs),
        ]}
      />

      <PostArticle
        post={note}
        kindLabel="یادداشت"
        categoryLabel={label}
        categoryHref={note.category ? `/expertise/${note.category}/` : undefined}
        crumbs={crumbs}
        canonicalPath={canonicalPath}
        noticeText="این یادداشت صرفاً برای آگاهی عمومی و آموزش نوشته شده است و جایگزین مشاوره حقوقی فردی نیست."
        related={related}
      />
    </>
  );
}
