"use client";

import { useEffect, useState } from "react";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { adminService } from "@/lib/adminService";

interface StatsData {
  totalTrees: number;
  totalCo2Ton: number;
  regionCount: number;
  caretakerCount: number;
}

export function StatsSection() {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    Promise.all([adminService.getTrees(), adminService.getRegions()])
      .then(([trees, regions]) => {
        if (!alive) return;
        const totalCo2Kg = trees.reduce((sum, tree) => sum + (tree.co2KgPerYear || 0), 0);
        const caretakers = new Set(trees.map((tree) => tree.caretaker.trim()).filter(Boolean));
        setStats({
          totalTrees: trees.length,
          totalCo2Ton: Number((totalCo2Kg / 1000).toFixed(2)),
          regionCount: regions.length,
          caretakerCount: caretakers.size,
        });
      })
      .catch((err) => {
        if (alive) setError(err instanceof Error ? err.message : "Gagal memuat statistik.");
      });
    return () => {
      alive = false;
    };
  }, []);

  const items = [
    {
      label: "Total Pohon Tertanam",
      value: stats?.totalTrees ?? 0,
      suffix: "",
      sub: "Bibit endemik teregistrasi QR",
    },
    {
      label: "Estimasi Serapan CO₂",
      value: stats?.totalCo2Ton ?? 0,
      suffix: " Ton/th",
      sub: "Proyeksi serapan karbon aktif",
    },
    {
      label: "Titik Lokasi Tanam",
      value: stats?.regionCount ?? 0,
      suffix: " Area",
      sub: "Zona konservasi terdaftar",
    },
    {
      label: "Kelompok Tani Mitra",
      value: stats?.caretakerCount ?? 0,
      suffix: " Mitra",
      sub: "Perawat & pencatat lapangan",
    },
  ];

  return (
    <section aria-label="Dampak Konservasi" className="py-16 md:py-24 border-y border-[#16211A]/15 bg-[#F6F5F0]">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        {error ? (
          <p className="font-body text-sm text-error py-4">{error}</p>
        ) : (
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#16211A]/15">
              {items.map((item) => (
                <div key={item.label} className="py-6 md:py-8 md:px-8 first:pl-0 last:pr-0 flex flex-col justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#4A5550]">
                    {item.label}
                  </span>
                  <div className="mt-4">
                    <p className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#16211A] tabular-nums tracking-tight font-bold">
                      {stats ? (
                        <AnimatedCounter value={item.value} suffix={item.suffix} />
                      ) : (
                        <span className="inline-block h-10 w-24 bg-[#16211A]/10 animate-pulse rounded-sm" />
                      )}
                    </p>
                    <p className="font-body text-sm text-[#4A5550] mt-1">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
