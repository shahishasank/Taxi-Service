import { Phone } from 'lucide-react';
import { BUSINESS_CONFIG, type Lang } from '../config/taxiData';
import { TRANSLATIONS } from '../config/i18n';

interface NavbarProps {
  lang: Lang;
}

export function Navbar({ lang }: NavbarProps) {
  const t = TRANSLATIONS[lang].nav;
  const brand = lang === 'hi' ? BUSINESS_CONFIG.brandNameHi : BUSINESS_CONFIG.brandName;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 rounded-sm"
        >
          {brand}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#fare-calculator"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-amber-600 transition-colors duration-150"
          >
            {t.fareCalculator}
          </a>
          <a
            href="#route-fares"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-amber-600 transition-colors duration-150"
          >
            {t.routeFares}
          </a>
          <a
            href="#fleet"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-amber-600 transition-colors duration-150"
          >
            {t.fleet}
          </a>
          <a
            href="#inquiry"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-amber-600 transition-colors duration-150"
          >
            {t.sendQuery}
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={BUSINESS_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
          >
            <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span>
              {t.callPrefix} {BUSINESS_CONFIG.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
