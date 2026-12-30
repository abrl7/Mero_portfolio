"use client";

import Link from "next/link";
import { ViewTransition, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Photo from "./Photo";
import { categories, projects } from "@/content/projects";

const EASE = [0.2, 0.7, 0.2, 1];

export default function ProjectsExplorer() {
  const [filter, setFilter] = useState("all");
  const reduce = useReducedMotion();
  const visible = projects.filter((p) => filter === "all" || p.categories.includes(filter));
  const count = (id) => (id === "all" ? projects.length : projects.filter((p) => p.categories.includes(id)).length);

  return (
    <LayoutGroup>
      {/* Filter bar */}
      <div className="mb-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-line">
        <span className="eyebrow pb-3">Filter /</span>
        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-x-6 gap-y-1">
          {categories.map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(c.id)}
                className={`relative pb-3 text-[0.92rem] transition-colors ${active ? "text-text" : "text-muted hover:text-text"}`}
              >
                {c.label} <sup className="font-mono text-[0.62rem] text-muted">{count(c.id)}</sup>
                {active && (
                  <motion.span layoutId="filter-line" className="absolute inset-x-0 -bottom-px h-0.5 bg-accent" transition={{ duration: 0.3, ease: EASE }} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Zig-zag timeline */}
      <motion.ol layout={!reduce} className="relative">
        <span aria-hidden className="absolute bottom-6 left-[17px] top-6 w-px bg-line md:left-1/2" />
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.18 } }}
                transition={{ duration: 0.45, ease: EASE }}
                className="relative mb-14 grid grid-cols-[36px_1fr] gap-x-5 gap-y-5 md:grid-cols-[1fr_72px_1fr] md:items-center md:gap-0"
              >
                {/* Node */}
                <span className="relative z-10 row-span-2 grid size-9 place-items-center self-start rounded-full border border-line bg-bg font-mono text-[0.7rem] md:col-start-2 md:row-span-1 md:row-start-1 md:self-center md:justify-self-center">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Image */}
                <Link
                  href={`/projects/${p.slug}`}
                  className={`group block md:row-start-1 ${flip ? "md:col-start-1" : "md:col-start-3"}`}
                  aria-label={`${p.title} case study`}
                >
                  <ViewTransition name={`project-${p.slug}`} share="morph" default="none">
                    <Photo
                      src={p.image}
                      position="50% 0%"
                      alt={`${p.title} screenshot`}
                      label="Project screenshot"
                      zoom
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="aspect-[3/2] rounded-card border border-line"
                    />
                  </ViewTransition>
                </Link>

                {/* Text */}
                <div className={`col-start-2 md:row-start-1 ${flip ? "md:col-start-3 md:pl-10" : "md:col-start-1 md:pr-10"}`}>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-mono text-[0.72rem] text-muted">{p.type}</p>
                    {p.status && <span className="chip border-accent/50 text-accent">{p.status}</span>}
                  </div>
                  <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.05]">{p.title}</h2>
                  <p className="mt-3 max-w-[440px] text-muted">{p.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.72rem] text-glacier">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <Link href={`/projects/${p.slug}`} className="group mt-6 inline-flex items-center gap-1.5 text-sm">
                    <span className="link-underline">Read case study</span>
                    <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ol>
    </LayoutGroup>
  );
}
