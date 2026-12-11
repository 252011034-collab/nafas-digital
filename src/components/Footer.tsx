export function Footer() {
  return (
    <footer className="bg-[#16211A] text-white pt-20 pb-12">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-12 border-b border-white/10 pb-16">
        <div className="flex flex-col gap-4 max-w-lg">
          <div className="font-display text-2xl font-bold tracking-tight text-white">
            Nafas Digital
          </div>
          <p className="font-body text-base text-white/70 leading-relaxed">
            Platform paspor pohon digital dan pemantauan reboisasi transparan untuk kelestarian lereng Gunung Arjuno dan ekosistem masa depan.
          </p>
        </div>

        <nav aria-label="Tautan cepat footer" className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href="#beranda"
            className="font-headline text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            Beranda
          </a>
          <a
            href="#cara-kerja"
            className="font-headline text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            Cara Kerja
          </a>
          <a
            href="#wilayah"
            className="font-headline text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            Wilayah
          </a>
          <a
            href="#cari-pohon"
            className="font-headline text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            Cari Pohon
          </a>
          <a
            href="#tentang"
            className="font-headline text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            Tentang
          </a>
        </nav>
      </div>

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-white/50 tracking-wider">
        <p>© 2027 Nafas Digital — ASIA Festival. All rights reserved.</p>
        <p>Gunung Arjuno • Jawa Timur, Indonesia</p>
      </div>
    </footer>
  );
}
