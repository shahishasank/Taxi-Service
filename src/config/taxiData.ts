export type VehicleId = 'dzire' | 'ertiga';
export type TripType = 'one-way' | 'round-trip';
export type Lang = 'en' | 'hi';

export interface BusinessConfig {
  brandName: string;
  brandNameHi: string;
  operatorName: string;
  operatorNameHi: string;
  baseTown: string;
  baseTownHi: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
  email: string;
  facebookUrl: string;
  instagramUrl: string;
  highwayCorridor: string;
  highwayCorridorHi: string;
  operatingHours: string;
  operatingHoursHi: string;
}

/**
 * Update these details with your friend's real phone number, WhatsApp, email,
 * Facebook, and Instagram links before deploying to Vercel.
 */
export const BUSINESS_CONFIG: BusinessConfig = {
  brandName: 'Khatima–Delhi Cabs',
  brandNameHi: 'खटीमा–दिल्ली कैब्स',
  operatorName: 'Khatima Highway Taxi Service',
  operatorNameHi: 'खटीमा हाईवे टैक्सी सर्विस',
  baseTown: 'Khatima, Udham Singh Nagar, Uttarakhand',
  baseTownHi: 'खटीमा, उधम सिंह नगर, उत्तराखंड',
  phoneDisplay: '+91 98374 52180',
  phoneHref: 'tel:+919837452180',
  whatsappDigits: '919837452180',
  email: 'bookings@khatimadelhicabs.in',
  facebookUrl: 'https://www.facebook.com/khatimadelhicabs',
  instagramUrl: 'https://www.instagram.com/khatimadelhicabs',
  highwayCorridor: 'NH-9 via Sitarganj, Rudrapur, Moradabad & Hapur',
  highwayCorridorHi: 'NH-9 (सितारगंज, रुद्रपुर, मुरादाबाद और हापुड़ होते हुए)',
  operatingHours: '24/7 Day & Night Pickups',
  operatingHoursHi: '24/7 दिन और रात पिकअप सेवा',
};

export interface VehicleSpec {
  id: VehicleId;
  name: string;
  shortName: string;
  category: string;
  seats: string;
  luggage: string;
  acType: string;
  idealFor: string;
  oneWayBaseNote: string;
  roundTripPerKm: number;
  imageUrl: string;
  imageAlt: string;
  highlights: string[];
}

export const VEHICLES: Record<VehicleId, VehicleSpec> = {
  dzire: {
    id: 'dzire',
    name: 'Maruti Suzuki Swift Dzire',
    shortName: 'Swift Dzire',
    category: '4+1 Seater Sedan',
    seats: 'Up to 4 Passengers + Driver',
    luggage: '3 Medium Suitcases + 2 Cabin Bags',
    acType: 'Chilled Front & Rear Vent AC',
    idealFor: 'Solo flyers, couples, small families, and business travel',
    oneWayBaseNote: 'Starting ₹4,500 one-way to Delhi',
    roundTripPerKm: 12,
    imageUrl: '/src/assets/images/fleet_swift_dzire_1795773842266.jpg',
    imageAlt: 'White Maruti Suzuki Swift Dzire sedan parked along the highway',
    highlights: [
      'Clean white commercial-permit sedan with verified driver',
      'Comfortable rear legroom for 6–7 hour highway journeys',
      'FASTag enabled for smooth expressway toll crossings',
      'Mobile charging ports and clean seat covers',
    ],
  },
  ertiga: {
    id: 'ertiga',
    name: 'Maruti Suzuki Ertiga',
    shortName: 'Maruti Ertiga',
    category: '6+1 Seater Family MUV',
    seats: 'Up to 6 Passengers + Driver',
    luggage: '5 Suitcases (or Roof Carrier on request)',
    acType: 'Dual-Zone Roof-Mounted Rear AC',
    idealFor: 'Families, group airport drops, and heavy international luggage',
    oneWayBaseNote: 'Starting ₹6,200 one-way to Delhi',
    roundTripPerKm: 16,
    imageUrl: '/src/assets/images/fleet_maruti_ertiga_1795773843368.jpg',
    imageAlt: 'White Maruti Suzuki Ertiga 7-seater MUV parked with Uttarakhand hills in background',
    highlights: [
      'Spacious 3-row seating with fold-flat luggage flexibility',
      'Roof-mounted rear AC keeps all rows cool in peak summer',
      'Extra carrier available for international airport baggage',
      'Smooth highway suspension for comfortable overnight travel',
    ],
  },
};

export interface PickupLocation {
  id: string;
  name: string;
  districtTag: string;
  distanceToDelhiKm: number;
  distanceToAirportKm: number;
  estimatedHours: string;
  pickupNote: string;
  fares: {
    delhiCity: { dzire: number; ertiga: number };
    igiAirport: { dzire: number; ertiga: number };
    noidaGhaziabad: { dzire: number; ertiga: number };
    gurugram: { dzire: number; ertiga: number };
  };
}

export interface DropDestination {
  id: 'igiAirport' | 'delhiCity' | 'noidaGhaziabad' | 'gurugram';
  label: string;
  shortLabel: string;
  landmarks: string;
  distanceOffsetKm: number;
}

export const DROP_DESTINATIONS: DropDestination[] = [
  {
    id: 'igiAirport',
    label: 'Delhi IGI Airport (T1, T2 & T3)',
    shortLabel: 'IGI Airport (T1/T2/T3)',
    landmarks: 'Terminal 1D, Terminal 2, Terminal 3 & Aerocity',
    distanceOffsetKm: 20,
  },
  {
    id: 'delhiCity',
    label: 'Delhi City & Railway Stations',
    shortLabel: 'New Delhi / ISBT',
    landmarks: 'New Delhi Rly Stn, Old Delhi, Anand Vihar ISBT, Kashmiri Gate & Connaught Place',
    distanceOffsetKm: 0,
  },
  {
    id: 'noidaGhaziabad',
    label: 'Noida, Greater Noida & Ghaziabad',
    shortLabel: 'Noida / Ghaziabad',
    landmarks: 'Indirapuram, Vaishali, Noida Sector 18/62 & Pari Chowk',
    distanceOffsetKm: -15,
  },
  {
    id: 'gurugram',
    label: 'Gurugram & South Delhi',
    shortLabel: 'Gurugram / South Delhi',
    landmarks: 'Cyber City, IFFCO Chowk, Saket, Vasant Kunj & AIIMS',
    distanceOffsetKm: 28,
  },
];

export const PICKUP_LOCATIONS: PickupLocation[] = [
  {
    id: 'khatima',
    name: 'Khatima',
    districtTag: 'Main Chowk · Railway Station · Bypass',
    distanceToDelhiKm: 325,
    distanceToAirportKm: 345,
    estimatedHours: '6.5 – 7 hrs',
    pickupNote: 'Doorstep pickup anywhere in Khatima town & nearby villages',
    fares: {
      delhiCity: { dzire: 4500, ertiga: 6200 },
      igiAirport: { dzire: 4800, ertiga: 6500 },
      noidaGhaziabad: { dzire: 4300, ertiga: 6000 },
      gurugram: { dzire: 5000, ertiga: 6800 },
    },
  },
  {
    id: 'chakarpur',
    name: 'Chakarpur',
    districtTag: 'NH-9 Corridor · Khatima–Tanakpur Rd',
    distanceToDelhiKm: 335,
    distanceToAirportKm: 355,
    estimatedHours: '6.5 – 7.5 hrs',
    pickupNote: 'Pickup directly from Chakarpur market or highway stops',
    fares: {
      delhiCity: { dzire: 4700, ertiga: 6400 },
      igiAirport: { dzire: 5000, ertiga: 6700 },
      noidaGhaziabad: { dzire: 4500, ertiga: 6200 },
      gurugram: { dzire: 5200, ertiga: 7000 },
    },
  },
  {
    id: 'banbasa',
    name: 'Banbasa',
    districtTag: 'Nepal Border Checkpost · Canal Bridge',
    distanceToDelhiKm: 342,
    distanceToAirportKm: 362,
    estimatedHours: '7 – 7.5 hrs',
    pickupNote: 'Convenient pickups from Banbasa border gate & railway station',
    fares: {
      delhiCity: { dzire: 4800, ertiga: 6600 },
      igiAirport: { dzire: 5100, ertiga: 6900 },
      noidaGhaziabad: { dzire: 4600, ertiga: 6400 },
      gurugram: { dzire: 5300, ertiga: 7200 },
    },
  },
  {
    id: 'tanakpur',
    name: 'Tanakpur',
    districtTag: 'Purnagiri Road · Bus Stand · Rly Stn',
    distanceToDelhiKm: 352,
    distanceToAirportKm: 372,
    estimatedHours: '7 – 8 hrs',
    pickupNote: 'Early morning & overnight pickups for flights and Purnagiri pilgrims',
    fares: {
      delhiCity: { dzire: 5000, ertiga: 6800 },
      igiAirport: { dzire: 5300, ertiga: 7100 },
      noidaGhaziabad: { dzire: 4800, ertiga: 6600 },
      gurugram: { dzire: 5500, ertiga: 7400 },
    },
  },
  {
    id: 'nanakmatta',
    name: 'Nanakmatta Sahib',
    districtTag: 'Gurudwara Sahib · Dam Road',
    distanceToDelhiKm: 315,
    distanceToAirportKm: 335,
    estimatedHours: '6 – 7 hrs',
    pickupNote: 'Pickup near Gurudwara Sri Nanakmatta Sahib & town area',
    fares: {
      delhiCity: { dzire: 4400, ertiga: 6100 },
      igiAirport: { dzire: 4700, ertiga: 6400 },
      noidaGhaziabad: { dzire: 4200, ertiga: 5900 },
      gurugram: { dzire: 4900, ertiga: 6700 },
    },
  },
  {
    id: 'sitarganj',
    name: 'Sitarganj',
    districtTag: 'SIDCUL Industrial Area · Main Market',
    distanceToDelhiKm: 300,
    distanceToAirportKm: 320,
    estimatedHours: '6 – 6.5 hrs',
    pickupNote: 'Direct corporate & residential pickups across Sitarganj & SIDCUL',
    fares: {
      delhiCity: { dzire: 4300, ertiga: 5900 },
      igiAirport: { dzire: 4600, ertiga: 6200 },
      noidaGhaziabad: { dzire: 4100, ertiga: 5700 },
      gurugram: { dzire: 4800, ertiga: 6500 },
    },
  },
  {
    id: 'majhola',
    name: 'Majhola & Pilibhit Rd',
    districtTag: 'Majhola Town · Amaria · Pilibhit Border',
    distanceToDelhiKm: 338,
    distanceToAirportKm: 358,
    estimatedHours: '7 – 7.5 hrs',
    pickupNote: 'Doorstep pickup along Khatima–Majhola–Pilibhit highway belt',
    fares: {
      delhiCity: { dzire: 4700, ertiga: 6500 },
      igiAirport: { dzire: 5000, ertiga: 6800 },
      noidaGhaziabad: { dzire: 4500, ertiga: 6300 },
      gurugram: { dzire: 5200, ertiga: 7100 },
    },
  },
  {
    id: 'rudrapur',
    name: 'Rudrapur & Kichha',
    districtTag: 'DD Chowk · Indra Chowk · Pantnagar',
    distanceToDelhiKm: 265,
    distanceToAirportKm: 285,
    estimatedHours: '5.5 – 6 hrs',
    pickupNote: 'Expressway pickup from Rudrapur, Kichha & Pantnagar Airport turn',
    fares: {
      delhiCity: { dzire: 3900, ertiga: 5400 },
      igiAirport: { dzire: 4200, ertiga: 5700 },
      noidaGhaziabad: { dzire: 3700, ertiga: 5200 },
      gurugram: { dzire: 4400, ertiga: 6000 },
    },
  },
];

export const SERVICE_PILLARS = [
  {
    number: '01',
    title: 'Doorstep Pickup Across Khatima & Terai',
    description:
      'Whether you are starting from Khatima town, Chakarpur, Banbasa border, Tanakpur, Nanakmatta Sahib, or Sitarganj SIDCUL, the cab arrives directly at your home or hotel.',
  },
  {
    number: '02',
    title: 'On-Time IGI Airport Drops & Pickups',
    description:
      'Departures are planned with realistic buffer time for Hapur–Dasna traffic so you reach Terminal 1, 2, or 3 comfortably before check-in closes.',
  },
  {
    number: '03',
    title: 'Clear Fares with Zero Hidden Surprises',
    description:
      'Base cab fare and driver allowance are agreed upfront before the trip. Highway FASTag tolls, Delhi MCD entry tax, and airport parking are billed strictly at actual receipts.',
  },
  {
    number: '04',
    title: 'Direct Owner-Driver Communication',
    description:
      'No call-center middlemen or sudden app cancellations. Speak directly with the taxi operator on phone or WhatsApp to confirm car number, timing, and luggage needs.',
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppBookingUrl(params: {
  pickupName: string;
  dropLabel: string;
  vehicleName: string;
  tripType: TripType;
  estimatedFare?: number;
  travelDate?: string;
  passengerName?: string;
  notes?: string;
  lang?: Lang;
}): string {
  const isHi = params.lang === 'hi';
  const lines = isHi
    ? [
        `नमस्ते ${BUSINESS_CONFIG.brandNameHi}, मुझे टैक्सी बुक करनी है:`,
        `• पिकअप: ${params.pickupName}`,
        `• ड्रॉप: ${params.dropLabel}`,
        `• गाड़ी: ${params.vehicleName}`,
        `• यात्रा प्रकार: ${params.tripType === 'one-way' ? 'वन-वे ड्रॉप' : 'राउंड ट्रिप'}`,
      ]
    : [
        `Hello ${BUSINESS_CONFIG.brandName}, I want to book a taxi:`,
        `• Pickup: ${params.pickupName}`,
        `• Drop: ${params.dropLabel}`,
        `• Car: ${params.vehicleName}`,
        `• Trip Type: ${params.tripType === 'one-way' ? 'One-Way Drop' : 'Round Trip'}`,
      ];

  if (params.estimatedFare) {
    lines.push(
      isHi
        ? `• अनुमानित किराया: ${formatINR(params.estimatedFare)} (+ टोल/MCD टैक्स अतिरिक्त)`
        : `• Quoted Fare: ${formatINR(params.estimatedFare)} (+ toll/MCD tax at actuals)`
    );
  }
  if (params.travelDate) {
    lines.push(isHi ? `• यात्रा तारीख: ${params.travelDate}` : `• Travel Date: ${params.travelDate}`);
  }
  if (params.passengerName) {
    lines.push(isHi ? `• नाम: ${params.passengerName}` : `• Name: ${params.passengerName}`);
  }
  if (params.notes) {
    lines.push(isHi ? `• अन्य जानकारी: ${params.notes}` : `• Notes: ${params.notes}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BUSINESS_CONFIG.whatsappDigits}?text=${encoded}`;
}

export function buildMailtoInquiryUrl(params: {
  passengerName: string;
  phone: string;
  pickupName: string;
  dropLabel: string;
  vehicleName: string;
  tripType: TripType;
  travelDate: string;
  notes: string;
  lang?: Lang;
}): { href: string; subject: string; body: string } {
  const isHi = params.lang === 'hi';
  const subject = isHi
    ? `टैक्सी बुकिंग पूछताछ: ${params.pickupName} से ${params.dropLabel} (${params.vehicleName})`
    : `Taxi Booking Query: ${params.pickupName} to ${params.dropLabel} (${params.vehicleName})`;

  const body = isHi
    ? [
        `नमस्ते ${BUSINESS_CONFIG.brandNameHi},`,
        '',
        'कृपया निम्नलिखित टैक्सी यात्रा की उपलब्धता और अंतिम किराए की जानकारी दें:',
        '',
        `यात्री का नाम: ${params.passengerName}`,
        `मोबाइल नंबर: ${params.phone}`,
        `पिकअप स्थान: ${params.pickupName}`,
        `ड्रॉप स्थान: ${params.dropLabel}`,
        `गाड़ी: ${params.vehicleName}`,
        `यात्रा प्रकार: ${params.tripType === 'one-way' ? 'वन-वे ड्रॉप' : 'राउंड ट्रिप'}`,
        `पसंदीदा तारीख: ${params.travelDate || 'लचीली / बात करके तय करेंगे'}`,
        `अतिरिक्त जानकारी: ${params.notes || 'कोई नहीं'}`,
        '',
        'धन्यवाद।',
      ].join('\n')
    : [
        `Hello ${BUSINESS_CONFIG.brandName},`,
        '',
        'Please share availability and final confirmation for the following taxi inquiry:',
        '',
        `Passenger Name: ${params.passengerName}`,
        `Contact Number: ${params.phone}`,
        `Pickup Location: ${params.pickupName}`,
        `Drop Location: ${params.dropLabel}`,
        `Vehicle Requested: ${params.vehicleName}`,
        `Trip Type: ${params.tripType === 'one-way' ? 'One-Way Drop' : 'Round Trip'}`,
        `Preferred Date: ${params.travelDate || 'Flexible / To be discussed'}`,
        `Additional Notes: ${params.notes || 'None'}`,
        '',
        'Thank you.',
      ].join('\n');

  const href = `mailto:${BUSINESS_CONFIG.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  return { href, subject, body };
}
