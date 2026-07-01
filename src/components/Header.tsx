/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, User, Menu, X, Calendar, ClipboardList } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBookingManager: () => void;
  bookingCount: number;
}

export default function Header({
  activeTab,
  setActiveTab,
  onOpenBookingManager,
  bookingCount
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigationItems = [
    { id: "home", label: "HOME" },
    { id: "inventory", label: "INVENTORY" },
    { id: "offers", label: "SPECIAL OFFERS" },
    { id: "services", label: "SERVICES" },
    { id: "about", label: "ABOUT" }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer select-none"
            onClick={() => { setActiveTab("home"); setMobileMenuOpen(false); }}
            id="header-logo"
          >
            <div className="flex items-center space-x-1">
              <span className="font-display font-bold text-3xl text-brand-red tracking-tight">L</span>
              <span className="font-display font-medium text-2xl text-gray-900 tracking-wide">-CAR</span>
            </div>
            {/* Subtle underline on Logo to mirror mockup */}
            <div className="w-8 h-0.5 bg-brand-red absolute translate-y-4 ml-1"></div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 lg:space-x-12">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`font-display text-xs tracking-widest font-semibold transition-all duration-200 relative pb-2 pt-1 hover:text-brand-red ${
                  activeTab === item.id 
                    ? "text-brand-red border-b-2 border-brand-red" 
                    : "text-gray-600 border-b-2 border-transparent"
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Interactive Search */}
            <div className="relative">
              {searchOpen ? (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center bg-gray-50 border border-gray-200 rounded-full px-3 py-1 w-64 transition-all duration-300">
                  <input
                    type="text"
                    placeholder="Search models or specs..."
                    className="bg-transparent text-xs text-gray-800 focus:outline-none w-full"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        setActiveTab("inventory");
                        setSearchOpen(false);
                      }
                    }}
                    autoFocus
                  />
                  <button onClick={() => setSearchOpen(false)}>
                    <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setSearchOpen(true)}
                  className="text-gray-700 hover:text-brand-red transition-colors p-2"
                  title="Search"
                  id="action-search"
                >
                  <Search className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Bookings / Dashboard Icon */}
            <button
              onClick={onOpenBookingManager}
              className="text-gray-700 hover:text-brand-red transition-colors p-2 relative flex items-center"
              title="My Showroom Bookings"
              id="action-bookings"
            >
              <User className="h-5 w-5" />
              {bookingCount > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 bg-brand-red text-[10px] font-bold text-white flex items-center justify-center rounded-full border border-white animate-pulse">
                  {bookingCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={onOpenBookingManager}
              className="text-gray-700 p-2 relative"
              id="mobile-action-bookings"
            >
              <User className="h-5 w-5" />
              {bookingCount > 0 && (
                <span className="absolute top-1 right-1 h-3.5 w-3.5 bg-brand-red text-[9px] font-bold text-white flex items-center justify-center rounded-full">
                  {bookingCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 p-2"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 py-4 px-6 space-y-3 absolute w-full left-0 shadow-lg z-50">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left py-2 font-display text-sm tracking-widest font-semibold hover:text-brand-red ${
                activeTab === item.id ? "text-brand-red" : "text-gray-700"
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-gray-100 flex justify-between items-center">
            <span className="text-xs text-gray-500 font-mono">L-CAR Digital Showroom</span>
            <button
              onClick={() => {
                onOpenBookingManager();
                setMobileMenuOpen(false);
              }}
              className="text-xs font-semibold text-brand-red flex items-center space-x-1"
            >
              <Calendar className="h-4 w-4" />
              <span>MY BOOKINGS ({bookingCount})</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
