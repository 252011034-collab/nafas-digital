"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";

interface DonationSectionProps {
  onOpenDonasi: () => void;
}

export function DonationSection({ onOpenDonasi }: DonationSectionProps) {
  return (
    <section id="donasi" aria-labelledby="donasi-heading" className="py-20 md:py-28 border-t border-[#16211A]/15 bg-[#F6F5F0]">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <ScrollReveal>
          <div className="bg-white border border-[#16211A]/15 rounded-sm p-8 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#2E4A36]">
                Adopsi Bibit Terverifikasi QR
              </span>
              <h2
                id="donasi-heading"
                className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#16211A] tracking-tight font-bold text-balance"
              >
                Ikut Tanam Satu Pohon untuk Lereng Arjuno.
              </h2>
              <p className="font-body text-base md:text-lg text-[#4A5550] leading-relaxed max-w-2xl">
                Setiap donasi bibit langsung didaftarkan dengan ID KTP Pohon, titik koordinat tanam, dan laporan pemantauan berkala oleh kelompok tani mitra.
              </p>
            </div>

            {/* Right Action & Pricing Strip */}
            <div className="lg:col-span-5 flex flex-col gap-6 lg:border-l lg:border-[#16211A]/15 lg:pl-12">
              <div className="flex items-baseline justify-between border-b border-[#16211A]/15 pb-4">
                <span className="font-mono text-xs uppercase tracking-wider text-[#4A5550]">
                  Kontribusi per Pohon
                </span>
                <div className="text-right">
                  <span className="font-display text-3xl font-bold text-[#16211A] tabular-nums">
                    Rp 150.000
                  </span>
                  <p className="font-body text-xs text-[#4A5550] mt-0.5">
                    Termasuk bibit, tanam, label QR &amp; perawatan 1 tahun
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenDonasi}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#16211A] text-white font-headline text-sm font-bold rounded-sm transition-opacity hover:opacity-90 active:scale-95"
                >
                  <span>Donasi Pohon Sekarang</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
