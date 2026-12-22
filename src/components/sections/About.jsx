export default function About() {
  return (
    <section id="tentang" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div className="relative">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[var(--surf3)] to-[var(--surf)] p-8">
            <div className="grid h-full grid-cols-2 gap-4">
              <div className="flex flex-col justify-end rounded-2xl bg-[#8c5cff] p-6"><p className="text-5xl font-semibold tracking-tighter">5<span className="text-[var(--accent)]">+</span></p><p className="mt-2 text-xs text-white/70">Tahun menciptakan produk digital</p></div>
              <div className="space-y-4 pt-10">
                <div className="h-1/2 rounded-2xl border border-white/10 bg-white/[0.04] p-5"><p className="text-3xl font-semibold">98%</p><p className="mt-2 text-xs text-white/40">Klien puas</p></div>
                <div className="flex h-[calc(50%-1rem)] items-end rounded-2xl bg-[#a6ff59] p-5 text-[#090b0f]"><p className="text-sm font-semibold">Build.<br />Launch.<br />Grow.</p></div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-[var(--accent)]">Tentang kami</p>
          <h2 className="text-4xl font-medium leading-tight tracking-[-.04em] sm:text-5xl">Teknologi yang bekerja untuk manusia.</h2>
          <p className="mt-6 max-w-lg text-base leading-8 text-white/45">Kami percaya aplikasi terbaik bukan yang paling rumit, tetapi yang paling mudah digunakan dan benar-benar menyelesaikan masalah.</p>
          <blockquote className="mt-8 border-l-2 border-[#8c5cff] pl-5 text-lg leading-8 text-white/75">“Kami tidak hanya menulis kode. Kami membangun alat yang membantu orang bekerja lebih baik.”</blockquote>
        </div>
      </div>
    </section>
  );
}
