'use client';

import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, CalendarDays, Search } from 'lucide-react';
import type { ArchiveItem } from '@/types/content';
import { faDigits } from '@/lib/format';

interface ArchiveExplorerProps {
  items: ArchiveItem[];
  categories: { slug: string; title: string }[];
  emptyTitle: string;
  emptyDescription: string;
}

type KindFilter = 'all' | 'article' | 'note';

const kindOptions: { value: KindFilter; label: string }[] = [
  { value: 'all', label: 'همه مطالب' },
  { value: 'article', label: 'مقالات' },
  { value: 'note', label: 'یادداشت‌ها' },
];

/** Persian-friendly text normalisation for lightweight client-side search. */
const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[ىي]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[أإآ]/g, 'ا')
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/\u200c/g, ' ');

export default function ArchiveExplorer({
  items,
  categories,
  emptyTitle,
  emptyDescription,
}: ArchiveExplorerProps) {
  const [kind, setKind] = useState<KindFilter>('all');
  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
    return items.filter((item) => {
      if (kind !== 'all' && item.kind !== kind) return false;
      if (category !== 'all' && item.category !== category) return false;
      if (words.length > 0) {
        const haystack = normalize(
          `${item.title} ${item.description} ${item.tags.join(' ')} ${item.categoryTitle ?? ''}`
        );
        if (!words.every((word) => haystack.includes(word))) return false;
      }
      return true;
    });
  }, [items, kind, category, query]);

  const hasFilters = kind !== 'all' || category !== 'all' || query.trim() !== '';
  const clearFilters = () => {
    setKind('all');
    setCategory('all');
    setQuery('');
  };

  if (items.length === 0) {
    return (
      <div className="empty-state" data-reveal>
        <span className="empty-state-icon">
          <BookOpen size={22} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h3 className="text-lg font-extrabold text-forest-950">{emptyTitle}</h3>
        <p className="max-w-lg text-sm leading-loose text-ink-mute">{emptyDescription}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <label className="field">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">جست‌وجو در مطالب</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="جست‌وجو در عنوان، خلاصه و برچسب‌ها…"
            dir="auto"
            autoComplete="off"
          />
        </label>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="فیلتر نوع مطلب">
          {kindOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className="filter-pill"
              aria-pressed={kind === option.value}
              onClick={() => setKind(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {categories.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="فیلتر موضوع">
          <button
            type="button"
            className="filter-pill"
            aria-pressed={category === 'all'}
            onClick={() => setCategory('all')}
          >
            همه موضوعات
          </button>
          {categories.map((item) => (
            <button
              key={item.slug}
              type="button"
              className="filter-pill"
              aria-pressed={category === item.slug}
              onClick={() => setCategory(item.slug)}
            >
              {item.title}
            </button>
          ))}
        </div>
      )}

      <p className="mt-6 text-sm text-ink-mute" role="status" aria-live="polite">
        {filtered.length > 0
          ? `${faDigits(filtered.length)} مطلب`
          : 'مطلبی با این فیلترها پیدا نشد؛ فیلتر را تغییر دهید یا عبارت دیگری امتحان کنید.'}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {filtered.map((item) => (
            <article key={item.id} className="post-card h-full">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                <span className="chip chip-brass">{item.kindLabel}</span>
                {item.categoryTitle && (
                  <span className="text-xs font-semibold text-ink-mute">{item.categoryTitle}</span>
                )}
                <span className="ms-auto inline-flex items-center gap-1.5 text-xs text-ink-mute">
                  <CalendarDays size={13} aria-hidden="true" />
                  <time dateTime={item.dateTime}>{item.dateLabel}</time>
                </span>
              </div>

              <h3 className="post-card-title">
                <a href={item.url} className="post-card-link transition-colors hover:text-forest-700">
                  {item.title}
                </a>
              </h3>

              <p className="post-card-desc">{item.description}</p>

              <div className="post-card-foot">
                <span>زمان مطالعه: {item.readingLabel}</span>
                <ArrowLeft size={17} className="post-arrow" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-4 grid justify-items-start gap-4 border border-dashed border-forest-900/20 p-6">
          <p className="text-sm leading-loose text-ink-mute">
            مطلبی با این فیلترها پیدا نشد؛ فیلتر را تغییر دهید یا عبارت دیگری امتحان کنید.
          </p>
          {hasFilters && (
            <button type="button" className="btn btn-outline px-4! py-2! text-sm" onClick={clearFilters}>
              پاک کردن فیلترها
            </button>
          )}
        </div>
      )}
    </div>
  );
}
