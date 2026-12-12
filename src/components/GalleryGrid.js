"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Photo from "./Photo";
import { galleryFilters, photos } from "@/content/gallery";

const EASE = [0.2, 0.7, 0.2, 1];
const SIZE = {
  big: "col-span-2 row-span-2",
  tall: "row-span-2",
  wide: "col-span-2",
  small: "",
};

export default function GalleryGrid() {
  const [filter, setFilter] = useState("All");
  const [openId, setOpenId] = useState(null);
  const reduce = useReducedMotion();
  const visible = photos.filter((p) => filter === "All" || p.category === filter);
  const index = visible.findIndex((p) => p.id === openId);
  const current = index >= 0 ? visible[index] : null;

  const step = useCallback(
    (d) => setOpenId(visible[(index + d + visible.length) % visible.length].id),
    [index, visible]
  );

  // Close the lightbox if this page is hidden by navigation (Next keeps pages alive with <Activity>).
  useLayoutEffect(() => () => setOpenId(null), []);

  useEffect(() => {
    if (!current) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenId(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [current, step]);

  return (
    <LayoutGroup>
      <div role="tablist" aria-label="Filter photos" className="mb-8 flex flex-wrap gap-2">
        {galleryFilters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`relative rounded-full border px-5 py-2 text-sm transition-colors ${
              filter === f ? "border-transparent text-accent-ink" : "border-line text-muted hover:text-text"
            }`}
          >
            {filter === f && (
              <motion.span layoutId="gallery-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
            )}
            <span className="relative">{f}</span>
          </button>
        ))}
      </div>

      <motion.ul layout={!reduce} className="grid auto-rows-[160px] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <motion.li
              key={p.id}
              layout={!reduce}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
              transition={{ duration: 0.4, ease: EASE }}
              className={SIZE[p.size]}
            >
              <button type="button" onClick={() => setOpenId(p.id)} className="group relative block size-full text-left" aria-label={`Open photo: ${p.caption}`}>
                <motion.div layoutId={`photo-${p.id}`} className="size-full overflow-hidden rounded-[14px]">
                  <Photo src={p.src} alt={p.caption} label={p.category} position={p.position} zoom className="size-full" sizes="(min-width: 768px) 50vw, 100vw" />
                </motion.div>
                <span className="pointer-events-none absolute inset-0 flex items-end justify-between rounded-[14px] bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="text-sm">{p.caption}</span>
                  <Maximize2 size={16} />
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {/* Lightbox: the clicked tile grows into the viewer (shared layoutId) */}
      <AnimatePresence>
        {current && (
          <motion.div
            key="lightbox"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpenId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
          >
            <motion.div
              layoutId={`photo-${current.id}`}
              className="relative overflow-hidden rounded-[18px]"
              style={{
                // Size the viewer to the photo's own shape so nothing is cropped.
                aspectRatio: `${current.w ?? 4} / ${current.h ?? 3}`,
                width: `min(1000px, 92vw, calc(80vh * ${(current.w ?? 4) / (current.h ?? 3)}))`,
              }}
              onClick={(e) => e.stopPropagation()}
              drag={reduce ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) step(1);
                if (info.offset.x > 80) step(-1);
              }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <Photo src={current.src} alt={current.caption} label={current.category} className="size-full" sizes="100vw" />
            </motion.div>

            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-xs text-white/80">
              {current.caption} · {index + 1} / {visible.length}
            </p>
            <button onClick={() => setOpenId(null)} aria-label="Close" className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <X size={18} />
            </button>
            {visible.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-6"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-6"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
