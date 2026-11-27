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
  type Lang,
  type TripType,
  type VehicleId,
} from '../config/taxiData';
import { TRANSLATIONS } from '../config/i18n';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

interface InquirySectionProps {
  lang: Lang;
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
  lang,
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

  const t = TRANSLATIONS[lang].inquiry;
  const tPickups = TRANSLATIONS[lang].pickups;
  const tDrops = TRANSLATIONS[lang].drops;
  const tVehicles = TRANSLATIONS[lang].fleet.vehicles;
  const tCalc = TRANSLATIONS[lang].calculator;

  const pickup =
    PICKUP_LOCATIONS.find((loc) => loc.id === selectedPickupId) ?? PICKUP_LOCATIONS[0];
  const drop =
    DROP_DESTINATIONS.find((dest) => dest.id === selectedDropId) ?? DROP_DESTINATIONS[0];
  const vehicle = VEHICLES[selectedVehicle];

  const pickupLocalized = tPickups[pickup.id];
  const dropLocalized = tDrops[drop.id];
  const vehicleLocalized = tVehicles[selectedVehicle];

  const operatorName =
    lang === 'hi' ? BUSINESS_CONFIG.operatorNameHi : BUSINESS_CONFIG.operatorName;
  const baseTown = lang === 'hi' ? BUSINESS_CONFIG.baseTownHi : BUSINESS_CONFIG.baseTown;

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
      nextErrors.name = t.nameError;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = t.phoneError;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const mailto = buildMailtoInquiryUrl({
      passengerName: trimmedName,
      phone: phone.trim(),
      pickupName: pickupLocalized.name,
      dropLabel: dropLocalized.label,
      vehicleName: vehicleLocalized.name,
      tripType,
      travelDate,
      notes: notes.trim(),
      lang,
    });

    const estimatedFare =
      tripType === 'one-way'
        ? pickup.fares[drop.id][selectedVehicle]
        : (pickup.distanceToDelhiKm + drop.distanceOffsetKm) * 2 * vehicle.roundTripPerKm;

    const whatsappHref = buildWhatsAppBookingUrl({
      pickupName: pickupLocalized.name,
      dropLabel: dropLocalized.label,
      vehicleName: vehicleLocalized.name,
      tripType,
      estimatedFare,
      travelDate,
      passengerName: trimmedName,
      notes: notes.trim(),
      lang,
    });

    setSubmittedPayload({
      mailtoHref: mailto.href,
      whatsappHref,
      plainText: mailto.body,
    });

    window.location.href = mailto.href;
  };

  return (
    <section id="inquiry" className="border-t border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                {t.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{t.subheading}</p>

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
                      <p className="text-xs font-medium text-slate-500">{t.directCallLabel}</p>
                      <p className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                        {BUSINESS_CONFIG.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-amber-700 whitespace-nowrap">
                    {t.callNow}
                  </span>
                </a>

                <a
                  href={buildWhatsAppBookingUrl({
                    pickupName: pickupLocalized.name,
                    dropLabel: dropLocalized.label,
                    vehicleName: vehicleLocalized.name,
                    tripType,
                    lang,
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
                      <p className="text-xs font-medium text-slate-500">{t.whatsappLabel}</p>
                      <p className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                        {BUSINESS_CONFIG.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 whitespace-nowrap">
                    {t.chatNow}
                  </span>
                </a>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">{t.emailLabel}</p>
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
                        <span>{t.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.copy}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Facebook & Instagram Links */}
                <div className="pt-1">
                  <p className="text-xs font-medium text-slate-500">{t.socialHeading}</p>
                  <div className="mt-2.5 grid grid-cols-2 gap-3">
                    <a
                      href={BUSINESS_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 whitespace-nowrap transition-colors duration-150 hover:border-blue-600 hover:bg-blue-50/40 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <FacebookIcon className="h-4 w-4 text-blue-600" />
                      <span>{t.facebookLabel}</span>
                    </a>
                    <a
                      href={BUSINESS_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 whitespace-nowrap transition-colors duration-150 hover:border-rose-600 hover:bg-rose-50/40 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600"
                    >
                      <InstagramIcon className="h-4 w-4 text-rose-600" />
                      <span>{t.instagramLabel}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-slate-500">
              {operatorName} · {baseTown}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-7">
            {submittedPayload ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-700 text-white">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{t.readyTitle}</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {t.readyDescPrefix}
                      <span className="font-medium text-slate-900">{BUSINESS_CONFIG.email}</span>
                      {t.readyDescSuffix}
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
                    <span>{t.openEmailBtn}</span>
                  </a>

                  <a
                    href={submittedPayload.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.sendWhatsappBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyQuery}
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 whitespace-nowrap hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                  >
                    {copiedQuery ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        <span>{t.copiedDetailsBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>{t.copyQueryBtn}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedPayload(null)}
                    className="ml-auto text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-slate-900"
                  >
                    {t.editBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                  <h3 className="text-lg font-bold text-slate-900">{t.formTitle}</h3>
                  <span className="text-xs font-medium text-slate-500">{t.formReplyNote}</span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="query-name"
                      className="block text-sm font-medium text-slate-800"
                    >
                      {t.nameLabel} <span className="text-amber-700">*</span>
                    </label>
                    <input
                      id="query-name"
                      type="text"
                      required
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                      placeholder={t.namePlaceholder}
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
                      {t.phoneLabel} <span className="text-amber-700">*</span>
                    </label>
                    <input
                      id="query-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.phonePlaceholder}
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
                      {t.pickupLabel}
                    </label>
                    <select
                      id="query-pickup"
                      value={selectedPickupId}
                      onChange={(e) => onChangePickupId(e.target.value)}
                      className="mt-1.5 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                    >
                      {PICKUP_LOCATIONS.map((loc) => (
                        <option key={loc.id} value={loc.id}>
                          {tPickups[loc.id].name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="query-drop"
                      className="block text-sm font-medium text-slate-800"
                    >
                      {t.dropLabel}
                    </label>
                    <select
                      id="query-drop"
                      value={selectedDropId}
                      onChange={(e) => onChangeDropId(e.target.value as DropDestination['id'])}
                      className="mt-1.5 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                    >
                      {DROP_DESTINATIONS.map((dest) => (
                        <option key={dest.id} value={dest.id}>
                          {tDrops[dest.id].label}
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
                      {t.carLabel}
                    </label>
                    <select
                      id="query-car"
                      value={selectedVehicle}
                      onChange={(e) => onChangeVehicle(e.target.value as VehicleId)}
                      className="mt-1.5 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                    >
                      <option value="dzire">{tCalc.dzireTab}</option>
                      <option value="ertiga">{tCalc.ertigaTab}</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="query-trip"
                      className="block text-sm font-medium text-slate-800"
                    >
                      {t.tripLabel}
                    </label>
                    <select
                      id="query-trip"
                      value={tripType}
                      onChange={(e) => onChangeTripType(e.target.value as TripType)}
                      className="mt-1.5 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                    >
                      <option value="one-way">{tCalc.oneWay}</option>
                      <option value="round-trip">{tCalc.roundTrip}</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="query-date"
                      className="block text-sm font-medium text-slate-800"
                    >
                      {t.dateLabel}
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
                    {t.notesLabel}
                  </label>
                  <textarea
                    id="query-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.notesPlaceholder}
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t.submitBtn}</span>
                  </button>

                  <p className="text-xs text-slate-500">{t.submitHint}</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
