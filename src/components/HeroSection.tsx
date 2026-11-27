import { useState } from 'react';
import { Car, MessageCircle, Phone, ArrowDownRight } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppBookingUrl,
  formatINR,
  PICKUP_LOCATIONS,
  DROP_DESTINATIONS,
} from '../config/taxiData';

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  const khatima = PICKUP_LOCATIONS[0];
  const airport = DROP_DESTINATIONS[0];
  const quickWhatsAppHref = buildWhatsAppBookingUrl({
    pickupName: khatima.name,
    dropLabel: airport.shortLabel,
    vehicleName: 'Swift Dzire or Ertiga',
    tripType: 'one-way',
  });

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500">
                {BUSINESS_CONFIG.baseTown}
                <span className="mx-2 text-slate-300" aria-hidden="true">
                  ·
                </span>
                {BUSINESS_CONFIG.operatingHours}
              </p>

              <h1
                className="mt-4 font-bold tracking-tight text-slate-900 text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
              >
                Direct taxi from Khatima to Delhi &amp; IGI Airport
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Reliable one-way drops and round trips in clean, air-conditioned{' '}
                <strong className="font-semibold text-slate-900">Maruti Suzuki Ertiga</strong> and{' '}
                <strong className="font-semibold text-slate-900">Swift Dzire</strong> cabs. Doorstep
                pickups across Khatima, Banbasa, Tanakpur, Nanakmatta, and Sitarganj.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
                <span>Terminal 1, 2 &amp; 3 Drops</span>
                <span aria-hidden="true">·</span>
                <span>ISBT &amp; Railway Stations</span>
                <span aria-hidden="true">·</span>
                <span>Noida &amp; Gurugram</span>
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
                <span>Book on WhatsApp</span>
              </a>

              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-600 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {BUSINESS_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href="#fare-calculator"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
              >
                <span>Check Nearby Fares</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-64 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-80 lg:h-full lg:min-h-[380px]">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/hero_khatima_highway_1795773841237.jpg"
                  alt="White taxi MPV driving along the expressway from Uttarakhand foothills toward Delhi"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-200 to-amber-50 p-6 text-center">
                  <Car className="h-12 w-12 text-slate-500" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-slate-800">
                    Khatima to Delhi Expressway Service
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Maruti Ertiga &amp; Swift Dzire Intercity Cabs
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5">
                <p className="text-xs font-medium text-amber-300">
                  {BUSINESS_CONFIG.highwayCorridor}
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Non-stop highway service between Udham Singh Nagar and Delhi NCR
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 md:grid-cols-4 md:gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500">Swift Dzire (4+1)</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {formatINR(khatima.fares.delhiCity.dzire)}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">Khatima to Delhi City</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Maruti Ertiga (6+1)</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {formatINR(khatima.fares.delhiCity.ertiga)}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">Khatima to Delhi City</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">IGI Airport Drop</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              T1 · T2 · T3
            </p>
            <p className="mt-0.5 text-xs text-slate-600">All terminal arrivals &amp; departures</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Average Transit</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              6.5 – 7 hrs
            </p>
            <p className="mt-0.5 text-xs text-slate-600">~325 km direct expressway run</p>
          </div>
        </div>
      </div>
    </section>
  );
}
