export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-maroon">
      <div className="absolute inset-0" />
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-80 h-80 rounded-full bg-brand-honey/10 blur-3xl" />
      <div className="absolute bottom-40 right-40 w-60 h-60 rounded-full bg-brand-honey/5 blur-2xl" />

      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl items-center justify-between px-6 py-20 text-white">
        <div className="max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-3 rounded-full bg-brand-honey/15 px-4 py-2 text-sm font-bold uppercase tracking-[0.32em] text-brand-honey">
            MUDAHKEUN
          </p>
          <h1 className="text-5xl font-black font-serif leading-tight tracking-[-0.04em] sm:text-6xl">
            Percepat pembuatan deskripsi
          </h1>
          <p className="mt-6 max-w-xl font-medium text-lg leading-8 text-brand-honey/90 sm:text-xl">
            Mau bikin tabel atau pola lantai lebih
            cepat dan mudah? Kamu ada di tempat
            yang sangat tepat.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="/kanvas"
              className="inline-flex items-center justify-center rounded-full bg-brand-honey px-8 py-4 text-sm font-extrabold uppercase tracking-wide text-brand-maroon shadow-lg shadow-brand-maroon/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#f9c24a]">
              Mulai Bikin
              <span className="ml-3 text-xl">
                →
              </span>
            </a>
            <a
              href="#panduan"
              className="text-sm font-semibold text-white/90 underline decoration-white/20 underline-offset-4 transition duration-300 hover:text-white">
              Bingung cara pakainya? Panduan.
            </a>
          </div>
        </div>

        {/* Right side - Illustration */}
        <div className="hidden lg:flex items-center justify-center flex-1 relative h-96">
          {/* Floating cards */}
          <div className="absolute top-8 right-12 bg-brand-honey/20 backdrop-blur-sm border border-brand-honey/30 rounded-2xl p-6 w-48 transform -rotate-6 shadow-lg">
            <div className="text-brand-honey text-sm font-bold mb-3">
              📋 Deskripsi
            </div>
            <div className="text-white/80 text-xs leading-relaxed">
              Mau bikin tabel atau pola lantai
              lebih cepat...
            </div>
          </div>

          <div className="absolute bottom-12 right-32 bg-brand-honey/15 backdrop-blur-sm border border-brand-honey/25 rounded-2xl p-6 w-56 transform rotate-3 shadow-xl">
            <div className="text-brand-honey text-sm font-bold mb-3">
              ⚡ Cepat & Mudah
            </div>
            <div className="text-white/80 text-xs leading-relaxed">
              Percepat proses pembuatan dengan
              tools kami yang powerful.
            </div>
          </div>

          {/* Center circle accent */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 rounded-full border-2 border-brand-honey/20 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full border border-brand-honey/15 flex items-center justify-center">
                <div className="text-6xl text-brand-honey/40">
                  ✨
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
