import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav, profile, socials } from "@/content/site";

export default function Footer() {
  const links = socials.filter((s) => s.href);
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl italic">
            {profile.short}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted">{profile.tagline}</p>
          <a href={`mailto:${profile.email}`} className="link-underline mt-5 inline-block text-sm">
            {profile.email}
          </a>
        </div>
        <div>
          <p className="eyebrow mb-4">Sitemap</p>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-muted transition-colors hover:text-text">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="space-y-2 text-sm">
            {links.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 text-muted transition-colors hover:text-text"
                >
                  {s.label}
                  <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
            <li>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-text">
                Résumé (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-wrap justify-between gap-2 border-t border-line py-6 font-mono text-[0.72rem] text-muted">
        <span>© {profile.name}</span>
        <span>Made in Pokhara, under Machhapuchhre</span>
      </div>
    </footer>
  );
}
