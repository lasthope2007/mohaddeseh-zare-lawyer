const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

/** Convert Latin digits to Persian digits. */
export function faDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** Parse a front-matter date (Date or YYYY-MM-DD) into a stable UTC date. */
export function parseDate(value: Date | string): Date {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return new Date(
      Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate())
    );
  }
  const raw = String(value).slice(0, 10);
  const date = new Date(`${raw}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? new Date(0) : date;
}

/** ISO date (YYYY-MM-DD) for metadata and <time dateTime>. */
export function isoDate(value: Date | string): string {
  return parseDate(value).toISOString().slice(0, 10);
}

/** Readable Jalali date, e.g. «۲ آبان ۱۴۰۵». */
export function faDate(value: Date | string): string {
  const date = parseDate(value);
  try {
    return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      dateStyle: 'long',
      timeZone: 'UTC',
    }).format(date);
  } catch {
    return faDigits(isoDate(date));
  }
}

/** Short Jalali date for cards: day + «ماه سال». */
export function faDateShort(value: Date | string): { day: string; monthYear: string } {
  const date = parseDate(value);
  try {
    const parts = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).formatToParts(date);
    const day = parts.find((p) => p.type === 'day')?.value ?? '';
    const month = parts.find((p) => p.type === 'month')?.value ?? '';
    const year = parts.find((p) => p.type === 'year')?.value ?? '';
    return { day, monthYear: `${month} ${year}` };
  } catch {
    return { day: '', monthYear: faDate(date) };
  }
}

/** Current Jalali year, used in the footer. */
export function jalaliYear(): string {
  try {
    const year = new Intl.DateTimeFormat('en-u-ca-persian', {
      year: 'numeric',
      timeZone: 'UTC',
    })
      .formatToParts(new Date())
      .find((p) => p.type === 'year')?.value;
    return faDigits(Number(year));
  } catch {
    return faDigits(new Date().getFullYear());
  }
}

/** Reading time in minutes (about 170 Persian words per minute). */
export function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 170));
}

export function readingLabel(text: string): string {
  return `${faDigits(readingMinutes(text))} دقیقه مطالعه`;
}

/** Tag slug: spaces become dashes, display text stays Persian. */
export function tagSlug(tag: string): string {
  return tag.trim().replace(/\s+/g, '-');
}
