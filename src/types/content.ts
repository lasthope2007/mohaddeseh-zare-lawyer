export type ActivityType =
  | 'workshop'
  | 'seminar'
  | 'conference'
  | 'course'
  | 'research'
  | 'achievement'
  | 'other';

export interface Category {
  /** English slug used in URLs and in front matter. */
  slug: string;
  title: string;
  icon: string;
  description: string;
  order: number;
}

export interface Article {
  kind: 'article';
  slug: string;
  title: string;
  description: string;
  pubDate: string;
  updatedDate?: string;
  category: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  featured: boolean;
  draft: boolean;
  author: string;
  body: string;
  html: string;
  readingMinutes: number;
}

export interface Note {
  kind: 'note';
  slug: string;
  title: string;
  term?: string;
  description: string;
  pubDate: string;
  updatedDate?: string;
  category?: string;
  tags: string[];
  draft: boolean;
  body: string;
  html: string;
  readingMinutes: number;
}

export type Post = Article | Note;

export interface Activity {
  slug: string;
  title: string;
  description?: string;
  date: string;
  type: ActivityType;
  location?: string;
  organizer?: string;
  link?: string;
  image?: string;
  imageAlt?: string;
  summary: string;
  draft: boolean;
  body: string;
  html: string;
}

/** A post flattened for client-side filtering in the archive. */
export interface ArchiveItem {
  id: string;
  kind: 'article' | 'note';
  title: string;
  description: string;
  /** URL including the configured base path, ready for an <a href>. */
  url: string;
  category?: string;
  categoryTitle?: string;
  kindLabel: string;
  tags: string[];
  dateLabel: string;
  dateTime: string;
  readingLabel: string;
}

/** Entry of the static search index (search-index.json). */
export interface SearchItem {
  type: 'article' | 'note' | 'topic' | 'activity';
  title: string;
  url: string;
  desc: string;
  tags: string[];
  category?: string;
  date?: string;
}
