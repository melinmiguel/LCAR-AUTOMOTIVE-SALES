/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";
import { SPECIAL_OFFERS } from "../data";

interface SpecialOffersProps {
  onClaimOffer: (vehicleId: string, offerTitle: string) => void;
}

export default function SpecialOffersView({ onClaimOffer }: SpecialOffersProps) {
  return (
    <div className="py-12 bg-gray-50 min-h-screen" id="special-offers-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center md:text-left mb-12">
          <span className="font-mono text-xs tracking-widest text-brand-red font-bold uppercase block mb-2">
            EXCLUSIVE INCENTIVES
          </span>
          <h1 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight text-gray-900 uppercase">
            SPECIAL OFFERING SQUAD
          </h1>
          <p className="font-sans text-sm text-gray-500 max-w-xl font-light mt-2">
            Discover tailored purchase plans, promotional lease programs, and track training vouchers crafted to simplify your transition to luxury high performance.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {SPECIAL_OFFERS.map((offer) => {
            // Determine vehicle target helper
            let targetVehicleId = "r-type-gt";
            if (offer.id === "offer-1") targetVehicleId = "vanguard-x";
            if (offer.id === "offer-3") targetVehicleId = "aero-coupe";

            return (
              <div
                key={offer.id}
                className="bg-white border border-gray-200 rounded-sm p-8 flex flex-col justify-between hover:shadow-lg transition-all duration-300 relative group"
                id={`offer-card-${offer.id}`}
              >
                {/* Red outline hover indicator */}
                <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-brand-red transition-all duration-300 rounded-t-sm" />

                <div className="space-y-4">
                  <div className="flex items-center space-x-2 text-brand-red">
                    <Sparkles className="h-5 w-5" />
                    <span className="font-mono text-[10px] font-bold tracking-widest uppercase">
                      ACTIVE OPPORTUNITY
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-gray-900 tracking-tight leading-snug">
                    {offer.title}
                  </h3>
                  
                  <p className="font-sans text-xs text-brand-red font-semibold uppercase tracking-wider">
                    {offer.subtitle}
                  </p>

                  <p className="font-sans text-xs text-gray-500 font-light leading-relaxed pt-2">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-8 space-y-4">
                  {/* Terms text */}
                  <p className="font-mono text-[9px] text-gray-400 border-t border-gray-100 pt-4 leading-relaxed">
                    * {offer.terms}
                  </p>

                  <button
                    onClick={() => onClaimOffer(targetVehicleId, offer.title)}
                    className="w-full bg-gray-900 hover:bg-brand-red hover:text-white text-white font-display text-xs tracking-widest font-bold py-3.5 px-4 rounded-sm transition-all duration-300 flex items-center justify-center space-x-2"
                    id={`claim-offer-btn-${offer.id}`}
                  >
                    <span>REQUEST SPECIAL OFFER</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust banner */}
        <div className="bg-white border border-gray-150 p-6 sm:p-10 rounded-sm flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm">
          <div className="flex items-start space-x-4 max-w-xl">
            <div className="h-12 w-12 rounded-full bg-red-50 flex items-center justify-center text-brand-red flex-shrink-0 mt-1">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-sm text-gray-900 uppercase tracking-wide">
                L-CAR SIGNATURE GUARANTEE
              </h4>
              <p className="font-sans text-xs text-gray-400 font-light leading-relaxed mt-1">
                Every vehicle transaction includes our comprehensive Ultimate Care Program, 24/7 client roadside dispatch, and transparent, non-negotiated client-centric pricing models.
              </p>
            </div>
          </div>
          <div className="flex-shrink-0 w-full md:w-auto text-center">
            <span className="font-mono text-[10px] text-gray-400 block mb-2">HAVE PURCHASING QUESTIONS?</span>
            <a 
              href="mailto:concierge@l-car.example.com" 
              className="text-xs font-bold text-brand-red hover:underline tracking-wider font-display uppercase"
            >
              Contact Finance Concierge
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
