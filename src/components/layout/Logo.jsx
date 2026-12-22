import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5"
      aria-label="Askara Studio home"
    >
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#a6ff59] text-[#090b0f]">
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
        >
          <path
            d="m7 17 10-10M7 7h10v10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-semibold tracking-tight text-white">
        askara<span className="text-[var(--accent)]">.</span>studio
      </span>
    </Link>
  );
}
