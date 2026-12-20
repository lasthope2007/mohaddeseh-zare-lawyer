'use client';

import { useEffect } from 'react';
import { withBase } from '@/lib/urls';

/** Client redirect page for legacy URLs (static export has no server redirects). */
export default function RedirectPage({ to, label }: { to: string; label: string }) {
  useEffect(() => {
    window.location.replace(withBase(to));
  }, [to]);

  return (
    <section className="section">
      <div className="container-x max-w-xl text-center">
        <p className="kicker justify-center">انتقال صفحه</p>
        <h1 className="mt-4 text-2xl font-extrabold leading-snug text-forest-950 md:text-3xl">
          این صفحه جابه‌جا شده است
        </h1>
        <p className="mt-4 leading-loose text-ink-mute">{label}</p>
        <a className="btn btn-forest mt-8" href={withBase(to)}>
          رفتن به نشانی جدید
        </a>
      </div>
    </section>
  );
}
