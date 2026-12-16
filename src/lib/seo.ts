import { absoluteUrl } from './urls';
import { isoDate } from './format';
import type { Article } from './content';
import settings from '../data/settings.json';

/** عکس شخصی — نشانی مطلق */
export function personImage(): string {
  return absoluteUrl('/images/portrait/mohaddeseh-zare-portrait-800.webp');
}

export function personJsonld(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'محدثه زارع',
    alternateName: 'Mohaddeseh Zare',
    jobTitle: 'کارآموز وکالت',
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
    knowsAbout: ['حقوق مدنی', 'حقوق خانواده', 'حقوق کیفری', 'قراردادها', 'اصطلاحات حقوقی'],
  };
}

export function websiteJsonld(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: settings.siteTitle,
    alternateName: 'Mohaddeseh Zare',
    url: absoluteUrl('/'),
    description: settings.siteDescription,
    inLanguage: 'fa-IR',
    publisher: { '@type': 'Person', name: 'محدثه زارع' },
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

export function profilePageJsonld(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: personJsonld(),
    dateModified: new Date().toISOString().slice(0, 10),
    inLanguage: 'fa-IR',
  };
}

export function articleJsonld(post: Article): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.data.title,
    description: post.data.description,
    datePublished: isoDate(post.data.pubDate),
    dateModified: isoDate(post.data.updatedDate ?? post.data.pubDate),
    inLanguage: 'fa-IR',
    author: { '@type': 'Person', name: 'محدثه زارع', url: absoluteUrl('/about/') },
    image: post.data.image
      ? [absoluteUrl(post.data.image)]
      : [absoluteUrl(settings.ogImage)],
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(`/journal/${post.id}/`),
    },
    keywords: (post.data.tags ?? []).join('، '),
    articleSection: post.data.category,
    publisher: { '@type': 'Person', name: 'محدثه زارع' },
  };
}

export function webPageJsonld(title: string, description: string, path: string): object {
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

export type Crumb = { label: string; path?: string };

export function breadcrumbJsonld(items: Crumb[]): object {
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
