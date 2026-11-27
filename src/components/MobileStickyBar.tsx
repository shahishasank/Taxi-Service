import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppBookingUrl } from '../config/taxiData';

export function MobileStickyBar() {
  const quickWhatsAppUrl = buildWhatsAppBookingUrl({
    pickupName: 'Khatima / Nearby Town',
    dropLabel: 'Delhi / IGI Airport',
    vehicleName: 'Swift Dzire or Ertiga',
    tripType: 'one-way',
  });

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2 backdrop-blur-sm md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={BUSINESS_CONFIG.phoneHref}
          className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-600 px-3 py-2.5 text-sm font-semibold text-white whitespace-nowrap active:bg-amber-700"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-3 py-2.5 text-sm font-semibold text-white whitespace-nowrap active:bg-emerald-800"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
