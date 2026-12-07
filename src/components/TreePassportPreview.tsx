"use client";

import type { RefObject } from "react";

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
  onOpenLapor: () => void;
}

export function TreePassportPreview({
  cardRef,
  passportId,
  passportStatus,
  passportPhoto,
  monitoringItems,
  onPreviewSample,
  onOpenLapor,
}: TreePassportPreviewProps) {
  return (
    <section id="cari-pohon" className="py-10 md:py-20">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="rounded-xl bg-surface-container p-5 sm:p-6 md:p-8 lg:p-10 border border-outline-variant/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-16 items-start lg:items-center">
            {/* Section Context */}
            <div className="lg:col-span-5 flex flex-col gap-5 min-w-0">
              <span className="inline-flex items-center self-start gap-1.5 rounded-full bg-surface-container-lowest px-3.5 py-1.5 font-label text-label-sm text-on-surface max-w-full">
                <span className="material-symbols-outlined text-success text-label-lg shrink-0" aria-hidden="true">
                  badge
                </span>
                <span data-design-text-token="label-sm">Pratinjau KTP Pohon</span>
              </span>
              <h2
                className="font-headline text-2xl sm:text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
                data-design-text-token="headline-lg"
              >
                Identitas Digital untuk Setiap Pohon
              </h2>
              <p
                className="font-body text-sm sm:text-body-md text-on-surface-variant text-pretty max-w-2xl"
                data-design-text-token="body-md"
              >
                Setiap pohon memiliki paspor digital yang mencatat spesies, koordinat tanam di Gunung Arjuno, kondisi kesehatan terbaru, serta nama donatur atau kontributor.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={onPreviewSample}
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-5 sm:px-6 py-3 font-headline text-sm sm:text-label-lg transition-transform duration-150 ease-out hover:opacity-95 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                    qr_code_scanner
                  </span>
                  <span data-design-text-token="label-lg" className="text-left">Lihat Contoh ND-2027-001</span>
                </button>
              </div>
            </div>

            {/* Featured KTP Pohon Card */}
            <div className="lg:col-span-7 w-full min-w-0">
              <article
                ref={cardRef}
                id="passport-card"
                className="w-full h-full rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-4 sm:p-5 md:p-6 lg:p-8 shadow-sm flex flex-col gap-5 sm:gap-6 transition-transform duration-300 min-w-0"
              >
                {/* Card Header */}
                <header className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      role="status"
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary text-on-primary px-3 py-1 font-mono text-[11px] sm:text-mono-sm tabular-nums shrink-0 whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                        qr_code_2
                      </span>
                      <span data-design-text-token="mono-sm">{passportId}</span>
                    </span>
                  </div>

                  <span
                    role="status"
                    className="inline-flex items-center gap-1 rounded-full bg-accent text-on-accent px-3 py-1 font-label text-[11px] sm:text-label-sm shrink-0"
                  >
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      verified
                    </span>
                    <span data-design-text-token="label-sm">{passportStatus}</span>
                  </span>
                </header>

                {/* Card Body Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-start sm:items-center">
                  <div className="sm:col-span-5 min-w-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={passportPhoto}
                      alt={`Pohon Cempaka Putih ${passportId} di lereng Gunung Arjuno`}
                      className="w-full aspect-[4/3] object-cover rounded-md"
                    />
                  </div>
                  <div className="sm:col-span-7 flex flex-col gap-4 min-w-0">
                    <div className="min-w-0">
                      <p className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
                        Nama Spesies
                      </p>
                      <h3 className="font-headline text-title-lg text-on-surface mt-0.5 break-words" data-design-text-token="title-lg">
                        Cempaka Putih
                      </h3>
                      <p className="font-body text-label-sm text-on-surface-variant italic break-words" data-design-text-token="label-sm">
                        Michelia alba
                      </p>
                    </div>

                    <dl className="grid grid-cols-1 gap-3 border-t border-outline-variant/40 pt-3 min-w-0">
                      <div className="flex items-start justify-between gap-3 sm:gap-4 min-w-0">
                        <dt className="font-label text-label-sm text-on-surface-variant shrink-0" data-design-text-token="label-sm">
                          Koordinat
                        </dt>
                        <dd className="font-mono text-[11px] sm:text-mono-sm text-on-surface text-right tabular-nums break-words min-w-0" data-design-text-token="mono-sm">
                          7°45&apos;12&quot;S 112°35&apos;48&quot;E
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-3 sm:gap-4 min-w-0">
                        <dt className="font-label text-label-sm text-on-surface-variant shrink-0" data-design-text-token="label-sm">
                          Donatur
                        </dt>
                        <dd className="font-body text-sm sm:text-body-md text-on-surface text-right break-words min-w-0" data-design-text-token="body-md">
                          Raka Pratama
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-3 sm:gap-4 min-w-0">
                        <dt className="font-label text-label-sm text-on-surface-variant shrink-0" data-design-text-token="label-sm">
                          Lokasi
                        </dt>
                        <dd className="font-body text-sm sm:text-body-md text-on-surface text-right break-words min-w-0" data-design-text-token="body-md">
                          Lereng Timur Arjuno
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* Dynamic Monitoring Updates + Update Foto Pohon Action */}
                <div className="border-t border-outline-variant/40 pt-4 flex flex-col gap-3 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
                      Riwayat Monitoring Terbaru
                    </span>
                    <button
                      onClick={onOpenLapor}
                      type="button"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-full bg-surface-container border border-primary/40 text-primary px-4 py-2 sm:py-1.5 font-headline text-label-sm transition-colors duration-150 hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                        add_a_photo
                      </span>
                      <span data-design-text-token="label-sm">Update Foto Pohon</span>
                    </button>
                  </div>
                  <div className="flex flex-col gap-2.5 min-w-0">
                    {monitoringItems.map((item) => (
                      <div
                        key={item.id}
                        className={
                          item.isNew
                            ? "rounded-md bg-accent-soft/50 border border-accent/40 p-3 flex items-start sm:items-center gap-3 min-w-0"
                            : "rounded-md bg-surface-container-low p-3 flex items-start sm:items-center gap-3 min-w-0"
                        }
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.photoSrc}
                          alt={item.isNew ? "Foto pembaruan terbaru" : "Foto pemantauan terakhir"}
                          className="w-11 h-11 rounded-sm object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 min-w-0">
                            <span className="font-mono text-[11px] sm:text-mono-sm text-on-surface tabular-nums break-words" data-design-text-token="mono-sm">
                              Tinggi: {item.height} cm{item.isNew ? ` • ${item.condition}` : ""}
                            </span>
                            <span
                              className={`font-label text-[11px] sm:text-label-sm shrink-0 ${item.isNew ? "text-primary" : "text-on-surface-variant"}`}
                              data-design-text-token="label-sm"
                            >
                              {item.isNew ? "Baru Saja" : "Pemantauan Berkala"}
                            </span>
                          </div>
                          <p className="font-body text-[12px] sm:text-label-sm text-on-surface-variant break-words" data-design-text-token="label-sm">
                            {item.notes}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
