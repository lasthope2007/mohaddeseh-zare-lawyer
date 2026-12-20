import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface SectionHeadingProps {
  kicker: string;
  title: string;
  lead?: string;
  more?: { label: string; href: string };
  onDark?: boolean;
}

export default function SectionHeading({ kicker, title, lead, more, onDark = false }: SectionHeadingProps) {
  return (
    <div
      className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between"
      data-reveal
    >
      <div className="max-w-3xl">
        <p className={`kicker ${onDark ? 'kicker-on-dark' : ''}`}>{kicker}</p>
        <h2
          className={`mt-3 text-[clamp(1.7rem,3.2vw,2.5rem)] font-extrabold leading-tight ${
            onDark ? 'text-paper-50' : 'text-forest-950'
          }`}
        >
          {title}
        </h2>
        {lead && (
          <p
            className={`mt-3 max-w-2xl text-[0.97rem] leading-loose ${
              onDark ? 'text-forest-200' : 'text-ink-mute'
            }`}
          >
            {lead}
          </p>
        )}
      </div>
      {more && (
        <Link
          href={more.href}
          className={`group inline-flex shrink-0 items-center gap-2 text-sm font-bold ${
            onDark ? 'text-brass-300' : 'text-forest-900'
          }`}
        >
          <span className="underline decoration-brass-500/60 underline-offset-8 transition group-hover:decoration-brass-500">
            {more.label}
          </span>
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  );
}
