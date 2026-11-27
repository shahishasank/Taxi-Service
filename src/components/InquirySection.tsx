import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  DROP_DESTINATIONS,
  PICKUP_LOCATIONS,
  VEHICLES,
  buildMailtoInquiryUrl,
  buildWhatsAppBookingUrl,
  type DropDestination,
  type TripType,
  type VehicleId,
} from '../config/taxiData';

interface InquirySectionProps {
  selectedPickupId: string;
  onChangePickupId: (id: string) => void;
  selectedDropId: DropDestination['id'];
  onChangeDropId: (id: DropDestination['id']) => void;
  selectedVehicle: VehicleId;
  onChangeVehicle: (vehicle: VehicleId) => void;
  tripType: TripType;
  onChangeTripType: (trip: TripType) => void;
}

export function InquirySection({
  selectedPickupId,
  onChangePickupId,
  selectedDropId,
  onChangeDropId,
  selectedVehicle,
  onChangeVehicle,
  tripType,
  onChangeTripType,
}: InquirySectionProps) {
  const [passengerName, setPassengerName] = useState('');
  const [phone, setPhone] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    mailtoHref: string;
    whatsappHref: string;
    plainText: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedQuery, setCopiedQuery] = useState(false);

  const pickup =
    PICKUP_LOCATIONS.find((loc) => loc.id === selectedPickupId) ?? PICKUP_LOCATIONS[0];
  const drop =
    DROP_DESTINATIONS.find((dest) => dest.id === selectedDropId) ?? DROP_DESTINATIONS[0];
  const vehicle = VEHICLES[selectedVehicle];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked by browser context
    }
  };

  const handleCopyQuery = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.plainText);
      setCopiedQuery(true);
      setTimeout(() => setCopiedQuery(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked by browser context
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: { name?: string; phone?: string } = {};
    const trimmedName = passengerName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const mailto = buildMailtoInquiryUrl({
      passengerName: trimmedName,
      phone: phone.trim(),
      pickupName: pickup.name,
      dropLabel: drop.label,
      vehicleName: vehicle.name,
      tripType,
      travelDate,
      notes: notes.trim(),
    });

    const estimatedFare =
      tripType === 'one-way'
        ? pickup.fares[drop.id][selectedVehicle]
        : (pickup.distanceToDelhiKm + drop.distanceOffsetKm) * 2 * vehicle.roundTripPerKm;

    const whatsappHref = buildWhatsAppBookingUrl({
      pickupName: pickup.name,
      dropLabel: drop.label,
      vehicleName: vehicle.name,
      tripType,
      estimatedFare,
      travelDate,
      passengerName: trimmedName,
      notes: notes.trim(),
    });

    setSubmittedPayload({
      mailtoHref: mailto.href,
      whatsappHref,
      plainText: mailto.body,
    });

    // Open user's email app directly with the pre-filled query
    window.location.href = mailto.href;
  };

  return (
    <section id="inquiry" className="border-t border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Call, WhatsApp, Email */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                Send an email query or book instantly
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Need an early morning pickup for an international flight or custom multi-day trip?
                Call directly, message on WhatsApp, or email your trip details.
              </p>

              <div className="mt-7 space-y-4">
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors duration-150 hover:border-amber-600 hover:bg-amber-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600 text-white">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Direct Call (24/7)</p>
                      <p className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                        {BUSINESS_CONFIG.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-amber-700 whitespace-nowrap">
                    Call Now
                  </span>
                </a>

                <a
                  href={buildWhatsAppBookingUrl({
                    pickupName: pickup.name,
                    dropLabel: drop.label,
                    vehicleName: vehicle.name,
                    tripType,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors duration-150 hover:border-emerald-700 hover:bg-emerald-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-700 text-white">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-500">WhatsApp Instant Booking</p>
                      <p className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                        {BUSINESS_CONFIG.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 whitespace-nowrap">
                    Chat Now
                  </span>
                </a>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">Email Inquiries</p>
                      <a
                        href={`mailto:${BUSINESS_CONFIG.email}`}
                        className="block truncate text-sm font-semibold text-slate-900 hover:underline"
                      >
                        {BUSINESS_CONFIG.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="ml-2 inline-flex min-h-9 shrink-0 items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-slate-500">
              {BUSINESS_CONFIG.operatorName} · {BUSINESS_CONFIG.baseTown}
            </p>
          </div>

          {/* Right Column: Email Query Form */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-7">
            {submittedPayload ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-700 text-white">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Your email inquiry is ready to send
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      We opened your default email app with your trip details pre-filled for{' '}
                      <span className="font-medium text-slate-900">{BUSINESS_CONFIG.email}</span>.
                      If your mail app did not open, send via WhatsApp or copy the details below.
                    </p>
                  </div>
                </div>

                <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-4 font-mono text-xs leading-relaxed text-slate-700 whitespace-pre-wrap">
                  {submittedPayload.plainText}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={submittedPayload.mailtoHref}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>

                  <a
                    href={submittedPayload.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send on WhatsApp Instead</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyQuery}
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 whitespace-nowrap hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                  >
                    {copiedQuery ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        <span>Copied Details</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Query</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedPayload(null)}
                    className="ml-auto text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-slate-900"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                  <h3 className="text-lg font-bold text-slate-900">Email Taxi Query Form</h3>
                  <span className="text-xs font-medium text-slate-500">
                    Fast reply on call or email
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="query-name"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Your Name <span className="text-amber-700">*</span>
                    </label>
                    <input
                      id="query-name"
                      type="text"
                      required
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                      placeholder="e.g. Amit Bisht"
                      className="mt-1.5 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="query-phone"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Mobile / WhatsApp Number <span className="text-amber-700">*</span>
                    </label>
                    <input
                      id="query-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 98370 12345"
                      className="mt-1.5 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="query-pickup"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Pickup Town
                    </label>
                    <select
                      id="query-pickup"
                      value={selectedPickupId}
                      onChange={(e) => onChangePickupId(e.target.value)}
                      className="mt-1.5 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                    >
                      {PICKUP_LOCATIONS.map((loc) => (
                        <option key={loc.id} value={loc.id}>
                          {loc.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="query-drop"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Drop Destination
                    </label>
                    <select
                      id="query-drop"
                      value={selectedDropId}
                      onChange={(e) => onChangeDropId(e.target.value as DropDestination['id'])}
                      className="mt-1.5 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                    >
                      {DROP_DESTINATIONS.map((dest) => (
                        <option key={dest.id} value={dest.id}>
                          {dest.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="query-car"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Car Preference
                    </label>
                    <select
                      id="query-car"
                      value={selectedVehicle}
                      onChange={(e) => onChangeVehicle(e.target.value as VehicleId)}
                      className="mt-1.5 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                    >
                      <option value="dzire">Swift Dzire (4+1)</option>
                      <option value="ertiga">Maruti Ertiga (6+1)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="query-trip"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Trip Type
                    </label>
                    <select
                      id="query-trip"
                      value={tripType}
                      onChange={(e) => onChangeTripType(e.target.value as TripType)}
                      className="mt-1.5 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                    >
                      <option value="one-way">One-Way Drop</option>
                      <option value="round-trip">Round Trip</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="query-date"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Travel Date
                    </label>
                    <input
                      id="query-date"
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="mt-1.5 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="query-notes"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Pickup Address, Flight Time or Luggage Notes
                  </label>
                  <textarea
                    id="query-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Pickup from Khatima Railway Station at 4:00 AM for IGI Terminal 3 flight at 12:30 PM. 3 suitcases."
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Query on Email</span>
                  </button>

                  <p className="text-xs text-slate-500">
                    Opens your email app with pre-filled booking details.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
