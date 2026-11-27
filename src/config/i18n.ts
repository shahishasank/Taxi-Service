import type { DropDestination, Lang, TripType, VehicleId } from './taxiData';

export interface TranslationBundle {
  nav: {
    fareCalculator: string;
    routeFares: string;
    fleet: string;
    sendQuery: string;
    callPrefix: string;
  };
  hero: {
    headline: string;
    descriptionPrefix: string;
    carErtiga: string;
    andText: string;
    carDzire: string;
    descriptionSuffix: string;
    tagAirport: string;
    tagStations: string;
    tagNcr: string;
    bookWhatsapp: string;
    callLabel: string;
    checkFares: string;
    imgAlt: string;
    fallbackTitle: string;
    fallbackSubtitle: string;
    overlayCaption: string;
    statDzireLabel: string;
    statErtigaLabel: string;
    statRouteSub: string;
    statAirportLabel: string;
    statAirportSub: string;
    statTransitLabel: string;
    statTransitValue: string;
    statTransitSub: string;
  };
  calculator: {
    heading: string;
    subheading: string;
    pickupLabel: string;
    dropLabel: string;
    tripTypeLabel: string;
    oneWay: string;
    roundTrip: string;
    selectCarLabel: string;
    dzireTab: string;
    ertigaTab: string;
    transparencyTitle: string;
    transparencyBody: string;
    toText: string;
    estimatedBaseFare: string;
    returnRatePrefix: string;
    returnRateSuffix: string;
    driveTimeLabel: string;
    seatingLabel: string;
    tollLabel: string;
    tollValue: string;
    driverAllowanceLabel: string;
    driverAllowanceValue: string;
    bookThisRide: string;
    callDirect: string;
    emailQuery: string;
    tableHeading: string;
    tableSubheading: string;
    tableNote: string;
    colPickup: string;
    colDistance: string;
    colDzireDelhi: string;
    colDzireAirport: string;
    colErtigaDelhi: string;
    colErtigaAirport: string;
    colSelect: string;
    inquireBtn: string;
    kmUnit: string;
  };
  fleet: {
    heading: string;
    subheading: string;
    permitNote: string;
    roundTripSuffix: string;
    seatingLabel: string;
    luggageLabel: string;
    acLabel: string;
    bookPrefix: string;
    emailQueryBtn: string;
    vehicles: Record<
      VehicleId,
      {
        name: string;
        shortName: string;
        category: string;
        seats: string;
        luggage: string;
        acType: string;
        idealFor: string;
        highlights: string[];
      }
    >;
  };
  routeService: {
    heading: string;
    descriptionPrefix: string;
    descriptionSuffix: string;
    pickupCorridorTitle: string;
    pickupCorridorList: string;
    dropCoverageTitle: string;
    dropCoverageList: string;
    pillars: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  inquiry: {
    heading: string;
    subheading: string;
    directCallLabel: string;
    callNow: string;
    whatsappLabel: string;
    chatNow: string;
    emailLabel: string;
    copy: string;
    copied: string;
    socialHeading: string;
    facebookLabel: string;
    instagramLabel: string;
    formTitle: string;
    formReplyNote: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneError: string;
    pickupLabel: string;
    dropLabel: string;
    carLabel: string;
    tripLabel: string;
    dateLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    submitHint: string;
    readyTitle: string;
    readyDescPrefix: string;
    readyDescSuffix: string;
    openEmailBtn: string;
    sendWhatsappBtn: string;
    copyQueryBtn: string;
    copiedDetailsBtn: string;
    editBtn: string;
  };
  footer: {
    routeSummary: string;
    followUs: string;
  };
  mobileBar: {
    callNow: string;
    whatsapp: string;
  };
  pickups: Record<
    string,
    {
      name: string;
      districtTag: string;
      estimatedHours: string;
      pickupNote: string;
    }
  >;
  drops: Record<
    DropDestination['id'],
    {
      label: string;
      shortLabel: string;
      landmarks: string;
    }
  >;
}

export const TRANSLATIONS: Record<Lang, TranslationBundle> = {
  en: {
    nav: {
      fareCalculator: 'Fare Calculator',
      routeFares: 'Route Fares',
      fleet: 'Fleet',
      sendQuery: 'Send Query',
      callPrefix: 'Call',
    },
    hero: {
      headline: 'Direct taxi from Khatima to Delhi & IGI Airport',
      descriptionPrefix: 'Reliable one-way drops and round trips in clean, air-conditioned ',
      carErtiga: 'Maruti Suzuki Ertiga',
      andText: ' and ',
      carDzire: 'Swift Dzire',
      descriptionSuffix:
        ' cabs. Doorstep pickups across Khatima, Banbasa, Tanakpur, Nanakmatta, and Sitarganj.',
      tagAirport: 'Terminal 1, 2 & 3 Drops',
      tagStations: 'ISBT & Railway Stations',
      tagNcr: 'Noida & Gurugram',
      bookWhatsapp: 'Book on WhatsApp',
      callLabel: 'Call',
      checkFares: 'Check Nearby Fares',
      imgAlt: 'White taxi MPV driving along the expressway from Uttarakhand foothills toward Delhi',
      fallbackTitle: 'Khatima to Delhi Expressway Service',
      fallbackSubtitle: 'Maruti Ertiga & Swift Dzire Intercity Cabs',
      overlayCaption: 'Non-stop highway service between Udham Singh Nagar and Delhi NCR',
      statDzireLabel: 'Swift Dzire (4+1)',
      statErtigaLabel: 'Maruti Ertiga (6+1)',
      statRouteSub: 'Khatima to Delhi City',
      statAirportLabel: 'IGI Airport Drop',
      statAirportSub: 'All terminal arrivals & departures',
      statTransitLabel: 'Average Transit',
      statTransitValue: '6.5 – 7 hrs',
      statTransitSub: '~325 km direct expressway run',
    },
    calculator: {
      heading: 'Check fares for Khatima & nearby towns to Delhi',
      subheading:
        'Select your pickup town, Delhi or IGI Airport drop point, and car to view transparent pricing before booking.',
      pickupLabel: 'Pickup Location (Uttarakhand / Terai)',
      dropLabel: 'Drop Destination (Delhi NCR)',
      tripTypeLabel: 'Trip Type',
      oneWay: 'One-Way Drop',
      roundTrip: 'Round Trip',
      selectCarLabel: 'Select Car',
      dzireTab: 'Swift Dzire (4+1)',
      ertigaTab: 'Maruti Ertiga (6+1)',
      transparencyTitle: 'Fare transparency:',
      transparencyBody:
        'Base cab fare includes fuel and driver allowance. Highway FASTag tolls, UP/Delhi MCD entry tax, and airport parking (if pickup/waiting inside parking) are paid directly as per actual receipts.',
      toText: 'to',
      estimatedBaseFare: 'estimated base fare',
      returnRatePrefix: 'at ₹',
      returnRateSuffix: '/km (return)',
      driveTimeLabel: 'Estimated drive time',
      seatingLabel: 'Seating & luggage',
      tollLabel: 'Toll & MCD tax',
      tollValue: 'At actual FASTag / receipt',
      driverAllowanceLabel: 'Driver allowance',
      driverAllowanceValue: '₹300/day · 250 km/day min',
      bookThisRide: 'Book This Ride on WhatsApp',
      callDirect: 'Call Direct',
      emailQuery: 'Email Query',
      tableHeading: 'Nearby Pickup Fares to Delhi & IGI Airport',
      tableSubheading: 'Click any town row to load its route into the calculator or book directly.',
      tableNote: 'One-way base fares · AC included · Tolls at actuals',
      colPickup: 'Pickup Town',
      colDistance: 'Distance / Time',
      colDzireDelhi: 'Dzire → Delhi',
      colDzireAirport: 'Dzire → IGI Airport',
      colErtigaDelhi: 'Ertiga → Delhi',
      colErtigaAirport: 'Ertiga → IGI Airport',
      colSelect: 'Select',
      inquireBtn: 'Inquire',
      kmUnit: 'km',
    },
    fleet: {
      heading: 'Well-maintained Maruti Ertiga & Swift Dzire fleet',
      subheading:
        'Choose between our 4-seater Swift Dzire sedan for quick city runs or our 6-seater Maruti Ertiga MUV for family airport trips.',
      permitNote: 'Commercial UK-06 permit · Clean AC interiors',
      roundTripSuffix: '/km round trip',
      seatingLabel: 'Seating Capacity',
      luggageLabel: 'Luggage Space',
      acLabel: 'Climate Control',
      bookPrefix: 'Book',
      emailQueryBtn: 'Send Email Query',
      vehicles: {
        dzire: {
          name: 'Maruti Suzuki Swift Dzire',
          shortName: 'Swift Dzire',
          category: '4+1 Seater Sedan',
          seats: 'Up to 4 Passengers + Driver',
          luggage: '3 Medium Suitcases + 2 Cabin Bags',
          acType: 'Chilled Front & Rear Vent AC',
          idealFor: 'Solo flyers, couples, small families, and business travel.',
          highlights: [
            'Clean white commercial-permit sedan with verified driver',
            'Comfortable rear legroom for 6–7 hour highway journeys',
            'FASTag enabled for smooth expressway toll crossings',
            'Mobile charging ports and clean seat covers',
          ],
        },
        ertiga: {
          name: 'Maruti Suzuki Ertiga',
          shortName: 'Maruti Ertiga',
          category: '6+1 Seater Family MUV',
          seats: 'Up to 6 Passengers + Driver',
          luggage: '5 Suitcases (or Roof Carrier on request)',
          acType: 'Dual-Zone Roof-Mounted Rear AC',
          idealFor: 'Families, group airport drops, and heavy international luggage.',
          highlights: [
            'Spacious 3-row seating with fold-flat luggage flexibility',
            'Roof-mounted rear AC keeps all rows cool in peak summer',
            'Extra carrier available for international airport baggage',
            'Smooth highway suspension for comfortable overnight travel',
          ],
        },
      },
    },
    routeService: {
      heading: 'Built for smooth Terai-to-Delhi highway travel',
      descriptionPrefix: 'Our route runs along ',
      descriptionSuffix:
        ', connecting families, students, and business travelers between Uttarakhand and Delhi NCR without bus transfers.',
      pickupCorridorTitle: 'Primary Pickup Corridor',
      pickupCorridorList:
        'Tanakpur · Banbasa · Chakarpur · Khatima · Majhola · Nanakmatta Sahib · Sitarganj · Kichha · Rudrapur',
      dropCoverageTitle: 'Delhi NCR Drop Coverage',
      dropCoverageList:
        'IGI Airport Terminal 1, 2 & 3 · New Delhi & Old Delhi Railway Stations · Anand Vihar ISBT · Noida · Ghaziabad · Gurugram',
      pillars: [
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
      ],
    },
    inquiry: {
      heading: 'Send an email query or book instantly',
      subheading:
        'Need an early morning pickup for an international flight or custom multi-day trip? Call directly, message on WhatsApp, or email your trip details.',
      directCallLabel: 'Direct Call (24/7)',
      callNow: 'Call Now',
      whatsappLabel: 'WhatsApp Instant Booking',
      chatNow: 'Chat Now',
      emailLabel: 'Email Inquiries',
      copy: 'Copy',
      copied: 'Copied',
      socialHeading: 'Follow & Message Us',
      facebookLabel: 'Facebook Page',
      instagramLabel: 'Instagram',
      formTitle: 'Email Taxi Query Form',
      formReplyNote: 'Fast reply on call or email',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Amit Bisht',
      nameError: 'Please enter your name.',
      phoneLabel: 'Mobile / WhatsApp Number',
      phonePlaceholder: 'e.g. 98370 12345',
      phoneError: 'Please enter a valid 10-digit mobile number.',
      pickupLabel: 'Pickup Town',
      dropLabel: 'Drop Destination',
      carLabel: 'Car Preference',
      tripLabel: 'Trip Type',
      dateLabel: 'Travel Date',
      notesLabel: 'Pickup Address, Flight Time or Luggage Notes',
      notesPlaceholder:
        'e.g. Pickup from Khatima Railway Station at 4:00 AM for IGI Terminal 3 flight at 12:30 PM. 3 suitcases.',
      submitBtn: 'Send Query on Email',
      submitHint: 'Opens your email app with pre-filled booking details.',
      readyTitle: 'Your email inquiry is ready to send',
      readyDescPrefix: 'We opened your default email app with your trip details pre-filled for ',
      readyDescSuffix:
        '. If your mail app did not open, send via WhatsApp or copy the details below.',
      openEmailBtn: 'Open Email App',
      sendWhatsappBtn: 'Send on WhatsApp Instead',
      copyQueryBtn: 'Copy Query',
      copiedDetailsBtn: 'Copied Details',
      editBtn: 'Edit Inquiry',
    },
    footer: {
      routeSummary: 'Khatima, Uttarakhand to Delhi & IGI Airport',
      followUs: 'Social',
    },
    mobileBar: {
      callNow: 'Call Now',
      whatsapp: 'WhatsApp',
    },
    pickups: {
      khatima: {
        name: 'Khatima',
        districtTag: 'Main Chowk · Railway Station · Bypass',
        estimatedHours: '6.5 – 7 hrs',
        pickupNote: 'Doorstep pickup anywhere in Khatima town & nearby villages',
      },
      chakarpur: {
        name: 'Chakarpur',
        districtTag: 'NH-9 Corridor · Khatima–Tanakpur Rd',
        estimatedHours: '6.5 – 7.5 hrs',
        pickupNote: 'Pickup directly from Chakarpur market or highway stops',
      },
      banbasa: {
        name: 'Banbasa',
        districtTag: 'Nepal Border Checkpost · Canal Bridge',
        estimatedHours: '7 – 7.5 hrs',
        pickupNote: 'Convenient pickups from Banbasa border gate & railway station',
      },
      tanakpur: {
        name: 'Tanakpur',
        districtTag: 'Purnagiri Road · Bus Stand · Rly Stn',
        estimatedHours: '7 – 8 hrs',
        pickupNote: 'Early morning & overnight pickups for flights and Purnagiri pilgrims',
      },
      nanakmatta: {
        name: 'Nanakmatta Sahib',
        districtTag: 'Gurudwara Sahib · Dam Road',
        estimatedHours: '6 – 7 hrs',
        pickupNote: 'Pickup near Gurudwara Sri Nanakmatta Sahib & town area',
      },
      sitarganj: {
        name: 'Sitarganj',
        districtTag: 'SIDCUL Industrial Area · Main Market',
        estimatedHours: '6 – 6.5 hrs',
        pickupNote: 'Direct corporate & residential pickups across Sitarganj & SIDCUL',
      },
      majhola: {
        name: 'Majhola & Pilibhit Rd',
        districtTag: 'Majhola Town · Amaria · Pilibhit Border',
        estimatedHours: '7 – 7.5 hrs',
        pickupNote: 'Doorstep pickup along Khatima–Majhola–Pilibhit highway belt',
      },
      rudrapur: {
        name: 'Rudrapur & Kichha',
        districtTag: 'DD Chowk · Indra Chowk · Pantnagar',
        estimatedHours: '5.5 – 6 hrs',
        pickupNote: 'Expressway pickup from Rudrapur, Kichha & Pantnagar Airport turn',
      },
    },
    drops: {
      igiAirport: {
        label: 'Delhi IGI Airport (T1, T2 & T3)',
        shortLabel: 'IGI Airport (T1/T2/T3)',
        landmarks: 'Terminal 1D, Terminal 2, Terminal 3 & Aerocity',
      },
      delhiCity: {
        label: 'Delhi City & Railway Stations',
        shortLabel: 'New Delhi / ISBT',
        landmarks: 'New Delhi Rly Stn, Old Delhi, Anand Vihar ISBT, Kashmiri Gate & Connaught Place',
      },
      noidaGhaziabad: {
        label: 'Noida, Greater Noida & Ghaziabad',
        shortLabel: 'Noida / Ghaziabad',
        landmarks: 'Indirapuram, Vaishali, Noida Sector 18/62 & Pari Chowk',
      },
      gurugram: {
        label: 'Gurugram & South Delhi',
        shortLabel: 'Gurugram / South Delhi',
        landmarks: 'Cyber City, IFFCO Chowk, Saket, Vasant Kunj & AIIMS',
      },
    },
  },
  hi: {
    nav: {
      fareCalculator: 'किराया कैलकुलेटर',
      routeFares: 'रूट किराया',
      fleet: 'हमारी गाड़ियां',
      sendQuery: 'ईमेल पूछताछ',
      callPrefix: 'कॉल',
    },
    hero: {
      headline: 'खटीमा से दिल्ली और IGI एयरपोर्ट के लिए सीधी टैक्सी',
      descriptionPrefix: 'साफ और एसी (AC) ',
      carErtiga: 'मारुति सुज़ुकी अर्टिगा',
      andText: ' और ',
      carDzire: 'स्विफ्ट डिज़ायर',
      descriptionSuffix:
        ' में भरोसेमंद वन-वे और राउंड-ट्रिप टैक्सी सेवा। खटीमा, बनबसा, टनकपुर, नानकमत्ता और सितारगंज से घर से पिकअप।',
      tagAirport: 'टर्मिनल 1, 2 व 3 एयरपोर्ट ड्रॉप',
      tagStations: 'ISBT व रेलवे स्टेशन',
      tagNcr: 'नोएडा व गुरुग्राम',
      bookWhatsapp: 'व्हाट्सऐप पर बुक करें',
      callLabel: 'कॉल करें',
      checkFares: 'आसपास का किराया देखें',
      imgAlt: 'उत्तराखंड से दिल्ली हाईवे पर चलती सफेद टैक्सी एमपीवी',
      fallbackTitle: 'खटीमा से दिल्ली एक्सप्रेसवे टैक्सी सेवा',
      fallbackSubtitle: 'मारुति अर्टिगा और स्विफ्ट डिज़ायर कैब',
      overlayCaption: 'उधम सिंह नगर से दिल्ली NCR तक सीधी और आरामदायक हाईवे यात्रा',
      statDzireLabel: 'स्विफ्ट डिज़ायर (4+1)',
      statErtigaLabel: 'मारुति अर्टिगा (6+1)',
      statRouteSub: 'खटीमा से दिल्ली शहर',
      statAirportLabel: 'IGI एयरपोर्ट ड्रॉप',
      statAirportSub: 'सभी टर्मिनल (T1, T2 व T3)',
      statTransitLabel: 'औसत यात्रा समय',
      statTransitValue: '6.5 – 7 घंटे',
      statTransitSub: '~325 किमी सीधा एक्सप्रेसवे रूट',
    },
    calculator: {
      heading: 'खटीमा व आसपास के शहरों से दिल्ली का किराया देखें',
      subheading:
        'बुकिंग से पहले पारदर्शी किराया जानने के लिए अपना पिकअप शहर, दिल्ली या एयरपोर्ट ड्रॉप और गाड़ी चुनें।',
      pickupLabel: 'पिकअप स्थान (उत्तराखंड / तराई क्षेत्र)',
      dropLabel: 'ड्रॉप स्थान (दिल्ली NCR)',
      tripTypeLabel: 'यात्रा का प्रकार',
      oneWay: 'वन-वे ड्रॉप',
      roundTrip: 'राउंड ट्रिप (आना-जाना)',
      selectCarLabel: 'गाड़ी चुनें',
      dzireTab: 'स्विफ्ट डिज़ायर (4+1)',
      ertigaTab: 'मारुति अर्टिगा (6+1)',
      transparencyTitle: 'किराया जानकारी:',
      transparencyBody:
        'बेस किराए में ईंधन और ड्राइवर भत्ता शामिल है। हाईवे FASTag टोल, यूपी/दिल्ली MCD एंट्री टैक्स और एयरपोर्ट पार्किंग (यदि लागू हो) रसीद के अनुसार अलग से देय होंगे।',
      toText: 'से',
      estimatedBaseFare: 'अनुमानित बेस किराया',
      returnRatePrefix: '₹',
      returnRateSuffix: '/किमी की दर से (वापसी सहित)',
      driveTimeLabel: 'अनुमानित यात्रा समय',
      seatingLabel: 'सीट और सामान क्षमता',
      tollLabel: 'टोल व MCD टैक्स',
      tollValue: 'वास्तविक FASTag / रसीद के अनुसार',
      driverAllowanceLabel: 'ड्राइवर भत्ता',
      driverAllowanceValue: '₹300/दिन · न्यूनतम 250 किमी/दिन',
      bookThisRide: 'व्हाट्सऐप पर यह राइड बुक करें',
      callDirect: 'सीधे कॉल करें',
      emailQuery: 'ईमेल पूछताछ',
      tableHeading: 'खटीमा व नजदीकी शहरों से दिल्ली और एयरपोर्ट किराया सूची',
      tableSubheading: 'सीधे कैलकुलेटर में रेट देखने या बुकिंग के लिए किसी भी शहर पर क्लिक करें।',
      tableNote: 'वन-वे बेस किराया · AC शामिल · टोल टैक्स अतिरिक्त',
      colPickup: 'पिकअप शहर',
      colDistance: 'दूरी / समय',
      colDzireDelhi: 'डिज़ायर → दिल्ली',
      colDzireAirport: 'डिज़ायर → IGI एयरपोर्ट',
      colErtigaDelhi: 'अर्टिगा → दिल्ली',
      colErtigaAirport: 'अर्टिगा → IGI एयरपोर्ट',
      colSelect: 'चुनें',
      inquireBtn: 'पूछताछ करें',
      kmUnit: 'किमी',
    },
    fleet: {
      heading: 'साफ-सुथरी मारुति अर्टिगा और स्विफ्ट डिज़ायर गाड़ियां',
      subheading:
        'अकेले या छोटे परिवार के लिए 4-सीटर स्विफ्ट डिज़ायर और बड़े परिवार व एयरपोर्ट लगेज के लिए 6-सीटर मारुति अर्टिगा चुनें।',
      permitNote: 'कमर्शियल UK-06 परमिट · साफ एसी केबिन',
      roundTripSuffix: '/किमी राउंड ट्रिप',
      seatingLabel: 'बैठने की क्षमता',
      luggageLabel: 'सामान (लगेज) जगह',
      acLabel: 'एसी सुविधा',
      bookPrefix: 'बुक करें:',
      emailQueryBtn: 'ईमेल से पूछें',
      vehicles: {
        dzire: {
          name: 'मारुति सुज़ुकी स्विफ्ट डिज़ायर',
          shortName: 'स्विफ्ट डिज़ायर',
          category: '4+1 सीटर सेडान',
          seats: '4 यात्री + ड्राइवर',
          luggage: '3 मीडियम सूटकेस + 2 केबिन बैग',
          acType: 'फ्रंट व रियर वेंट चिल्ड AC',
          idealFor: 'सोलो यात्री, कपल्स, छोटे परिवार और बिज़नेस यात्रा के लिए उत्तम।',
          highlights: [
            'कमर्शियल परमिट वाली साफ सफेद सेडान व अनुभवी ड्राइवर',
            '6–7 घंटे के हाईवे सफर के लिए आरामदायक लेगरूम',
            'तेज एक्सप्रेसवे क्रॉसिंग के लिए FASTag लगा हुआ',
            'मोबाइल चार्जिंग पॉइंट और साफ सीट कवर',
          ],
        },
        ertiga: {
          name: 'मारुति सुज़ुकी अर्टिगा',
          shortName: 'मारुति अर्टिगा',
          category: '6+1 सीटर फैमिली MUV',
          seats: '6 यात्री + ड्राइवर',
          luggage: '5 बड़े सूटकेस (जरूरत पर रूफ कैरियर उपलब्ध)',
          acType: 'डुअल-ज़ोन रूफ-माउंटेड रियर AC',
          idealFor: 'परिवार, ग्रुप यात्रा और ज्यादा अंतरराष्ट्रीय एयरपोर्ट लगेज के लिए उत्तम।',
          highlights: [
            '3-रो खुली सीटिंग और फोल्ड होने वाली बूट स्पेस',
            'गर्मियों में सभी सीटों के लिए छत पर अलग रियर AC',
            'अधिक एयरपोर्ट बैग्स के लिए एक्स्ट्रा कैरियर सुविधा',
            'रात्रि और लंबी दूरी की यात्रा के लिए आरामदायक सस्पेंशन',
          ],
        },
      },
    },
    routeService: {
      heading: 'तराई से दिल्ली तक सुरक्षित और समय पर सफर',
      descriptionPrefix: 'हमारी टैक्सी सेवा ',
      descriptionSuffix:
        ' रूट पर चलती है, जिससे परिवार, छात्र और यात्री बिना बस बदले सीधे घर से दिल्ली या एयरपोर्ट पहुंचते हैं।',
      pickupCorridorTitle: 'मुख्य पिकअप क्षेत्र',
      pickupCorridorList:
        'टनकपुर · बनबसा · चकरपुर · खटीमा · मझोला · नानकमत्ता साहिब · सितारगंज · किच्छा · रुद्रपुर',
      dropCoverageTitle: 'दिल्ली NCR ड्रॉप क्षेत्र',
      dropCoverageList:
        'IGI एयरपोर्ट टर्मिनल 1, 2 व 3 · नई दिल्ली व पुरानी दिल्ली रेलवे स्टेशन · आनंद विहार ISBT · नोएडा · गाज़ियाबाद · गुरुग्राम',
      pillars: [
        {
          number: '01',
          title: 'खटीमा व तराई क्षेत्र में घर से पिकअप',
          description:
            'खटीमा शहर, चकरपुर, बनबसा बॉर्डर, टनकपुर, नानकमत्ता साहिब या सितारगंज सिडकुल—टैक्सी सीधे आपके घर या होटल से आपको पिक करती है।',
        },
        {
          number: '02',
          title: 'IGI एयरपोर्ट के लिए समय पर ड्रॉप और पिकअप',
          description:
            'हापुड़–डासना ट्रैफिक के अनुसार सही समय पहले से तय किया जाता है ताकि आप फ्लाइट चेक-इन से पहले टर्मिनल 1, 2 या 3 पर आराम से पहुंच सकें।',
        },
        {
          number: '03',
          title: 'पूरी तरह पारदर्शी किराया, कोई छिपा चार्ज नहीं',
          description:
            'गाड़ी का किराया यात्रा शुरू होने से पहले तय होता है। हाईवे FASTag टोल, दिल्ली MCD टैक्स और एयरपोर्ट पार्किंग रसीद के अनुसार ही लिए जाते हैं।',
        },
        {
          number: '04',
          title: 'सीधे टैक्सी मालिक/ड्राइवर से संपर्क',
          description:
            'किसी थर्ड-पार्टी ऐप या कॉल सेंटर की झंझट नहीं। गाड़ी नंबर, समय और सामान की जानकारी के लिए सीधे फोन या व्हाट्सऐप पर बात करें।',
        },
      ],
    },
    inquiry: {
      heading: 'ईमेल से पूछताछ भेजें या तुरंत बुकिंग करें',
      subheading:
        'सुबह तड़के एयरपोर्ट फ्लाइट के लिए पिकअप चाहिए या राउंड-ट्रिप बुकिंग? सीधे कॉल करें, व्हाट्सऐप मैसेज करें या ईमेल फॉर्म भरें।',
      directCallLabel: 'सीधी कॉल (24/7 उपलब्ध)',
      callNow: 'कॉल करें',
      whatsappLabel: 'व्हाट्सऐप तुरंत बुकिंग',
      chatNow: 'चैट करें',
      emailLabel: 'ईमेल द्वारा पूछताछ',
      copy: 'कॉपी',
      copied: 'कॉपी हुआ',
      socialHeading: 'सोशल मीडिया पर जुड़ें',
      facebookLabel: 'फेसबुक पेज',
      instagramLabel: 'इंस्टाग्राम',
      formTitle: 'ईमेल टैक्सी पूछताछ फॉर्म',
      formReplyNote: 'कॉल या ईमेल पर तुरंत जवाब',
      nameLabel: 'आपका नाम',
      namePlaceholder: 'जैसे: अमित बिष्ट',
      nameError: 'कृपया अपना नाम लिखें।',
      phoneLabel: 'मोबाइल / व्हाट्सऐप नंबर',
      phonePlaceholder: 'जैसे: 98370 12345',
      phoneError: 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।',
      pickupLabel: 'पिकअप शहर',
      dropLabel: 'कहाँ जाना है (ड्रॉप)',
      carLabel: 'गाड़ी चुनें',
      tripLabel: 'यात्रा प्रकार',
      dateLabel: 'यात्रा की तारीख',
      notesLabel: 'पूरा पता, फ्लाइट का समय या सामान की जानकारी',
      notesPlaceholder:
        'जैसे: खटीमा रेलवे स्टेशन से सुबह 4:00 बजे पिकअप, IGI टर्मिनल 3 पर दोपहर 12:30 की फ्लाइट, 3 बड़े सूटकेस।',
      submitBtn: 'ईमेल पर पूछताछ भेजें',
      submitHint: 'आपका ईमेल ऐप भरी हुई जानकारी के साथ खुलेगा।',
      readyTitle: 'आपकी ईमेल पूछताछ भेजने के लिए तैयार है',
      readyDescPrefix: 'आपकी यात्रा की सभी जानकारी के साथ ',
      readyDescSuffix:
        ' के लिए ईमेल ऐप खोल दिया गया है। यदि ईमेल ऐप नहीं खुला, तो नीचे से व्हाट्सऐप करें या जानकारी कॉपी करें।',
      openEmailBtn: 'ईमेल ऐप खोलें',
      sendWhatsappBtn: 'व्हाट्सऐप पर भेजें',
      copyQueryBtn: 'जानकारी कॉपी करें',
      copiedDetailsBtn: 'कॉपी हो गया',
      editBtn: 'जानकारी बदलें',
    },
    footer: {
      routeSummary: 'खटीमा, उत्तराखंड से दिल्ली व IGI एयरपोर्ट टैक्सी',
      followUs: 'सोशल मीडिया',
    },
    mobileBar: {
      callNow: 'कॉल करें',
      whatsapp: 'व्हाट्सऐप',
    },
    pickups: {
      khatima: {
        name: 'खटीमा',
        districtTag: 'मेन चौक · रेलवे स्टेशन · बाईपास',
        estimatedHours: '6.5 – 7 घंटे',
        pickupNote: 'खटीमा शहर और आसपास के गांवों से डोरस्टेप पिकअप',
      },
      chakarpur: {
        name: 'चकरपुर',
        districtTag: 'NH-9 हाईवे · खटीमा–टनकपुर रोड',
        estimatedHours: '6.5 – 7.5 घंटे',
        pickupNote: 'चकरपुर बाजार या हाईवे स्टॉप से सीधा पिकअप',
      },
      banbasa: {
        name: 'बनबसा',
        districtTag: 'नेपाल बॉर्डर चेकपोस्ट · नहर पुल',
        estimatedHours: '7 – 7.5 घंटे',
        pickupNote: 'बनबसा बॉर्डर गेट और रेलवे स्टेशन से आसान पिकअप',
      },
      tanakpur: {
        name: 'टनकपुर',
        districtTag: 'पूर्णागिरि रोड · बस स्टैंड · रेलवे स्टेशन',
        estimatedHours: '7 – 8 घंटे',
        pickupNote: 'फ्लाइट और पूर्णागिरि यात्रियों के लिए सुबह व रात का पिकअप',
      },
      nanakmatta: {
        name: 'नानकमत्ता साहिब',
        districtTag: 'गुरुद्वारा साहिब · डैम रोड',
        estimatedHours: '6 – 7 घंटे',
        pickupNote: 'गुरुद्वारा श्री नानकमत्ता साहिब और कस्बे से पिकअप',
      },
      sitarganj: {
        name: 'सितारगंज',
        districtTag: 'सिडकुल इंडस्ट्रियल एरिया · मेन मार्केट',
        estimatedHours: '6 – 6.5 घंटे',
        pickupNote: 'सितारगंज और सिडकुल फैक्ट्री क्षेत्र से सीधा पिकअप',
      },
      majhola: {
        name: 'मझोला व पीलीभीत रोड',
        districtTag: 'मझोला कस्बा · अमरिया · पीलीभीत बॉर्डर',
        estimatedHours: '7 – 7.5 घंटे',
        pickupNote: 'खटीमा–मझोला–पीलीभीत हाईवे मार्ग से डोरस्टेप पिकअप',
      },
      rudrapur: {
        name: 'रुद्रपुर व किच्छा',
        districtTag: 'डीडी चौक · इंद्रा चौक · पंतनगर',
        estimatedHours: '5.5 – 6 घंटे',
        pickupNote: 'रुद्रपुर, किच्छा और पंतनगर मोड़ से एक्सप्रेसवे पिकअप',
      },
    },
    drops: {
      igiAirport: {
        label: 'दिल्ली IGI एयरपोर्ट (T1, T2 व T3)',
        shortLabel: 'IGI एयरपोर्ट (T1/T2/T3)',
        landmarks: 'टर्मिनल 1D, टर्मिनल 2, टर्मिनल 3 व एयरोसिटी',
      },
      delhiCity: {
        label: 'दिल्ली शहर व रेलवे स्टेशन',
        shortLabel: 'नई दिल्ली / ISBT',
        landmarks: 'नई दिल्ली स्टेशन, पुरानी दिल्ली, आनंद विहार ISBT व कश्मीरी गेट',
      },
      noidaGhaziabad: {
        label: 'नोएडा, ग्रेटर नोएडा व गाज़ियाबाद',
        shortLabel: 'नोएडा / गाज़ियाबाद',
        landmarks: 'इंदिरापुरम, वैशाली, नोएडा सेक्टर 18/62 व परी चौक',
      },
      gurugram: {
        label: 'गुरुग्राम व दक्षिण दिल्ली',
        shortLabel: 'गुरुग्राम / दक्षिण दिल्ली',
        landmarks: 'साइबर सिटी, इफ्को चौक, साकेत, वसंत कुंज व AIIMS',
      },
    },
  },
};

export function formatTripLabel(tripType: TripType, lang: Lang): string {
  return lang === 'hi'
    ? tripType === 'one-way'
      ? 'वन-वे ड्रॉप'
      : 'राउंड ट्रिप (आना-जाना)'
    : tripType === 'one-way'
      ? 'One-Way Drop'
      : 'Round Trip';
}
