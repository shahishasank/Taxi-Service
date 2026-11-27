import { useState } from 'react';
import { Car, Check, MessageCircle } from 'lucide-react';
import {
  VEHICLES,
  buildWhatsAppBookingUrl,
  type Lang,
  type VehicleId,
  type VehicleSpec,
} from '../config/taxiData';
import { TRANSLATIONS } from '../config/i18n';

interface FleetSectionProps {
  lang: Lang;
  onSelectVehicleForInquiry: (vehicleId: VehicleId) => void;
}

function VehicleCard({
  lang,
  vehicle,
  onSelectVehicleForInquiry,
}: {
  lang: Lang;
  vehicle: VehicleSpec;
  onSelectVehicleForInquiry: (vehicleId: VehicleId) => void;
}) {
  const [imgError, setImgError] = useState(false);

  const t = TRANSLATIONS[lang].fleet;
  const vT = t.vehicles[vehicle.id];
  const pickups = TRANSLATIONS[lang].pickups;
  const drops = TRANSLATIONS[lang].drops;

  const whatsappHref = buildWhatsAppBookingUrl({
    pickupName: pickups.khatima.name,
    dropLabel: drops.igiAirport.shortLabel,
    vehicleName: vT.name,
    tripType: 'one-way',
    lang,
  });

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        {!imgError ? (
          <img
            src={vehicle.imageUrl}
            alt={vT.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center">
            <Car className="h-12 w-12 text-slate-500" aria-hidden="true" />
            <p className="mt-3 text-base font-semibold text-slate-900">{vT.name}</p>
            <p className="mt-1 text-xs text-slate-600">{vT.category}</p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {vT.category}
            <span className="mx-2 text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-slate-700 tabular-nums">
              ₹{vehicle.roundTripPerKm}
              {t.roundTripSuffix}
            </span>
          </p>

          <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {vT.name}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-600">{vT.idealFor}</p>

          <dl className="mt-5 grid grid-cols-1 gap-2.5 border-y border-slate-200 py-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-slate-500">{t.seatingLabel}</dt>
              <dd className="mt-0.5 font-semibold text-slate-900">{vT.seats}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">{t.luggageLabel}</dt>
              <dd className="mt-0.5 font-semibold text-slate-900">{vT.luggage}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-slate-500">{t.acLabel}</dt>
              <dd className="mt-0.5 font-semibold text-slate-900">{vT.acType}</dd>
            </div>
          </dl>

          <ul className="mt-5 space-y-2 text-sm text-slate-700">
            {vT.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 pt-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>
              {t.bookPrefix} {vT.shortName}
            </span>
          </a>

          <button
            type="button"
            onClick={() => onSelectVehicleForInquiry(vehicle.id)}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 whitespace-nowrap transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
          >
            {t.emailQueryBtn}
          </button>
        </div>
      </div>
    </article>
  );
}

export function FleetSection({ lang, onSelectVehicleForInquiry }: FleetSectionProps) {
  const t = TRANSLATIONS[lang].fleet;

  return (
    <section id="fleet" className="border-y border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              {t.heading}
            </h2>
            <p className="mt-2.5 text-base text-slate-600">{t.subheading}</p>
          </div>
          <p className="text-sm font-medium text-slate-600">{t.permitNote}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <VehicleCard
            lang={lang}
            vehicle={VEHICLES.ertiga}
            onSelectVehicleForInquiry={onSelectVehicleForInquiry}
          />
          <VehicleCard
            lang={lang}
            vehicle={VEHICLES.dzire}
            onSelectVehicleForInquiry={onSelectVehicleForInquiry}
          />
        </div>
      </div>
    </section>
  );
}
