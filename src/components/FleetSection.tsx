import { useState } from 'react';
import { Car, Check, MessageCircle } from 'lucide-react';
import {
  VEHICLES,
  buildWhatsAppBookingUrl,
  type VehicleId,
  type VehicleSpec,
} from '../config/taxiData';

interface FleetSectionProps {
  onSelectVehicleForInquiry: (vehicleId: VehicleId) => void;
}

function VehicleCard({
  vehicle,
  onSelectVehicleForInquiry,
}: {
  vehicle: VehicleSpec;
  onSelectVehicleForInquiry: (vehicleId: VehicleId) => void;
}) {
  const [imgError, setImgError] = useState(false);

  const whatsappHref = buildWhatsAppBookingUrl({
    pickupName: 'Khatima / Nearby Town',
    dropLabel: 'Delhi / IGI Airport',
    vehicleName: vehicle.name,
    tripType: 'one-way',
  });

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        {!imgError ? (
          <img
            src={vehicle.imageUrl}
            alt={vehicle.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center">
            <Car className="h-12 w-12 text-slate-500" aria-hidden="true" />
            <p className="mt-3 text-base font-semibold text-slate-900">{vehicle.name}</p>
            <p className="mt-1 text-xs text-slate-600">{vehicle.category}</p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {vehicle.category}
            <span className="mx-2 text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-slate-700 tabular-nums">
              ₹{vehicle.roundTripPerKm}/km round trip
            </span>
          </p>

          <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {vehicle.name}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-600">{vehicle.idealFor}.</p>

          <dl className="mt-5 grid grid-cols-1 gap-2.5 border-y border-slate-200 py-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-slate-500">Seating Capacity</dt>
              <dd className="mt-0.5 font-semibold text-slate-900">{vehicle.seats}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Luggage Space</dt>
              <dd className="mt-0.5 font-semibold text-slate-900">{vehicle.luggage}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-slate-500">Climate Control</dt>
              <dd className="mt-0.5 font-semibold text-slate-900">{vehicle.acType}</dd>
            </div>
          </dl>

          <ul className="mt-5 space-y-2 text-sm text-slate-700">
            {vehicle.highlights.map((item) => (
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
            <span>Book {vehicle.shortName}</span>
          </a>

          <button
            type="button"
            onClick={() => onSelectVehicleForInquiry(vehicle.id)}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 whitespace-nowrap transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
          >
            Send Email Query
          </button>
        </div>
      </div>
    </article>
  );
}

export function FleetSection({ onSelectVehicleForInquiry }: FleetSectionProps) {
  return (
    <section id="fleet" className="border-y border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              Well-maintained Maruti Ertiga &amp; Swift Dzire fleet
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Choose between our 4-seater Swift Dzire sedan for quick city runs or our 6-seater
              Maruti Ertiga MUV for family airport trips.
            </p>
          </div>
          <p className="text-sm font-medium text-slate-600">
            Commercial UK-06 permit · Clean AC interiors
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <VehicleCard
            vehicle={VEHICLES.ertiga}
            onSelectVehicleForInquiry={onSelectVehicleForInquiry}
          />
          <VehicleCard
            vehicle={VEHICLES.dzire}
            onSelectVehicleForInquiry={onSelectVehicleForInquiry}
          />
        </div>
      </div>
    </section>
  );
}
