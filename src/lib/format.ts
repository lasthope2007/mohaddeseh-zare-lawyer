const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

/** تبدیل ارقام لاتین به فارسی */
export function faDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** تاریخ شمسی خوانا، مثل «۲ آبان ۱۴۰۵» */
export function faDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(`${date}T00:00:00`) : date;
  try {
    return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { dateStyle: 'long' }).format(d);
  } catch {
    return faDigits(d.toISOString().slice(0, 10));
  }
}

/** سال شمسی جاری برای فوتر */
export function jalaliYear(): string {
  try {
    const year = new Intl.DateTimeFormat('en-u-ca-persian', { year: 'numeric' })
      .formatToParts(new Date())
      .find((p) => p.type === 'year')?.value;
    return faDigits(Number(year));
  } catch {
    return faDigits(new Date().getFullYear());
  }
}

/** تاریخ شمسی کوتاه برای کارت‌ها، مثل «آبان ۱۴۰۵» */
export function faDateShort(date: Date | string): { day: string; monthYear: string } {
  const d = typeof date === 'string' ? new Date(`${date}T00:00:00`) : date;
  try {
    const parts = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).formatToParts(d);
    const day = parts.find((p) => p.type === 'day')?.value ?? '';
    const month = parts.find((p) => p.type === 'month')?.value ?? '';
    const year = parts.find((p) => p.type === 'year')?.value ?? '';
    return { day, monthYear: `${month} ${year}` };
  } catch {
    return { day: '', monthYear: faDate(d) };
  }
}

/** ISO ساده برای متادیتا */
export function isoDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(`${date}T00:00:00`) : date;
  return d.toISOString().slice(0, 10);
}

/** زمان مطالعه بر اساس حدود ۱۷۰ واژه در دقیقه برای فارسی */
export function readingTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 170));
  return `${faDigits(minutes)} دقیقه`;
}

/** نامک برای برچسب‌ها (فقط در نشانی‌سازی؛ نمایش همیشه فارسی است) */
export function tagSlug(tag: string): string {
  return tag.trim().replace(/\s+/g, '-');
}
