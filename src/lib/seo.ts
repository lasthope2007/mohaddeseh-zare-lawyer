import type { Metadata } from 'next';
import settings from '@/data/settings.json';
import { absoluteUrl } from './urls';
import { isoDate } from './format';
import type { Post } from '@/types/content';
import { profile } from './settings';

export function personImage(): string {
  return absoluteUrl('/images/portrait/mohaddeseh-zare-portrait-800.webp');
}

export function personJsonld(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    alternateName: profile.nameEn,
    jobTitle: profile.title,
    description:
      'کارآموز وکالت و دانشجوی مقطع کارشناسی رشته حقوق در شیراز؛ نویسنده محتوای آموزشی حقوقی.',
    url: absoluteUrl('/about/'),
    image: personImage(),
    nationality: 'Iranian',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'شیراز',
      addressCountry: 'IR',
    },
    sameAs: [settings.instagramUrl],
    knowsAbout: profile.focusAreas,
  };
}

export function websiteJsonld(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: settings.siteTitle,
    alternateName: profile.nameEn,
    url: absoluteUrl('/'),
    description: settings.siteDescription,
    inLanguage: 'fa-IR',
    publisher: { '@type': 'Person', name: profile.name },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${absoluteUrl('/search/')}?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function profilePageJsonld(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: personJsonld(),
    inLanguage: 'fa-IR',
  };
}

export function articleJsonld(post: Post, canonicalPath: string, categoryTitle?: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: isoDate(post.pubDate),
    dateModified: isoDate(post.updatedDate ?? post.pubDate),
    inLanguage: 'fa-IR',
    author: { '@type': 'Person', name: profile.name, url: absoluteUrl('/about/') },
    image: [absoluteUrl(post.kind === 'article' && post.image ? post.image : settings.ogImage)],
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(canonicalPath) },
    keywords: post.tags.join('، '),
    articleSection: categoryTitle ?? categoryTitleFallback(post),
    publisher: { '@type': 'Person', name: profile.name },
  };
}

function categoryTitleFallback(post: Post): string {
  return post.kind === 'note' ? post.term ?? 'یادداشت آموزشی' : post.category;
}

export function webPageJsonld(title: string, description: string, path: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: absoluteUrl(path),
    inLanguage: 'fa-IR',
    isPartOf: { '@type': 'WebSite', name: settings.siteTitle, url: absoluteUrl('/') },
  };
}

export interface Crumb {
  label: string;
  path?: string;
}

export function breadcrumbJsonld(items: Crumb[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  /** Path relative to the site root, e.g. /articles/ */
  path: string;
  noindex?: boolean;
  ogType?: 'website' | 'article';
  ogImage?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
}

export function buildMetadata(options: PageMetadataOptions): Metadata {
  const canonical = absoluteUrl(options.path);
  const image = absoluteUrl(options.ogImage ?? settings.ogImage);
  const shared = {
    locale: 'fa_IR',
    siteName: settings.siteTitle,
    url: canonical,
    title: options.title,
    description: options.description,
    images: [{ url: image, width: 1200, height: 630, alt: 'محدثه زارع — کارآموز وکالت' }],
  };

  const openGraph: NonNullable<Metadata['openGraph']> =
    options.ogType === 'article'
      ? {
          type: 'article',
          ...shared,
          publishedTime: options.publishedTime,
          modifiedTime: options.modifiedTime,
          section: options.section,
          tags: options.tags,
        }
      : { type: 'website', ...shared };

  return {
    title: options.title,
    description: options.description,
    alternates: { canonical },
    robots: options.noindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    authors: [{ name: profile.name }],
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title: options.title,
      description: options.description,
      images: [image],
    },
  };
}
