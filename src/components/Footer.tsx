import { BUSINESS_CONFIG, type Lang } from '../config/taxiData';
import { TRANSLATIONS } from '../config/i18n';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

interface FooterProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function Footer({ lang, onChangeLang }: FooterProps) {
  const t = TRANSLATIONS[lang].footer;
  const brand = lang === 'hi' ? BUSINESS_CONFIG.brandNameHi : BUSINESS_CONFIG.brandName;
  const operator = lang === 'hi' ? BUSINESS_CONFIG.operatorNameHi : BUSINESS_CONFIG.operatorName;

  return (
    <footer className="border-t border-slate-200 bg-slate-50 pb-20 md:pb-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:px-6">
        <div>
          <span className="font-semibold text-slate-900">{brand}</span>
          <span className="mx-2 text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>{t.routeSummary}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
          <a href={BUSINESS_CONFIG.phoneHref} className="hover:text-slate-900">
            {BUSINESS_CONFIG.phoneDisplay}
          </a>
          <a href={`mailto:${BUSINESS_CONFIG.email}`} className="hover:text-slate-900">
            {BUSINESS_CONFIG.email}
          </a>
          <a
            href={BUSINESS_CONFIG.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-blue-700"
          >
            <FacebookIcon className="h-3.5 w-3.5" />
            <span>Facebook</span>
          </a>
          <a
            href={BUSINESS_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-rose-700"
          >
            <InstagramIcon className="h-3.5 w-3.5" />
            <span>Instagram</span>
          </a>
          <button
            type="button"
            onClick={() => onChangeLang(lang === 'en' ? 'hi' : 'en')}
            className="font-semibold text-slate-700 underline underline-offset-4 hover:text-slate-900"
          >
            {lang === 'en' ? 'हिन्दी में देखें' : 'View in English'}
          </button>
          <span>
            © {new Date().getFullYear()} {operator}
          </span>
        </div>
      </div>
    </footer>
  );
}
