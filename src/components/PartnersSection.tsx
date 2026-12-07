export function PartnersSection() {
  return (
    <section id="tentang" aria-labelledby="partners-heading" className="py-10 md:py-16">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h2
            id="partners-heading"
            className="font-headline text-headline-md text-on-surface text-balance"
            data-design-text-token="headline-md"
          >
            Mitra &amp; Kolaborasi
          </h2>
          <p
            className="font-body text-sm sm:text-body-md text-on-surface-variant mt-2 text-pretty"
            data-design-text-token="body-md"
          >
            Dibangun bersama akademisi, lembaga konservasi, dan penggerak petani lokal.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 items-stretch">
          <div className="w-full h-full rounded-md bg-surface-container-low border border-outline-variant/40 px-4 py-4 lg:py-5 flex items-center justify-center gap-2.5 text-center min-w-0">
            <span className="material-symbols-outlined text-primary shrink-0" aria-hidden="true">
              school
            </span>
            <span className="font-headline text-sm sm:text-label-lg text-on-surface break-words" data-design-text-token="label-lg">
              Institut Asia
            </span>
          </div>
          <div className="w-full h-full rounded-md bg-surface-container-low border border-outline-variant/40 px-4 py-4 lg:py-5 flex items-center justify-center gap-2.5 text-center min-w-0">
            <span className="material-symbols-outlined text-primary shrink-0" aria-hidden="true">
              spa
            </span>
            <span className="font-headline text-sm sm:text-label-lg text-on-surface break-words" data-design-text-token="label-lg">
              Cempaka Foundation
            </span>
          </div>
          <div className="w-full h-full rounded-md bg-surface-container-low border border-outline-variant/40 px-4 py-4 lg:py-5 flex items-center justify-center gap-2.5 text-center min-w-0">
            <span className="material-symbols-outlined text-primary shrink-0" aria-hidden="true">
              public
            </span>
            <span className="font-headline text-sm sm:text-label-lg text-on-surface break-words" data-design-text-token="label-lg">
              Bumi Baik
            </span>
          </div>
          <div className="w-full h-full rounded-md bg-surface-container-low border border-outline-variant/40 px-4 py-4 lg:py-5 flex items-center justify-center gap-2.5 text-center min-w-0">
            <span className="material-symbols-outlined text-primary shrink-0" aria-hidden="true">
              landscape
            </span>
            <span className="font-headline text-sm sm:text-label-lg text-on-surface break-words" data-design-text-token="label-lg">
              Kelompok Tani Gunung Arjuno
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
