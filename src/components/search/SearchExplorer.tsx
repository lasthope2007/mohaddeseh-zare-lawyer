'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import type { SearchItem } from '@/types/content';
import { faDigits } from '@/lib/format';
import { withBase } from '@/lib/urls';

const typeLabels: Record<string, string> = {
  article: 'مقاله',
  note: 'یادداشت',
  topic: 'موضوع',
  activity: 'فعالیت',
};

const typeOptions: { value: string; label: string }[] = [
  { value: 'all', label: 'همه' },
  { value: 'article', label: 'مقالات' },
  { value: 'note', label: 'یادداشت‌ها' },
  { value: 'topic', label: 'موضوعات' },
  { value: 'activity', label: 'فعالیت‌ها' },
];

const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[ىي]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[أإآ]/g, 'ا')
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/\u200c/g, ' ');

export default function SearchExplorer() {
  const [index, setIndex] = useState<SearchItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const searchParams = useSearchParams();
  // Prefill from ?q=… so search URLs are shareable.
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const [activeType, setActiveType] = useState('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(withBase('/search-index.json'))
      .then((response) => {
        if (!response.ok) throw new Error('index request failed');
        return response.json() as Promise<SearchItem[]>;
      })
      .then((data) => {
        if (cancelled) return;
        setIndex(Array.isArray(data) ? data : []);
        setLoaded(true);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return [];
    const words = q.split(/\s+/).filter(Boolean);
    const scored: { item: SearchItem; score: number }[] = [];
    for (const item of index) {
      if (activeType !== 'all' && item.type !== activeType) continue;
      const title = normalize(item.title);
      const desc = normalize(item.desc);
      const tags = `${normalize((item.tags ?? []).join(' '))} ${normalize(item.category ?? '')}`;
      let score = 0;
      for (const word of words) {
        if (title.includes(word)) score += 3;
        if (tags.includes(word)) score += 2;
        if (desc.includes(word)) score += 1;
      }
      if (score > 0) scored.push({ item, score });
    }
    return scored.sort((a, b) => b.score - a.score).map((entry) => entry.item);
  }, [index, query, activeType]);

  const trimmed = query.trim();

  // Keep ?q= in the address bar without adding history entries.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (trimmed) url.searchParams.set('q', trimmed);
    else url.searchParams.delete('q');
    window.history.replaceState({}, '', url);
  }, [trimmed]);

  let status: string;
  if (failed) {
    status = 'بارگذاری فهرست جست‌وجو ناموفق بود؛ صفحه را دوباره باز کنید.';
  } else if (!loaded) {
    status = 'در حال آماده‌سازی فهرست جست‌وجو…';
  } else if (!trimmed) {
    status = 'برای شروع، عبارتی وارد کنید.';
  } else if (results.length === 0) {
    status = 'نتیجه‌ای یافت نشد؛ عبارت دیگری را امتحان کنید یا فیلتر را تغییر دهید.';
  } else {
    status = `${faDigits(results.length)} نتیجه برای «${trimmed}» پیدا شد.`;
  }

  return (
    <div>
      <div className="field">
        <Search size={20} aria-hidden="true" />
        <label className="sr-only" htmlFor="search-input">
          عبارت جست‌وجو
        </label>
        <input
          ref={inputRef}
          id="search-input"
          type="search"
          name="q"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="مثلاً: دادخواست، قرارداد، وکالت‌نامه"
          autoComplete="off"
          dir="auto"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="فیلتر نوع محتوا">
        {typeOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className="filter-pill"
            aria-pressed={activeType === option.value}
            onClick={() => setActiveType(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-ink-mute" role="status" aria-live="polite">
        {status}
      </p>

      {results.length > 0 && (
        <div className="mt-6 grid gap-4">
          {results.map((item, i) => (
            <article
              key={`${item.type}-${item.url}-${i}`}
              className="border border-forest-900/10 bg-paper-50 p-6 transition hover:border-forest-800/40"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip chip-brass">{typeLabels[item.type] ?? item.type}</span>
                {(item.tags ?? []).slice(0, 3).map((tag) => (
                  <span key={tag} className="text-xs text-ink-mute">
                    #{tag}
                  </span>
                ))}
              </div>
              <h2 className="mt-3 text-lg leading-relaxed font-extrabold text-forest-950">
                <a href={item.url} className="transition hover:text-forest-700">
                  {item.title}
                </a>
              </h2>
              <p className="mt-2 text-sm leading-loose text-ink-soft">{item.desc}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
