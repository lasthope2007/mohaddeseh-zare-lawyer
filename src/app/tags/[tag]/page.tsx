import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHero from '@/components/shared/PageHero';
import JsonLd from '@/components/shared/JsonLd';
import PostCard from '@/components/cards/PostCard';
import { getAllTags, getPostsByTagSlug } from '@/lib/content';
import { buildMetadata, breadcrumbJsonld, webPageJsonld } from '@/lib/seo';
import { faDigits, tagSlug } from '@/lib/format';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags().map((tag) => ({ tag: tag.slug }));
}

function resolveTag(raw: string): { slug: string; posts: ReturnType<typeof getPostsByTagSlug> } {
  const candidates = [raw, tagSlug(raw)];
  try {
    candidates.push(decodeURIComponent(raw));
  } catch {
    // keep the raw value if it is not valid percent-encoding
  }
  for (const candidate of candidates) {
    const posts = getPostsByTagSlug(candidate);
    if (posts.length > 0) return { slug: candidate, posts };
  }
  return { slug: raw, posts: [] };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag } = await params;
  const { posts } = resolveTag(tag);
  if (posts.length === 0) return { title: 'برچسب پیدا نشد | محدثه زارع' };
  const label = posts[0].tags.find((item) => tagSlug(item) === tag) ?? posts[0].tags[0];
  return buildMetadata({
    title: `برچسب «${label}» | محدثه زارع`,
    description: `همه مطالب منتشرشده با برچسب «${label}» در وب‌سایت محدثه زارع؛ مقالات و یادداشت‌های آموزشی حقوقی.`,
    path: `/tags/${tag}/`,
  });
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  const { slug, posts } = resolveTag(tag);
  if (posts.length === 0) notFound();

  const label = posts[0].tags.find((item) => tagSlug(item) === slug) ?? slug;
  const crumbs = [
    { label: 'خانه', path: '/' },
    { label: 'مجله حقوقی', path: '/articles/' },
    { label: `برچسب: ${label}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageJsonld(`برچسب ${label}`, `مطالب با برچسب ${label}`, `/tags/${slug}/`),
          breadcrumbJsonld(crumbs),
        ]}
      />

      <PageHero
        kicker="برچسب"
        title={`#${label}`}
        lead={`${faDigits(posts.length)} مطلب منتشرشده با این برچسب.`}
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={`${post.kind}:${post.slug}`} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
