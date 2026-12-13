"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { adminService } from "@/lib/adminService";
import { IMAGES } from "@/lib/images";
import type { Region } from "@/types/admin";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

interface RegionExplorerSectionProps {
  onSelectRegion: (region_id: string, regionName: string) => void;
}

const REGION_IMAGES = [
  IMAGES.regions.arjuno,
  IMAGES.regions.dampit,
  IMAGES.regions.pujon,
  IMAGES.regions.batu,
];

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function RegionExplorerSection({ onSelectRegion }: RegionExplorerSectionProps) {
  const [regions, setRegions] = useState<Region[] | null>(null);
  const [treeCounts, setTreeCounts] = useState<Record<string, number>>({});
  const [totalTrees, setTotalTrees] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    Promise.all([adminService.getRegions(), adminService.getTrees()])
      .then(([regionList, treeList]) => {
        if (!alive) return;
        const counts: Record<string, number> = {};
        for (const tree of treeList) {
          counts[tree.region_id] = (counts[tree.region_id] || 0) + 1;
        }
        setRegions(regionList);
        setTreeCounts(counts);
        setTotalTrees(treeList.length);
      })
      .catch((err) => {
        if (alive) setError(err instanceof Error ? err.message : "Gagal memuat wilayah konservasi.");
      });
    return () => {
      alive = false;
    };
  }, []);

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
              Sebaran titik penanaman di zona ekologis aktif bersama kelompok tani mitra lapangan.
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#4A5550]">
            {regions ? `${regions.length} Zona Aktif • ${totalTrees} Spesimen` : "Memuat wilayah…"}
          </span>
        </ScrollReveal>

        {error ? (
          <div className="rounded-md border border-error/30 bg-error/5 p-6 font-body text-sm text-error">
            {error}
          </div>
        ) : !regions ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {[0, 1].map((item) => (
              <div key={item} className="aspect-[16/10] rounded-md bg-[#16211A]/10 animate-pulse" />
            ))}
          </div>
        ) : regions.length === 0 ? (
          <div className="rounded-md border border-[#16211A]/15 bg-white p-10 text-center">
            <p className="font-display text-xl font-bold text-[#16211A]">
              Belum ada wilayah konservasi
            </p>
            <p className="font-body text-sm text-[#4A5550] mt-2">
              Wilayah penanaman akan tampil otomatis setelah ditambahkan oleh admin.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {regions.map((region, index) => (
              <motion.article
                key={region.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: EDITORIAL_EASE }}
                onClick={() => onSelectRegion(region.id, region.name)}
                className="group relative cursor-pointer overflow-hidden rounded-md bg-[#16211A] border border-[#16211A]/15 aspect-[16/10] flex flex-col justify-end p-6 md:p-8 transition-colors duration-300 hover:border-[#16211A]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={region.image_url || REGION_IMAGES[index % REGION_IMAGES.length]}
                  alt={`Kawasan konservasi ${region.name}`}
                  className="absolute inset-0 w-full h-full object-cover opacity-75 transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16211A] via-[#16211A]/40 to-transparent" />
                <div className="relative z-10 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#F6F5F0]/80 tracking-wider">
                      {region.latitude}, {region.longitude}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#F6F5F0] bg-[#16211A]/60 backdrop-blur-sm px-2.5 py-1 rounded-sm border border-white/20">
                      {treeCounts[region.id] || 0} Pohon
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-white tracking-tight font-bold">
                    {region.name}
                  </h3>
                  <p className="font-body text-sm text-[#F6F5F0]/90 line-clamp-2 max-w-xl">
                    {region.regency} • {region.caretaker}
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
        )}
      </div>
    </section>
  );
}

