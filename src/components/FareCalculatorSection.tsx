import { Mail, MapPin, MessageCircle, Phone, ArrowRight } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  DROP_DESTINATIONS,
  PICKUP_LOCATIONS,
  VEHICLES,
  buildWhatsAppBookingUrl,
  formatINR,
  type DropDestination,
  type TripType,
  type VehicleId,
} from '../config/taxiData';

interface FareCalculatorSectionProps {
  selectedPickupId: string;
  onChangePickupId: (id: string) => void;
  selectedDropId: DropDestination['id'];
  onChangeDropId: (id: DropDestination['id']) => void;
  selectedVehicle: VehicleId;
  onChangeVehicle: (vehicle: VehicleId) => void;
  tripType: TripType;
  onChangeTripType: (trip: TripType) => void;
  onPrefillInquiry: () => void;
}

export function FareCalculatorSection({
  selectedPickupId,
  onChangePickupId,
  selectedDropId,
  onChangeDropId,
  selectedVehicle,
  onChangeVehicle,
  tripType,
  onChangeTripType,
  onPrefillInquiry,
}: FareCalculatorSectionProps) {
  const pickup =
    PICKUP_LOCATIONS.find((loc) => loc.id === selectedPickupId) ?? PICKUP_LOCATIONS[0];
  const drop =
    DROP_DESTINATIONS.find((dest) => dest.id === selectedDropId) ?? DROP_DESTINATIONS[0];
  const vehicle = VEHICLES[selectedVehicle];

  const oneWayFare = pickup.fares[drop.id][selectedVehicle];
  const approxDistanceKm = Math.max(240, pickup.distanceToDelhiKm + drop.distanceOffsetKm);
  const roundTripMinDistance = approxDistanceKm * 2;
  const roundTripBaseEstimate = roundTripMinDistance * vehicle.roundTripPerKm;

  const activeQuoteFare = tripType === 'one-way' ? oneWayFare : roundTripBaseEstimate;

  const whatsappUrl = buildWhatsAppBookingUrl({
    pickupName: pickup.name,
    dropLabel: drop.label,
    vehicleName: vehicle.name,
    tripType,
    estimatedFare: activeQuoteFare,
  });

  return (
    <section id="fare-calculator" className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Check fares for Khatima &amp; nearby towns to Delhi
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Select your pickup town, Delhi or IGI Airport drop point, and car to view transparent
            pricing before booking.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls Panel */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="calc-pickup"
                  className="block text-sm font-medium text-slate-800"
                >
                  Pickup Location (Uttarakhand / Terai)
                </label>
                <select
                  id="calc-pickup"
                  value={selectedPickupId}
                  onChange={(e) => onChangePickupId(e.target.value)}
                  className="mt-2 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                >
                  {PICKUP_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} ({loc.districtTag.split('·')[0].trim()})
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-slate-500">{pickup.pickupNote}</p>
              </div>

              <div>
                <label
                  htmlFor="calc-drop"
                  className="block text-sm font-medium text-slate-800"
                >
                  Drop Destination (Delhi NCR)
                </label>
                <select
                  id="calc-drop"
                  value={selectedDropId}
                  onChange={(e) => onChangeDropId(e.target.value as DropDestination['id'])}
                  className="mt-2 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                >
                  {DROP_DESTINATIONS.map((dest) => (
                    <option key={dest.id} value={dest.id}>
                      {dest.label}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-slate-500">{drop.landmarks}</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <span className="block text-sm font-medium text-slate-800">Trip Type</span>
                <div
                  role="group"
                  aria-label="Trip type selector"
                  className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1"
                >
                  <button
                    type="button"
                    onClick={() => onChangeTripType('one-way')}
                    className={`min-h-10 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                      tripType === 'one-way'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    One-Way Drop
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeTripType('round-trip')}
                    className={`min-h-10 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                      tripType === 'round-trip'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Round Trip
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-slate-800">Select Car</span>
                <div
                  role="group"
                  aria-label="Vehicle selector"
                  className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1"
                >
                  <button
                    type="button"
                    onClick={() => onChangeVehicle('dzire')}
                    className={`min-h-10 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                      selectedVehicle === 'dzire'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Swift Dzire (4+1)
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeVehicle('ertiga')}
                    className={`min-h-10 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                      selectedVehicle === 'ertiga'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Maruti Ertiga (6+1)
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5 text-xs leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-800">Fare transparency:</strong> Base
              cab fare includes fuel and driver allowance. Highway FASTag tolls, UP/Delhi MCD entry
              tax, and airport parking (if pickup/waiting inside parking) are paid directly as per
              actual receipts.
            </div>
          </div>

          {/* Live Fare Summary Card */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-900 p-6 text-white lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>
                    {pickup.name} to {drop.shortLabel}
                  </span>
                </span>
                <span className="font-mono tabular-nums">
                  {tripType === 'one-way'
                    ? `~${approxDistanceKm} km`
                    : `~${roundTripMinDistance} km`}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-slate-300">
                  {vehicle.name} · {vehicle.category}
                </p>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="font-mono text-4xl font-bold tracking-tight text-white tabular-nums">
                    {formatINR(activeQuoteFare)}
                  </span>
                  <span className="text-xs text-slate-300">
                    {tripType === 'one-way'
                      ? 'estimated base fare'
                      : `at ₹${vehicle.roundTripPerKm}/km (return)`}
                  </span>
                </div>
              </div>

              <dl className="mt-6 space-y-2.5 border-t border-slate-800 pt-4 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-slate-300">Estimated drive time</dt>
                  <dd className="font-mono font-medium text-white tabular-nums">
                    {pickup.estimatedHours}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-300">Seating &amp; luggage</dt>
                  <dd className="text-right font-medium text-white">{vehicle.seats}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-300">
                    {tripType === 'one-way' ? 'Toll & MCD tax' : 'Driver allowance'}
                  </dt>
                  <dd className="text-right font-medium text-amber-300">
                    {tripType === 'one-way'
                      ? 'At actual FASTag / receipt'
                      : '₹300/day · 250 km/day min'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book This Ride on WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-amber-600 px-3 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Direct</span>
                </a>
                <button
                  type="button"
                  onClick={onPrefillInquiry}
                  className="flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2.5 text-sm font-semibold text-slate-100 whitespace-nowrap transition-colors duration-150 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Query</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full Route Fares Table for Nearby Locations */}
        <div id="route-fares" className="mt-14">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Nearby Pickup Fares to Delhi &amp; IGI Airport
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Click any town row to load its route into the calculator or book directly.
              </p>
            </div>
            <p className="text-xs font-medium text-slate-500">
              One-way base fares · AC included · Tolls at actuals
            </p>
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3.5">Pickup Town</th>
                  <th className="px-4 py-3.5">Distance / Time</th>
                  <th className="px-4 py-3.5 text-right">Dzire → Delhi</th>
                  <th className="px-4 py-3.5 text-right">Dzire → IGI Airport</th>
                  <th className="px-4 py-3.5 text-right">Ertiga → Delhi</th>
                  <th className="px-4 py-3.5 text-right">Ertiga → IGI Airport</th>
                  <th className="px-5 py-3.5 text-right">Select</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PICKUP_LOCATIONS.map((loc) => {
                  const isActive = loc.id === selectedPickupId;
                  return (
                    <tr
                      key={loc.id}
                      onClick={() => onChangePickupId(loc.id)}
                      className={`cursor-pointer transition-colors duration-150 ${
                        isActive ? 'bg-amber-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="px-5 py-4">
                        <div className="font-semibold text-slate-900">{loc.name}</div>
                        <div className="mt-0.5 text-xs text-slate-500">{loc.districtTag}</div>
                      </td>
                      <td className="px-4 py-4 font-mono text-xs text-slate-600 tabular-nums">
                        <div>{loc.distanceToDelhiKm}–{loc.distanceToAirportKm} km</div>
                        <div className="mt-0.5 text-slate-500">{loc.estimatedHours}</div>
                      </td>
                      <td className="px-4 py-4 text-right font-mono font-semibold text-slate-900 tabular-nums">
                        {formatINR(loc.fares.delhiCity.dzire)}
                      </td>
                      <td className="px-4 py-4 text-right font-mono font-semibold text-slate-900 tabular-nums">
                        {formatINR(loc.fares.igiAirport.dzire)}
                      </td>
                      <td className="px-4 py-4 text-right font-mono font-semibold text-slate-900 tabular-nums">
                        {formatINR(loc.fares.delhiCity.ertiga)}
                      </td>
                      <td className="px-4 py-4 text-right font-mono font-semibold text-slate-900 tabular-nums">
                        {formatINR(loc.fares.igiAirport.ertiga)}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onChangePickupId(loc.id);
                            onPrefillInquiry();
                          }}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap hover:border-amber-600 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                        >
                          <span>Inquire</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
