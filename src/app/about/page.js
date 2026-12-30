import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import Page, { SectionHead } from "@/components/Page";
import Photo from "@/components/Photo";
import SkillTabs from "@/components/SkillTabs";
import { Reveal } from "@/components/motion";
import { education, experience, focusAreas, now, profile, softSkills } from "@/content/site";

export const metadata = {
  title: "About",
  description: "About Abiral Shrestha: education, skills and what he builds.",
};

export default function About() {
  return (
    <Page>
      {/* Intro */}
      <section className="container-x grid gap-12 pt-16 md:pt-24 lg:grid-cols-[1fr_1.25fr] lg:items-center">
        <div className="rise relative mx-auto w-full max-w-[400px] lg:mx-0">
          <Photo
            src={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            label="Portrait"
            priority
            sizes="400px"
            className="aspect-[4/5] rounded-[28px] border border-line"
          />
          <Photo
            src={profile.casual}
            alt={`${profile.name}, casual photo`}
            label="Casual"
            sizes="160px"
            className="absolute -bottom-8 -right-4 aspect-square w-[42%] rotate-3 rounded-[20px] border-4 border-bg shadow-xl sm:-right-8"
          />
        </div>

        <div>
          <p className="rise eyebrow">About</p>
          <h1 style={{ animationDelay: "80ms" }} className="rise mt-5 font-serif text-[clamp(3rem,7vw,5.4rem)] leading-[0.95] tracking-[-0.02em]">
            Hi, I’m Abiral. I like turning <em className="serif-italic">messy problems</em> into clear software.
          </h1>
          <div style={{ animationDelay: "180ms" }} className="rise mt-7 space-y-4 text-[1.06rem] text-muted">
            <p>
              I’m a Computer Engineering graduate from Pokhara University (GPA 3.7). I started with MERN and Next.js, then
              learned Python and machine learning because I want to build AI products. I now use FastAPI and PostgreSQL for
              my backends, so my APIs and my models can share one language.
            </p>
            <p>
              I’ve built an ordering website for my family’s furniture workshop and an exam seat planner that emails
              students where to sit. I’ve also worked on computer vision with YOLOv8 and DeepSORT.
            </p>
            <p>I’m looking for a full-stack or Python role where I can build things people use and grow into AI engineering.</p>
          </div>
          <div style={{ animationDelay: "260ms" }} className="rise mt-8 flex flex-wrap gap-3">
            <a href={profile.resume} download className="btn btn-primary">
              <Download size={16} /> Download résumé
            </a>
            <Link href="/contact" className="btn group">
              Contact me <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* What I do */}
      <section className="container-x mt-32">
        <SectionHead index="01" title="What I work on" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06} className="card p-6 transition-colors hover:border-accent/60">
              <span className="font-mono text-[0.72rem] text-accent">0{i + 1}</span>
              <h3 className="mt-5 font-serif text-[1.65rem] leading-tight">{f.title}</h3>
              <p className="mt-2 text-[0.92rem] text-muted">{f.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Now */}
      <section className="container-x mt-28">
        <SectionHead index="02" title="Now" />
        <div className="grid gap-4 md:grid-cols-3">
          {now.map((n, i) => (
            <Reveal key={n.label} delay={i * 0.06} className="card p-6">
              <p className="eyebrow text-accent">{n.label}</p>
              <h3 className="mt-5 font-serif text-[1.65rem] leading-tight">{n.title}</h3>
              <p className="mt-2 text-[0.92rem] text-muted">{n.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="container-x mt-28">
        <SectionHead index="03" title="Experience" />
        <Timeline items={experience} />
      </section>

      {/* Education */}
      <section className="container-x mt-28">
        <SectionHead index="04" title="Education & registration" />
        <Timeline items={education} />
      </section>

      {/* Skills */}
      <section className="container-x mt-28">
        <SectionHead index="05" title="Skills" />
        <Reveal>
          <SkillTabs />
        </Reveal>
        <Reveal delay={0.1} className="mt-6 flex flex-wrap items-center gap-2">
          <span className="eyebrow mr-2">Also</span>
          {softSkills.map((s) => (
            <span key={s} className="chip text-muted">
              {s}
            </span>
          ))}
        </Reveal>
      </section>
    </Page>
  );
}

/** Shared by Experience and Education. */
function Timeline({ items }) {
  return (
    <ol className="relative ml-2 border-l border-line">
      {items.map((e, i) => (
        <Reveal as="li" key={e.title} delay={i * 0.08} className="relative pb-10 pl-8 last:pb-0 md:pl-12">
          <span className="absolute -left-[7px] top-2 size-3.5 rounded-full border-2 border-bg bg-accent" />
          <div className="card grid gap-3 p-6 md:grid-cols-[160px_1fr_auto] md:items-start md:gap-6">
            <span className="font-mono text-sm text-glacier">{e.years}</span>
            <div>
              <h3 className="font-serif text-[1.8rem] leading-tight">{e.title}</h3>
              <p className="mt-1 text-sm text-muted">
                {e.href ? (
                  <a href={e.href} target="_blank" rel="noreferrer" className="link-underline">
                    {e.school}
                  </a>
                ) : (
                  e.school
                )}
                {e.place && ` · ${e.place}`}
              </p>
              {e.note && <p className="mt-3 text-[0.94rem] text-muted">{e.note}</p>}
              {e.link && (
                <Link href={e.link.href} className="group mt-4 inline-flex items-center gap-1.5 text-sm">
                  <span className="link-underline">{e.link.label}</span>
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              )}
            </div>
            <div className="flex flex-wrap gap-2 md:flex-col md:items-end">
              {e.grade && <span className="chip">{e.grade}</span>}
              <span className="chip border-ok/40 text-ok">{e.status}</span>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
