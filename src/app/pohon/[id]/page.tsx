"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { adminService, formatDateLabel } from "@/lib/adminService";
import type { TreeWithProgress } from "@/types/admin";
import { Badge, statusTone } from "@/components/admin/ui";
import { LaporTumbuhModal } from "@/components/LaporTumbuhModal";

const MAP_IMAGE =
  "https://lh3.googleusercontent.com/aida/ALJJyrDCYjjsuhc7I7rSjpmu9CEx-pgsB8-_YKCv4Z48ObS-3RjVbyOvxsbOwVrOwjgl2hOf1C5m3nUEabiiOLdQ-pJ_LpTTfw3pHVChC8bsA_ngVmRP5xkjhD1CBhxCUCLls-xpdl67ibQZSRFqqtKaKaB0M-UtDmU9J2olGsuJNHir9yMnTm4NSzvG9rrwjM2ec8xZgh1cafXH8_5CSuyZWWm0ZEPGau_8unUG9X0dBkxtPbNXWUjXlrSvg_H9gSYVuTA";

export default function PohonDetailPage() {
  const params = useParams<{ id: string }>();
  const id = decodeURIComponent(params.id);
  const [tree, setTree] = useState<TreeWithProgress | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [toast, setToast] = useState("");
  const [officerPin, setOfficerPin] = useState("");
  const [laporOpen, setLaporOpen] = useState(false);

  useEffect(() => {
    let alive = true;
    adminService.getPublicTree(id).then((result) => {
      if (!alive) return;
      setTree(result);
      setLoaded(true);
    }).catch(() => {
      if (alive) setLoaded(true);
    });
    adminService.getSettings().then((settings) => {
      if (alive) setOfficerPin(settings.officerPin);
    }).catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [id]);

  async function handleReport(data: {
    treeId: string;
    height: number;
    condition: "Sehat" | "Butuh Perawatan" | "Mati / Perlu Ganti";
    notes: string;
    photoSrc: string;
  }) {
    await adminService.addMonitoring({
      treeId: data.treeId,
      heightCm: data.height,
      condition: data.condition,
      notes: data.notes,
      photoSrc: data.photoSrc,
    });
    const refreshed = await adminService.getPublicTree(data.treeId);
    if (refreshed) setTree(refreshed);
    setToast(`Laporan pertumbuhan ${data.treeId} berhasil dikirim.`);
  }

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  if (!loaded) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <span className="font-body text-body-md text-on-surface-variant">Memuat KTP Pohon…</span>
      </div>
    );
  }

  if (!tree) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-6 shadow-sm text-center">
          <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
            search_off
          </span>
          <h1 className="font-headline text-title-lg text-on-surface mt-2">
            KTP Pohon tidak ditemukan
          </h1>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            ID “{id}” belum terdaftar.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center justify-center rounded-full bg-accent text-on-accent px-5 py-2.5 font-headline text-label-lg"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  const mapsUrl = `https://maps.google.com/?q=${tree.lat},${tree.lng}`;

  return (
    <div className="min-h-screen flex flex-col gap-5 max-w-3xl mx-auto bg-surface">
      <header className="bg-surface border-b border-outline-variant/40">
        <div className="px-4 h-16 flex items-center justify-between gap-2">
          <Link
            href="/"
            aria-label="Kembali ke beranda"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface shrink-0 transition-colors hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </Link>

          <div className="inline-flex items-center gap-2 min-w-0">
            <span className="w-8 h-8 rounded-sm bg-primary text-on-primary flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 4H9V9H4V4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M15 4H20V9H15V4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M4 15H9V20H4V15Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M13 20C13 15.5 16.5 12.5 21 12.5C21 17 18 20 13 20Z" fill="#22C55E" />
              </svg>
            </span>
            <span className="font-headline text-title-md text-on-surface truncate">
              Nafas Digital
            </span>
          </div>

          <button
            type="button"
            onClick={() => setToast(`Tautan KTP Pohon ${tree.id} siap dibagikan.`)}
            aria-label="Bagikan"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface shrink-0 transition-colors duration-state-change hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              share
            </span>
          </button>
        </div>
      </header>

      {toast ? (
        <div role="status" className="px-4">
          <div className="rounded-md bg-primary text-on-primary px-4 py-2.5 flex items-center gap-2 shadow-sm">
            <span className="material-symbols-outlined text-accent text-title-md" aria-hidden="true">
              check_circle
            </span>
            <span className="font-body text-label-sm text-on-primary">{toast}</span>
          </div>
        </div>
      ) : null}

      <main className="flex-1 px-4 flex flex-col gap-6">
        <section aria-labelledby="passport-species-heading">
          <article className="rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-4 shadow-sm flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-md bg-surface-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {tree.photoSrc ? (
                <img
                  src={tree.photoSrc}
                  alt={`Pohon ${tree.species} ${tree.id} di ${tree.regionName}`}
                  className="w-full aspect-[4/3] object-cover"
                />
              ) : (
                <div className="w-full aspect-[4/3] flex items-center justify-center font-body text-body-md text-on-surface-variant">
                  Foto pohon belum tersedia
                </div>
              )}
              <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary text-on-primary px-3 py-1 font-mono text-mono-sm tabular-nums shrink-0 whitespace-nowrap shadow-sm"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    qr_code_2
                  </span>
                  {tree.id}
                </span>
                <Badge tone={statusTone(tree.status)} icon="verified">
                  {tree.status}
                </Badge>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div>
                <h1
                  id="passport-species-heading"
                  className="font-headline text-headline-md text-on-surface"
                >
                  {tree.species}
                </h1>
                <p className="font-body text-body-md text-on-surface-variant italic">{tree.latin}</p>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-outline-variant/40">
                <span
                  className="material-symbols-outlined text-primary text-title-md shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  favorite
                </span>
                <p className="font-body text-body-md text-on-surface-variant">
                  Diadopsi oleh: <strong className="font-semibold text-on-surface">{tree.donor}</strong>
                </p>
              </div>
            </div>
          </article>
        </section>

        <section aria-labelledby="bento-heading" className="flex flex-col gap-3">
          <h2 id="bento-heading" className="font-headline text-title-lg text-on-surface">
            Ringkasan Pohon
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
            <article className="h-full rounded-xl bg-surface-container border border-outline-variant/40 p-4 flex flex-col justify-between gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-on-surface-variant">Tanggal Tanam</span>
                <span className="material-symbols-outlined text-primary text-title-md shrink-0" aria-hidden="true">
                  calendar_today
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface tabular-nums">
                {formatDateLabel(tree.plantedAt)}
              </p>
            </article>

            <article className="h-full rounded-xl bg-surface-container border border-outline-variant/40 p-4 flex flex-col justify-between gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-on-surface-variant">Tinggi Terakhir</span>
                <span className="material-symbols-outlined text-primary text-title-md shrink-0" aria-hidden="true">
                  straighten
                </span>
              </div>
              <p className="font-mono text-mono-md text-on-surface tabular-nums">{tree.heightCm} cm</p>
            </article>

            <article className="h-full rounded-xl bg-surface-container border border-outline-variant/40 p-4 flex flex-col justify-between gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-on-surface-variant">Serapan CO₂</span>
                <span className="material-symbols-outlined text-primary text-title-md shrink-0" aria-hidden="true">
                  air
                </span>
              </div>
              <p className="font-mono text-mono-md text-on-surface tabular-nums">
                {tree.co2KgPerYear} kg/th
              </p>
            </article>

            <article className="h-full rounded-xl bg-surface-container border border-outline-variant/40 p-4 flex flex-col justify-between gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-on-surface-variant">Penanggung Jawab</span>
                <span className="material-symbols-outlined text-primary text-title-md shrink-0" aria-hidden="true">
                  groups
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface text-pretty">{tree.caretaker}</p>
            </article>
          </div>
        </section>

        <section aria-labelledby="location-heading">
          <article className="rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-4 shadow-sm flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <h2 id="location-heading" className="font-headline text-title-lg text-on-surface">
                  Lokasi &amp; Geo-Tagging
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">{tree.regionName}</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-surface-container px-3 py-1 font-mono text-mono-sm text-on-surface tabular-nums shrink-0">
                {tree.lat}, {tree.lng}
              </span>
            </div>

            <div className="relative overflow-hidden rounded-md border border-outline-variant/40 bg-surface-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={MAP_IMAGE}
                alt={`Peta lokasi tanam ${tree.regionName}`}
                className="w-full aspect-[16/9] object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="w-11 h-11 rounded-full bg-primary text-accent flex items-center justify-center shadow-md border-2 border-surface-container-lowest">
                  <span
                    className="material-symbols-outlined text-headline-md"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                </span>
              </div>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-lowest border border-primary text-primary px-5 py-2.5 font-headline text-label-lg transition-colors duration-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                open_in_new
              </span>
              Buka di Google Maps
            </a>
          </article>
        </section>

        <section aria-labelledby="timeline-heading" className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 id="timeline-heading" className="font-headline text-title-lg text-on-surface">
              Riwayat Pertumbuhan
            </h2>
            <span className="rounded-full bg-surface-container px-3 py-1 font-label text-label-sm text-on-surface">
              {tree.progress.length} Catatan
            </span>
          </div>

          {tree.progress.length === 0 ? (
            <p className="font-body text-body-md text-on-surface-variant">
              Belum ada catatan pertumbuhan untuk pohon ini.
            </p>
          ) : (
            <ol className="relative flex flex-col gap-4 pl-6 before:content-[''] before:absolute before:left-2 before:top-3 before:bottom-3 before:w-0.5 before:bg-outline-variant/60">
              {tree.progress.map((entry, index) => (
                <li key={entry.id} className="relative">
                  <span
                    className={`absolute -left-6 top-5 w-4 h-4 rounded-full border-2 border-surface ${index === 0 ? "bg-accent" : "bg-primary"}`}
                    aria-hidden="true"
                  />
                  <article className="rounded-md bg-surface-container-lowest border border-outline-variant/50 p-4 shadow-sm flex gap-3.5 items-start">
                    {entry.photoSrc ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={entry.photoSrc}
                        alt={`Foto ${tree.species} pada ${formatDateLabel(entry.date)}`}
                        className="w-16 h-16 rounded-sm object-cover shrink-0 bg-surface-container"
                      />
                    ) : null}
                    <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-headline text-title-md text-on-surface">
                          {formatDateLabel(entry.date)}
                        </span>
                        <Badge tone={statusTone(entry.condition)}>{entry.condition}</Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full bg-accent-soft text-on-accent-soft px-2.5 py-0.5 font-mono text-mono-sm tabular-nums">
                          {entry.heightCm} cm
                        </span>
                        <span className="font-body text-label-sm text-on-surface-variant">
                          oleh {entry.recordedBy}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {entry.notes}
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          )}
        </section>
      </main>

      <footer className="bg-surface border-t border-outline-variant/40 px-4 py-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setToast(`Menyiapkan E-Sertifikat adopsi untuk ${tree.donor}...`)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent text-on-accent px-5 py-3 font-headline text-label-lg transition-transform duration-state-change ease-state-change hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
              download
            </span>
            <span className="whitespace-nowrap">Unduh E-Sertifikat</span>
          </button>

          <button
            type="button"
            onClick={() => setLaporOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-lowest border border-primary text-primary px-5 py-3 font-headline text-label-lg transition-colors duration-state-change hover:bg-surface-container active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
              photo_camera
            </span>
            <span className="whitespace-nowrap">Update Foto (Petani)</span>
          </button>
        </div>
      </footer>

      <LaporTumbuhModal
        isOpen={laporOpen}
        defaultTreeId={tree.id}
        officerPin={officerPin}
        onClose={() => setLaporOpen(false)}
        onSubmitReport={handleReport}
      />
    </div>
  );
}
