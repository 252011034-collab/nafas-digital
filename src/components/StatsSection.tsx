export function StatsSection() {
  return (
    <section aria-labelledby="stats-heading" className="py-10 md:py-16">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="min-w-0">
            <h2
              id="stats-heading"
              className="font-headline text-2xl sm:text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
              data-design-text-token="headline-lg"
            >
              Dampak Nyata Terpantau Langsung
            </h2>
            <p
              className="font-body text-sm sm:text-body-md text-on-surface-variant mt-2 max-w-2xl text-pretty"
              data-design-text-token="body-md"
            >
              Data reboisasi terkini dari seluruh titik tanam kolaboratif di lereng Gunung Arjuno.
            </p>
          </div>
          <span
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-surface-container px-4 py-2 font-mono text-[11px] sm:text-mono-sm text-on-surface shrink-0"
            data-design-text-token="mono-sm"
          >
            <span className="material-symbols-outlined text-success text-label-lg" aria-hidden="true">
              sensors
            </span>
            Pembaruan Berkala
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 items-stretch">
          {/* Stat Card 1 */}
          <article className="w-full h-full rounded-xl bg-surface-container p-4 sm:p-6 lg:p-8 flex flex-col justify-between gap-4 sm:gap-6 border border-outline-variant/30 min-w-0">
            <header className="flex items-start justify-between gap-2">
              <span className="font-label text-[12px] sm:text-label-lg text-on-surface-variant leading-snug min-w-0" data-design-text-token="label-lg">
                Total Pohon Tertanam
              </span>
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-surface-container-lowest text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] sm:text-[24px]" aria-hidden="true">forest</span>
              </span>
            </header>
            <div className="min-w-0">
              <p className="font-headline text-2xl sm:text-3xl lg:text-4xl text-on-surface tabular-nums break-words" data-design-text-token="headline-lg">
                1.250+
              </p>
              <p className="font-body text-[12px] sm:text-body-md text-on-surface-variant mt-1 text-balance" data-design-text-token="body-md">
                Bibit endemik teregistrasi QR
              </p>
            </div>
          </article>

          {/* Stat Card 2 */}
          <article className="w-full h-full rounded-xl bg-surface-container p-4 sm:p-6 lg:p-8 flex flex-col justify-between gap-4 sm:gap-6 border border-outline-variant/30 min-w-0">
            <header className="flex items-start justify-between gap-2">
              <span className="font-label text-[12px] sm:text-label-lg text-on-surface-variant leading-snug min-w-0" data-design-text-token="label-lg">
                Estimasi Serapan CO₂
              </span>
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-surface-container-lowest text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] sm:text-[24px]" aria-hidden="true">air</span>
              </span>
            </header>
            <div className="min-w-0">
              <p className="font-headline text-2xl sm:text-3xl lg:text-4xl text-on-surface tabular-nums break-words" data-design-text-token="headline-lg">
                25 Ton/th
              </p>
              <p className="font-body text-[12px] sm:text-body-md text-on-surface-variant mt-1 text-balance" data-design-text-token="body-md">
                Proyeksi serapan karbon aktif
              </p>
            </div>
          </article>

          {/* Stat Card 3 */}
          <article className="w-full h-full rounded-xl bg-surface-container p-4 sm:p-6 lg:p-8 flex flex-col justify-between gap-4 sm:gap-6 border border-outline-variant/30 min-w-0">
            <header className="flex items-start justify-between gap-2">
              <span className="font-label text-[12px] sm:text-label-lg text-on-surface-variant leading-snug min-w-0" data-design-text-token="label-lg">
                Titik Lokasi Tanam
              </span>
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-surface-container-lowest text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] sm:text-[24px]" aria-hidden="true">location_on</span>
              </span>
            </header>
            <div className="min-w-0">
              <p className="font-headline text-2xl sm:text-3xl lg:text-4xl text-on-surface tabular-nums break-words" data-design-text-token="headline-lg">
                9 Area
              </p>
              <p className="font-body text-[12px] sm:text-body-md text-on-surface-variant mt-1 text-balance" data-design-text-token="body-md">
                Zona konservasi Gunung Arjuno
              </p>
            </div>
          </article>

          {/* Stat Card 4 */}
          <article className="w-full h-full rounded-xl bg-surface-container p-4 sm:p-6 lg:p-8 flex flex-col justify-between gap-4 sm:gap-6 border border-outline-variant/30 min-w-0">
            <header className="flex items-start justify-between gap-2">
              <span className="font-label text-[12px] sm:text-label-lg text-on-surface-variant leading-snug min-w-0" data-design-text-token="label-lg">
                Kelompok Tani Mitra
              </span>
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-surface-container-lowest text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] sm:text-[24px]" aria-hidden="true">groups</span>
              </span>
            </header>
            <div className="min-w-0">
              <p className="font-headline text-2xl sm:text-3xl lg:text-4xl text-on-surface tabular-nums break-words" data-design-text-token="headline-lg">
                12 Mitra
              </p>
              <p className="font-body text-[12px] sm:text-body-md text-on-surface-variant mt-1 text-balance" data-design-text-token="body-md">
                Perawat &amp; pencatat lapangan
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
