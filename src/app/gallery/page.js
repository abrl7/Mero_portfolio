import { Award } from "lucide-react";
import Page, { PageHeader, SectionHead } from "@/components/Page";
import Photo from "@/components/Photo";
import GalleryGrid from "@/components/GalleryGrid";
import { Reveal } from "@/components/motion";
import { certificates } from "@/content/gallery";

export const metadata = {
  title: "Gallery",
  description: "Photos and milestones from Abiral Shrestha's journey.",
};

export default function GalleryPage() {
  return (
    <Page>
      <PageHeader
        eyebrow="Gallery"
        title={
          <>
            Moments & <em className="serif-italic">milestones</em>
          </>
        }
      >
        College milestones and time on the pitch. Tap any photo to open it; use the arrow keys or swipe to move between
        them.
      </PageHeader>

      <section className="container-x">
        <GalleryGrid />
      </section>

      {certificates.length > 0 && (
      <section className="container-x mt-28">
        <SectionHead index="★" title="Certificates" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.06}>
              <figure className="group card overflow-hidden transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent/60">
                <Photo src={c.src} alt={c.title} label="Certificate" zoom className="aspect-[4/3] border-b border-line" sizes="(min-width: 1024px) 33vw, 100vw" />
                <figcaption className="flex items-center gap-3 p-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-bg text-accent">
                    <Award size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-medium">{c.title}</p>
                    <p className="font-mono text-[0.72rem] text-muted">
                      {c.issuer} · {c.year}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
      )}
    </Page>
  );
}
