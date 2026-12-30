import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Page from "@/components/Page";
import Photo from "@/components/Photo";
import { Reveal } from "@/components/motion";
import { getProject, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

// The page shell (back link) is shared by every project, so navigation is instant;
// the project-specific part reads the URL inside <Suspense> as Next 16 recommends.
export default function CaseStudyPage({ params }) {
  return (
    <Page>
      <div className="container-x pt-10 md:pt-14">
        <Link href="/projects" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-text">
          <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" /> All projects
        </Link>
      </div>
      <Suspense
        fallback={
          <ViewTransition exit="slide-down" default="none">
            <CaseStudySkeleton />
          </ViewTransition>
        }
      >
        <ViewTransition enter="slide-up" default="none">
          <CaseStudy params={params} />
        </ViewTransition>
      </Suspense>
    </Page>
  );
}

function CaseStudySkeleton() {
  return (
    <div aria-hidden className="animate-pulse">
      <div className="container-x mt-10 space-y-5">
        <div className="h-3 w-40 rounded bg-surface" />
        <div className="h-16 w-3/4 rounded-xl bg-surface md:h-24" />
        <div className="h-5 w-1/2 rounded bg-surface" />
      </div>
      <div className="container-x mt-12">
        <div className="aspect-[16/9] rounded-[24px] bg-surface" />
      </div>
    </div>
  );
}

async function CaseStudy({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];

  return (
      <article>
        <header className="container-x">
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow">{project.type}</p>
                {project.status && <span className="chip border-accent/50 text-accent">{project.status}</span>}
              </div>
              <h1 className="mt-4 font-serif text-[clamp(2.8rem,7vw,5.6rem)] leading-[0.95] tracking-[-0.02em]">{project.title}</h1>
              <p className="mt-6 max-w-[620px] text-[1.1rem] text-muted">{project.summary}</p>
            </div>
            <dl className="grid grid-cols-2 gap-5 text-sm lg:grid-cols-1">
              <div>
                <dt className="eyebrow mb-1">Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt className="eyebrow mb-1">Focus</dt>
                <dd>{project.kicker}</dd>
              </div>
              {(project.live || project.repo) && (
                <div className="col-span-2 flex flex-wrap gap-3 lg:col-span-1">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary">
                      Live site <ArrowUpRight size={15} />
                    </a>
                  )}
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer" className="btn">
                      Source code <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              )}
            </dl>
          </div>
        </header>

        <div className="container-x mt-12">
          <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
            <Photo
              src={project.image}
              alt={`${project.title} screenshot`}
              label="Main project screenshot"
              priority
              sizes="(min-width: 1160px) 1100px, 100vw"
              position="50% 0%"
              className="aspect-[16/9] rounded-[24px] border border-line"
            />
          </ViewTransition>
        </div>

        <div className="container-x mt-20 grid gap-16 lg:grid-cols-[220px_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow mb-3">Stack</p>
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {project.stack.map((s) => (
                <li key={s} className="chip text-glacier">
                  {s}
                </li>
              ))}
            </ul>
          </aside>

          <div className="max-w-[720px] space-y-16">
            <Reveal as="section">
              <h2 className="eyebrow mb-4 text-accent">01 · The problem</h2>
              <p className="font-serif text-[clamp(1.5rem,2.6vw,2rem)] leading-snug">{project.problem}</p>
            </Reveal>

            <Reveal as="section">
              <h2 className="eyebrow mb-6 text-accent">02 · Approach</h2>
              <ol className="space-y-5">
                {project.approach.map((step, i) => (
                  <li key={i} className="grid grid-cols-[40px_1fr] gap-3 border-b border-line pb-5">
                    <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[1.04rem]">{step}</span>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal as="section">
              <h2 className="eyebrow mb-4 text-accent">03 · Outcome</h2>
              <div className="card flex flex-col gap-6 p-7 sm:flex-row sm:items-center">
                {project.metric && (
                  <div className="shrink-0">
                    <p className="font-serif text-6xl leading-none text-accent">{project.metric.value}</p>
                    <p className="eyebrow mt-2">{project.metric.label}</p>
                  </div>
                )}
                <p className="text-[1.06rem]">{project.outcome}</p>
              </div>
            </Reveal>

            {project.gallery?.length > 0 && (
              <Reveal as="section">
                <h2 className="eyebrow mb-4 text-accent">04 · Screens</h2>
                <div className={`grid gap-4 ${project.gallery.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {project.gallery.map((src, i) => (
                    <Photo
                      key={i}
                      src={src}
                      alt={`${project.title} screen ${i + 1}`}
                      label={`Screenshot ${i + 2}`}
                      sizes={project.gallery.length > 1 ? "(min-width: 768px) 420px, 100vw" : "(min-width: 1024px) 860px, 100vw"}
                      position="50% 0%"
                      className="aspect-[16/10] rounded-card border border-line"
                    />
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        </div>

        {/* Next project */}
        <div className="container-x mt-28">
          <Link href={`/projects/${next.slug}`} className="group card flex items-center justify-between gap-6 p-8 transition-colors hover:border-accent/60 md:p-10">
            <div>
              <p className="eyebrow">Next project</p>
              <p className="mt-3 font-serif text-[clamp(2rem,4vw,3.2rem)] leading-none">{next.title}</p>
            </div>
            <span className="grid size-14 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </article>
  );
}
