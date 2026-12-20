import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import { navigation, profile, settings } from '@/lib/settings';
import { jalaliYear } from '@/lib/format';
import { withBase } from '@/lib/urls';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-950 text-paper-100">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none overflow-hidden"
      >
        <p className="translate-y-[30%] text-center text-[19vw] font-black leading-none whitespace-nowrap text-paper-50/[0.035]">
          {profile.name}
        </p>
      </div>

      <div className="container-x relative z-10 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label={`${profile.name} — صفحه اصلی`}>
              <span className="grid size-12 place-items-center border border-brass-400/30 bg-paper-50/5">
                <img
                  src={withBase('/images/brand/logo-mark-white-256.png')}
                  alt=""
                  width={34}
                  height={34}
                  loading="lazy"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-extrabold text-paper-50">{profile.name}</span>
                <span className="text-xs text-forest-200">{profile.title} — شیراز</span>
              </span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-loose text-forest-200">
              فضایی برای آموزش عمومی حقوق؛ توضیح ساده مفاهیم، اصطلاحات و موضوعات حقوقی برای انتخاب
              آگاهانه‌تر.
            </p>
            <p className="mt-3 max-w-md text-xs leading-loose text-forest-300/80">
              {settings.footerNote}
            </p>
          </div>

          <nav aria-label="دسترسی سریع فوتر">
            <h2 className="text-sm font-extrabold text-paper-50">دسترسی سریع</h2>
            <ul className="mt-5 grid gap-2.5 text-sm text-forest-200">
              {navigation.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <Link href={item.href} className="transition hover:text-brass-300">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/privacy/" className="transition hover:text-brass-300">
                  سیاست حفظ حریم خصوصی
                </Link>
              </li>
              <li>
                <Link href="/search/" className="transition hover:text-brass-300">
                  جست‌وجو در سایت
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-extrabold text-paper-50">راه‌های ارتباط</h2>
            <ul className="mt-5 grid gap-3 text-sm text-forest-200">
              <li>
                <a
                  href={`tel:${settings.phoneIntl}`}
                  className="inline-flex items-center gap-3 transition hover:text-brass-300"
                >
                  <Phone size={16} className="text-brass-300" aria-hidden="true" />
                  <span dir="ltr">{settings.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition hover:text-brass-300"
                >
                  <InstagramIcon size={16} className="text-brass-300" />
                  <span dir="ltr">@{settings.instagram}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-3">
                <MapPin size={16} className="text-brass-300" aria-hidden="true" />
                <span>{settings.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper-50/10 pt-6 text-xs text-forest-300 md:flex-row md:items-center md:justify-between">
          <span>
            © {jalaliYear()} — {settings.copyright}
          </span>
          <span lang="en" dir="ltr">
            Mohaddeseh Zare — Legal Trainee
          </span>
        </div>
      </div>
    </footer>
  );
}
