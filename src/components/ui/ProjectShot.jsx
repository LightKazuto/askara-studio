import { useState } from "react";
import { ArrowUpRight } from "../icons";

export default function ProjectShot({ image, project, url }) {
  const [failed, setFailed] = useState(false);

  const frame = (
    <div className="group/shot relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[var(--surf)]">
      <div className="absolute inset-x-0 top-0 z-10 flex h-6 items-center gap-1 border-b border-white/[0.06] bg-[var(--surf)]/90 px-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff675f]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#ffc45c]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#56c98f]" />
      </div>
      {failed ? (
        <div className="grid h-full place-items-center bg-gradient-to-br from-[var(--surf3)] to-[var(--surf)] pt-6 text-xs text-white/30">
          Screenshot {project}
        </div>
      ) : (
        <img
          src={image}
          alt={`Screenshot project ${project}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top pt-6 transition duration-500 group-hover/shot:scale-[1.03]"
        />
      )}
      {url && (
        <span className="absolute bottom-2 right-2 z-10 flex items-center gap-1 rounded-full bg-[#a6ff59] px-2.5 py-1 text-[10px] font-semibold text-[#090b0f] opacity-0 transition group-hover/shot:opacity-100">
          Buka project <ArrowUpRight className="h-3 w-3" />
        </span>
      )}
    </div>
  );

  return url ? (
    <a href={url} target="_blank" rel="noreferrer" aria-label={`Buka project ${project}`}>{frame}</a>
  ) : frame;
}
