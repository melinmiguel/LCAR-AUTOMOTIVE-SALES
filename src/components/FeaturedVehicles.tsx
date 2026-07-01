/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { VEHICLES } from "../data";
import { Vehicle } from "../types";

interface FeaturedVehiclesProps {
  onSelectVehicle: (vehicle: Vehicle) => void;
  onViewAllInventory: () => void;
}

export default function FeaturedVehicles({
  onSelectVehicle,
  onViewAllInventory
}: FeaturedVehiclesProps) {
  // We've modeled 4 cars in data.ts. Let's showcase the 3 featured cars matching the mockup layout:
  // Card 1: Aero Coupe (the white entry coupe, available now)
  // Card 2: R-Type GT (the black GT)
  // Card 3: Vanguard X (the blue SUV)
  const featuredIds = ["aero-coupe", "r-type-gt", "vanguard-x"];
  const featuredList = VEHICLES.filter((car) => featuredIds.includes(car.id));

  return (
    <section className="py-20 bg-[#F9FAFB]" id="featured-vehicles-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex justify-between items-end border-b border-gray-200 pb-6 mb-12">
          <div>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-wider text-gray-900 uppercase">
              FEATURED VEHICLES
            </h2>
            <div className="w-16 h-1 bg-brand-red mt-2"></div>
          </div>
          
          <button
            onClick={onViewAllInventory}
            className="group flex items-center space-x-1 font-display text-xs sm:text-sm tracking-widest font-bold text-brand-red hover:text-red-700 transition-colors"
            id="btn-view-all-inventory"
          >
            <span>VIEW FULL INVENTORY</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {featuredList.map((car) => (
            <div
              key={car.id}
              className="bg-white border border-gray-150 rounded-sm overflow-hidden flex flex-col hover:shadow-xl hover:border-gray-300 transition-all duration-300 group cursor-pointer"
              onClick={() => onSelectVehicle(car)}
              id={`featured-card-${car.id}`}
            >
              {/* Image with Badge Container */}
              <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                {car.availableNow && (
                  <span className="absolute top-4 right-4 z-10 bg-brand-red text-white font-display text-[9px] font-bold tracking-widest px-3 py-1.5 uppercase rounded-sm shadow-sm" id="available-now-badge">
                    AVAILABLE NOW
                  </span>
                )}
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Card Details Panel */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-medium text-lg sm:text-xl text-gray-900 tracking-tight group-hover:text-brand-red transition-colors mb-2">
                    {car.name}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-gray-500 font-light leading-relaxed mb-6 h-10 overflow-hidden line-clamp-2">
                    {car.tagline}
                  </p>

                  {/* Specifications Grid - Thin Lines exactly like mockup */}
                  <div className="grid grid-cols-2 gap-y-4 py-6 border-t border-b border-gray-100 mb-8 font-mono text-[10px] sm:text-xs">
                    <div>
                      <span className="text-gray-400 block uppercase mb-1">ENGINE</span>
                      <span className="text-gray-800 font-medium">{car.specs.engine}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block uppercase mb-1">POWER</span>
                      <span className="text-gray-800 font-medium">{car.specs.power}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block uppercase mb-1">0-60 MPH</span>
                      <span className="text-gray-800 font-medium">{car.specs.acceleration}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block uppercase mb-1">DRIVE</span>
                      <span className="text-gray-800 font-medium">{car.specs.drive}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Pricing & CTA bar */}
                <div className="flex justify-between items-center pt-2">
                  <div>
                    <span className="text-gray-400 text-[10px] block font-mono uppercase">EST. BASE PRICE</span>
                    <span className="font-display font-bold text-lg sm:text-xl text-gray-900">
                      From {car.price.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  
                  {/* Arrow inside circular button as shown in mockup */}
                  <div className="h-10 w-10 sm:h-12 sm:w-12 border border-gray-200 rounded-full flex items-center justify-center text-gray-900 bg-white group-hover:bg-brand-red group-hover:border-brand-red group-hover:text-white transition-all duration-300">
                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
