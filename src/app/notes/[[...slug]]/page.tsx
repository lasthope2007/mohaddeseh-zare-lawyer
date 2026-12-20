import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NotesArchive from '@/components/sections/NotesArchive';
import NoteDetail from '@/components/articles/NoteDetail';
import { getNoteBySlug, getPublishedNotes } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { isoDate } from '@/lib/format';

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: [] as string[] },
    ...getPublishedNotes().map((note) => ({ slug: [note.slug] })),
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
      title: 'یادداشت‌های حقوقی | محدثه زارع',
      description:
        'یادداشت‌های کوتاه آموزشی درباره اصطلاحات و مفاهیم پایه حقوقی؛ توضیح ساده برای آگاهی عمومی.',
      path: '/notes/',
    });
  }

  const note = key ? getNoteBySlug(key) : undefined;
  if (!note) return { title: 'یادداشت پیدا نشد | محدثه زارع', robots: { index: false, follow: false } };

  return buildMetadata({
    title: `${note.title} | یادداشت‌های حقوقی محدثه زارع`,
    description: note.description,
    path: `/notes/${note.slug}/`,
    ogType: 'article',
    publishedTime: isoDate(note.pubDate),
    modifiedTime: isoDate(note.updatedDate ?? note.pubDate),
    section: 'یادداشت‌های حقوقی',
    tags: note.tags,
  });
}

export default async function NotesRoute({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  const key = resolveSlug(slug);
  if (key === '') return <NotesArchive />;

  const note = key ? getNoteBySlug(key) : undefined;
  if (!note) notFound();
  return <NoteDetail note={note} />;
}
