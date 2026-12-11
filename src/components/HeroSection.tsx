"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { IMAGES, VIDEOS } from "@/lib/images";

interface HeroSectionProps {
  searchValue: string;
  onSearchValueChange: (value: string) => void;
  onSearch: (id: string) => void;
  onOpenDonasi: () => void;
  feedback: string;
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({
  searchValue,
  onSearchValueChange,
  onSearch,
  onOpenDonasi,
  feedback,
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const applySlowPlayback = () => {
      video.playbackRate = 0.8;
    };

    applySlowPlayback();
    video.addEventListener("loadedmetadata", applySlowPlayback);
    video.addEventListener("play", applySlowPlayback);

    return () => {
      video.removeEventListener("loadedmetadata", applySlowPlayback);
      video.removeEventListener("play", applySlowPlayback);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchValue.trim() || "ND-2027-001");
  };

  return (
    <section
      id="beranda"
      className="relative w-full min-h-[85vh] pt-24 pb-16 md:pt-28 md:pb-20 flex items-center overflow-hidden bg-[#16211A]"
    >
      {/* Background Video (0.8x speed, looping) */}
      <video
        ref={videoRef}
        src={VIDEOS.hero}
        poster={IMAGES.hero}
        autoPlay
        loop
        muted
        playsInline
        aria-label="Video suasana hutan di lereng Gunung Arjuno"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#16211A]/90 via-[#16211A]/35 to-[#16211A]/45" />

      {/* Content Overlay */}
      <div className="relative w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col items-center text-center">
        <div className="max-w-4xl flex flex-col items-center gap-6 md:gap-7">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EDITORIAL_EASE }}
            className="font-display text-4xl sm:text-5xl lg:text-7xl text-white tracking-tight leading-[1.08] text-balance font-bold"
            data-design-text-token="display-lg"
          >
            Menanam Hari Ini, Memantau Hingga Masa Depan.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: EDITORIAL_EASE }}
            className="font-body text-base sm:text-lg md:text-xl text-white/85 max-w-2xl text-pretty leading-relaxed"
            data-design-text-token="body-lg"
          >
            Setiap pohon yang ditanam di lereng Gunung Arjuno dibekali identitas QR digital untuk pemantauan transparan pertumbuhan dan serapan karbon.
          </motion.p>

          {/* Search Bar Input: Minimalist White */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: EDITORIAL_EASE }}
            onSubmit={handleSubmit}
            className="mt-2 w-full max-w-xl"
            role="search"
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center bg-white p-1 rounded-sm shadow-xl focus-within:ring-2 focus-within:ring-[#2E4A36]/40">
              <div className="flex items-center gap-3 px-4 flex-1">
                <span className="material-symbols-outlined text-[#16211A]/40 shrink-0" aria-hidden="true">
                  search
                </span>
                <input
                  value={searchValue}
                  onChange={(e) => onSearchValueChange(e.target.value)}
                  type="search"
                  aria-label="Masukkan ID Pohon"
                  placeholder="Cari ID Pohon (cth: ND-2027-001)..."
                  className="w-full border-0 bg-transparent font-mono text-sm text-[#16211A] placeholder:text-[#16211A]/35 focus:ring-0 py-3"
                />
              </div>
              <button
                type="submit"
                className="bg-[#16211A] text-white px-7 py-3 font-headline text-sm font-bold rounded-sm transition-opacity hover:opacity-90 active:scale-95"
              >
                Cek KTP Pohon
              </button>
            </div>
            {feedback && (
              <p
                className="mt-4 font-mono text-xs uppercase tracking-widest text-white/75"
                role="status"
              >
                {feedback}
              </p>
            )}
          </motion.form>

          {/* Primary Donation Action on Hero */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center justify-center gap-4 pt-1"
          >
            <button
              type="button"
              onClick={onOpenDonasi}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3 bg-[#2E4A36] text-white border border-white/20 font-headline text-sm font-bold rounded-sm transition-colors hover:bg-[#2E4A36]/90 active:scale-95"
            >
              <span>Donasi Pohon Sekarang</span>
              <span aria-hidden="true">→</span>
            </button>
            <a
              href="#wilayah"
              className="inline-flex items-center justify-center px-6 py-3 bg-white/10 backdrop-blur-sm text-white border border-white/25 font-headline text-sm font-semibold rounded-sm transition-colors hover:bg-white/20"
            >
              Lihat Lokasi Tanam
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
