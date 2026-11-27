import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppBookingUrl, type Lang } from '../config/taxiData';
import { TRANSLATIONS } from '../config/i18n';

interface MobileStickyBarProps {
  lang: Lang;
}

export function MobileStickyBar({ lang }: MobileStickyBarProps) {
  const t = TRANSLATIONS[lang].mobileBar;
  const pickups = TRANSLATIONS[lang].pickups;
  const drops = TRANSLATIONS[lang].drops;

  const quickWhatsAppUrl = buildWhatsAppBookingUrl({
    pickupName: pickups.khatima.name,
    dropLabel: drops.igiAirport.shortLabel,
    vehicleName:
      lang === 'hi' ? 'स्विफ्ट डिज़ायर या मारुति अर्टिगा' : 'Swift Dzire or Ertiga',
    tripType: 'one-way',
    lang,
  });

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2 backdrop-blur-sm md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={BUSINESS_CONFIG.phoneHref}
          className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-600 px-3 py-2.5 text-sm font-semibold text-white whitespace-nowrap active:bg-amber-700"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>{t.callNow}</span>
        </a>
        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-3 py-2.5 text-sm font-semibold text-white whitespace-nowrap active:bg-emerald-800"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{t.whatsapp}</span>
        </a>
      </div>
    </div>
  );
}
