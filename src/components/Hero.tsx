/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { VEHICLES } from "../data";
import { Vehicle } from "../types";

interface HeroProps {
  onExploreVehicle: (vehicleId: string) => void;
  onBookVehicle: (vehicleId: string) => void;
}

export default function Hero({ onExploreVehicle, onBookVehicle }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      vehicleId: "apex-r-type",
      title: "The Apex of Engineering",
      subtitle: "Experience uncompromised power and surgical precision. Discover the new L-CAR R-Type series.",
      image: VEHICLES.find((v) => v.id === "apex-r-type")?.image || "",
      buttonText: "EXPLORE R-TYPE",
      badge: "LIMITED SERIES"
    },
    {
      vehicleId: "r-type-gt",
      title: "Uncompromising Precision",
      subtitle: "Pure German-engineered race performance sculpted for the streets. Feel the mechanical feedback of a true legend.",
      image: VEHICLES.find((v) => v.id === "r-type-gt")?.image || "",
      buttonText: "EXPLORE R-TYPE GT",
      badge: "TRACK FOCUS"
    },
    {
      vehicleId: "vanguard-x",
      title: "Commanding Presence",
      subtitle: "Sleek metropolitan aesthetic meets advanced hybrid performance. Drive with quiet elegance and total control.",
      image: VEHICLES.find((v) => v.id === "vanguard-x")?.image || "",
      buttonText: "EXPLORE VANGUARD X",
      badge: "EXCLUSIVE HYBRID"
    }
  ];

  // Auto slide every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <div className="relative h-[85vh] min-h-[550px] max-h-[850px] w-full bg-black overflow-hidden select-none" id="hero-carousel">
      
      {/* Background Image Slider with AnimatePresence */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Dark Overlay gradient to ensure maximum text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 z-10" />
            
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Glass Text Box & CTA Panel - Mockup alignment (bottom left corner floating) */}
      <div className="absolute inset-0 z-20 flex items-end md:items-center justify-start max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-0">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-black/40 backdrop-blur-md border border-white/10 p-6 md:p-10 rounded-sm max-w-xl text-white shadow-2xl relative"
          id="hero-floating-card"
        >
          {/* Tag badge */}
          <span className="font-mono text-[10px] tracking-widest text-brand-red font-bold uppercase mb-3 block">
            {slide.badge}
          </span>
          
          <h1 className="font-display font-medium text-4xl sm:text-5xl tracking-tight leading-tight mb-4 text-white">
            {slide.title}
          </h1>
          
          <p className="font-sans text-sm md:text-base text-gray-300 font-light leading-relaxed mb-8">
            {slide.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onExploreVehicle(slide.vehicleId)}
              className="bg-brand-red hover:bg-red-700 text-white font-display text-xs tracking-widest font-bold py-4 px-8 rounded-sm transition-all duration-200 shadow-md hover:shadow-red-900/30 flex items-center justify-center space-x-2 active:scale-95"
              id="hero-btn-explore"
            >
              <span>{slide.buttonText}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onBookVehicle(slide.vehicleId)}
              className="border border-white hover:bg-white hover:text-black text-white font-display text-xs tracking-widest font-bold py-4 px-8 rounded-sm transition-all duration-200 flex items-center justify-center active:scale-95"
              id="hero-btn-test-drive"
            >
              BOOK A TEST DRIVE
            </button>
          </div>
        </motion.div>
      </div>

      {/* Slide Navigation Controls - Bottom Right Placement */}
      <div className="absolute bottom-8 right-4 sm:right-12 z-30 flex items-center space-x-4">
        
        {/* Slide Counter Indicator */}
        <div className="font-mono text-xs text-white/50 tracking-wider">
          <span className="text-white font-bold">{(currentSlide + 1).toString().padStart(2, "0")}</span>
          <span className="mx-1">/</span>
          <span>{slides.length.toString().padStart(2, "0")}</span>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={handlePrev}
            className="h-10 w-10 border border-white/20 rounded-sm flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-200 active:scale-90"
            aria-label="Previous Slide"
            id="hero-prev-btn"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={handleNext}
            className="h-10 w-10 border border-white/20 rounded-sm flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-200 active:scale-90"
            aria-label="Next Slide"
            id="hero-next-btn"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
