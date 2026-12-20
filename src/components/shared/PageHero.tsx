import type { ReactNode } from 'react';
import Breadcrumbs from './Breadcrumbs';
import type { Crumb } from '@/lib/seo';

interface PageHeroProps {
  kicker: string;
  title: string;
  lead?: string;
  crumbs: Crumb[];
  icon?: ReactNode;
  children?: ReactNode;
}

export default function PageHero({ kicker, title, lead, crumbs, icon, children }: PageHeroProps) {
  return (
    <header className="page-hero">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <span className="page-hero-watermark" aria-hidden="true">
        MZ
      </span>
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 flex items-center gap-5">
          {icon}
          <div>
            <p className="kicker kicker-on-dark">{kicker}</p>
            <h1 className="mt-3 text-[clamp(2.05rem,5vw,3.7rem)] font-black leading-[1.3] tracking-tight text-paper-50">
              {title}
            </h1>
          </div>
        </div>
        {lead && <p className="mt-5 max-w-2xl text-base leading-loose text-forest-200 md:text-lg">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
