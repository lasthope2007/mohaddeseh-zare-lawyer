import Link from 'next/link';
import {
  CalendarDays,
  Clock3,
  Info,
  PenLine,
  RefreshCw,
} from 'lucide-react';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import SectionHeading from '@/components/shared/SectionHeading';
import PostCard from '@/components/cards/PostCard';
import ReadingProgress from './ReadingProgress';
import ShareButtons from './ShareButtons';
import { absoluteUrl, withBase } from '@/lib/urls';
import { faDate, faDigits, isoDate, tagSlug } from '@/lib/format';
import type { Crumb } from '@/lib/seo';
import type { Post } from '@/types/content';

interface PostArticleProps {
  post: Post;
  kindLabel: string;
  categoryLabel: string;
  categoryHref?: string;
  crumbs: Crumb[];
  canonicalPath: string;
  noticeText: string;
  related: Post[];
}

export default function PostArticle({
  post,
  kindLabel,
  categoryLabel,
  categoryHref,
  crumbs,
  canonicalPath,
  noticeText,
  related,
}: PostArticleProps) {
  const shareUrl = absoluteUrl(canonicalPath);
  const isNote = post.kind === 'note';
  const datePublished = isoDate(post.pubDate);
  const dateModified = post.updatedDate ? isoDate(post.updatedDate) : undefined;

  return (
    <>
      <ReadingProgress />

      <article>
        <header className="page-hero">
          <div className="hero-grid-lines" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <span className="page-hero-watermark" aria-hidden="true">
            MZ
          </span>
          <div className="container-x relative">
            <Breadcrumbs items={crumbs} />

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <span className="chip chip-brass">{kindLabel}</span>
              {categoryLabel &&
                (categoryHref ? (
                  <Link
                    className="chip border-paper-50/25! text-forest-100 hover:border-brass-400! hover:text-brass-300!"
                    href={categoryHref}
                  >
                    {categoryLabel}
                  </Link>
                ) : (
                  <span className="chip border-paper-50/25! text-forest-100">{categoryLabel}</span>
                ))}
              {post.draft && <span className="chip border-brass-400/60! text-brass-300!">پیش‌نویس</span>}
            </div>

            <h1 className="mt-5 max-w-4xl text-[clamp(1.85rem,4.4vw,3.2rem)] font-black leading-[1.4] tracking-tight text-paper-50">
              {post.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-loose text-forest-200">{post.description}</p>

            <div className="article-meta mt-7">
              {post.kind === 'article' && (
                <span>
                  <PenLine size={14} aria-hidden="true" />
                  {post.author}
                </span>
              )}
              <span>
                <CalendarDays size={14} aria-hidden="true" />
                انتشار:
                <time dateTime={datePublished}>{faDate(post.pubDate)}</time>
              </span>
              {dateModified && (
                <span>
                  <RefreshCw size={14} aria-hidden="true" />
                  ویرایش:
                  <time dateTime={dateModified}>{faDate(post.updatedDate as string)}</time>
                </span>
              )}
              <span>
                <Clock3 size={14} aria-hidden="true" />
                {faDigits(post.readingMinutes)} دقیقه مطالعه
              </span>
            </div>
          </div>
        </header>

        <div className="section pb-0!">
          <div className="container-x">
            <div className="mx-auto max-w-3xl">
              {post.kind === 'article' && post.image && (
                <figure className="mb-10">
                  <img
                    src={withBase(post.image)}
                    alt={post.imageAlt ?? post.title}
                    width={1200}
                    height={675}
                    className="w-full border border-forest-900/10"
                  />
                  {post.imageAlt && (
                    <figcaption className="mt-3 text-xs text-ink-mute">{post.imageAlt}</figcaption>
                  )}
                </figure>
              )}

              <div className="prose-fa" dangerouslySetInnerHTML={{ __html: post.html }} />

              <div className="notice mt-10">
                <Info size={20} className="notice-icon" aria-hidden="true" />
                <div>
                  <b>یادآوری مهم:</b> {noticeText}
                </div>
              </div>

              {post.tags.length > 0 && (
                <div className="mt-8 flex flex-wrap items-center gap-2">
                  {post.tags.map((tag) => (
                    <Link key={tag} href={`/tags/${tagSlug(tag)}/`} className="chip">
                      #{tag}
                    </Link>
                  ))}
                </div>
              )}

              <ShareButtons url={shareUrl} title={post.title} />
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section">
          <div className="container-x">
            <SectionHeading
              kicker="ادامه مطالعه"
              title={isNote ? 'یادداشت‌های مرتبط' : 'مقالات مرتبط'}
            />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PostCard key={`${item.kind}:${item.slug}`} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
