"use client";

import type { RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export type Condition = "Sehat" | "Butuh Perawatan" | "Mati / Perlu Ganti";

export interface MonitoringItem {
  id: string;
  height: string;
  condition: Condition;
  notes: string;
  photoSrc: string;
  isNew?: boolean;
}

interface TreePassportPreviewProps {
  cardRef: RefObject<HTMLElement | null>;
  passportId: string;
  passportStatus: Condition;
  passportPhoto: string;
  monitoringItems: MonitoringItem[];
  onPreviewSample: () => void;
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function TreePassportPreview({
  cardRef,
  passportId,
  passportStatus,
  passportPhoto,
  monitoringItems,
  onPreviewSample,
}: TreePassportPreviewProps) {
  return (
    <section id="cari-pohon" className="py-20 md:py-32 bg-[#EFEEE9] border-t border-[#16211A]/15">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2
              className="font-display text-3xl sm:text-4xl text-[#16211A] tracking-tight font-bold"
              data-design-text-token="headline-lg"
            >
              Arsip Spesimen &amp; KTP Pohon
            </h2>
            <p
              className="font-body text-base text-[#4A5550] mt-3 leading-relaxed"
              data-design-text-token="body-md"
            >
              Dokumentasi botani lapangan dan rekam jejak pertumbuhan individual pohon terverifikasi di lereng Gunung Arjuno.
            </p>
          </div>
          <button
            onClick={onPreviewSample}
            type="button"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#16211A] text-white font-headline text-sm font-semibold rounded-sm transition-opacity hover:opacity-90 active:scale-95 shrink-0"
          >
            Muat Sampel (ND-2027-001)
          </button>
        </ScrollReveal>

        {/* Documentary Botanical Archive Card */}
        <ScrollReveal delay={0.1}>
          <article
            ref={cardRef}
            id="passport-card"
            className="w-full bg-[#FFFFFF] border border-[#16211A]/15 rounded-md p-6 sm:p-8 lg:p-12 shadow-sm"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={passportId}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                {/* Left: Dominant Tree Specimen Photography (60% width -> lg:col-span-7) */}
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <div className="relative overflow-hidden rounded-md bg-[#16211A] aspect-[4/3] border border-[#16211A]/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={passportPhoto}
                      alt={`Spesimen ${passportId}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-[#16211A]/80 backdrop-blur-sm text-white font-mono text-xs px-3 py-1.5 rounded-sm">
                      SPECIMEN REF: {passportId}
                    </div>
                  </div>

                  {/* Monitoring History Strip */}
                  <div className="flex flex-col gap-3 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#4A5550]">
                        Riwayat Pemantauan Lapangan
                      </span>
                      <a
                        href="#cari-pohon"
                        className="font-headline text-xs font-semibold text-[#2E4A36] hover:underline"
                      >
                        Data terkini
                      </a>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {monitoringItems.map((item) => (
                        <div
                          key={item.id}
                          className="p-3 bg-[#F6F5F0] border border-[#16211A]/10 rounded-sm flex items-center gap-3"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.photoSrc}
                            alt="Pemantauan"
                            className="w-12 h-12 object-cover rounded-sm shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs text-[#16211A] font-bold">
                                {item.height} cm
                              </span>
                              <span className="font-mono text-[10px] text-[#2E4A36]">
                                ● {item.condition}
                              </span>
                            </div>
                            <p className="font-body text-xs text-[#4A5550] truncate">
                              {item.notes}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Tabular Botanical Data (lg:col-span-5) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  <div className="border-b border-[#16211A]/15 pb-6">
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <span className="font-mono text-xs font-bold text-[#16211A] bg-[#EFEEE9] px-3 py-1 rounded-sm">
                        {passportId}
                      </span>
                      <div className="inline-flex items-center gap-2 font-mono text-xs text-[#2E4A36]">
                        <span className="w-2 h-2 rounded-full bg-[#2E4A36] inline-block"></span>
                        <span>{passportStatus}</span>
                      </div>
                    </div>

                    <h3 className="font-display text-3xl text-[#16211A] font-bold tracking-tight">
                      Cempaka Putih
                    </h3>
                    <p className="font-body text-base italic text-[#4A5550] mt-1">
                      Michelia alba
                    </p>
                  </div>

                  <dl className="flex flex-col divide-y divide-[#16211A]/15 text-sm font-body">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#4A5550]">Koordinat GPS</dt>
                      <dd className="font-mono text-[#16211A] text-right">7°45&apos;12&quot;S 112°35&apos;48&quot;E</dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#4A5550]">Donatur / Kontributor</dt>
                      <dd className="text-[#16211A] font-medium text-right">Raka Pratama</dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#4A5550]">Zona Penanaman</dt>
                      <dd className="text-[#16211A] font-medium text-right">Blok Arjuno 03</dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#4A5550]">Tanggal Tanam</dt>
                      <dd className="font-mono text-[#16211A] text-right">14 Januari 2027</dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#4A5550]">Perawat Lapangan</dt>
                      <dd className="text-[#16211A] text-right">Kelompok Tani Gunung Arjuno</dd>
                    </div>
                  </dl>
                </div>
              </motion.div>
            </AnimatePresence>
          </article>
        </ScrollReveal>
      </div>
    </section>
  );
}
