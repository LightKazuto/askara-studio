import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-10 text-xs text-white/30 sm:flex-row sm:px-8">
      <Logo />
      <p>© 2025 Askara Studio. Dibuat dengan ketelitian di Indonesia.</p>
      <div className="flex gap-5">
        <a href="#" className="hover:text-white">
          Instagram
        </a>
        <a href="#" className="hover:text-white">
          LinkedIn
        </a>
        <a href="mailto:hello@askara.studio" className="hover:text-white">
          Email
        </a>
      </div>
    </footer>
  );
}
