import { useEffect, useState } from "react";
import { api, getToken, setToken } from "../lib/api";

const empty = { name: "", category: "", description: "", url: "", tags: "", sort_order: 0, image_url: "" };

const field =
  "w-full rounded-xl border border-white/10 bg-[var(--surf)] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20";
const btn = "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:opacity-50";
const btnPrimary = `${btn} bg-[#a6ff59] text-[#090b0f] hover:brightness-110`;
const btnGhost = `${btn} border border-white/10 text-white/80 hover:bg-white/5 hover:text-white`;
const btnDanger = `${btn} bg-red-500/90 text-white hover:bg-red-500`;

function Label({ children, hint }) {
  return (
    <label className="mb-1.5 flex items-baseline justify-between text-xs font-medium text-white/60">
      <span>{children}</span>
      {hint && <span className="font-normal text-white/30">{hint}</span>}
    </label>
  );
}

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { token } = await api("/login", { method: "POST", body: { username, password } });
      setToken(token);
      onLogin();
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  return (
    <div className="grid min-h-screen place-items-center px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-3xl border border-white/10 bg-[var(--surf2)] p-8 shadow-2xl">
        <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[var(--accent)]">Admin</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Masuk ke dashboard</h1>
        <p className="mt-1 text-sm text-white/50">Kelola project yang tampil di portfolio.</p>
        <div className="mt-6 space-y-4">
          <div>
            <Label>Username</Label>
            <input className={field} value={username} onChange={(e) => setUsername(e.target.value)} autoFocus required />
          </div>
          <div>
            <Label>Password</Label>
            <input className={field} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {error && <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400">{error}</p>}
          <button className={`${btnPrimary} w-full`} disabled={busy}>{busy ? "Masuk..." : "Masuk"}</button>
        </div>
      </form>
    </div>
  );
}

function Modal({ title, onClose, children, wide }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`mx-auto my-8 w-full ${wide ? "max-w-3xl" : "max-w-md"} rounded-3xl border border-white/10 bg-[var(--surf2)] shadow-2xl`}>
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          <button onClick={onClose} aria-label="Tutup" className="grid h-8 w-8 place-items-center rounded-lg text-white/50 hover:bg-white/5 hover:text-white">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function ProjectForm({ initial, onSaved, onClose }) {
  const [form, setForm] = useState(() => ({ ...empty, ...initial, tags: (initial?.tags ?? []).join(", ") }));
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(initial?.image_url ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const tagList = form.tags.split(",").map((t) => t.trim()).filter(Boolean);

  function pick(e) {
    const f = e.target.files[0];
    if (!f) return;
    if (preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const fd = new FormData();
      for (const k of ["name", "category", "description", "url", "tags", "sort_order"]) fd.append(k, form[k]);
      if (file) fd.append("image", file);
      await api(initial?.id ? `/projects/${initial.id}` : "/projects", {
        method: initial?.id ? "PUT" : "POST",
        form: fd,
      });
      onSaved(initial?.id ? "Project diperbarui" : "Project ditambahkan");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <Modal title={initial?.id ? "Edit project" : "Tambah project"} onClose={onClose} wide>
      <form onSubmit={submit}>
        <div className="grid gap-6 p-6 md:grid-cols-[1fr_1.1fr]">
          {/* Kiri: gambar */}
          <div>
            <Label hint="PNG/JPG/WebP, maks 5 MB">Screenshot</Label>
            <label className="group relative block aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl border border-dashed border-white/15 bg-[var(--surf)] transition hover:border-[var(--accent)]">
              {preview ? (
                <img src={preview} alt="" className="h-full w-full object-cover object-top" />
              ) : (
                <div className="grid h-full place-items-center text-center text-sm text-white/40">
                  <span>Klik untuk pilih gambar</span>
                </div>
              )}
              {preview && (
                <span className="absolute inset-0 grid place-items-center bg-black/55 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100">
                  Ganti gambar
                </span>
              )}
              <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={pick} className="hidden" />
            </label>
            <div className="mt-4">
              <Label hint="angka kecil tampil lebih dulu">Urutan</Label>
              <input className={field} type="number" value={form.sort_order} onChange={set("sort_order")} />
            </div>
          </div>

          {/* Kanan: data */}
          <div className="space-y-4">
            <div>
              <Label>Nama project</Label>
              <input className={field} placeholder="Kasirku" value={form.name} onChange={set("name")} required autoFocus />
            </div>
            <div>
              <Label>Kategori</Label>
              <input className={field} placeholder="Point of Sale" value={form.category} onChange={set("category")} />
            </div>
            <div>
              <Label>Deskripsi</Label>
              <textarea className={field} rows={3} placeholder="Ceritakan singkat tentang project ini" value={form.description} onChange={set("description")} />
            </div>
            <div>
              <Label hint="opsional">Link project</Label>
              <input className={field} placeholder="https://..." value={form.url} onChange={set("url")} />
            </div>
            <div>
              <Label hint="pisahkan dengan koma">Tag</Label>
              <input className={field} placeholder="Web, Kasir, Inventori" value={form.tags} onChange={set("tags")} />
              {!!tagList.length && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {tagList.map((t) => (
                    <span key={t} className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] font-medium text-white/60">{t}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {error && <p className="mx-6 mb-4 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400">{error}</p>}
        <div className="flex justify-end gap-2 border-t border-white/[0.08] px-6 py-4">
          <button type="button" className={btnGhost} onClick={onClose}>Batal</button>
          <button className={btnPrimary} disabled={busy}>{busy ? "Menyimpan..." : "Simpan"}</button>
        </div>
      </form>
    </Modal>
  );
}

function Card({ p, onEdit, onDelete }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[var(--surf2)] transition hover:border-white/15">
      <div className="aspect-[16/10] bg-[var(--surf3)]">
        {p.image_url ? (
          <img src={p.image_url} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
        ) : (
          <div className="grid h-full place-items-center text-xs text-white/30">Tanpa gambar</div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[10px] font-semibold uppercase tracking-[.15em] text-[var(--accent)]">{p.category || "Tanpa kategori"}</p>
            <h3 className="mt-1 truncate text-base font-semibold tracking-tight">{p.name}</h3>
          </div>
          <span className="shrink-0 rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-white/40" title="Urutan">#{p.sort_order}</span>
        </div>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-white/50">{p.description || "—"}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button className={`${btnGhost} py-2`} onClick={onEdit}>Edit</button>
          <button className={`${btnGhost} py-2 hover:!bg-red-500/10 hover:!text-red-400`} onClick={onDelete}>Hapus</button>
        </div>
      </div>
    </article>
  );
}

function Dashboard({ onLogout }) {
  const [rows, setRows] = useState(null);
  const [editing, setEditing] = useState(null); // null | {} (baru) | row
  const [deleting, setDeleting] = useState(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [tick, setTick] = useState(0);
  const [delBusy, setDelBusy] = useState(false);

  useEffect(() => {
    api("/projects")
      .then(setRows)
      .catch((err) => {
        setError(err.message);
        if (!getToken()) onLogout();
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  async function confirmDelete() {
    setDelBusy(true);
    try {
      await api(`/projects/${deleting.id}`, { method: "DELETE" });
      setDeleting(null);
      setToast("Project dihapus");
      setTick((t) => t + 1);
    } catch (err) {
      setError(err.message);
      setDeleting(null);
    }
    setDelBusy(false);
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[var(--bg)]/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#a6ff59] text-sm font-bold text-[#090b0f]">A</span>
            <span className="font-semibold tracking-tight">Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" target="_blank" rel="noreferrer" className={`${btnGhost} hidden sm:inline-flex`}>Lihat website ↗</a>
            <button className={btnGhost} onClick={() => { setToken(null); onLogout(); }}>Keluar</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-[-.03em]">Kelola Project</h1>
            <p className="mt-1 text-sm text-white/50">
              {rows ? `${rows.length} project tampil di portfolio` : "Memuat..."}
            </p>
          </div>
          <button className={btnPrimary} onClick={() => setEditing({})}>+ Tambah project</button>
        </div>

        {error && (
          <p className="mb-6 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400">{error}</p>
        )}

        {rows && !rows.length && (
          <div className="rounded-3xl border border-dashed border-white/15 px-6 py-20 text-center">
            <p className="text-lg font-medium">Belum ada project</p>
            <p className="mt-1 text-sm text-white/50">Tambahkan project pertama Anda agar tampil di website.</p>
            <button className={`${btnPrimary} mt-6`} onClick={() => setEditing({})}>+ Tambah project</button>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rows?.map((p) => (
            <Card key={p.id} p={p} onEdit={() => setEditing(p)} onDelete={() => setDeleting(p)} />
          ))}
        </div>
      </main>

      {editing && (
        <ProjectForm
          key={editing.id ?? "new"}
          initial={editing}
          onClose={() => setEditing(null)}
          onSaved={(msg) => { setEditing(null); setToast(msg); setTick((t) => t + 1); }}
        />
      )}

      {deleting && (
        <Modal title="Hapus project?" onClose={() => setDeleting(null)}>
          <p className="px-6 py-5 text-sm leading-6 text-white/60">
            Project <b className="text-white">{deleting.name}</b> beserta gambarnya akan dihapus permanen.
          </p>
          <div className="flex justify-end gap-2 border-t border-white/[0.08] px-6 py-4">
            <button className={btnGhost} onClick={() => setDeleting(null)}>Batal</button>
            <button className={btnDanger} onClick={confirmDelete} disabled={delBusy}>{delBusy ? "Menghapus..." : "Ya, hapus"}</button>
          </div>
        </Modal>
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-[#a6ff59] px-5 py-2.5 text-sm font-semibold text-[#090b0f] shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(() => !!getToken());

  return (
    <div className="min-h-screen bg-[var(--bg)] text-white">
      {loggedIn ? (
        <Dashboard onLogout={() => setLoggedIn(false)} />
      ) : (
        <Login onLogin={() => setLoggedIn(true)} />
      )}
    </div>
  );
}
