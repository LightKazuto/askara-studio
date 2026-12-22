import { features } from "../../data/features";

export default function Features() {
  return (
    <section id="keunggulan" className="border-y border-white/[0.06] bg-white/[0.015] py-16">
      <div className="mx-auto grid max-w-7xl gap-7 px-5 sm:px-8 md:grid-cols-3">
        {features.map((feature) => (
          <article key={feature.title} className="group flex gap-4 rounded-2xl p-4 transition hover:bg-white/[0.025]">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[var(--accent)]">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">{feature.icon}</svg>
            </div>
            <div><h3 className="mb-2 font-medium">{feature.title}</h3><p className="text-sm leading-6 text-white/40">{feature.description}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
