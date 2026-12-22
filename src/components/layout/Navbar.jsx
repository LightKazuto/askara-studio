import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo";
import { ArrowUpRight } from "../icons";
import ThemeToggle from "../ui/ThemeToggle";

const links = [
  { label: "Produk", to: "/#produk" },
  { label: "Keunggulan", to: "/#keunggulan" },
  { label: "Cara kerja", to: "/#proses" },
  { label: "Project", to: "/projects" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[var(--bg)]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <div className="hidden items-center gap-8 text-sm text-white/55 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={({ isActive }) => `transition hover:text-white ${isActive && !l.to.includes("#") ? "text-white" : ""}`}>{l.label}</NavLink>
          ))}
        </div>
        <div className="flex items-center gap-3">
        <ThemeToggle />
        <Link to="/#kontak" className="hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[var(--on-ink)] transition hover:bg-[#a6ff59] hover:text-[#090b0f] md:flex">
          Konsultasi gratis <ArrowUpRight />
        </Link>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka menu" aria-expanded={menuOpen}>
          <span className="space-y-1.5">{[0, 1, 2].map((i) => <span key={i} className="block h-px w-5 bg-white" />)}</span>
        </button>
      </div>
      {menuOpen && (
        <div className="border-t border-white/[0.06] bg-[var(--bg2)] px-5 py-5 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="block py-3 text-sm text-white/70" onClick={() => setMenuOpen(false)}>{l.label}</Link>
          ))}
        </div>
      )}
    </nav>
  );
}
