export function HowItWorksSection() {
  return (
    <section id="cara-kerja" className="py-10 md:py-20">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="max-w-2xl mb-8 md:mb-10">
          <h2
            className="font-headline text-2xl sm:text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
            data-design-text-token="headline-lg"
          >
            Cara Kerja Nafas Digital
          </h2>
          <p
            className="font-body text-sm sm:text-body-md text-on-surface-variant mt-2 text-pretty"
            data-design-text-token="body-md"
          >
            Tiga langkah sederhana menghubungkan penanaman di lapangan dengan pemantauan digital yang dapat diakses siapa saja.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {/* Step 1 */}
          <article className="w-full h-full rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-6 lg:p-8 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <span className="w-12 h-12 rounded-md bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined" aria-hidden="true">
                  potted_plant
                </span>
              </span>
              <span
                className="rounded-full bg-surface-container px-3 py-1 font-label text-label-sm text-on-surface shrink-0"
                data-design-text-token="label-sm"
              >
                Langkah 1
              </span>
            </div>
            <div className="flex flex-col gap-2 min-w-0">
              <h3 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                Tanam &amp; Pasang QR
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">
                Kelompok tani menanam bibit di titik koordinat GPS dan memasang label KTP Pohon tahan cuaca.
              </p>
            </div>
          </article>

          {/* Step 2 */}
          <article className="w-full h-full rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-6 lg:p-8 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <span className="w-12 h-12 rounded-md bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined" aria-hidden="true">
                  qr_code_scanner
                </span>
              </span>
              <span
                className="rounded-full bg-surface-container px-3 py-1 font-label text-label-sm text-on-surface shrink-0"
                data-design-text-token="label-sm"
              >
                Langkah 2
              </span>
            </div>
            <div className="flex flex-col gap-2 min-w-0">
              <h3 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                Scan KTP Pohon
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">
                Pindai kode QR atau masukkan ID pohon untuk membuka profil jenis tanaman, lokasi, dan nama donatur.
              </p>
            </div>
          </article>

          {/* Step 3 */}
          <article className="w-full h-full rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-6 lg:p-8 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <span className="w-12 h-12 rounded-md bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined" aria-hidden="true">
                  monitoring
                </span>
              </span>
              <span
                className="rounded-full bg-surface-container px-3 py-1 font-label text-label-sm text-on-surface shrink-0"
                data-design-text-token="label-sm"
              >
                Langkah 3
              </span>
            </div>
            <div className="flex flex-col gap-2 min-w-0">
              <h3 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
                Pantau Pertumbuhan
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">
                Pantau pertumbuhan berkala melalui catatan tinggi batang, foto lapangan, dan status kesehatan pohon.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
