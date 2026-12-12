import { ViewTransition } from "react";

/** Wraps a page so route changes cross-fade with a slight lift (see globals.css). */
export default function Page({ children }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

export function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="container-x pb-10 pt-16 md:pt-24">
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      <h1 className="font-serif text-[clamp(3rem,8vw,6.2rem)] font-normal leading-[0.95] tracking-[-0.02em]">{title}</h1>
      {children && <div className="mt-6 max-w-[620px] text-[1.06rem] text-muted">{children}</div>}
    </header>
  );
}

export function SectionHead({ index, title, action }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-5">
      <div className="flex items-baseline gap-4">
        {index && <span className="font-mono text-[0.78rem] text-accent">{index}</span>}
        <h2 className="font-serif text-[clamp(2.1rem,5vw,3.4rem)] font-normal leading-none tracking-[-0.01em]">{title}</h2>
      </div>
      {action}
    </div>
  );
}
