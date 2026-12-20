import Link from 'next/link';
import { ArrowRight, BookOpen, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="hero">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <span className="hero-watermark" aria-hidden="true">
        ۴۰۴
      </span>

      <div className="container-x relative py-24 text-center md:py-32">
        <p className="kicker kicker-on-dark justify-center">خطای ۴۰۴</p>
        <p className="mt-5 text-[clamp(5.5rem,18vw,10rem)] leading-none font-black text-brass-400">
          ۴۰۴
        </p>
        <h1 className="mt-4 text-3xl leading-snug font-extrabold text-paper-50 md:text-4xl">
          این صفحه پیدا نشد
        </h1>
        <p className="mx-auto mt-5 max-w-lg leading-loose text-forest-200">
          شاید نشانی را اشتباه وارد کرده‌اید یا صفحه جابه‌جا شده باشد. نگران نباشید؛ همه چیز سر
          جای خودش است.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn btn-brass">
            <ArrowRight size={16} aria-hidden="true" />
            بازگشت به صفحه اصلی
          </Link>
          <Link href="/search/" className="btn btn-outline-light">
            <Search size={16} aria-hidden="true" />
            جست‌وجو در سایت
          </Link>
          <Link href="/articles/" className="btn btn-outline-light">
            <BookOpen size={16} aria-hidden="true" />
            مجله حقوقی
          </Link>
        </div>
      </div>
    </section>
  );
}
