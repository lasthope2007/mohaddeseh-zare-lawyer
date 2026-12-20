import Link from 'next/link';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import type { Post } from '@/types/content';
import { categoryTitle, postPath } from '@/lib/content';
import { faDate, readingLabel } from '@/lib/format';

export default function PostCard({ post }: { post: Post }) {
  const label =
    post.kind === 'article'
      ? categoryTitle(post.category)
      : post.term ?? categoryTitle(post.category);

  return (
    <article className="post-card h-full" data-reveal>
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <span className="chip chip-brass">{post.kind === 'article' ? 'مقاله' : 'یادداشت'}</span>
        {label && <span className="text-xs font-semibold text-ink-mute">{label}</span>}
        <span className="ms-auto inline-flex items-center gap-1.5 text-xs text-ink-mute">
          <CalendarDays size={13} aria-hidden="true" />
          <time dateTime={post.pubDate}>{faDate(post.pubDate)}</time>
        </span>
      </div>

      <h3 className="post-card-title">
        <Link href={postPath(post)} className="post-card-link transition-colors hover:text-forest-700">
          {post.title}
        </Link>
      </h3>

      <p className="post-card-desc">{post.description}</p>

      <div className="post-card-foot">
        <span>زمان مطالعه: {readingLabel(post.body)}</span>
        <ArrowLeft size={17} className="post-arrow" aria-hidden="true" />
      </div>
    </article>
  );
}
