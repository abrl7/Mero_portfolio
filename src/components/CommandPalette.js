"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "motion/react";
import { nav, profile, socials } from "@/content/site";
import { projects } from "@/content/projects";
import { toggleTheme } from "./ThemeToggle";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  const run = (fn) => {
    setOpen(false);
    fn();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.2, 0.7, 0.2, 1] }}
            className="w-[min(560px,92vw)] overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
          >
            <Command label="Command menu" loop onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
              <Command.Input
                autoFocus
                placeholder="Jump to a page, project or action…"
                className="w-full border-b border-line bg-transparent px-5 py-4 outline-none placeholder:text-muted"
              />
              <Command.List className="max-h-[340px] overflow-auto p-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.68rem] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-muted">
                <Command.Empty className="px-3 py-6 text-center text-sm text-muted">No matches.</Command.Empty>
                <Command.Group heading="Pages">
                  {nav.map((n) => (
                    <Item key={n.href} onSelect={() => run(() => router.push(n.href))} hint={n.href}>
                      {n.label}
                    </Item>
                  ))}
                </Command.Group>
                <Command.Group heading="Projects">
                  {projects.map((p) => (
                    <Item key={p.slug} onSelect={() => run(() => router.push(`/projects/${p.slug}`))} hint={p.kicker}>
                      {p.title}
                    </Item>
                  ))}
                </Command.Group>
                <Command.Group heading="Actions">
                  <Item onSelect={() => run(() => navigator.clipboard?.writeText(profile.email))} hint="copy">
                    Copy email address
                  </Item>
                  <Item onSelect={() => run(() => window.open(profile.resume, "_blank"))} hint="pdf">
                    Open résumé
                  </Item>
                  <Item onSelect={() => run(toggleTheme)} hint="light / dark">
                    Toggle theme
                  </Item>
                  {socials
                    .filter((s) => s.href && s.label !== "Email")
                    .map((s) => (
                      <Item key={s.label} onSelect={() => run(() => window.open(s.href, "_blank"))} hint={s.handle}>
                        Open {s.label}
                      </Item>
                    ))}
                </Command.Group>
              </Command.List>
              <div className="flex gap-4 border-t border-line px-4 py-2.5 font-mono text-[0.68rem] text-muted">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Item({ children, hint, onSelect }) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer items-center justify-between gap-4 rounded-[10px] px-3 py-2.5 text-[0.94rem] data-[selected=true]:bg-bg data-[selected=true]:text-accent"
    >
      <span>{children}</span>
      {hint && <span className="truncate font-mono text-[0.7rem] text-muted">{hint}</span>}
    </Command.Item>
  );
}
