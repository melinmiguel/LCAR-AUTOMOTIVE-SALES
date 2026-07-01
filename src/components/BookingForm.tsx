/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Calendar, Clock, MapPin, Car, CheckCircle, Trash2 } from "lucide-react";
import { VEHICLES, SHOWROOM_LOCATIONS } from "../data";
import { Booking, Vehicle } from "../types";

interface BookingFormProps {
  preselectedVehicleId?: string;
  preselectedBuildDetails?: string;
  onBookingSuccess: () => void;
  onShowNotification: (msg: string) => void;
}

export default function BookingForm({
  preselectedVehicleId,
  preselectedBuildDetails,
  onBookingSuccess,
  onShowNotification
}: BookingFormProps) {
  // Booking Form State
  const [vehicleId, setVehicleId] = useState(preselectedVehicleId || VEHICLES[1].id); // Default to R-Type GT
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState(SHOWROOM_LOCATIONS[0]);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("10:00 AM");
  const [notes, setNotes] = useState(preselectedBuildDetails || "");
  const [isBooked, setIsBooked] = useState(false);
  const [activeBookings, setActiveBookings] = useState<Booking[]>([]);

  const timeSlots = [
    "09:00 AM",
    "10:30 AM",
    "12:00 PM",
    "01:30 PM",
    "03:00 PM",
    "04:30 PM",
    "06:00 PM"
  ];

  // Sync preselected vehicle when props change
  useEffect(() => {
    if (preselectedVehicleId) {
      setVehicleId(preselectedVehicleId);
    }
  }, [preselectedVehicleId]);

  useEffect(() => {
    if (preselectedBuildDetails) {
      setNotes(preselectedBuildDetails);
    }
  }, [preselectedBuildDetails]);

  // Load existing bookings
  useEffect(() => {
    const list = localStorage.getItem("lcar_showroom_bookings");
    if (list) {
      try {
        setActiveBookings(JSON.parse(list));
      } catch (e) {
        // Ignore
      }
    }
  }, [isBooked]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !email || !phone || !date) {
      onShowNotification("Please fill in all required scheduling fields.");
      return;
    }

    const newBooking: Booking = {
      id: "LC-" + Math.floor(100000 + Math.random() * 900000).toString(),
      vehicleId,
      fullName,
      email,
      phone,
      location,
      date,
      timeSlot,
      status: "Confirmed",
      dateCreated: new Date().toISOString()
    };

    const currentBookings = localStorage.getItem("lcar_showroom_bookings");
    let parsed: Booking[] = [];
    if (currentBookings) {
      try {
        parsed = JSON.parse(currentBookings);
      } catch (e) {}
    }

    const updated = [newBooking, ...parsed];
    localStorage.setItem("lcar_showroom_bookings", JSON.stringify(updated));
    setActiveBookings(updated);
    setIsBooked(true);
    onBookingSuccess();
    onShowNotification(`Luxury test drive booked successfully! Confirmation: ${newBooking.id}`);
  };

  const handleCancelBooking = (id: string) => {
    const updated = activeBookings.filter((b) => b.id !== id);
    localStorage.setItem("lcar_showroom_bookings", JSON.stringify(updated));
    setActiveBookings(updated);
    onBookingSuccess(); // refresh count in header
    onShowNotification(`Reservation ${id} has been cancelled.`);
  };

  const selectedVehicle = VEHICLES.find((v) => v.id === vehicleId) || VEHICLES[1];

  // Get tomorrow's date string as minimum date for input
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  return (
    <div className="py-12 bg-white" id="booking-form-wrapper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Scheduling Form Column */}
          <div className="lg:col-span-7 bg-gray-50 border border-gray-150 p-6 sm:p-10 rounded-sm shadow-sm">
            
            {isBooked ? (
              <div className="text-center py-10 space-y-6" id="booking-success-message">
                <div className="mx-auto h-16 w-16 bg-green-50 rounded-full flex items-center justify-center text-green-500">
                  <CheckCircle className="h-10 w-10" />
                </div>
                <h2 className="font-display font-semibold text-2xl text-gray-900 uppercase tracking-tight">
                  TEST DRIVE CONFIRMED
                </h2>
                <div className="text-sm text-gray-500 max-w-md mx-auto space-y-2 font-light leading-relaxed">
                  <p>
                    Thank you, <strong className="font-semibold text-gray-800">{fullName}</strong>. Your appointment for the <strong className="font-semibold text-gray-800">{selectedVehicle.name}</strong> has been secured at our showroom location.
                  </p>
                  <p className="font-mono text-xs text-brand-red bg-red-50/20 py-2 px-4 rounded-sm border border-brand-red/10 mt-4">
                    CONFIRMATION CODE: {activeBookings[0]?.id || "LC-XXXXXX"}
                  </p>
                </div>

                <div className="bg-white border border-gray-150 p-5 rounded-sm text-left text-xs font-mono space-y-2 max-w-sm mx-auto">
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-400">SHOWROOM</span>
                    <span className="text-gray-800 text-right">{location}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-400">APPOINTMENT</span>
                    <span className="text-gray-800">{date} at {timeSlot}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">VEHICLE</span>
                    <span className="text-brand-red font-semibold">{selectedVehicle.name}</span>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => {
                      setIsBooked(false);
                      setFullName("");
                      setEmail("");
                      setPhone("");
                      setNotes("");
                    }}
                    className="bg-brand-red hover:bg-red-700 text-white font-display text-xs tracking-widest font-bold py-3 px-8 rounded-sm transition-all duration-200 active:scale-95 cursor-pointer"
                    id="booking-btn-new"
                  >
                    SCHEDULE ANOTHER RIDE
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-6" id="booking-interactive-form">
                
                <div>
                  <h2 className="font-display font-semibold text-xl tracking-wider text-gray-900 uppercase">
                    SCHEDULE A TEST DRIVE
                  </h2>
                  <p className="font-sans text-xs text-gray-400 font-light mt-1">
                    Book a personalized driving demonstration. Experience the L-CAR difference on the asphalt with a professional specialist.
                  </p>
                  <div className="w-10 h-0.5 bg-brand-red mt-2"></div>
                </div>

                {/* Grid Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Vehicle selection */}
                  <div className="space-y-2 col-span-2 sm:col-span-1">
                    <label className="font-mono text-[10px] text-gray-400 uppercase tracking-wider block font-bold">
                      Vehicle Model *
                    </label>
                    <div className="relative">
                      <select
                        value={vehicleId}
                        onChange={(e) => setVehicleId(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-sm py-3 px-4 text-xs font-semibold text-gray-700 focus:outline-none focus:border-brand-red cursor-pointer"
                      >
                        {VEHICLES.map((car) => (
                          <option key={car.id} value={car.id}>
                            {car.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Location selection */}
                  <div className="space-y-2 col-span-2 sm:col-span-1">
                    <label className="font-mono text-[10px] text-gray-400 uppercase tracking-wider block font-bold">
                      Preferred Showroom *
                    </label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-white border border-gray-200 rounded-sm py-3 px-4 text-xs font-semibold text-gray-700 focus:outline-none focus:border-brand-red cursor-pointer"
                    >
                      {SHOWROOM_LOCATIONS.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-gray-400 uppercase tracking-wider block font-bold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Jane Doe"
                      required
                      className="w-full bg-white border border-gray-200 rounded-sm py-3 px-4 text-xs font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:border-brand-red"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-gray-400 uppercase tracking-wider block font-bold">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="e.g., jane@example.com"
                      required
                      className="w-full bg-white border border-gray-200 rounded-sm py-3 px-4 text-xs font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:border-brand-red"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-gray-400 uppercase tracking-wider block font-bold">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g., +1 (555) 019-2834"
                      required
                      className="w-full bg-white border border-gray-200 rounded-sm py-3 px-4 text-xs font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:border-brand-red"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  {/* Date Picker */}
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-gray-400 uppercase tracking-wider block font-bold">
                      Appointment Date *
                    </label>
                    <input
                      type="date"
                      required
                      min={getMinDate()}
                      className="w-full bg-white border border-gray-200 rounded-sm py-2.5 px-4 text-xs font-semibold text-gray-700 focus:outline-none focus:border-brand-red cursor-pointer"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>

                  {/* Time Slots */}
                  <div className="col-span-2 space-y-3">
                    <label className="font-mono text-[10px] text-gray-400 uppercase tracking-wider block font-bold">
                      Select Time Slot *
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`px-4 py-2 border text-xs tracking-wider font-semibold rounded-sm transition-all duration-200 cursor-pointer ${
                            timeSlot === slot
                              ? "bg-brand-red border-brand-red text-white"
                              : "bg-white border-gray-200 text-gray-600 hover:border-gray-400"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bespoke / Custom Build specs notes */}
                  <div className="col-span-2 space-y-2">
                    <label className="font-mono text-[10px] text-gray-400 uppercase tracking-wider block font-bold">
                      Additional Requests / Custom Build Specs (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Specify custom options, driver license notes, or other details..."
                      className="w-full bg-white border border-gray-200 rounded-sm py-3 px-4 text-xs font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:border-brand-red resize-none"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-brand-red hover:bg-red-700 text-white font-display text-xs tracking-widest font-bold py-4 px-6 rounded-sm transition-all duration-200 shadow-md active:scale-95 cursor-pointer"
                    id="booking-submit-btn"
                  >
                    SECURE SHOWROOM APPOINTMENT
                  </button>
                </div>

              </form>
            )}

          </div>

          {/* RIGHT: Vehicle Focus & Active Bookings Column */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Visualizer card for selected vehicle */}
            <div className="bg-[#F9FAFB] border border-gray-200 p-6 rounded-sm text-center">
              <span className="font-mono text-[9px] text-gray-400 font-bold uppercase block tracking-widest">
                DEMONSTRATOR CAR
              </span>
              <h3 className="font-display font-bold text-lg text-gray-900 mt-1 mb-4">
                {selectedVehicle.name}
              </h3>
              
              <div className="aspect-[4/3] bg-gray-100 rounded-sm overflow-hidden mb-4">
                <img
                  src={selectedVehicle.image}
                  alt={selectedVehicle.name}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-mono text-left pt-4 border-t border-gray-200">
                <div>
                  <span className="text-gray-400 block text-[9px]">ENGINE</span>
                  <span className="text-gray-800 font-semibold">{selectedVehicle.specs.engine}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[9px]">POWER</span>
                  <span className="text-gray-800 font-semibold">{selectedVehicle.specs.power}</span>
                </div>
              </div>
            </div>

            {/* List of active client appointments (My reservations) */}
            {activeBookings.length > 0 && (
              <div className="border border-gray-200 rounded-sm p-6 space-y-4 bg-white" id="active-reservations-sidebar">
                <h3 className="font-display font-semibold text-xs tracking-widest text-gray-400 uppercase">
                  ACTIVE RESERVATIONS ({activeBookings.length})
                </h3>
                <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                  {activeBookings.map((b) => {
                    const car = VEHICLES.find((v) => v.id === b.vehicleId) || selectedVehicle;
                    return (
                      <div key={b.id} className="border border-gray-100 p-4 rounded-sm space-y-3 bg-gray-50/50">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-mono text-[8px] bg-green-50 text-green-600 px-1.5 py-0.5 font-bold uppercase rounded-sm border border-green-100">
                              {b.status}
                            </span>
                            <span className="font-mono text-[9px] text-gray-400 font-semibold ml-2">#{b.id}</span>
                            <h4 className="font-display font-bold text-sm text-gray-900 mt-1">{car.name}</h4>
                          </div>
                          
                          <button
                            onClick={() => handleCancelBooking(b.id)}
                            className="text-gray-400 hover:text-brand-red transition-colors p-1"
                            title="Cancel Reservation"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="space-y-1 text-[11px] text-gray-600 font-sans">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-3.5 w-3.5 text-gray-400" />
                            <span className="truncate">{b.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-3.5 w-3.5 text-gray-400" />
                            <span>{b.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3.5 w-3.5 text-gray-400" />
                            <span>{b.timeSlot}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
