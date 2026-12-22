import { products } from "../../data/products";
import ProductVisual from "../ui/ProductVisual";
import { ArrowUpRight, Check } from "../icons";

export default function Products() {
  return (
    <section id="produk" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-[var(--accent)]">Produk pilihan</p>
            <h2 className="text-4xl font-medium tracking-[-.04em] sm:text-5xl">Dibuat untuk memberi<br />dampak nyata.</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-white/40">Setiap produk kami lahir dari masalah nyata dan dibangun untuk menciptakan pengalaman yang lebih sederhana.</p>
        </div>
        <div className="space-y-8">
          {products.map((product, index) => (
            <article key={product.name} className="grid overflow-hidden rounded-3xl border border-white/[0.08] bg-[var(--surf2)] lg:grid-cols-2">
              <div className={`flex flex-col justify-center p-8 sm:p-12 lg:p-16 ${index === 1 ? "lg:order-2" : ""}`}>
                <p className="mb-5 text-[10px] font-semibold tracking-[.2em] text-[var(--accent)]">{product.tag}</p>
                <h3 className="text-4xl font-medium tracking-[-.04em] sm:text-5xl">{product.name}<span className="text-[#8c5cff]">.</span></h3>
                <p className="mt-5 max-w-md text-sm leading-7 text-white/45">{product.description}</p>
                <div className="mt-7 space-y-3">
                  {product.bullets.map((bullet) => (
                    <div key={bullet} className="flex items-center gap-3 text-sm text-white/70">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-[#a6ff59]/10 text-[var(--accent)]"><Check /></span>{bullet}
                    </div>
                  ))}
                </div>
                <a href="#kontak" className="mt-9 flex w-fit items-center gap-2 border-b border-white/25 pb-1 text-sm font-medium transition hover:border-[#a6ff59] hover:text-[var(--accent)]">Lihat detail produk <ArrowUpRight /></a>
              </div>
              <div className={`p-4 sm:p-6 ${index === 1 ? "lg:order-1" : ""}`}>
                <ProductVisual accent={product.accent} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
