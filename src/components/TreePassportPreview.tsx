"use client";

import type { RefObject } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { formatDateLabel } from "@/lib/adminService";
import type { TreeWithProgress } from "@/types/admin";

interface TreePassportPreviewProps {
  cardRef: RefObject<HTMLElement | null>;
  tree: TreeWithProgress | null;
  loading: boolean;
  error: string;
  onReloadLatest: () => void;
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function TreePassportPreview({
  cardRef,
  tree,
  loading,
  error,
  onReloadLatest,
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
              Dokumentasi botani lapangan dan rekam jejak pertumbuhan individual pohon terverifikasi.
            </p>
          </div>
          <button
            onClick={onReloadLatest}
            type="button"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#16211A] text-white font-headline text-sm font-semibold rounded-sm transition-opacity hover:opacity-90 active:scale-95 shrink-0"
          >
            Muat Spesimen Terbaru
          </button>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <article
            ref={cardRef}
            id="passport-card"
            className="w-full bg-[#FFFFFF] border border-[#16211A]/15 rounded-md p-6 sm:p-8 lg:p-12 shadow-sm"
          >
            {loading ? (
              <div className="py-12 text-center font-body text-sm text-[#4A5550]">
                Memuat data KTP Pohon…
              </div>
            ) : error ? (
              <div className="py-10 text-center font-body text-sm text-error">{error}</div>
            ) : !tree ? (
              <div className="py-12 text-center flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-4xl text-[#16211A]/40" aria-hidden="true">
                  forest
                </span>
                <h3 className="font-display text-2xl font-bold text-[#16211A]">
                  Belum ada data pohon terdaftar
                </h3>
                <p className="font-body text-sm text-[#4A5550] max-w-md">
                  Pohon yang didaftarkan melalui panel admin akan langsung tampil dan dapat dicari di sini.
                </p>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={tree.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                >
                  <div className="lg:col-span-7 flex flex-col gap-4">
                    <div className="relative overflow-hidden rounded-md bg-[#16211A] aspect-[4/3] border border-[#16211A]/10">
                      {tree.initial_photo_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={tree.initial_photo_url}
                          alt={`Spesimen ${tree.id}`}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white/70 font-mono text-xs">
                          Foto belum tersedia
                        </div>
                      )}
                      <div className="absolute top-4 left-4 bg-[#16211A]/80 backdrop-blur-sm text-white font-mono text-xs px-3 py-1.5 rounded-sm">
                        SPECIMEN REF: {tree.id}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 pt-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs uppercase tracking-wider text-[#4A5550]">
                          Riwayat Pemantauan Lapangan
                        </span>
                        <Link
                          href={`/pohon/${encodeURIComponent(tree.id)}`}
                          className="font-headline text-xs font-semibold text-[#2E4A36] hover:underline"
                        >
                          Buka KTP Lengkap →
                        </Link>
                      </div>

                      {tree.progress.length === 0 ? (
                        <p className="font-body text-xs text-[#4A5550] bg-[#F6F5F0] border border-[#16211A]/10 rounded-sm p-3">
                          Belum ada laporan pertumbuhan lapangan untuk pohon ini.
                        </p>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {tree.progress.slice(0, 4).map((item) => (
                            <div
                              key={item.id}
                              className="p-3 bg-[#F6F5F0] border border-[#16211A]/10 rounded-sm flex items-center gap-3"
                            >
                              {item.photo_url ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={item.photo_url}
                                  alt="Pemantauan"
                                  className="w-12 h-12 object-cover rounded-sm shrink-0"
                                />
                              ) : null}
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between">
                                  <span className="font-mono text-xs text-[#16211A] font-bold">
                                    {item.height_cm} cm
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
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col gap-6">
                    <div className="border-b border-[#16211A]/15 pb-6">
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <span className="font-mono text-xs font-bold text-[#16211A] bg-[#EFEEE9] px-3 py-1 rounded-sm">
                          {tree.id}
                        </span>
                        <div className="inline-flex items-center gap-2 font-mono text-xs text-[#2E4A36]">
                          <span className="w-2 h-2 rounded-full bg-[#2E4A36] inline-block" />
                          <span>{tree.status}</span>
                        </div>
                      </div>

                      <h3 className="font-display text-3xl text-[#16211A] font-bold tracking-tight">
                        {tree.species_name}
                      </h3>
                      <p className="font-body text-base italic text-[#4A5550] mt-1">{tree.scientific_name}</p>
                    </div>

                    <dl className="flex flex-col divide-y divide-[#16211A]/15 text-sm font-body">
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#4A5550]">Koordinat GPS</dt>
                        <dd className="font-mono text-[#16211A] text-right">
                          {tree.latitude}, {tree.longitude}
                        </dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#4A5550]">Donatur / Kontributor</dt>
                        <dd className="text-[#16211A] font-medium text-right">{tree.donor_name}</dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#4A5550]">Zona Penanaman</dt>
                        <dd className="text-[#16211A] font-medium text-right">{tree.regionName}</dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#4A5550]">Tanggal Tanam</dt>
                        <dd className="font-mono text-[#16211A] text-right">
                          {formatDateLabel(tree.planted_date)}
                        </dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#4A5550]">Perawat Lapangan</dt>
                        <dd className="text-[#16211A] text-right">{tree.caretaker}</dd>
                      </div>
                    </dl>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </article>
        </ScrollReveal>
      </div>
    </section>
  );
}

