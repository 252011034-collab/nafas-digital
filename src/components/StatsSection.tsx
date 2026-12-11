"use client";

import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function StatsSection() {
  return (
    <section aria-label="Dampak Konservasi" className="py-16 md:py-24 border-y border-[#16211A]/15 bg-[#F6F5F0]">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#16211A]/15">
            {/* Stat 1 */}
            <div className="py-6 md:py-8 md:px-8 first:pl-0 last:pr-0 flex flex-col justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[#4A5550]">
                Total Pohon Tertanam
              </span>
              <div className="mt-4">
                <p className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#16211A] tabular-nums tracking-tight font-bold">
                  <AnimatedCounter value={1250} suffix="+" />
                </p>
                <p className="font-body text-sm text-[#4A5550] mt-1">
                  Bibit endemik teregistrasi QR
                </p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="py-6 md:py-8 md:px-8 first:pl-0 last:pr-0 flex flex-col justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[#4A5550]">
                Estimasi Serapan CO₂
              </span>
              <div className="mt-4">
                <p className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#16211A] tabular-nums tracking-tight font-bold">
                  <AnimatedCounter value={25} suffix=" Ton/th" />
                </p>
                <p className="font-body text-sm text-[#4A5550] mt-1">
                  Proyeksi serapan karbon aktif
                </p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="py-6 md:py-8 md:px-8 first:pl-0 last:pr-0 flex flex-col justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[#4A5550]">
                Titik Lokasi Tanam
              </span>
              <div className="mt-4">
                <p className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#16211A] tabular-nums tracking-tight font-bold">
                  <AnimatedCounter value={9} suffix=" Area" />
                </p>
                <p className="font-body text-sm text-[#4A5550] mt-1">
                  Zona konservasi Gunung Arjuno
                </p>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="py-6 md:py-8 md:px-8 first:pl-0 last:pr-0 flex flex-col justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[#4A5550]">
                Kelompok Tani Mitra
              </span>
              <div className="mt-4">
                <p className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#16211A] tabular-nums tracking-tight font-bold">
                  <AnimatedCounter value={12} suffix=" Mitra" />
                </p>
                <p className="font-body text-sm text-[#4A5550] mt-1">
                  Perawat &amp; pencatat lapangan
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
