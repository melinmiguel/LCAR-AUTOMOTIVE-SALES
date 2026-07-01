/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Check, ClipboardCopy, Save, Calendar, Sparkles } from "lucide-react";
import { VEHICLES } from "../data";
import { Vehicle } from "../types";

interface BespokeStudioProps {
  initialVehicle?: Vehicle;
  onBookWithBuild: (vehicleId: string, buildDetails: string) => void;
  onShowNotification: (msg: string) => void;
}

export default function BespokeStudio({
  initialVehicle,
  onBookWithBuild,
  onShowNotification
}: BespokeStudioProps) {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle>(initialVehicle || VEHICLES[1]); // Default to R-Type GT
  
  // Customization State
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedWheelIdx, setSelectedWheelIdx] = useState(0);
  const [selectedInteriorIdx, setSelectedInteriorIdx] = useState(0);
  const [savedBuilds, setSavedBuilds] = useState<any[]>([]);

  // Update selected vehicle indices when initial vehicle prop changes
  useEffect(() => {
    if (initialVehicle) {
      setSelectedVehicle(initialVehicle);
      setSelectedColorIdx(0);
      setSelectedWheelIdx(0);
      setSelectedInteriorIdx(0);
    }
  }, [initialVehicle]);

  // Load existing builds
  useEffect(() => {
    const builds = localStorage.getItem("lcar_saved_builds");
    if (builds) {
      try {
        setSavedBuilds(JSON.parse(builds));
      } catch (e) {
        // Ignore
      }
    }
  }, []);

  const handleVehicleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const car = VEHICLES.find((v) => v.id === e.target.value);
    if (car) {
      setSelectedVehicle(car);
      setSelectedColorIdx(0);
      setSelectedWheelIdx(0);
      setSelectedInteriorIdx(0);
    }
  };

  const selectedColor = selectedVehicle.colors[selectedColorIdx] || selectedVehicle.colors[0];
  const selectedWheel = selectedVehicle.wheels[selectedWheelIdx] || selectedVehicle.wheels[0];
  const selectedInterior = selectedVehicle.interiors[selectedInteriorIdx] || selectedVehicle.interiors[0];

  const paintPrice = selectedColor.price;
  const wheelPrice = selectedWheel.price;
  const interiorPrice = selectedInterior.price;
  const totalPrice = selectedVehicle.price + paintPrice + wheelPrice + interiorPrice;

  const handleSaveBuild = () => {
    const newBuild = {
      id: Math.random().toString(36).substring(2, 9).toUpperCase(),
      vehicleId: selectedVehicle.id,
      vehicleName: selectedVehicle.name,
      color: selectedColor.name,
      colorHex: selectedColor.hex,
      wheels: selectedWheel.name,
      interior: selectedInterior.name,
      price: totalPrice,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    };

    const updated = [newBuild, ...savedBuilds];
    setSavedBuilds(updated);
    localStorage.setItem("lcar_saved_builds", JSON.stringify(updated));
    onShowNotification(`Build ${newBuild.id} saved successfully! Access it anytime.`);
  };

  const handleClearBuild = (id: string) => {
    const updated = savedBuilds.filter((b) => b.id !== id);
    setSavedBuilds(updated);
    localStorage.setItem("lcar_saved_builds", JSON.stringify(updated));
    onShowNotification("Bespoke build removed.");
  };

  const handleBookBuild = () => {
    const buildDetails = `Model: ${selectedVehicle.name} | Paint: ${selectedColor.name} | Wheels: ${selectedWheel.name} | Interior: ${selectedInterior.name} | Estimated Total: $${totalPrice.toLocaleString()}`;
    onBookWithBuild(selectedVehicle.id, buildDetails);
  };

  return (
    <div className="py-12 bg-white" id="bespoke-studio-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Studio Title */}
        <div className="text-center mb-12">
          <span className="font-mono text-xs tracking-widest text-brand-red font-bold uppercase block mb-2">
            L-CAR BESPOKE ATELIER
          </span>
          <h1 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight text-gray-900 uppercase">
            CUSTOMIZATION STUDIO
          </h1>
          <p className="font-sans text-sm text-gray-500 max-w-xl mx-auto font-light mt-2">
            Tailor every performance parameter and luxurious appointment to reflect your uncompromising personal taste. Configure paint schemes, wheel sets, and leather specs.
          </p>
        </div>

        {/* Master Studio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* LEFT: Live Interactive Preview Card */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-gray-50 border border-gray-150 p-6 sm:p-10 rounded-sm relative shadow-sm overflow-hidden group">
              
              {/* Dynamic Color Glow Effect Backdrop */}
              <div 
                className="absolute inset-0 opacity-10 blur-3xl transition-all duration-700 pointer-events-none"
                style={{ backgroundColor: selectedColor.hex }}
              />

              {/* Vehicle Title overlay */}
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <span className="font-mono text-[9px] font-bold tracking-widest text-brand-red uppercase">
                    ACTIVE CONFIGURATION
                  </span>
                  <h2 className="font-display font-bold text-2xl text-gray-900 mt-1">{selectedVehicle.name}</h2>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-400 font-mono block">EST. PRICE</span>
                  <span className="font-display font-bold text-xl text-gray-900">
                    {totalPrice.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
                  </span>
                </div>
              </div>

              {/* The Car Render Render Frame */}
              <div className="relative aspect-[16/10] my-8 flex items-center justify-center">
                <img
                  src={selectedVehicle.image}
                  alt={selectedVehicle.name}
                  className="w-full h-full object-cover object-center rounded-sm transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visualizer Paint Accent Strip */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center space-x-2 bg-black/80 backdrop-blur-md text-white py-2 px-4 rounded-full border border-white/10 z-10">
                  <div 
                    className="h-4.5 w-4.5 rounded-full border border-white/50"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                  <span className="font-mono text-[9px] tracking-wider uppercase font-semibold">
                    PAINT: {selectedColor.name}
                  </span>
                </div>
              </div>

              {/* Dynamic Specs Panel */}
              <div className="grid grid-cols-4 gap-4 pt-6 border-t border-gray-200 relative z-10 text-center">
                <div>
                  <span className="text-[9px] font-mono text-gray-400 uppercase block mb-0.5">ENGINE</span>
                  <span className="text-xs font-semibold text-gray-800">{selectedVehicle.specs.engine}</span>
                </div>
                <div>
                  <span className="text-[9px] font-mono text-gray-400 uppercase block mb-0.5">POWER</span>
                  <span className="text-xs font-semibold text-gray-800">{selectedVehicle.specs.power}</span>
                </div>
                <div>
                  <span className="text-[9px] font-mono text-gray-400 uppercase block mb-0.5">0-60 MPH</span>
                  <span className="text-xs font-semibold text-gray-800">{selectedVehicle.specs.acceleration}</span>
                </div>
                <div>
                  <span className="text-[9px] font-mono text-gray-400 uppercase block mb-0.5">DRIVETRAIN</span>
                  <span className="text-xs font-semibold text-gray-800">{selectedVehicle.specs.drive}</span>
                </div>
              </div>

            </div>

            {/* Price Build Summary Breakdown */}
            <div className="bg-[#F9FAFB] border border-gray-200 rounded-sm p-6 space-y-3 font-mono text-xs">
              <h3 className="font-display font-bold text-gray-800 uppercase tracking-wider text-[11px] mb-4 flex items-center">
                <Sparkles className="h-4 w-4 text-brand-red mr-1.5" />
                PRICE BREAKDOWN
              </h3>
              <div className="flex justify-between text-gray-600">
                <span>BASE MODEL ({selectedVehicle.name})</span>
                <span>{selectedVehicle.price.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>PAINT: {selectedColor.name}</span>
                <span>{paintPrice === 0 ? "Included" : `+ ${paintPrice.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}`}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>WHEELS: {selectedWheel.name}</span>
                <span>{wheelPrice === 0 ? "Included" : `+ ${wheelPrice.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}`}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>INTERIOR: {selectedInterior.name}</span>
                <span>{interiorPrice === 0 ? "Included" : `+ ${interiorPrice.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}`}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-gray-900 text-sm">
                <span>TOTAL CONFIGURED SPEC</span>
                <span>{totalPrice.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Customizer Configuration Controls Panel */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Model Selector Selector */}
            <div className="space-y-3">
              <label className="font-display font-semibold text-xs text-gray-400 tracking-wider uppercase block">
                1. SELECT BASE VEHICLE
              </label>
              <select
                value={selectedVehicle.id}
                onChange={handleVehicleChange}
                className="w-full bg-white border border-gray-200 rounded-sm py-3 px-4 text-sm font-semibold text-gray-800 focus:outline-none focus:border-brand-red cursor-pointer"
                id="studio-vehicle-select"
              >
                {VEHICLES.map((car) => (
                  <option key={car.id} value={car.id}>
                    {car.name} — From ${car.price.toLocaleString()}
                  </option>
                ))}
              </select>
            </div>

            {/* Custom Paint Selection */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-display font-semibold text-xs text-gray-400 tracking-wider uppercase">
                  2. EXTERIOR MULTI-COAT PAINT
                </label>
                <span className="text-xs text-gray-500 font-mono font-medium">
                  {paintPrice === 0 ? "Included" : `+$${paintPrice.toLocaleString()}`}
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {selectedVehicle.colors.map((color, index) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColorIdx(index)}
                    className={`h-11 w-11 rounded-full relative flex items-center justify-center transition-all duration-200 border cursor-pointer hover:scale-105 active:scale-95 ${
                      selectedColorIdx === index 
                        ? "border-brand-red ring-2 ring-brand-red/20 ring-offset-2" 
                        : "border-gray-25"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={`${color.name} (+$${color.price})`}
                    id={`paint-btn-${index}`}
                  >
                    {selectedColorIdx === index && (
                      <Check className={`h-4 w-4 ${color.hex === "#F3F4F6" ? "text-gray-900" : "text-white"}`} />
                    )}
                  </button>
                ))}
              </div>
              <p className="font-sans text-xs text-gray-500 font-light">
                Selected paint: <strong className="font-semibold text-gray-800">{selectedColor.name}</strong>
              </p>
            </div>

            {/* Lightweight Wheel Options */}
            <div className="space-y-4">
              <label className="font-display font-semibold text-xs text-gray-400 tracking-wider uppercase block">
                3. SPEC FORGED WHEELS
              </label>
              <div className="space-y-3">
                {selectedVehicle.wheels.map((wheel, index) => (
                  <button
                    key={wheel.name}
                    onClick={() => setSelectedWheelIdx(index)}
                    className={`w-full text-left p-4 border rounded-sm flex justify-between items-center transition-all duration-200 hover:border-gray-400 ${
                      selectedWheelIdx === index
                        ? "border-brand-red bg-red-50/10 text-brand-red font-semibold"
                        : "border-gray-200 bg-white text-gray-700"
                    }`}
                    id={`wheel-btn-${index}`}
                  >
                    <span className="text-xs">{wheel.name}</span>
                    <span className="text-xs font-mono font-medium">
                      {wheel.price === 0 ? "Included" : `+$${wheel.price.toLocaleString()}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Leather Interiors */}
            <div className="space-y-4">
              <label className="font-display font-semibold text-xs text-gray-400 tracking-wider uppercase block">
                4. PREMIUM NARE LEATHER SEATING
              </label>
              <div className="space-y-3">
                {selectedVehicle.interiors.map((interior, index) => (
                  <button
                    key={interior.name}
                    onClick={() => setSelectedInteriorIdx(index)}
                    className={`w-full text-left p-4 border rounded-sm flex justify-between items-center transition-all duration-200 hover:border-gray-400 ${
                      selectedInteriorIdx === index
                        ? "border-brand-red bg-red-50/10 text-brand-red font-semibold"
                        : "border-gray-200 bg-white text-gray-700"
                    }`}
                    id={`interior-btn-${index}`}
                  >
                    <span className="text-xs">{interior.name}</span>
                    <span className="text-xs font-mono font-medium">
                      {interior.price === 0 ? "Included" : `+$${interior.price.toLocaleString()}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Core Action Buttons - Pre-order / Book Build */}
            <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleBookBuild}
                className="flex-grow bg-brand-red hover:bg-red-700 text-white font-display text-xs tracking-widest font-bold py-4 px-6 rounded-sm transition-all duration-200 flex items-center justify-center space-x-2 shadow-md active:scale-95"
                id="studio-btn-schedule"
              >
                <Calendar className="h-4 w-4" />
                <span>BOOK TEST DRIVE WITH BUILD</span>
              </button>
              
              <button
                onClick={handleSaveBuild}
                className="border border-gray-900 hover:bg-gray-900 hover:text-white text-gray-900 font-display text-xs tracking-widest font-bold py-4 px-6 rounded-sm transition-all duration-200 flex items-center justify-center space-x-2 active:scale-95"
                id="studio-btn-save"
              >
                <Save className="h-4 w-4" />
                <span>SAVE DIGITAL BUILD</span>
              </button>
            </div>

          </div>

        </div>

        {/* SAVED DIGITAL ATELIER CONFIGURATIONS */}
        {savedBuilds.length > 0 && (
          <div className="mt-20 border-t border-gray-200 pt-12" id="saved-builds-section">
            <h2 className="font-display font-semibold text-xl tracking-wider text-gray-900 uppercase mb-6">
              YOUR SAVED BESPOKE BUILDS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedBuilds.map((build) => (
                <div key={build.id} className="bg-[#F9FAFB] border border-gray-200 p-6 rounded-sm space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[9px] text-gray-400 font-bold tracking-wider">BUILD #{build.id}</span>
                      <h4 className="font-display font-bold text-base text-gray-900">{build.vehicleName}</h4>
                    </div>
                    <button
                      onClick={() => handleClearBuild(build.id)}
                      className="text-gray-400 hover:text-brand-red text-xs font-mono font-medium"
                    >
                      REMOVE
                    </button>
                  </div>
                  
                  <div className="space-y-1 text-xs text-gray-600 font-sans">
                    <div className="flex items-center space-x-1.5">
                      <div className="h-3 w-3 rounded-full border border-gray-300" style={{ backgroundColor: build.colorHex }} />
                      <span>Paint: <strong className="font-medium text-gray-800">{build.color}</strong></span>
                    </div>
                    <div>Wheels: <strong className="font-medium text-gray-800">{build.wheels}</strong></div>
                    <div>Interior: <strong className="font-medium text-gray-800">{build.interior}</strong></div>
                  </div>

                  <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                    <span className="font-display font-bold text-gray-900">
                      {build.price.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
                    </span>
                    <button
                      onClick={() => {
                        const targetCar = VEHICLES.find((v) => v.id === build.vehicleId);
                        if (targetCar) {
                          setSelectedVehicle(targetCar);
                          const colIdx = targetCar.colors.findIndex((c) => c.name === build.color);
                          const whlIdx = targetCar.wheels.findIndex((w) => w.name === build.wheels);
                          const intIdx = targetCar.interiors.findIndex((i) => i.name === build.interior);
                          if (colIdx !== -1) setSelectedColorIdx(colIdx);
                          if (whlIdx !== -1) setSelectedWheelIdx(whlIdx);
                          if (intIdx !== -1) setSelectedInteriorIdx(intIdx);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                          onShowNotification(`Loaded Saved Build #${build.id}!`);
                        }
                      }}
                      className="text-xs font-bold text-brand-red hover:underline tracking-wider"
                    >
                      LOAD SPEC
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
