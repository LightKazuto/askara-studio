import { steps } from "../../data/steps";

export default function Process() {
  return (
    <section id="proses" className="border-y border-white/[0.06] bg-[var(--surf)] py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[.2em] text-[var(--accent)]">Sederhana & transparan</p>
        <h2 className="text-center text-4xl font-medium tracking-[-.04em] sm:text-5xl">Dari ide menjadi solusi.</h2>
        <div className="relative mt-16 grid gap-8 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-6 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />
          {steps.map(([number, title, text]) => (
            <div key={number} className="relative text-center">
              <span className="relative z-10 mx-auto grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-[var(--surf2)] text-xs font-semibold text-[var(--accent)]">{number}</span>
              <h3 className="mt-6 text-lg font-medium">{title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-white/40">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
