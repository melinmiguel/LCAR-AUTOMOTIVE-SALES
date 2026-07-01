/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const links = [
    { label: "PRIVACY POLICY", id: "privacy" },
    { label: "TERMS OF SERVICE", id: "terms" },
    { label: "CONTACT US", id: "about" },
    { label: "CAREERS", id: "careers" },
    { label: "PRESS", id: "press" }
  ];

  return (
    <footer className="bg-brand-dark text-white py-16 border-t border-white/5" id="lcar-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top bar with branding and links */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 pb-12 border-b border-white/10">
          
          {/* Logo & Slogan */}
          <div className="space-y-2 select-none">
            <div 
              className="flex items-center cursor-pointer"
              onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              id="footer-logo"
            >
              <span className="font-display font-bold text-3xl text-brand-red tracking-tight">L</span>
              <span className="font-display font-medium text-2xl text-white tracking-wide">-CAR</span>
            </div>
            <p className="font-sans text-xs text-gray-400 tracking-wider uppercase font-light">
              Automotive Excellence.
            </p>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  if (link.id === "about") {
                    setActiveTab("about");
                  } else {
                    // Navigate home or simple fallback
                    setActiveTab("home");
                  }
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="font-display text-[10px] tracking-widest font-semibold text-gray-400 hover:text-white transition-colors"
                id={`footer-link-${link.id}`}
              >
                {link.label}
              </button>
            ))}
          </nav>

        </div>

        {/* Bottom copyright details */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-[10px] font-mono text-gray-500 gap-4">
          <p>© 2026 L-CAR Automotive Excellence. All rights reserved.</p>
          <div className="flex space-x-4">
            <span className="hover:text-white transition-colors cursor-pointer">Global Headquarters</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer">Bespoke Production Labs</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
