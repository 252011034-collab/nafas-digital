"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function PartnersSection() {
  const partners = [
    "Institut Asia",
    "Cempaka Foundation",
    "Bumi Baik",
    "Kelompok Tani Gunung Arjuno",
  ];

  return (
    <section id="tentang" aria-labelledby="partners-heading" className="py-20 md:py-28 border-t border-[#16211A]/15 bg-[#F6F5F0]">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <ScrollReveal className="text-center max-w-xl mx-auto mb-12">
          <h2
            id="partners-heading"
            className="font-display text-2xl sm:text-3xl text-[#16211A] tracking-tight font-bold"
            data-design-text-token="headline-md"
          >
            Mitra &amp; Kolaborasi
          </h2>
          <p
            className="font-body text-base text-[#4A5550] mt-3"
            data-design-text-token="body-md"
          >
            Dibangun bersama akademisi, lembaga konservasi, dan penggerak petani lokal.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#16211A]/15 border-y border-[#16211A]/15 py-8">
            {partners.map((partner, index) => (
              <div
                key={partner}
                className={`py-6 md:py-4 px-6 text-center flex items-center justify-center font-display text-base md:text-lg text-[#16211A] font-semibold tracking-tight ${
                  index === 0 ? "md:pl-0" : ""
                } ${index === partners.length - 1 ? "md:pr-0" : ""}`}
              >
                {partner}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
