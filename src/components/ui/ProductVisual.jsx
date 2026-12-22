export default function ProductVisual({ accent }) {
  if (accent === "violet") {
    return (
      <div className="product-visual violet relative min-h-[370px] overflow-hidden rounded-2xl border border-white/[0.08] p-7">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(143,89,255,.24),transparent_45%)]" />
        <div className="relative mx-auto mt-5 max-w-[410px] rotate-[-2deg] rounded-xl border border-white/15 bg-[var(--surf2)] p-2 shadow-2xl">
          <div className="rounded-lg bg-[var(--bg2)] p-4">
            <div className="mb-4 flex items-center justify-between"><span className="h-2 w-16 rounded bg-white/40" /><span className="h-6 w-14 rounded bg-[#8c5cff]" /></div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => <div key={i} className="h-14 rounded-md border border-white/[0.06] bg-white/[0.03] p-2"><div className="mb-3 h-1 w-7 bg-white/10" /><div className="h-2 w-10 bg-white/40" /></div>)}
            </div>
            <div className="mt-3 rounded-md border border-white/[0.06] bg-white/[0.03] p-3">
              {[70, 45, 83, 60].map((w, i) => <div key={i} className="mb-3 flex items-center justify-between"><span className="h-1.5 rounded bg-white/10" style={{ width: `${w}%` }} /><span className="h-1.5 w-5 rounded bg-[#a6ff59]/40" /></div>)}
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="product-visual lime relative min-h-[370px] overflow-hidden rounded-2xl border border-white/[0.08] p-7">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(166,255,89,.16),transparent_45%)]" />
      <div className="relative mx-auto mt-6 flex max-w-[440px] gap-3 rotate-[2deg]">
        {["TO DO", "IN PROGRESS", "DONE"].map((label, col) => (
          <div key={label} className="flex-1 rounded-xl border border-white/10 bg-[var(--surf2)]/95 p-3 shadow-xl">
            <p className="mb-3 text-[8px] font-semibold tracking-wider text-white/40">{label}</p>
            {[0, 1, ...(col === 1 ? [2] : [])].map((i) => (
              <div key={i} className="mb-2 rounded-md border border-white/[0.06] bg-white/[0.04] p-2.5">
                <div className={`mb-2 h-1.5 rounded ${col === 2 ? "bg-[#a6ff59]/60" : "bg-[#8c5cff]/50"}`} style={{ width: `${45 + i * 15}%` }} />
                <div className="mb-3 h-1.5 w-full rounded bg-white/10" />
                <div className="h-4 w-4 rounded-full bg-white/15" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
