import { ArrowUpRight, Clock, Mail, MapPin, Sparkles } from "lucide-react";
import Page, { PageHeader } from "@/components/Page";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import { Reveal } from "@/components/motion";
import { CopyEmail, PokharaClock } from "@/components/bits";
import { profile, socials } from "@/content/site";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Abiral Shrestha about roles, projects or questions.",
};

export default function ContactPage() {
  const links = socials.filter((s) => s.href && s.label !== "Email");
  return (
    <Page>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let’s <em className="serif-italic">talk.</em>
          </>
        }
      >
        Hiring, or curious about one of my projects? Send a message or email me directly.
      </PageHeader>

      <section className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-12">
          <Reveal>
            <ul className="divide-y divide-line border-y border-line">
              <Info icon={<Mail size={18} />} label="Email">
                <a href={`mailto:${profile.email}`} className="link-underline">
                  {profile.email}
                </a>
              </Info>
              <Info icon={<MapPin size={18} />} label="Location">
                {profile.location} · available for remote work
              </Info>
              <Info icon={<Clock size={18} />} label="Local time">
                <PokharaClock /> NPT (UTC+5:45)
              </Info>
              <Info icon={<Sparkles size={18} />} label="Status">
                <span className="inline-flex items-center gap-2">
                  <i className="pulse-dot size-2 rounded-full bg-ok" /> Open to full-time roles, internships & freelance
                </span>
              </Info>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <CopyEmail />
              {links.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="btn group">
                  {s.label}
                  <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="eyebrow mb-2">Frequently asked</h2>
            <Faq />
          </Reveal>
        </div>

        <Reveal delay={0.05} className="lg:sticky lg:top-24 lg:self-start">
          <ContactForm />
        </Reveal>
      </section>
    </Page>
  );
}

function Info({ icon, label, children }) {
  return (
    <li className="flex items-start gap-4 py-5">
      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-line text-accent">{icon}</span>
      <div>
        <p className="eyebrow mb-1">{label}</p>
        <div>{children}</div>
      </div>
    </li>
  );
}
