import { useEffect, useState } from "react";
import { Check } from "../icons";

const bar = (w, c = "bg-white/10") => <div className={`h-1.5 rounded ${c}`} style={{ width: w }} />;

function Kasir() {
  const rows = [["Kopi susu", "2x", "Rp 36.000"], ["Roti bakar", "1x", "Rp 18.000"], ["Es teh", "3x", "Rp 24.000"]];
  return (
    <div className="grid gap-3 sm:grid-cols-[1.2fr_1fr]">
      <div className="grid grid-cols-3 gap-2">
        {["#8c5cff", "#a6ff59", "#ffc45c", "#56c98f", "#ff675f", "#a477ff"].map((c) => (
          <div key={c} className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2">
            <div className="mb-2 h-9 rounded-md opacity-70" style={{ background: c }} />
            {bar("70%", "bg-white/30")}<div className="mt-1.5">{bar("40%")}</div>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
        <p className="mb-3 text-[10px] text-white/40">Pesanan #028</p>
        {rows.map(([n, q, p]) => (
          <div key={n} className="mb-2 flex justify-between text-[11px]"><span>{n} <span className="text-white/40">{q}</span></span><span>{p}</span></div>
        ))}
        <div className="mt-3 flex justify-between border-t border-white/[0.06] pt-3 text-xs font-semibold"><span>Total</span><span className="text-[var(--accent)]">Rp 78.000</span></div>
        <div className="mt-3 rounded-md bg-[#8c5cff] py-1.5 text-center text-[11px] font-semibold text-[#fff]">Bayar</div>
      </div>
    </div>
  );
}

function Kanban() {
  const cols = [["Rencana", 2, "#8c5cff"], ["Dikerjakan", 3, "#ffc45c"], ["Selesai", 2, "#56c98f"]];
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {cols.map(([t, n, c]) => (
        <div key={t} className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2">
          <p className="mb-2 flex items-center gap-1.5 text-[10px] text-white/50"><span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />{t}</p>
          {Array.from({ length: n }).map((_, i) => (
            <div key={i} className="mb-2 rounded-md border border-white/[0.06] bg-white/[0.04] p-2">
              {bar(`${80 - i * 15}%`, "bg-white/40")}<div className="mt-2">{bar("55%")}</div>
              <span className="mt-2 block h-3 w-3 rounded-full" style={{ background: c, opacity: 0.8 }} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Reservasi() {
  const booked = [3, 4, 9, 10, 11, 16, 22, 23];
  return (
    <div className="grid gap-3 sm:grid-cols-[1.3fr_1fr]">
      <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
        <p className="mb-2 text-[10px] text-white/40">Kalender reservasi</p>
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 28 }).map((_, i) => (
            <span key={i} className={`grid aspect-square place-items-center rounded text-[9px] ${i === 15 ? "bg-[#a6ff59] font-semibold text-[#090b0f]" : booked.includes(i) ? "bg-[#8c5cff]/40" : "bg-white/[0.06] text-white/40"}`}>{i + 1}</span>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        {[["09.00", "Konsultasi"], ["11.30", "Servis"], ["14.00", "Meeting"]].map(([h, n]) => (
          <div key={h} className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5 text-[11px]"><span className="text-[var(--accent)]">{h}</span> · {n}<div className="mt-2">{bar("60%")}</div></div>
        ))}
      </div>
    </div>
  );
}

function Belajar() {
  return (
    <div className="grid gap-3 sm:grid-cols-[1.2fr_1fr]">
      <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
        <div className="mb-3 grid h-24 place-items-center rounded-md bg-gradient-to-br from-[#7748ed] to-[#a477ff]">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#090b0f]">▶</span>
        </div>
        {bar("75%", "bg-white/40")}<div className="mt-2">{bar("45%")}</div>
      </div>
      <div className="space-y-2">
        {[["Modul 1", 100], ["Modul 2", 70], ["Modul 3", 25]].map(([m, p]) => (
          <div key={m} className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5">
            <div className="mb-2 flex justify-between text-[11px]"><span>{m}</span><span className="text-white/40">{p}%</span></div>
            <div className="h-1.5 rounded bg-white/10"><div className="h-full rounded bg-[#a6ff59]" style={{ width: `${p}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

const apps = [
  { id: "kasir", label: "Kasir", tag: "Point of Sale", View: Kasir },
  { id: "proyek", label: "Proyek", tag: "Manajemen tugas", View: Kanban },
  { id: "reservasi", label: "Reservasi", tag: "Booking & jadwal", View: Reservasi },
  { id: "belajar", label: "Belajar", tag: "E-learning", View: Belajar },
];

export default function DashboardMockup() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % apps.length), 4500);
    return () => clearInterval(t);
  }, [paused]);

  const { View, tag, label } = apps[active];

  return (
    <div className="hero-mockup relative mx-auto w-full max-w-[640px]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="rounded-[20px] border border-white/15 bg-[var(--surf2)] p-2 shadow-[0_35px_100px_rgba(0,0,0,.65)]">
        <div className="overflow-hidden rounded-[14px] border border-white/[0.06] bg-[var(--surf)]">
          <div className="flex h-9 items-center gap-1.5 border-b border-white/[0.06] px-3">
            <span className="h-2 w-2 rounded-full bg-[#ff675f]" />
            <span className="h-2 w-2 rounded-full bg-[#ffc45c]" />
            <span className="h-2 w-2 rounded-full bg-[#56c98f]" />
            <div className="ml-3 flex gap-1 overflow-x-auto" role="tablist">
              {apps.map((a, i) => (
                <button key={a.id} role="tab" aria-selected={i === active} onClick={() => setActive(i)} className={`rounded-full px-2.5 py-1 text-[10px] transition ${i === active ? "bg-white/10 text-white" : "text-white/40 hover:text-white/70"}`}>{a.label}</button>
              ))}
            </div>
          </div>
          <div className="min-h-[300px] p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div><p className="text-sm font-semibold">{label}</p><p className="text-[10px] text-white/40">{tag}</p></div>
              <div className="h-7 w-20 rounded-md bg-[#8c5cff]" />
            </div>
            <View key={active} />
          </div>
        </div>
      </div>
      <div className="absolute -bottom-7 -right-4 hidden items-center gap-3 rounded-xl border border-white/10 bg-[var(--surf3)]/95 p-3 shadow-2xl backdrop-blur sm:flex">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#a6ff59]/15 text-[var(--accent)]"><Check /></span>
        <div><p className="text-[10px] text-white/40">Aplikasi apa saja</p><p className="text-xs font-semibold">Web · Mobile · Desktop</p></div>
      </div>
    </div>
  );
}
