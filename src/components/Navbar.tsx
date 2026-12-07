"use client";

import { useState } from "react";
import Image from "next/image";

interface NavbarProps {
  onOpenLapor: () => void;
}

export function Navbar({ onOpenLapor }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant/40 bg-surface/85 backdrop-blur-md">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 h-16 md:h-20 flex items-center justify-between gap-3 md:gap-6">
        {/* Brand Logo: Leaf + QR */}
        <a
          href="#beranda"
          className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
        >
          <span className="w-9 h-9 md:w-10 md:h-10 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 4H9V9H4V4Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M15 4H20V9H15V4Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M4 15H9V20H4V15Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M13 20C13 15.5 16.5 12.5 21 12.5C21 17 18 20 13 20Z"
                fill="#22C55E"
              />
            </svg>
          </span>
          <span className="flex flex-col min-w-0">
            <span
              className="font-headline text-[15px] sm:text-title-md text-on-surface leading-tight truncate"
              data-design-text-token="title-md"
            >
              Nafas Digital
            </span>
            <span
              className="font-mono text-[11px] sm:text-mono-sm text-on-surface-variant leading-tight truncate"
              data-design-text-token="mono-sm"
            >
              ASIA Festival 2027
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6 lg:gap-8">
          <a
            href="#beranda"
            className="font-label text-label-lg text-on-surface hover:text-success transition-colors duration-150"
            data-design-text-token="label-lg"
          >
            Beranda
          </a>
          <a
            href="#cara-kerja"
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150"
            data-design-text-token="label-lg"
          >
            Cara Kerja
          </a>
          <a
            href="#cari-pohon"
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150"
            data-design-text-token="label-lg"
          >
            Cari Pohon
          </a>
          <a
            href="#tentang"
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150"
            data-design-text-token="label-lg"
          >
            Tentang
          </a>
        </nav>

        {/* Primary CTA + Secondary Lapor Tumbuh + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            onClick={onOpenLapor}
            type="button"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-full bg-surface-container-lowest border border-primary text-primary px-4 py-2 md:py-2.5 font-headline text-label-lg shrink-0 whitespace-nowrap transition-colors duration-150 hover:bg-surface-container active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add_a_photo
            </span>
            <span data-design-text-token="label-lg">Lapor Tumbuh</span>
          </button>

          <a
            href="#cari-pohon"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent text-on-accent px-3.5 py-2 sm:px-4 md:px-5 md:py-2.5 font-headline text-[13px] sm:text-label-lg shrink-0 whitespace-nowrap transition-transform duration-150 ease-out hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="sm:hidden" data-design-text-token="label-lg">Cek Pohon</span>
            <span className="hidden sm:inline" data-design-text-token="label-lg">Cek Pohonmu</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            aria-label="Buka menu navigasi"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface shrink-0 transition-colors duration-150 hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-outline-variant/40 bg-surface px-4 sm:px-6 py-4">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            <a
              href="#beranda"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-on-surface py-3"
              data-design-text-token="label-lg"
            >
              Beranda
            </a>
            <a
              href="#cara-kerja"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-on-surface-variant py-3"
              data-design-text-token="label-lg"
            >
              Cara Kerja
            </a>
            <a
              href="#cari-pohon"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-on-surface-variant py-3"
              data-design-text-token="label-lg"
            >
              Cari Pohon
            </a>
            <a
              href="#tentang"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-on-surface-variant py-3"
              data-design-text-token="label-lg"
            >
              Tentang
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLapor();
              }}
              type="button"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-surface-container-lowest border border-primary text-primary px-4 py-3 font-headline text-label-lg"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                add_a_photo
              </span>
              <span data-design-text-token="label-lg">Lapor Tumbuh</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
