"use client";

import { useEffect, useRef, useState } from "react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 24);

      if (currentY <= 24) {
        setIsVisible(true);
      } else if (currentY > lastScrollY.current && currentY > 80) {
        setIsVisible(false);
      } else if (currentY < lastScrollY.current) {
        setIsVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const showNavbar = isVisible || mobileMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-out backdrop-blur-md border-b ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      } ${
        isScrolled
          ? "bg-[#16211A]/75 border-white/15 shadow-sm"
          : "bg-[#16211A]/25 border-white/10"
      }`}
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 h-14 md:h-16 flex items-center justify-between">
        {/* Brand Logo: Typographic */}
        <a
          href="#beranda"
          className="inline-flex items-center gap-3 group focus-visible:outline-none"
        >
          <span className="font-display text-lg sm:text-xl text-white tracking-tight font-bold">
            Nafas Digital
          </span>
          <span className="hidden sm:block w-px h-5 bg-white/20"></span>
          <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
            Arjuno Conservation
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-8">
          <a
            href="#beranda"
            className="font-headline text-sm font-medium text-white hover:text-white/75 transition-colors"
          >
            Beranda
          </a>
          <a
            href="#cara-kerja"
            className="font-headline text-sm font-medium text-white/75 hover:text-white transition-colors"
          >
            Cara Kerja
          </a>
          <a
            href="#wilayah"
            className="font-headline text-sm font-medium text-white/75 hover:text-white transition-colors"
          >
            Wilayah
          </a>
          <a
            href="#cari-pohon"
            className="font-headline text-sm font-medium text-white/75 hover:text-white transition-colors"
          >
            Cari Pohon
          </a>
          <a
            href="#donasi"
            className="font-headline text-sm font-medium text-white/75 hover:text-white transition-colors"
          >
            Donasi
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="#cari-pohon"
            className="inline-flex items-center justify-center px-4 py-1.5 sm:px-5 sm:py-2 bg-white text-[#16211A] font-headline text-xs sm:text-sm font-bold rounded-sm transition-opacity hover:opacity-90 active:scale-95"
          >
            Cek Pohonmu
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center text-white min-w-[40px] min-h-[40px]"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#16211A]/90 backdrop-blur-lg px-4 py-6 space-y-6 border-t border-white/10">
          <nav className="flex flex-col gap-5">
            <a href="#beranda" onClick={() => setMobileMenuOpen(false)} className="font-display text-2xl font-bold text-white">Beranda</a>
            <a href="#cara-kerja" onClick={() => setMobileMenuOpen(false)} className="font-display text-2xl font-bold text-white">Cara Kerja</a>
            <a href="#wilayah" onClick={() => setMobileMenuOpen(false)} className="font-display text-2xl font-bold text-white">Wilayah</a>
            <a href="#cari-pohon" onClick={() => setMobileMenuOpen(false)} className="font-display text-2xl font-bold text-white">Cari Pohon</a>
            <a href="#donasi" onClick={() => setMobileMenuOpen(false)} className="font-display text-2xl font-bold text-white">Donasi</a>
          </nav>
        </div>
      )}
    </header>
  );
}
