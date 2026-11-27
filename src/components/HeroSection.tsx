import { useState } from 'react';
import { Car, MessageCircle, Phone, ArrowDownRight, Languages } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppBookingUrl,
  formatINR,
  PICKUP_LOCATIONS,
  type Lang,
} from '../config/taxiData';
import { TRANSLATIONS } from '../config/i18n';

interface HeroSectionProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function HeroSection({ lang, onChangeLang }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const t = TRANSLATIONS[lang].hero;
  const pickups = TRANSLATIONS[lang].pickups;
  const drops = TRANSLATIONS[lang].drops;
  const khatima = PICKUP_LOCATIONS[0];

  const baseTown = lang === 'hi' ? BUSINESS_CONFIG.baseTownHi : BUSINESS_CONFIG.baseTown;
  const operatingHours =
    lang === 'hi' ? BUSINESS_CONFIG.operatingHoursHi : BUSINESS_CONFIG.operatingHours;
  const highwayCorridor =
    lang === 'hi' ? BUSINESS_CONFIG.highwayCorridorHi : BUSINESS_CONFIG.highwayCorridor;

  const quickWhatsAppHref = buildWhatsAppBookingUrl({
    pickupName: pickups.khatima.name,
    dropLabel: drops.igiAirport.shortLabel,
    vehicleName:
      lang === 'hi' ? 'स्विफ्ट डिज़ायर या मारुति अर्टिगा' : 'Swift Dzire or Ertiga',
    tripType: 'one-way',
    lang,
  });

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-medium tracking-wide text-slate-500">
                  {baseTown}
                  <span className="mx-2 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  {operatingHours}
                </p>

                <div
                  role="group"
                  aria-label="Language switcher"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-0.5"
                >
                  <Languages className="ml-2 h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => onChangeLang('en')}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                      lang === 'en'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLang('hi')}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                      lang === 'hi'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    हिन्दी
                  </button>
                </div>
              </div>

              <h1
                className="mt-5 font-bold tracking-tight text-slate-900 text-balance"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.35rem)', lineHeight: 1.12 }}
              >
                {t.headline}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {t.descriptionPrefix}
                <strong className="font-semibold text-slate-900">{t.carErtiga}</strong>
                {t.andText}
                <strong className="font-semibold text-slate-900">{t.carDzire}</strong>
                {t.descriptionSuffix}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
                <span>{t.tagAirport}</span>
                <span aria-hidden="true">·</span>
                <span>{t.tagStations}</span>
                <span aria-hidden="true">·</span>
                <span>{t.tagNcr}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={quickWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.bookWhatsapp}</span>
              </a>

              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-600 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>
                  {t.callLabel} {BUSINESS_CONFIG.phoneDisplay}
                </span>
              </a>

              <a
                href="#fare-calculator"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
              >
                <span>{t.checkFares}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-64 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-80 lg:h-full lg:min-h-[380px]">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/hero_khatima_highway_1795773841237.jpg"
                  alt={t.imgAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-200 to-amber-50 p-6 text-center">
                  <Car className="h-12 w-12 text-slate-500" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-slate-800">{t.fallbackTitle}</p>
                  <p className="mt-1 text-xs text-slate-600">{t.fallbackSubtitle}</p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5">
                <p className="text-xs font-medium text-amber-300">{highwayCorridor}</p>
                <p className="mt-1 text-sm font-medium text-white">{t.overlayCaption}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 md:grid-cols-4 md:gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500">{t.statDzireLabel}</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {formatINR(khatima.fares.delhiCity.dzire)}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">{t.statRouteSub}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">{t.statErtigaLabel}</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {formatINR(khatima.fares.delhiCity.ertiga)}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">{t.statRouteSub}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">{t.statAirportLabel}</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              T1 · T2 · T3
            </p>
            <p className="mt-0.5 text-xs text-slate-600">{t.statAirportSub}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">{t.statTransitLabel}</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {t.statTransitValue}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">{t.statTransitSub}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
