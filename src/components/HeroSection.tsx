"use client";

import Image from "next/image";

interface HeroSectionProps {
  searchValue: string;
  onSearchValueChange: (value: string) => void;
  onSearch: (id: string) => void;
  feedback: string;
}

export function HeroSection({
  searchValue,
  onSearchValueChange,
  onSearch,
  feedback,
}: HeroSectionProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchValue.trim() || "ND-2027-001");
  };

  return (
    <section id="beranda" className="pt-8 pb-12 md:pt-16 md:pb-24">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-16 items-center">
        {/* Left Column: Copy & Search */}
        <div className="lg:col-span-7 flex flex-col gap-5 md:gap-6">
          <div className="inline-flex items-center self-start gap-2 rounded-full bg-surface-container px-3 sm:px-4 py-1.5 border border-outline-variant/50 max-w-full">
            <span
              className="material-symbols-outlined text-success text-label-lg shrink-0"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              eco
            </span>
            <span
              className="font-label text-[11px] sm:text-label-sm text-on-surface leading-snug"
              data-design-text-token="label-sm"
            >
              Inisiatif Konservasi Lereng Gunung Arjuno
            </span>
          </div>

          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-[56px] leading-tight text-on-surface text-balance"
            data-design-text-token="display-lg"
          >
            Menanam Hari Ini, Memantau Hingga Masa Depan.
          </h1>

          <p
            className="font-body text-base md:text-lg leading-relaxed text-on-surface-variant max-w-2xl text-pretty"
            data-design-text-token="body-lg"
          >
            Setiap pohon yang ditanam di kawasan lereng Gunung Arjuno dibekali identitas QR digital{" "}
            <strong className="font-semibold text-on-surface">(KTP Pohon)</strong> untuk
            pemantauan pertumbuhan, lokasi tanam, dan serapan karbon secara transparan.
          </p>

          {/* Search Bar Input */}
          <form onSubmit={handleSubmit} className="mt-1 md:mt-2 w-full max-w-2xl" role="search">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl sm:rounded-full bg-surface-container-lowest border border-outline-variant p-2 shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-accent/30">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span
                  className="material-symbols-outlined text-on-surface-variant pl-2 sm:pl-3 shrink-0"
                  aria-hidden="true"
                >
                  qr_code_scanner
                </span>
                <input
                  value={searchValue}
                  onChange={(e) => onSearchValueChange(e.target.value)}
                  type="search"
                  aria-label="Masukkan ID Pohon"
                  placeholder="Masukkan ID Pohon..."
                  className="w-full min-w-0 border-0 bg-transparent font-body text-sm sm:text-body-md text-on-surface placeholder:text-outline focus:ring-0 px-0 py-2"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-accent text-on-accent px-5 py-2.5 sm:px-6 font-headline text-sm sm:text-label-lg shrink-0 transition-transform duration-150 ease-out hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span data-design-text-token="label-lg">Cari</span>
              </button>
            </div>
            {feedback && (
              <p
                className="mt-3 font-body text-sm sm:text-body-md text-on-surface-variant"
                role="status"
              >
                {feedback}
              </p>
            )}
          </form>
        </div>

        {/* Right Column: Smartphone QR Scan Mockup */}
        <div className="lg:col-span-5 w-full">
          <div className="relative rounded-xl bg-surface-container p-3 sm:p-4 md:p-5 border border-outline-variant/40">
            {/* Phone-framed Visual */}
            <div className="relative overflow-hidden rounded-lg bg-primary">
              <Image
                src="/images/hero_qr_scan.jpg"
                alt="Ponsel pintar memindai kode QR KTP Pohon pada batang pohon muda di lereng Gunung Arjuno"
                width={900}
                height={675}
                className="w-full aspect-[4/3] object-cover"
                priority
              />
              {/* Subtle Glassmorphic Scan Overlay */}
              <div className="absolute inset-x-2 sm:inset-x-3 md:inset-x-4 bottom-2 sm:bottom-3 md:bottom-4 rounded-md bg-surface/95 backdrop-blur-md p-3 md:p-4 border border-surface-container-lowest/80 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                  <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-sm bg-primary text-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px] sm:text-[24px]" aria-hidden="true">
                      qr_code_2
                    </span>
                  </span>
                  <div className="min-w-0">
                    <p
                      className="font-mono text-[11px] sm:text-mono-sm text-on-surface font-medium"
                      data-design-text-token="mono-sm"
                    >
                      ND-2027-001
                    </p>
                    <p
                      className="font-body text-[11px] sm:text-label-sm text-on-surface truncate"
                      data-design-text-token="label-sm"
                    >
                      Cempaka Putih • Blok Arjuno 03
                    </p>
                  </div>
                </div>
                <span
                  role="status"
                  className="inline-flex items-center gap-1 rounded-full bg-accent text-on-accent px-2.5 sm:px-3 py-1 font-label text-[11px] sm:text-label-sm shrink-0"
                >
                  <span className="material-symbols-outlined text-[16px] sm:text-label-lg" aria-hidden="true">
                    verified
                  </span>
                  <span data-design-text-token="label-sm">Sehat</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
