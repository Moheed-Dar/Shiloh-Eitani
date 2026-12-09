"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Menu, X, MessageCircle } from "lucide-react";
import FullscreenMenu from "@/components/ui/FullscreenMenu";
import { CONTACT_INFO } from "@/lib/constants";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Theme tokens — flip when navbar turns white
  const ink = scrolled ? "#0A2D28" : "#FFF7F0";      // main text color
  const accent = scrolled ? "#019586" : "#20B2B8";   // teal accent (darker on white)
  const divider = scrolled ? "bg-[#0A2D28]/15" : "bg-[#FFF7F0]/20";

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-999 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <nav className="container mx-auto px-6 lg:px-5 md:py-2 py-3 flex items-center justify-between">
          {/* Logo + Realsperity Badge Container */}
          <Link href="/" className="flex flex-col items-start gap-1 group">
            {/* Desktop Logo (md and up) */}
            <div className="relative w-56 h-20 hidden md:block">
              <Image
                src="/images/navbarlogo1.png"
                alt="Shiloh Eitani Properties"
                fill
                className={`object-contain transition-all duration-500 ${
                  scrolled
                    ? "brightness-100 contrast-100 drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
                    : "invert brightness-125 contrast-150 drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]"
                }`}
                sizes="288px"
                priority
              />
            </div>

            {/* Mobile Logo (below md) */}
            <div className="relative w-36 h-12 md:hidden">
              <Image
                src="/images/navbarlogo2.png"
                alt="Shiloh Eitani Properties"
                fill
                className={`object-contain transition-all duration-500 ${
                  scrolled
                    ? "brightness-100 contrast-100 drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
                    : "invert brightness-125 contrast-150 drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]"
                }`}
                sizes="160px"
                priority
              />
            </div>

            {/* ✅ Realsperity badge — inverts on scroll (dark teal on white) */}
            <div
              className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border backdrop-blur-sm transition-colors duration-500 ${
                scrolled
                  ? "border-[#019586]/30 bg-[#019586]/10"
                  : "border-[#20B2B8]/30 bg-[#20B2B8]/10"
              }`}
            >
              <span
                className="h-1 w-1 rounded-full transition-colors duration-500"
                style={{ backgroundColor: accent }}
              />
              <span
                className={`text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.2em] whitespace-nowrap transition-colors duration-500 ${
                  scrolled ? "text-[#019586]" : "text-[#20B2B8]"
                }`}
              >
                Realsperity Inc.
              </span>
            </div>
          </Link>

          {/* Right Side: Phone + Let's Talk + Menu */}
          <div className="flex items-center gap-3 md:gap-5">
            {/* Phone Number */}
            <a
              href={CONTACT_INFO.phoneHref}
              className={`hidden md:flex items-center gap-2 transition-colors duration-500 ${
                scrolled
                  ? "text-[#0A2D28] hover:text-[#019586]"
                  : "text-[#FFF7F0] hover:text-[#20B2B8]"
              }`}
            >
              <Phone size={16} style={{ color: ink }} />
              <span className="text-sm font-medium tracking-wide">
                {CONTACT_INFO.phone}
              </span>
            </a>

            {/* Divider */}
            <div className={`hidden md:block w-px h-6 transition-colors duration-500 ${divider}`} />

            {/* Let's Talk Button */}
            <Link
              href="contact"
              className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg border backdrop-blur-sm transition-all duration-500 ${
                scrolled
                  ? "border-[#0A2D28]/10 bg-[#0A2D28]/5 text-[#0A2D28] hover:bg-[#019586]/10 hover:border-[#019586]/40"
                  : "border-[#FFF7F0]/10 bg-[#FFF7F0]/10 text-[#FFF7F0] hover:bg-[#20B2B8]/20 hover:border-[#20B2B8]/40"
              }`}
            >
              <MessageCircle size={18} style={{ color: ink }} />
              <span className="text-sm font-medium">Let&apos;s Talk</span>
            </Link>

            {/* Divider */}
            <div className={`hidden sm:block w-px h-6 transition-colors duration-500 ${divider}`} />

            {/* Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`flex items-center cursor-pointer gap-2 px-4 py-2 rounded-lg border transition-all duration-300 ${
                isMenuOpen
                  ? "bg-[#20B2B8]/20 border-[#20B2B8]/40"
                  : scrolled
                  ? "bg-[#0A2D28]/5 border-[#0A2D28]/10 hover:bg-[#0A2D28]/10"
                  : "bg-[#FFF7F0]/10 border-[#FFF7F0]/10 hover:bg-[#FFF7F0]/20"
              }`}
              aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
            >
              {isMenuOpen ? (
                <>
                  {/* Menu open = fullscreen overlay (dark) → keep light */}
                  <X size={18} className="text-[#FFF7F0]" />
                  <span className="hidden sm:inline text-sm font-medium text-[#FFF7F0]">
                    Close
                  </span>
                </>
              ) : (
                <>
                  <Menu size={18} style={{ color: ink }} />
                  <span
                    className="hidden sm:inline text-sm font-medium transition-colors duration-500"
                    style={{ color: ink }}
                  >
                    Menu
                  </span>
                </>
              )}
            </button>
          </div>
        </nav>
      </header>

      <FullscreenMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  );
}