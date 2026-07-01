/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { Search, SlidersHorizontal, ArrowUpDown, ArrowRight } from "lucide-react";
import { VEHICLES } from "../data";
import { Vehicle } from "../types";

interface InventoryViewProps {
  onSelectVehicle: (vehicle: Vehicle) => void;
}

export default function InventoryView({ onSelectVehicle }: InventoryViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("price-asc");

  const categories = ["All", "Sports", "GT", "SUV", "Sedan"];

  // Filter and sort the inventory list
  const filteredVehicles = useMemo(() => {
    return VEHICLES.filter((car) => {
      const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            car.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            car.specs.engine.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === "All" || car.category === selectedCategory;

      return matchesSearch && matchesCategory;
    }).sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "power-desc":
          const getHP = (str: string) => parseInt(str.replace(/\D/g, ""), 10) || 0;
          return getHP(b.specs.power) - getHP(a.specs.power);
        case "acceleration-asc":
          const getSecs = (str: string) => parseFloat(str.replace("s", "")) || 10;
          return getSecs(a.specs.acceleration) - getSecs(b.specs.acceleration);
        default:
          return 0;
      }
    });
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="py-12 bg-gray-50 min-h-screen" id="inventory-view-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="mb-10 text-center md:text-left">
          <span className="font-mono text-xs tracking-widest text-brand-red font-bold uppercase block mb-2">
            L-CAR SHOWROOM
          </span>
          <h1 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight text-gray-900 uppercase">
            DIGITAL INVENTORY
          </h1>
          <p className="font-sans text-sm text-gray-500 max-w-xl font-light mt-2">
            Explore our meticulously engineered fleet. Filter, sort, and select any model to view technical specs and start your bespoke customization.
          </p>
        </div>

        {/* Filter / Search Controls Bar */}
        <div className="bg-white border border-gray-200 rounded-sm p-6 mb-10 flex flex-col lg:flex-row gap-6 items-center justify-between shadow-sm">
          
          {/* Search Box */}
          <div className="relative w-full lg:max-w-xs flex items-center bg-gray-50 border border-gray-200 rounded-sm px-4 py-3">
            <Search className="h-4 w-4 text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search vehicles..."
              className="bg-transparent text-sm text-gray-800 placeholder-gray-400 focus:outline-none w-full font-light"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Category Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full lg:w-auto">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 mr-2 hidden md:inline">
              TYPE:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`font-display text-xs tracking-wider px-4 py-2 border rounded-sm font-semibold transition-all duration-200 ${
                  selectedCategory === cat
                    ? "bg-brand-red border-brand-red text-white"
                    : "bg-white border-gray-200 text-gray-600 hover:border-gray-400"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Sort Menu */}
          <div className="flex items-center space-x-3 w-full lg:w-auto justify-end border-t lg:border-t-0 pt-4 lg:pt-0 border-gray-100">
            <ArrowUpDown className="h-4 w-4 text-gray-400" />
            <span className="text-xs text-gray-500 font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-gray-200 rounded-sm text-xs font-semibold py-2 px-3 text-gray-700 focus:outline-none focus:border-brand-red cursor-pointer"
            >
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="power-desc">Power: Highest First</option>
              <option value="acceleration-asc">0-60 MPH: Fastest First</option>
            </select>
          </div>

        </div>

        {/* Results Counter */}
        <div className="mb-6 flex justify-between items-center font-mono text-[11px] text-gray-500 px-1">
          <span>SHOWING {filteredVehicles.length} OF {VEHICLES.length} VEHICLES</span>
          {searchQuery || selectedCategory !== "All" ? (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="text-brand-red hover:underline font-bold"
            >
              CLEAR ALL FILTERS
            </button>
          ) : null}
        </div>

        {/* Vehicles Grid */}
        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.map((car) => (
              <div
                key={car.id}
                className="bg-white border border-gray-150 rounded-sm overflow-hidden flex flex-col hover:shadow-xl hover:border-gray-300 transition-all duration-300 group cursor-pointer"
                onClick={() => onSelectVehicle(car)}
                id={`inventory-card-${car.id}`}
              >
                {/* Visual Header */}
                <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                  {car.availableNow && (
                    <span className="absolute top-3 right-3 bg-brand-red text-white font-display text-[9px] font-bold tracking-widest px-3 py-1 uppercase rounded-sm shadow-sm">
                      AVAILABLE NOW
                    </span>
                  )}
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-white font-mono text-[9px] font-bold tracking-widest px-2.5 py-1 uppercase rounded-sm">
                    {car.category}
                  </div>
                </div>

                {/* Info Segment */}
                <div className="p-6 flex-grow flex flex-col justify-between bg-white border-t border-gray-55">
                  <div>
                    <h3 className="font-display font-semibold text-lg text-gray-900 tracking-tight group-hover:text-brand-red transition-colors mb-1">
                      {car.name}
                    </h3>
                    <p className="font-sans text-xs text-gray-400 font-light h-10 overflow-hidden line-clamp-2 leading-relaxed mb-4">
                      {car.tagline}
                    </p>

                    {/* Specifications List */}
                    <div className="grid grid-cols-2 gap-y-3 py-4 border-t border-b border-gray-100 mb-6 font-mono text-[10px]">
                      <div className="flex flex-col">
                        <span className="text-gray-400 uppercase text-[9px]">ENGINE</span>
                        <span className="text-gray-800 font-semibold">{car.specs.engine}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-gray-400 uppercase text-[9px]">POWER</span>
                        <span className="text-gray-800 font-semibold">{car.specs.power}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-gray-400 uppercase text-[9px]">0-60 MPH</span>
                        <span className="text-gray-800 font-semibold">{car.specs.acceleration}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-gray-400 uppercase text-[9px]">DRIVE</span>
                        <span className="text-gray-800 font-semibold">{car.specs.drive}</span>
                      </div>
                    </div>
                  </div>

                  {/* Price and Action */}
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-gray-400 text-[9px] block font-mono uppercase">EST. BASE PRICE</span>
                      <span className="font-display font-bold text-base text-gray-900">
                        {car.price.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
                      </span>
                    </div>
                    
                    <div className="h-10 w-10 border border-gray-200 rounded-full flex items-center justify-center text-gray-900 bg-white group-hover:bg-brand-red group-hover:border-brand-red group-hover:text-white transition-all duration-300">
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-gray-200 rounded-sm shadow-sm p-8">
            <h3 className="font-display font-medium text-lg text-gray-800 mb-2">NO VEHICLES MATCHING SEARCH</h3>
            <p className="font-sans text-sm text-gray-400 max-w-md mx-auto mb-6">
              We couldn't find any luxury models that fit your criteria. Try adjusting your search query or selecting a different type.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="bg-brand-red text-white text-xs tracking-widest font-bold font-display py-3 px-6 rounded-sm hover:bg-red-700 transition-colors"
            >
              RESET ALL SELECTIONS
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
