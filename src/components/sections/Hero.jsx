import DashboardMockup from "../ui/DashboardMockup";
import { ArrowUpRight } from "../icons";

const stats = [
  ["12", "+", "Aplikasi dirilis"],
  ["8.5K", "+", "Pengguna aktif"],
  ["4.9", "★", "Rating pengguna"],
];

export default function Hero() {
  return (
    <section className="relative pb-24 pt-36 lg:pb-32 lg:pt-44">
      <div className="hero-glow absolute left-[42%] top-20 h-[500px] w-[500px] rounded-full bg-[#7945ff]/15 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[.87fr_1.13fr]">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/65">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a6ff59] shadow-[0_0_12px_#a6ff59]" />
            Solusi digital untuk bisnis modern
          </div>
          <h1 className="max-w-2xl text-[clamp(3.2rem,7vw,6.3rem)] font-medium leading-[.93] tracking-[-.065em]">
            Aplikasi hebat.<br />
            <span className="text-gradient">Bisnis melesat.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/50 sm:text-lg">
            Kami menciptakan aplikasi digital yang intuitif, cepat, dan dirancang untuk membantu bisnis Anda tumbuh lebih jauh.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#produk" className="group flex items-center gap-2 rounded-full bg-[#a6ff59] px-6 py-3.5 text-sm font-semibold text-[#090b0f] transition hover:shadow-[0_0_35px_rgba(166,255,89,.25)]">
              Jelajahi aplikasi <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href="#tentang" className="px-3 py-3 text-sm font-medium text-white/70 transition hover:text-white">Kenal lebih dekat →</a>
          </div>
          <div className="mt-12 flex items-center gap-7 border-t border-white/[0.07] pt-6">
            {stats.map(([value, mark, label], i) => (
              <div key={label} className="flex items-center gap-7">
                {i > 0 && <div className="h-8 w-px bg-white/10" />}
                <div><p className="text-2xl font-semibold">{value}<span className="text-[#a6ff59]">{mark}</span></p><p className="text-xs text-white/35">{label}</p></div>
              </div>
            ))}
          </div>
        </div>
        <DashboardMockup />
      </div>
    </section>
  );
}
