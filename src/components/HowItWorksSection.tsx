"use client";

import { IMAGES } from "@/lib/images";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ImageReveal } from "@/components/motion/ImageReveal";

export function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      title: "Tanam & Pasang QR",
      desc: "Kelompok tani menanam bibit di titik koordinat GPS dan memasang label KTP Pohon tahan cuaca.",
      image: IMAGES.howItWorks1,
    },
    {
      num: "02",
      title: "Scan KTP Pohon",
      desc: "Pindai kode QR atau masukkan ID pohon untuk membuka profil jenis tanaman, lokasi, dan nama donatur.",
      image: IMAGES.howItWorks2,
    },
    {
      num: "03",
      title: "Pantau Pertumbuhan",
      desc: "Pantau pertumbuhan berkala melalui catatan tinggi batang, foto lapangan, dan status kesehatan pohon.",
      image: IMAGES.howItWorks3,
    },
  ];

  return (
    <section id="cara-kerja" className="py-20 md:py-32">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <ScrollReveal className="max-w-2xl mb-12 md:mb-16">
          <h2
            className="font-display text-3xl sm:text-4xl text-[#16211A] tracking-tight font-bold"
            data-design-text-token="headline-lg"
          >
            Cara Kerja Nafas Digital
          </h2>
          <p
            className="font-body text-base md:text-lg text-[#4A5550] mt-3 leading-relaxed"
            data-design-text-token="body-md"
          >
            Tiga langkah sederhana menghubungkan penanaman di lapangan dengan pemantauan digital yang dapat diakses siapa saja.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <ScrollReveal key={step.num} delay={index * 0.15} className="flex flex-col gap-6">
              <article className="flex flex-col gap-6">
                {/* Photo Card */}
                <ImageReveal
                  delay={index * 0.15}
                  className="relative rounded-md bg-[#16211A] aspect-[4/5] border border-[#16211A]/15"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover opacity-90"
                  />
                </ImageReveal>

                {/* Number & Copy */}
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-sm font-bold text-[#2E4A36]">
                    {step.num}.
                  </span>
                  <h3 className="font-display text-xl text-[#16211A] font-bold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm md:text-base text-[#4A5550] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
