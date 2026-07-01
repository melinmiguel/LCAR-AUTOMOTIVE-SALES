/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Calendar, Sparkles, CheckCircle, Bell } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FeaturedVehicles from "./components/FeaturedVehicles";
import InventoryView from "./components/InventoryView";
import BespokeStudio from "./components/BespokeStudio";
import BookingForm from "./components/BookingForm";
import SpecialOffersView from "./components/SpecialOffersView";
import AboutView from "./components/AboutView";
import VehicleModal from "./components/VehicleModal";
import Footer from "./components/Footer";
import { Vehicle } from "./types";
import { VEHICLES } from "./data";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  
  // Customization & Booking Contexts
  const [targetCustomVehicle, setTargetCustomVehicle] = useState<Vehicle | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedVehicleId, setPreselectedVehicleId] = useState<string>("");
  const [preselectedBuildDetails, setPreselectedBuildDetails] = useState<string>("");
  
  // Bookings Counter state
  const [bookingCount, setBookingCount] = useState(0);

  // Toast Notification state
  const [notification, setNotification] = useState<string | null>(null);

  // Sync Booking Count on Mount & Update
  const updateBookingCount = () => {
    const list = localStorage.getItem("lcar_showroom_bookings");
    if (list) {
      try {
        const parsed = JSON.parse(list);
        setBookingCount(parsed.length || 0);
      } catch (e) {
        setBookingCount(0);
      }
    } else {
      setBookingCount(0);
    }
  };

  useEffect(() => {
    updateBookingCount();
  }, []);

  // Show customized floating toast alerts
  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  // Triggers when booking from any screen
  const handleOpenBooking = (vehicleId: string = "", buildDetails: string = "") => {
    setPreselectedVehicleId(vehicleId);
    setPreselectedBuildDetails(buildDetails);
    setBookingOpen(true);
  };

  // Triggers when selecting "Customize" in card/modal
  const handleSelectForCustomization = (vehicle: Vehicle) => {
    setTargetCustomVehicle(vehicle);
    setActiveTab("services");
    setSelectedVehicle(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
    showNotification(`Loaded ${vehicle.name} into the Bespoke Atelier.`);
  };

  // Triggers when user claims an offer
  const handleClaimOffer = (vehicleId: string, offerTitle: string) => {
    const carName = VEHICLES.find((v) => v.id === vehicleId)?.name || "L-CAR";
    handleOpenBooking(vehicleId, `Inquiry for promotional offer: "${offerTitle}" regarding ${carName}.`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900 selection:bg-brand-red selection:text-white" id="lcar-app-root">
      
      {/* Header element */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenBookingManager={() => handleOpenBooking()}
        bookingCount={bookingCount}
      />

      {/* Main Multi-Screen Controller */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            {activeTab === "home" && (
              <>
                <Hero
                  onExploreVehicle={(id) => {
                    const car = VEHICLES.find((v) => v.id === id);
                    if (car) setSelectedVehicle(car);
                  }}
                  onBookVehicle={(id) => handleOpenBooking(id)}
                />
                <FeaturedVehicles
                  onSelectVehicle={(car) => setSelectedVehicle(car)}
                  onViewAllInventory={() => setActiveTab("inventory")}
                />
              </>
            )}

            {activeTab === "inventory" && (
              <InventoryView 
                onSelectVehicle={(car) => setSelectedVehicle(car)} 
              />
            )}

            {activeTab === "services" && (
              <BespokeStudio
                initialVehicle={targetCustomVehicle || VEHICLES[1]}
                onBookWithBuild={(id, details) => handleOpenBooking(id, details)}
                onShowNotification={showNotification}
              />
            )}

            {activeTab === "offers" && (
              <SpecialOffersView 
                onClaimOffer={handleClaimOffer} 
              />
            )}

            {activeTab === "about" && (
              <AboutView />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer component */}
      <Footer setActiveTab={setActiveTab} />

      {/* OVERLAY: Dynamic Vehicle Detail Modal Drawer */}
      <VehicleModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onSelectForCustomization={handleSelectForCustomization}
        onSelectForBooking={(id) => {
          setSelectedVehicle(null);
          handleOpenBooking(id);
        }}
      />

      {/* OVERLAY: Full-Screen Luxury Test-Drive Booking Module */}
      {bookingOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8"
          id="booking-overlay-modal"
          onClick={() => setBookingOpen(false)}
        >
          <div 
            className="bg-white border border-gray-100 rounded-sm w-full max-w-4xl max-h-[92vh] overflow-y-auto relative shadow-2xl animate-in fade-in slide-in-from-bottom duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Overlay Close Button */}
            <button
              onClick={() => setBookingOpen(false)}
              className="absolute top-5 right-5 z-10 bg-gray-150 hover:bg-brand-red text-gray-800 hover:text-white p-2.5 rounded-full transition-all duration-200 active:scale-95"
              id="booking-close-btn"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Injected Form Component */}
            <BookingForm
              preselectedVehicleId={preselectedVehicleId}
              preselectedBuildDetails={preselectedBuildDetails}
              onBookingSuccess={() => {
                updateBookingCount();
              }}
              onShowNotification={showNotification}
            />
          </div>
        </div>
      )}

      {/* CLIENT SIDE FLOATING TOAST ALERTS */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-brand-dark border border-white/15 text-white py-4 px-6 rounded-sm shadow-2xl flex items-center space-x-3 max-w-md font-sans"
            id="toast-notification"
          >
            <div className="h-8 w-8 bg-brand-red/10 border border-brand-red/20 rounded-full flex items-center justify-center text-brand-red flex-shrink-0 animate-pulse">
              <Bell className="h-4 w-4" />
            </div>
            <p className="text-xs sm:text-sm font-light text-gray-200 leading-relaxed">
              {notification}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
