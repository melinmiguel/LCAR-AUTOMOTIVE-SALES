/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Compass, Award, ShieldAlert, MapPin, Phone, Mail } from "lucide-react";

export default function AboutView() {
  const values = [
    {
      icon: <Compass className="h-6 w-6 text-brand-red" />,
      title: "UNCOMPROMISED VISION",
      desc: "We don't build appliances. We craft pure mechanical sculptures. Every line of an L-CAR is sculpted to cut air with absolute stability and stimulate driver passion."
    },
    {
      icon: <Award className="h-6 w-6 text-brand-red" />,
      title: "SURGICAL ENGINEERING",
      desc: "Our vehicles employ track-grade suspension, balanced chassis weight distribution, and advanced multi-link engine platforms to ensure unyielding stability on wet or dry asphalt."
    },
    {
      icon: <ShieldAlert className="h-6 w-6 text-brand-red" />,
      title: "PREMIUM CONCIERGE",
      desc: "Ownership is an entry ticket to an elite global family. From bespoke studio configuration to direct container delivery, L-CAR client specialists assist you at every coordinate."
    }
  ];

  const showrooms = [
    {
      city: "Beverly Hills",
      address: "9450 Wilshire Blvd, Beverly Hills, CA 90212",
      phone: "+1 (310) 555-0100",
      email: "beverly@l-car.example.com",
      hours: "Mon-Sat: 10AM - 6PM | Sun: Closed"
    },
    {
      city: "Manhattan",
      address: "711 5th Ave, New York, NY 10022",
      phone: "+1 (212) 555-0122",
      email: "manhattan@l-car.example.com",
      hours: "Mon-Sat: 10AM - 7PM | Sun: 12PM - 5PM"
    },
    {
      city: "Miami",
      address: "140 NE 39th St, Miami, FL 33137",
      phone: "+1 (305) 555-0185",
      email: "miami@l-car.example.com",
      hours: "Mon-Sat: 10AM - 6PM | Sun: Closed"
    },
    {
      city: "London",
      address: "24 Bruton St, London W1J 6GD, UK",
      phone: "+44 20 7946 0912",
      email: "london@l-car.example.com",
      hours: "Mon-Fri: 9AM - 6PM | Sat: 10AM - 5PM"
    }
  ];

  return (
    <div className="bg-white min-h-screen" id="about-page-view">
      
      {/* Brand Hero Banner */}
      <div className="relative bg-black text-white py-24 sm:py-32 px-6 overflow-hidden">
        {/* Subtle geometric lines */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <span className="font-mono text-xs tracking-widest text-brand-red font-bold uppercase">
            ESTABLISHED IN AUTOMOTIVE EXCELLENCE
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-6xl tracking-tight uppercase">
            THE L-CAR PHILOSOPHY
          </h1>
          <p className="font-sans text-sm sm:text-lg text-gray-300 font-light leading-relaxed max-w-2xl mx-auto">
            We operate at the intersections of racing performance and meticulous hand-craftsmanship. Every chassis is built to provide unfiltered driver connection, proving that absolute beauty and savage power can coexist.
          </p>
        </div>
      </div>

      {/* Core Values values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {values.map((v) => (
            <div key={v.title} className="space-y-4 border-l-2 border-gray-100 pl-6 py-2">
              <div className="h-10 w-10 flex items-center">{v.icon}</div>
              <h3 className="font-display font-bold text-sm tracking-widest text-gray-900 uppercase">
                {v.title}
              </h3>
              <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Showroom network network */}
      <div className="bg-gray-50 py-20 border-t border-gray-100" id="showrooms-network-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center md:text-left mb-12">
            <span className="font-mono text-xs tracking-widest text-brand-red font-bold uppercase block mb-2">
              GLOBAL ATELIER NETWORK
            </span>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-gray-900 uppercase">
              VISIT OUR SHOWROOMS
            </h2>
            <div className="w-12 h-1 bg-brand-red mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {showrooms.map((shop) => (
              <div 
                key={shop.city} 
                className="bg-white border border-gray-150 p-6 rounded-sm space-y-4 hover:border-gray-300 transition-colors"
                id={`showroom-${shop.city.toLowerCase()}`}
              >
                <div>
                  <span className="text-[10px] font-mono text-brand-red font-bold uppercase tracking-wider block">ATELIER</span>
                  <h4 className="font-display font-bold text-lg text-gray-900">{shop.city}</h4>
                </div>

                <div className="space-y-3 text-xs text-gray-600 font-sans font-light">
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <span>{shop.address}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-400 flex-shrink-0" />
                    <span>{shop.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-400 flex-shrink-0" />
                    <span>{shop.email}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 font-mono text-[9px] text-gray-400">
                  {shop.hours}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
}
