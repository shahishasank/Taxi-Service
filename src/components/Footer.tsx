import { BUSINESS_CONFIG } from '../config/taxiData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 pb-20 md:pb-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:px-6">
        <div>
          <span className="font-semibold text-slate-900">{BUSINESS_CONFIG.brandName}</span>
          <span className="mx-2 text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Khatima, Uttarakhand to Delhi &amp; IGI Airport</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
          <a href={BUSINESS_CONFIG.phoneHref} className="hover:text-slate-900">
            {BUSINESS_CONFIG.phoneDisplay}
          </a>
          <a href={`mailto:${BUSINESS_CONFIG.email}`} className="hover:text-slate-900">
            {BUSINESS_CONFIG.email}
          </a>
          <span>© {new Date().getFullYear()} {BUSINESS_CONFIG.operatorName}</span>
        </div>
      </div>
    </footer>
  );
}
