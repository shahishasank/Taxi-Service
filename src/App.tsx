/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FareCalculatorSection } from './components/FareCalculatorSection';
import { FleetSection } from './components/FleetSection';
import { RouteAndServiceSection } from './components/RouteAndServiceSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import type { DropDestination, Lang, TripType, VehicleId } from './config/taxiData';

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang === 'hi' || queryLang === 'en') return queryLang;
  try {
    const saved = window.localStorage.getItem('khatima_taxi_lang');
    if (saved === 'hi' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors in restricted environments
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [selectedPickupId, setSelectedPickupId] = useState<string>('khatima');
  const [selectedDropId, setSelectedDropId] = useState<DropDestination['id']>('igiAirport');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleId>('dzire');
  const [tripType, setTripType] = useState<TripType>('one-way');

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('khatima_taxi_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const scrollToInquiry = () => {
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectVehicleForInquiry = (vehicleId: VehicleId) => {
    setSelectedVehicle(vehicleId);
    scrollToInquiry();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar lang={lang} />
      <main>
        <HeroSection lang={lang} onChangeLang={setLang} />
        <FareCalculatorSection
          lang={lang}
          selectedPickupId={selectedPickupId}
          onChangePickupId={setSelectedPickupId}
          selectedDropId={selectedDropId}
          onChangeDropId={setSelectedDropId}
          selectedVehicle={selectedVehicle}
          onChangeVehicle={setSelectedVehicle}
          tripType={tripType}
          onChangeTripType={setTripType}
          onPrefillInquiry={scrollToInquiry}
        />
        <FleetSection
          lang={lang}
          onSelectVehicleForInquiry={handleSelectVehicleForInquiry}
        />
        <RouteAndServiceSection lang={lang} />
        <InquirySection
          lang={lang}
          selectedPickupId={selectedPickupId}
          onChangePickupId={setSelectedPickupId}
          selectedDropId={selectedDropId}
          onChangeDropId={setSelectedDropId}
          selectedVehicle={selectedVehicle}
          onChangeVehicle={setSelectedVehicle}
          tripType={tripType}
          onChangeTripType={setTripType}
        />
      </main>
      <Footer lang={lang} onChangeLang={setLang} />
      <MobileStickyBar lang={lang} />
    </div>
  );
}
