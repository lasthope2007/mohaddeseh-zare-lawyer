import PostArticle from '@/components/articles/PostArticle';
import JsonLd from '@/components/shared/JsonLd';
import { categoryTitle, getRelatedPosts } from '@/lib/content';
import type { Article } from '@/types/content';
import { articleJsonld, breadcrumbJsonld } from '@/lib/seo';

export default function ArticleDetail({ post }: { post: Article }) {
  const canonicalPath = `/articles/${post.slug}/`;
  const label = categoryTitle(post.category);
  const crumbs = [
    { label: 'خانه', path: '/' },
    { label: 'مجله حقوقی', path: '/articles/' },
    { label: post.title },
  ];
  const related = getRelatedPosts(post, 3);

  return (
    <>
      <JsonLd data={[articleJsonld(post, canonicalPath, label), breadcrumbJsonld(crumbs)]} />

      <PostArticle
        post={post}
        kindLabel="مقاله"
        categoryLabel={label}
        categoryHref={`/expertise/${post.category}/`}
        crumbs={crumbs}
        canonicalPath={canonicalPath}
        noticeText="این مقاله صرفاً جنبه آموزشی دارد و جایگزین مشاوره حقوقی فردی نیست. برای تصمیم‌گیری در مسائل حقوقی شخصی، حتماً با وکیل یا مراجع رسمی مشورت کنید."
        related={related}
      />
    </>
  );
}
