import { Check } from "../icons";

export default function DashboardMockup() {
  return (
    <div className="hero-mockup relative mx-auto w-full max-w-[640px]">
      <div className="absolute -left-8 top-1/3 hidden rounded-xl border border-white/10 bg-[#151921]/90 p-3 shadow-2xl backdrop-blur lg:block">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#a6ff59]/15 text-[#a6ff59]">
            <Check />
          </span>
          <div><p className="text-[10px] text-white/40">Status transaksi</p><p className="text-xs font-semibold">Pembayaran berhasil</p></div>
        </div>
      </div>
      <div className="rounded-[20px] border border-white/15 bg-[#11141b] p-2 shadow-[0_35px_100px_rgba(0,0,0,.65)]">
        <div className="overflow-hidden rounded-[14px] border border-white/[0.06] bg-[#0b0e13]">
          <div className="flex h-8 items-center gap-1.5 border-b border-white/[0.06] px-3">
            <span className="h-2 w-2 rounded-full bg-[#ff675f]" />
            <span className="h-2 w-2 rounded-full bg-[#ffc45c]" />
            <span className="h-2 w-2 rounded-full bg-[#56c98f]" />
          </div>
          <div className="flex min-h-[300px]">
            <aside className="hidden w-36 border-r border-white/[0.06] p-4 sm:block">
              <div className="mb-7 flex items-center gap-2">
                <span className="h-5 w-5 rounded-md bg-[#8c5cff]" />
                <span className="h-2 w-14 rounded bg-white/70" />
              </div>
              {[0, 1, 2, 3, 4].map((item) => (
                <div key={item} className={`mb-4 flex items-center gap-2 rounded-md ${item === 0 ? "bg-white/[0.06] p-2 -mx-2" : ""}`}>
                  <span className={`h-3 w-3 rounded ${item === 0 ? "bg-[#a6ff59]" : "bg-white/10"}`} />
                  <span className={`h-1.5 rounded ${item === 0 ? "w-14 bg-white/60" : "w-12 bg-white/10"}`} />
                </div>
              ))}
            </aside>
            <div className="flex-1 p-4 sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <div><div className="mb-2 h-2 w-20 rounded bg-white/60" /><div className="h-1.5 w-28 rounded bg-white/10" /></div>
                <div className="h-7 w-20 rounded-md bg-[#8c5cff]" />
              </div>
              <div className="mb-4 grid grid-cols-3 gap-2 sm:gap-3">
                {["Rp 48,2jt", "1.428", "+24,8%"].map((value, i) => (
                  <div key={value} className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
                    <div className="mb-3 h-1.5 w-10 rounded bg-white/10" />
                    <p className={`text-xs font-semibold sm:text-sm ${i === 2 ? "text-[#a6ff59]" : "text-white"}`}>{value}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-4">
                <div className="mb-5 flex justify-between"><div className="h-2 w-20 rounded bg-white/30" /><div className="h-2 w-10 rounded bg-white/10" /></div>
                <div className="flex h-28 items-end gap-2">
                  {[38, 56, 45, 68, 53, 82, 64, 94, 76, 88, 70, 98].map((height, i) => (
                    <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-[#7748ed] to-[#a477ff]" style={{ height: `${height}%`, opacity: i === 11 ? 1 : 0.45 + i * 0.035 }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-7 -right-4 hidden w-44 rounded-xl border border-white/10 bg-[#151921]/95 p-4 shadow-2xl backdrop-blur sm:block">
        <p className="mb-1 text-[10px] text-white/40">Total pendapatan</p>
        <p className="text-lg font-semibold">Rp 48.250.000</p>
        <p className="mt-2 text-[10px] text-[#a6ff59]">↑ 18,2% bulan ini</p>
      </div>
    </div>
  );
}
