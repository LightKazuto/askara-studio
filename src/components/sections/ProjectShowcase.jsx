import useProjects from "../../hooks/useProjects";
import ProjectShot from "../ui/ProjectShot";

export default function ProjectShowcase() {
  const { projects, loading } = useProjects();
  return (
    <section id="project" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute right-[-180px] top-[-80px] h-[460px] w-[460px] rounded-full bg-[#8c5cff]/10 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-[var(--accent)]">Project</p>
          <h2 className="text-4xl font-medium tracking-[-.04em] sm:text-5xl">Aplikasi yang<br />sudah kami kerjakan.</h2>
        </div>

        {!loading && !projects.length && (
          <p className="text-sm text-white/50">Belum ada project yang ditampilkan.</p>
        )}

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.id} className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[var(--surf2)] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/15">
              <ProjectShot image={p.image} project={p.name} url={p.url} />
              <div className="mt-5 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-[.15em] text-[var(--accent)]">{p.category}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">{p.description}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-medium text-white/50">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
