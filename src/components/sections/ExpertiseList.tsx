import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import CategoryIcon from '@/components/ui/CategoryIcon';
import { categoryCountLabel } from '@/lib/content';
import { faDigits } from '@/lib/format';
import type { Category } from '@/types/content';

interface ExpertiseListProps {
  categories: Category[];
  articleCounts: Record<string, number>;
  noteCounts: Record<string, number>;
}

export default function ExpertiseList({ categories, articleCounts, noteCounts }: ExpertiseListProps) {
  return (
    <ol className="expertise-list">
      {categories.map((category, index) => (
        <li
          key={category.slug}
          className="expertise-item"
          data-reveal
          style={{ '--reveal-delay': `${index * 60}ms` } as CSSProperties}
        >
          <Link href={`/expertise/${category.slug}/`} className="expertise-row">
            <span className="expertise-index" aria-hidden="true">
              {faDigits(String(index + 1).padStart(2, '0'))}
            </span>
            <span className="expertise-icon" aria-hidden="true">
              <CategoryIcon name={category.icon} className="size-6" />
            </span>
            <span className="block">
              <span className="expertise-title">{category.title}</span>
              <span className="expertise-desc">{category.description}</span>
            </span>
            <span className="expertise-meta">
              {categoryCountLabel(articleCounts[category.slug] ?? 0, noteCounts[category.slug] ?? 0)}
            </span>
            <ArrowLeft className="expertise-arrow" size={20} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ol>
  );
}
