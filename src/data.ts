/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Vehicle } from "./types";

export const VEHICLES: Vehicle[] = [
  {
    id: "aero-coupe",
    name: "L-CAR Aero Coupe",
    tagline: "Uncompromised daily driving meets elegant aerodynamic flow.",
    description: "The Aero Coupe blends absolute efficiency with standard premium road performance. Crafted with high-grade steel composites and a responsive dual-overhead cam system, it is designed for drivers who demand excellence on their everyday journeys.",
    image: "/src/assets/images/entry_coupe_white_1782947859998.jpg",
    price: 95000,
    availableNow: true,
    category: "Sedan",
    specs: {
      engine: "2.0L OHC",
      power: "110 HP",
      acceleration: "10.5s",
      drive: "FWD"
    },
    colors: [
      { name: "Alabaster Satin White", hex: "#F3F4F6", price: 0 },
      { name: "Rosso Corsa Red", hex: "#E51E25", price: 1500 },
      { name: "Obsidian Metallic Black", hex: "#111111", price: 1200 },
      { name: "Carbon Grey", hex: "#4B5563", price: 1000 }
    ],
    wheels: [
      { name: "19\" Aero Satin Spoke Alloys", price: 0 },
      { name: "20\" Forged Charcoal Performance", price: 1800 }
    ],
    interiors: [
      { name: "Midnight Charcoal Cloth", price: 0 },
      { name: "Nappa Obsidian Black Leather", price: 2500 },
      { name: "Tuscan Cognac Leather", price: 3000 }
    ]
  },
  {
    id: "r-type-gt",
    name: "L-CAR R-Type GT",
    tagline: "Uncompromising performance designed for the purist.",
    description: "Engineered with a balanced power-to-weight ratio and high-revving supercharged power unit, the R-Type GT is built for immediate track response and raw mechanical connection. An automotive work of art for drivers who prioritize pure vehicle feedback.",
    image: "/src/assets/images/r_type_gt_black_1782947836830.jpg",
    price: 112500,
    category: "GT",
    specs: {
      engine: "3.0L V6 Supercharged",
      power: "480 HP",
      acceleration: "3.2s",
      drive: "RWD"
    },
    colors: [
      { name: "Obsidian Metallic Black", hex: "#111111", price: 0 },
      { name: "Alabaster Satin White", hex: "#F3F4F6", price: 900 },
      { name: "Rosso Corsa Red", hex: "#E51E25", price: 1500 },
      { name: "Carbon Grey", hex: "#4B5563", price: 1000 }
    ],
    wheels: [
      { name: "20\" Lightweight Diamond Cut GT", price: 0 },
      { name: "21\" Ultra-Forged Bronze Track Alloys", price: 3500 }
    ],
    interiors: [
      { name: "Alcantara Track Black with Red Stitching", price: 0 },
      { name: "Tuscan Cognac Premium Leather", price: 3000 },
      { name: "Arctic Ivory Perforated Leather", price: 3500 }
    ]
  },
  {
    id: "vanguard-x",
    name: "L-CAR Vanguard X",
    tagline: "Commanding presence meets exceptional capability.",
    description: "A state-of-the-art hybrid architecture that combines massive torque with sophisticated refinement. Engineered for command on any terrain, the Vanguard X defines the peak of contemporary luxury utility vehicles.",
    image: "/src/assets/images/vanguard_x_blue_1782947849229.jpg",
    price: 88000,
    category: "SUV",
    specs: {
      engine: "3.5L V6 Hybrid",
      power: "410 HP",
      acceleration: "4.8s",
      drive: "AWD"
    },
    colors: [
      { name: "Liquid Cobalt Blue", hex: "#103560", price: 0 },
      { name: "Obsidian Metallic Black", hex: "#111111", price: 1200 },
      { name: "Alabaster Satin White", hex: "#F3F4F6", price: 900 },
      { name: "Carbon Grey", hex: "#4B5563", price: 1000 }
    ],
    wheels: [
      { name: "21\" Multi-spoke Diamond Cut Premium", price: 0 },
      { name: "22\" Satin Dark Matte Black Alloys", price: 2900 }
    ],
    interiors: [
      { name: "Nappa Obsidian Black Leather", price: 0 },
      { name: "Tuscan Cognac Premium Aniline", price: 2800 },
      { name: "Arctic Ivory Perforated Leather", price: 3200 }
    ]
  },
  {
    id: "apex-r-type",
    name: "L-CAR Apex R-Type",
    tagline: "Experience uncompromised power and surgical precision.",
    description: "The absolute pinnacle of the L-CAR series. A street-legal hypercar featuring an advanced twin-turbocharger setup, racing-derived active aerodynamics, and ultra-lightweight high-modulus carbon-fiber body shells.",
    image: "/src/assets/images/hero_red_supercar_1782947821538.jpg",
    price: 345000,
    category: "Sports",
    specs: {
      engine: "4.0L twin-turbo V8",
      power: "720 HP",
      acceleration: "2.6s",
      drive: "RWD"
    },
    colors: [
      { name: "Rosso Corsa Red", hex: "#E51E25", price: 0 },
      { name: "Obsidian Metallic Black", hex: "#111111", price: 2000 },
      { name: "Carbon Grey", hex: "#4B5563", price: 1500 },
      { name: "Liquid Cobalt Blue", hex: "#103560", price: 2000 }
    ],
    wheels: [
      { name: "21\" Front / 22\" Rear Ultra-Light Monoblock", price: 0 },
      { name: "21\"/22\" Carbon Fiber Aerodisc Spokes", price: 7500 }
    ],
    interiors: [
      { name: "Minimalist Race Alcantara & Carbon Seats", price: 0 },
      { name: "Rosso Accent Perforated Sport Leather", price: 2500 }
    ]
  }
];

export const SHOWROOM_LOCATIONS = [
  "L-CAR Beverly Hills, Los Angeles",
  "L-CAR Manhattan, New York",
  "L-CAR Miami Design District, Miami",
  "L-CAR Mayfair, London",
  "L-CAR Ginza, Tokyo"
];

export const SPECIAL_OFFERS = [
  {
    id: "offer-1",
    title: "1.9% APR Promotional Financing",
    subtitle: "Available on L-CAR Vanguard X Hybrid",
    description: "Secure ultra-low interest financing on any dynamic order of the Vanguard X placed this month. Includes complimentary luxury charging home kit installation.",
    terms: "For qualified buyers through L-CAR Financial. 36-month term."
  },
  {
    id: "offer-2",
    title: "Bespoke Club Track Experience",
    subtitle: "Complimentary with L-CAR R-Type GT & Apex R-Type",
    description: "Every new R-Type delivery receives exclusive access to the L-CAR Track Academy. 2 full days of professional race instruction and private track telemetry.",
    terms: "Voucher valid for 12 months post delivery. Transport and resort stay included."
  },
  {
    id: "offer-3",
    title: "Lease the Aero Coupe from $899/mo",
    subtitle: "Unmatched performance with elite flexible ownership",
    description: "Begin your luxury automotive journey with an attractive 36-month closed-end lease. Minimal downpayment and complete global roadside coverage.",
    terms: "$7,500 due at signing. 10,000 miles/year limit."
  }
];
