/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VehicleSpecs {
  engine: string;
  power: string;
  acceleration: string; // e.g., "3.2s"
  drive: string; // e.g., "RWD"
}

export interface Vehicle {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  price: number;
  specs: VehicleSpecs;
  availableNow?: boolean;
  category: "Sports" | "GT" | "SUV" | "Sedan";
  colors: { name: string; hex: string; price: number }[];
  wheels: { name: string; price: number }[];
  interiors: { name: string; price: number }[];
}

export interface CustomBuild {
  id: string;
  vehicleId: string;
  colorName: string;
  colorHex: string;
  wheelsName: string;
  interiorName: string;
  totalPrice: number;
  dateCreated: string;
}

export interface Booking {
  id: string;
  vehicleId: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  date: string;
  timeSlot: string;
  status: "Confirmed" | "Cancelled";
  dateCreated: string;
}
