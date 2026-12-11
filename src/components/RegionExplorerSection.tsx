"use client";

import { motion } from "framer-motion";
import { IMAGES } from "@/lib/images";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

interface RegionExplorerSectionProps {
  onSelectRegion: (regionName: string) => void;
}

const REGIONS = [
  {
    name: "Gunung Arjuno",
    coordinates: "7°45'12\"S 112°35'48\"E",
    totalTrees: "650 Pohon",
    image: IMAGES.regions.arjuno,
    desc: "Zona konservasi utama hulu mata air dan habitat endemik Cempaka Putih.",
  },
  {
    name: "Dampit",
    coordinates: "8°13'00\"S 112°44'00\"E",
    totalTrees: "280 Pohon",
    image: IMAGES.regions.dampit,
    desc: "Kawasan perbukitan agroforestri kopi dan rehabilitasi tegakan kayu keras.",
  },
  {
    name: "Pujon",
    coordinates: "7°49'00\"S 112°28'00\"E",
    totalTrees: "190 Pohon",
    image: IMAGES.regions.pujon,
    desc: "Lembah tinggi dengan fokus pemulihan daerah aliran sungai (DAS) Brantas.",
  },
  {
    name: "Batu",
    coordinates: "7°52'30\"S 112°31'15\"E",
    totalTrees: "130 Pohon",
    image: IMAGES.regions.batu,
    desc: "Kawasan ekowisata dan koridor hijau lereng pegunungan.",
  },
];

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function RegionExplorerSection({ onSelectRegion }: RegionExplorerSectionProps) {
  return (
    <section id="wilayah" className="py-16 md:py-24 border-t border-[#16211A]/15">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2
              className="font-display text-3xl sm:text-4xl text-[#16211A] tracking-tight font-bold"
              data-design-text-token="headline-lg"
            >
              Eksplorasi Wilayah Konservasi
            </h2>
            <p
              className="font-body text-base text-[#4A5550] mt-3 leading-relaxed"
              data-design-text-token="body-md"
            >
              Sebaran titik penanaman di empat zona ekologis utama lereng Gunung Arjuno dan dataran tinggi Malang Raya.
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#4A5550]">
            4 Zona Aktif • 1.250+ Spesimen
          </span>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {REGIONS.map((region, index) => (
            <motion.article
              key={region.name}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: EDITORIAL_EASE }}
              onClick={() => onSelectRegion(region.name)}
              className="group relative cursor-pointer overflow-hidden rounded-md bg-[#16211A] border border-[#16211A]/15 aspect-[16/10] flex flex-col justify-end p-6 md:p-8 transition-colors duration-300 hover:border-[#16211A]"
            >
              {/* Background Photography */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={region.image}
                alt={`Kawasan konservasi ${region.name}`}
                className="absolute inset-0 w-full h-full object-cover opacity-75 transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#16211A] via-[#16211A]/40 to-transparent" />

              {/* Content Overlay */}
              <div className="relative z-10 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[#F6F5F0]/80 tracking-wider">
                    {region.coordinates}
                  </span>
                  <span className="font-mono text-xs font-medium text-[#F6F5F0] bg-[#16211A]/60 backdrop-blur-sm px-2.5 py-1 rounded-sm border border-white/20">
                    {region.totalTrees}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl text-white tracking-tight font-bold">
                  {region.name}
                </h3>

                <p className="font-body text-sm text-[#F6F5F0]/90 line-clamp-2 max-w-xl">
                  {region.desc}
                </p>

                <div className="pt-2 flex items-center gap-2">
                  <span className="font-headline text-sm font-medium text-white underline underline-offset-4 decoration-white/60 group-hover:decoration-white transition-all">
                    Lihat Pohon →
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
