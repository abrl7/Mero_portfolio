import Link from "next/link";
import { ArrowRight, Download, MapPin } from "lucide-react";
import Page, { SectionHead } from "@/components/Page";
import Photo from "@/components/Photo";
import ProjectCard from "@/components/ProjectCard";
import MountainRange from "@/components/MountainRange";
import { CountUp, Reveal } from "@/components/motion";
import { CopyEmail, PokharaClock } from "@/components/bits";
import { focusAreas, profile, skills, socials, stats } from "@/content/site";
import { featuredProjects } from "@/content/projects";

export default function Home() {
  const stack = Object.values(skills).flat();
  return (
    <Page>
      {/* ---------- Hero ---------- */}
      <section className="relative">
        <div className="container-x grid items-center gap-12 pt-14 md:pt-20 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="rise mb-8 flex flex-wrap gap-x-7 gap-y-2 font-mono text-[0.78rem] text-muted">
              {profile.openToWork && (
                <span className="inline-flex items-center gap-2 text-text">
                  <i className="pulse-dot size-2 rounded-full bg-ok" /> Open to work
                </span>
              )}
              <span>
                {profile.location} · <PokharaClock /> NPT
              </span>
            </div>

            <h1 className="font-serif text-[clamp(3rem,5.8vw,6.4rem)] font-normal leading-[0.94] tracking-[-0.02em] sm:[&>span]:whitespace-nowrap">
              <span className="rise block" style={{ animationDelay: "100ms" }}>
                {profile.name}
              </span>
              <span className="rise block text-muted" style={{ animationDelay: "220ms" }}>
                builds <em className="serif-italic">calm, useful</em>
              </span>
              <span className="rise block text-muted" style={{ animationDelay: "340ms" }}>
                things for the web.
              </span>
            </h1>

            <p className="rise mt-8 max-w-[560px] text-[1.08rem] text-muted" style={{ animationDelay: "450ms" }}>
              Computer Engineering graduate from Pokhara University. I build full-stack apps with{" "}
              <strong className="font-medium text-text">FastAPI, React and PostgreSQL</strong>, and I’m working towards AI
              engineering. I’ve also built with Next.js and MongoDB, and trained deep learning models.
            </p>

            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "550ms" }}>
              <Link href="/projects" className="btn btn-primary group">
                See my work <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a href={profile.resume} download className="btn">
                <Download size={16} /> Résumé
              </a>
            </div>
          </div>

          <div className="rise relative mx-auto w-full max-w-[380px]" style={{ animationDelay: "300ms" }}>
            <Photo
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
              label="Your portrait"
              priority
              sizes="380px"
              className="aspect-[4/5] rounded-[28px] border border-line"
            />
            <div className="card absolute -bottom-5 -left-5 flex items-center gap-3 px-4 py-3 shadow-xl">
              <span className="grid size-9 place-items-center rounded-full bg-accent text-accent-ink">
                <MapPin size={16} />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-medium">Based in Pokhara</p>
                <p className="font-mono text-[0.7rem] text-muted">Open to remote</p>
              </div>
            </div>
          </div>
        </div>
        <MountainRange className="mt-16 h-[clamp(110px,20vh,220px)]" />
      </section>

      {/* ---------- Stats ---------- */}
      <section className="container-x -mt-2">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className={`card flex min-h-[170px] flex-col justify-between p-6 last:max-sm:col-span-2 ${i === 1 ? "border-accent bg-accent text-accent-ink" : ""}`}>
              <span className="font-serif text-[clamp(2.6rem,5vw,3.6rem)] leading-none">
                <CountUp value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
              </span>
              <div>
                <p className={`eyebrow ${i === 1 ? "text-accent-ink/80" : ""}`}>{s.label}</p>
                <p className={`mt-1 text-[0.82rem] ${i === 1 ? "text-accent-ink/80" : "text-muted"}`}>{s.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Featured work ---------- */}
      <section className="container-x mt-28">
        <SectionHead
          index="01"
          title="Selected work"
          action={
            <Link href="/projects" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-text">
              All projects <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          }
        />
        <div className="grid gap-4 md:grid-cols-3">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} className="h-full">
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- What I do ---------- */}
      <section className="container-x mt-28">
        <SectionHead index="02" title="What I do" />
        <div className="grid gap-4 sm:grid-cols-2">
          {focusAreas.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06} className="card group p-7 transition-colors hover:border-accent/60">
              <span className="font-mono text-[0.72rem] text-accent">0{i + 1}</span>
              <h3 className="mt-6 font-serif text-[2rem] leading-tight">{f.title}</h3>
              <p className="mt-2 text-muted">{f.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Stack marquee ---------- */}
      <section className="mt-20 overflow-hidden border-y border-line py-5" aria-label="Tech stack">
        <div className="marquee flex w-max gap-3 pr-3">
          {[...stack, ...stack].map((s, i) => (
            <span
              key={i}
              className={`chip whitespace-nowrap text-muted ${i >= stack.length ? "motion-reduce:hidden" : ""}`}
              aria-hidden={i >= stack.length}
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="container-x mt-28">
        <Reveal className="card relative overflow-hidden p-8 md:p-14">
          <p className="eyebrow">Let’s talk</p>
          <h2 className="mt-5 max-w-[780px] font-serif text-[clamp(2.2rem,5vw,4rem)] leading-[1.05]">
            Have a role, a project or just a question? <em className="serif-italic">I’d love to hear it.</em>
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary group">
              Get in touch <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <CopyEmail />
            {socials
              .filter((s) => s.href && s.label !== "Email")
              .map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="btn">
                  {s.label}
                </a>
              ))}
          </div>
        </Reveal>
      </section>
    </Page>
  );
}
