import { ArrowUpRight } from "../icons";

export default function Contact() {
  return (
    <section id="kontak" className="px-5 pb-8 sm:px-8">
      <div className="cta-panel relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/10 px-6 py-20 text-center sm:px-10 sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(140,92,255,.45),transparent_55%)]" />
        <div className="relative">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#a6ff59]/25 bg-[#a6ff59]/5 px-3 py-1.5 text-xs text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a6ff59]" /> Siap
            untuk mulai?
          </span>
          <h2 className="mx-auto max-w-3xl text-4xl font-medium tracking-[-.05em] sm:text-6xl">
            Mari buat bisnis Anda
            <br />
            bergerak lebih cepat.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-white/45">
            Ceritakan kebutuhan Anda. Konsultasi pertama gratis, tanpa komitmen
            dan tanpa bahasa teknis yang membingungkan.
          </p>
          <a
            href="mailto:hello@askara.studio"
            className="group mx-auto mt-8 flex w-fit items-center gap-2 rounded-full bg-[#a6ff59] px-7 py-3.5 text-sm font-semibold text-[#090b0f] transition hover:shadow-[0_0_40px_rgba(166,255,89,.25)]"
          >
            Mulai konsultasi{" "}
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
