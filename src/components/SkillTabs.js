"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { skills } from "@/content/site";

export default function SkillTabs() {
  const groups = Object.keys(skills);
  const [active, setActive] = useState(groups[0]);

  return (
    <div className="card p-6 md:p-8">
      <div role="tablist" aria-label="Skill categories" className="flex flex-wrap gap-1">
        {groups.map((g) => (
          <button
            key={g}
            role="tab"
            aria-selected={active === g}
            onClick={() => setActive(g)}
            className={`relative rounded-full px-4 py-2 text-sm transition-colors ${active === g ? "text-accent-ink" : "text-muted hover:text-text"}`}
          >
            {active === g && (
              <motion.span layoutId="skill-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
            )}
            <span className="relative">{g}</span>
          </button>
        ))}
      </div>

      <div role="tabpanel" className="mt-8 min-h-[110px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={active}
            className="flex flex-wrap gap-3"
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={{ show: { transition: { staggerChildren: 0.035 } }, hidden: {} }}
          >
            {skills[active].map((s) => (
              <motion.li
                key={s}
                variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-line bg-bg px-5 py-3 font-serif text-[1.5rem] leading-none"
              >
                {s}
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
