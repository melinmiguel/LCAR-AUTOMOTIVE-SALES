/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, Calendar, Settings, ArrowRight, Shield } from "lucide-react";
import { Vehicle } from "../types";

interface VehicleModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onSelectForCustomization: (vehicle: Vehicle) => void;
  onSelectForBooking: (vehicleId: string) => void;
}

export default function VehicleModal({
  vehicle,
  onClose,
  onSelectForCustomization,
  onSelectForBooking
}: VehicleModalProps) {
  if (!vehicle) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10"
      id="vehicle-details-modal"
      onClick={onClose}
    >
      {/* Modal Card Content Container */}
      <div 
        className="bg-white border border-gray-100 rounded-sm w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row relative shadow-2xl animate-in fade-in zoom-in duration-350"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Absolute Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black/80 hover:bg-brand-red text-white p-2 rounded-full transition-colors active:scale-95"
          id="modal-close-btn"
        >
          <X className="h-5 w-5" />
        </button>

        {/* LEFT: Massive Render Showcase */}
        <div className="md:w-1/2 bg-gray-50 flex flex-col justify-between p-6 sm:p-10 border-b md:border-b-0 md:border-r border-gray-150">
          <div>
            <span className="font-mono text-[9px] bg-black text-white px-2.5 py-1 font-bold uppercase rounded-sm tracking-wider">
              {vehicle.category} SERIES
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 mt-3">{vehicle.name}</h2>
            <p className="font-sans text-xs text-brand-red font-medium tracking-wide mt-1 uppercase">
              {vehicle.tagline}
            </p>
          </div>

          <div className="my-8 aspect-[4/3] rounded-sm overflow-hidden bg-white border border-gray-100 flex items-center justify-center">
            <img
              src={vehicle.image}
              alt={vehicle.name}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="bg-white border border-gray-150 p-4 rounded-sm flex items-center space-x-3 text-xs font-sans font-light">
            <Shield className="h-5 w-5 text-brand-red flex-shrink-0" />
            <p className="text-gray-500">
              Includes <strong className="font-semibold text-gray-800">4-Year L-CAR Concierge Warranty</strong> and roadside high-performance assistance.
            </p>
          </div>
        </div>

        {/* RIGHT: Complete Tech Data & Navigation CTAs */}
        <div className="md:w-1/2 p-6 sm:p-10 flex flex-col justify-between space-y-8 bg-white">
          <div className="space-y-6">
            <div>
              <h3 className="font-mono text-[10px] text-gray-400 font-bold uppercase tracking-wider block">
                ENGINEERING PROFILE & BIOGRAPHY
              </h3>
              <p className="font-sans text-xs sm:text-sm text-gray-600 font-light leading-relaxed mt-2">
                {vehicle.description}
              </p>
            </div>

            {/* In-depth Specs Layout */}
            <div className="space-y-3">
              <h4 className="font-mono text-[10px] text-gray-400 font-bold uppercase tracking-wider block">
                TECHNICAL DATA SHEETS
              </h4>
              
              <div className="grid grid-cols-2 gap-3 font-mono text-[11px] sm:text-xs">
                <div className="bg-gray-50 p-3 rounded-sm border border-gray-100">
                  <span className="text-gray-400 block text-[9px]">ENGINE BLOCK</span>
                  <span className="text-gray-800 font-bold">{vehicle.specs.engine}</span>
                </div>
                <div className="bg-gray-50 p-3 rounded-sm border border-gray-100">
                  <span className="text-gray-400 block text-[9px]">HORSEPOWER Output</span>
                  <span className="text-gray-800 font-bold">{vehicle.specs.power}</span>
                </div>
                <div className="bg-gray-50 p-3 rounded-sm border border-gray-100">
                  <span className="text-gray-400 block text-[9px]">0-60 MPH Acceleration</span>
                  <span className="text-gray-800 font-bold">{vehicle.specs.acceleration}</span>
                </div>
                <div className="bg-gray-50 p-3 rounded-sm border border-gray-100">
                  <span className="text-gray-400 block text-[9px]">DRIVE TYPE Configuration</span>
                  <span className="text-gray-800 font-bold">{vehicle.specs.drive}</span>
                </div>
              </div>
            </div>

            {/* Custom Palette Preview chips */}
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-gray-400 font-bold uppercase tracking-wider block">
                AVAILABLE COLOR COATINGS ({vehicle.colors.length})
              </span>
              <div className="flex space-x-2">
                {vehicle.colors.map((c) => (
                  <div
                    key={c.name}
                    className="h-6 w-6 rounded-full border border-gray-200 shadow-sm"
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

          </div>

          {/* Pricing and Action CTAs */}
          <div className="pt-6 border-t border-gray-200 space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-gray-400 text-[10px] block font-mono uppercase">ESTIMATED EST. BASE PRICE</span>
                <span className="font-display font-extrabold text-2xl text-gray-900">
                  {vehicle.price.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
                </span>
              </div>
              <span className="text-xs font-mono text-gray-400 font-medium">Excluding local taxes</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {/* Customize Button */}
              <button
                onClick={() => onSelectForCustomization(vehicle)}
                className="bg-gray-900 hover:bg-brand-red text-white font-display text-xs tracking-widest font-bold py-4 px-4 rounded-sm transition-all duration-300 flex items-center justify-center space-x-2 active:scale-95 cursor-pointer"
                id="modal-btn-customize"
              >
                <Settings className="h-4 w-4" />
                <span>CUSTOMIZE SPEC</span>
              </button>

              {/* Book Test Drive Button */}
              <button
                onClick={() => onSelectForBooking(vehicle.id)}
                className="border border-gray-950 hover:bg-gray-950 hover:text-white text-gray-950 font-display text-xs tracking-widest font-bold py-4 px-4 rounded-sm transition-all duration-300 flex items-center justify-center space-x-2 active:scale-95 cursor-pointer"
                id="modal-btn-schedule"
              >
                <Calendar className="h-4 w-4" />
                <span>BOOK TEST DRIVE</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
