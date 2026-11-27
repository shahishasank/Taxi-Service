/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FareCalculatorSection } from './components/FareCalculatorSection';
import { FleetSection } from './components/FleetSection';
import { RouteAndServiceSection } from './components/RouteAndServiceSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import type { DropDestination, TripType, VehicleId } from './config/taxiData';

export default function App() {
  const [selectedPickupId, setSelectedPickupId] = useState<string>('khatima');
  const [selectedDropId, setSelectedDropId] = useState<DropDestination['id']>('igiAirport');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleId>('dzire');
  const [tripType, setTripType] = useState<TripType>('one-way');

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
      <Navbar />
      <main>
        <HeroSection />
        <FareCalculatorSection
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
        <FleetSection onSelectVehicleForInquiry={handleSelectVehicleForInquiry} />
        <RouteAndServiceSection />
        <InquirySection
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
      <Footer />
      <MobileStickyBar />
    </div>
  );
}
