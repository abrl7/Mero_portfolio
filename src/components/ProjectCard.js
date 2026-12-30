import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowUpRight } from "lucide-react";
import Photo from "./Photo";

/** Card used on Home. The image morphs into the case-study hero (same ViewTransition name). */
export default function ProjectCard({ project, index }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group card flex h-full flex-col overflow-hidden transition-[border-color,transform] duration-300 ease-out-soft hover:-translate-y-1 hover:border-accent/60"
    >
      <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
        <Photo
          src={project.image}
          position="50% 0%"
          alt={`${project.title} screenshot`}
          label="Project screenshot"
          className="aspect-[16/10] border-b border-line"
          sizes="(min-width: 768px) 33vw, 100vw"
          zoom
        />
      </ViewTransition>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between font-mono text-[0.72rem] text-muted">
          <span>{project.kicker}</span>
          {index != null && <span className="text-accent">P/{String(index + 1).padStart(2, "0")}</span>}
        </div>
        {project.status && <span className="chip self-start border-accent/50 text-accent">{project.status}</span>}
        <h3 className="font-serif text-[1.9rem] leading-[1.05]">{project.title}</h3>
        <p className="flex-1 text-[0.94rem] text-muted">{project.summary}</p>
        <div className="flex items-end justify-between gap-4 pt-2">
          <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.72rem] text-glacier">
            {project.stack.slice(0, 4).map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}
