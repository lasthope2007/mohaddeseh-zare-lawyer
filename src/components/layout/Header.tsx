'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Menu, Phone, Search, X } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import settings from '@/data/settings.json';
import { faDigits } from '@/lib/format';
import { withBase } from '@/lib/urls';

export interface HeaderProps {
  items: { label: string; href: string }[];
  brandName: string;
  brandTitle: string;
  phoneIntl: string;
  phoneDisplay: string;
  instagram: string;
  instagramUrl: string;
  location: string;
}

const BASE = (settings.basePath || '').replace(/\/+$/, '');

function normalizePath(path: string): string {
  if (!path) return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

export default function Header({
  items,
  brandName,
  brandTitle,
  phoneIntl,
  phoneDisplay,
  instagram,
  instagramUrl,
  location,
}: HeaderProps) {
  const pathname = usePathname() ?? '/';
  // The menu is bound to the pathname it was opened on, so any navigation closes it.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const closeMenu = () => setOpenPath(null);
  const toggleMenu = () => setOpenPath(open ? null : pathname);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenPath(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const rawPath = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) || '/' : pathname;
  const here = normalizePath(rawPath);
  const isActive = (href: string) => (href === '/' ? here === '/' : here.startsWith(normalizePath(href)));

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container-x flex h-20 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" aria-label={`${brandName} — صفحه اصلی`}>
            <span className="grid size-11 place-items-center bg-forest-900">
              <img
                src={withBase('/images/brand/logo-mark-white-256.png')}
                alt=""
                width={30}
                height={30}
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[1.05rem] font-extrabold text-forest-950">{brandName}</span>
              <span className="text-[0.7rem] font-medium text-ink-mute">{brandTitle}</span>
            </span>
          </Link>

          <nav aria-label="منوی اصلی" className="hidden xl:block">
            <ul className="flex items-center gap-6">
              {items.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <Link
                    href={item.href}
                    className="nav-link"
                    aria-current={isActive(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link href="/search/" className="icon-btn hidden sm:grid" aria-label="جست‌وجو در سایت">
              <Search size={18} aria-hidden="true" />
            </Link>
            <Link href="/contact/" className="btn btn-forest hidden px-5! py-2.5! text-sm md:inline-flex">
              تماس
            </Link>
            <button
              type="button"
              className="icon-btn xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'بستن منوی اصلی' : 'باز کردن منوی اصلی'}
              onClick={toggleMenu}
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-nav"
          className="mobile-nav xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="منوی اصلی"
        >
          <nav aria-label="منوی موبایل">
            <ul>
              {items.map((item, index) => (
                <li key={`${item.href}-${item.label}`} className="border-b border-paper-50/10">
                  <Link
                    href={item.href}
                    className="flex items-baseline gap-4 py-4 text-xl font-extrabold text-paper-50"
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    onClick={closeMenu}
                  >
                    <span
                      className="text-xs font-bold tracking-widest text-brass-400"
                      aria-hidden="true"
                    >
                      {faDigits(String(index + 1).padStart(2, '0'))}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 grid gap-3.5 text-sm text-forest-200">
            <a href={`tel:${phoneIntl}`} className="flex items-center gap-3">
              <Phone size={16} className="text-brass-300" aria-hidden="true" />
              <span dir="ltr">{phoneDisplay}</span>
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <InstagramIcon size={16} className="text-brass-300" />
              <span dir="ltr">@{instagram}</span>
            </a>
            <span className="flex items-center gap-3">
              <MapPin size={16} className="text-brass-300" aria-hidden="true" />
              {location}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
