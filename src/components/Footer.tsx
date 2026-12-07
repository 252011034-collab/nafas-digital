export function Footer() {
  return (
    <footer className="bg-primary text-on-primary mt-10 md:mt-12">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 py-10 md:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col gap-3 max-w-md min-w-0">
          <div className="inline-flex items-center gap-3">
            <span className="w-9 h-9 rounded-md bg-surface-container-lowest/10 text-on-primary flex items-center justify-center shrink-0">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 4H9V9H4V4Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 4H20V9H15V4Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M4 15H9V20H4V15Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M13 20C13 15.5 16.5 12.5 21 12.5C21 17 18 20 13 20Z"
                  fill="#22C55E"
                />
              </svg>
            </span>
            <span className="font-headline text-title-lg text-on-primary" data-design-text-token="title-lg">
              Nafas Digital
            </span>
          </div>
          <p className="font-body text-sm sm:text-body-md text-primary-container text-pretty" data-design-text-token="body-md">
            Platform paspor pohon digital dan pemantauan reboisasi transparan untuk kelestarian lereng Gunung Arjuno.
          </p>
        </div>

        <nav aria-label="Tautan cepat footer" className="flex flex-wrap items-start sm:items-center gap-x-6 gap-y-3">
          <a
            href="#beranda"
            className="font-label text-label-lg text-on-primary hover:text-accent transition-colors duration-150"
            data-design-text-token="label-lg"
          >
            Beranda
          </a>
          <a
            href="#cara-kerja"
            className="font-label text-label-lg text-on-primary hover:text-accent transition-colors duration-150"
            data-design-text-token="label-lg"
          >
            Cara Kerja
          </a>
          <a
            href="#cari-pohon"
            className="font-label text-label-lg text-on-primary hover:text-accent transition-colors duration-150"
            data-design-text-token="label-lg"
          >
            Cari Pohon
          </a>
          <a
            href="#tentang"
            className="font-label text-label-lg text-on-primary hover:text-accent transition-colors duration-150"
            data-design-text-token="label-lg"
          >
            Tentang
          </a>
        </nav>
      </div>

      <div className="border-t border-on-primary/15">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-left sm:text-left">
          <p className="font-body text-label-sm text-primary-container" data-design-text-token="label-sm">
            Nafas Digital — ASIA Festival 2027
          </p>
          <p className="font-mono text-mono-sm text-primary-container" data-design-text-token="mono-sm">
            Gunung Arjuno • Jawa Timur
          </p>
        </div>
      </div>
    </footer>
  );
}
