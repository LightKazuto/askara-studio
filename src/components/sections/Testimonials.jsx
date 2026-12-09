import { testimonials } from "../../data/testimonials";
import ProjectShot from "../ui/ProjectShot";

const clients = ["Kopi Temu", "Arunika", "Saji Nusantara", "Ruang Kerja", "Lintas Digital"];

export default function Testimonials() {
  return (
    <section id="testimoni" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute right-[-180px] top-[-80px] h-[460px] w-[460px] rounded-full bg-[#8c5cff]/10 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-[#a6ff59]">Cerita pengguna</p>
            <h2 className="text-4xl font-medium tracking-[-.04em] sm:text-5xl">Dipercaya untuk<br />membawa perubahan.</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {testimonials.map((item) => (
                <span key={item.initials} className={`grid h-9 w-9 place-items-center rounded-full border-2 border-[#090b0f] text-[10px] font-semibold text-white ${item.color}`}>
                  {item.initials}
                </span>
              ))}
            </div>
            <div>
              <div className="text-sm tracking-[.15em] text-[#a6ff59]">★★★★★</div>
              <p className="mt-0.5 text-[10px] text-white/35">4.9 dari pengguna kami</p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <article
              key={item.name}
              className={`group flex flex-col rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 ${
                index === 1
                  ? "border-[#8c5cff]/30 bg-[#8c5cff]/[0.08]"
                  : "border-white/[0.08] bg-[#0e1117] hover:border-white/15"
              }`}
            >
              <ProjectShot image={item.image} project={item.project} url={item.url} />
              <div className="mt-6 flex items-start justify-between">
                <span className="font-serif text-5xl leading-none text-[#a6ff59]">“</span>
                <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-medium text-white/50">{item.result}</span>
              </div>
              <blockquote className="mt-5 flex-1 text-base leading-7 text-white/70">{item.quote}</blockquote>
              <div className="mt-8 flex items-center gap-3 border-t border-white/[0.07] pt-5">
                <span className={`grid h-10 w-10 place-items-center rounded-full text-xs font-semibold text-white ${item.color}`}>{item.initials}</span>
                <div>
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="mt-0.5 text-xs text-white/35">{item.role}</p>
                </div>
                <div className="ml-auto text-[10px] tracking-[.1em] text-[#a6ff59]">★★★★★</div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-white/[0.06] pt-9 text-xs font-semibold uppercase tracking-[.15em] text-white/25">
          {clients.map((c) => <span key={c}>{c}</span>)}
        </div>
      </div>
    </section>
  );
}
