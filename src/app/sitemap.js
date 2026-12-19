import { siteUrl } from "@/content/site";
import { projects } from "@/content/projects";

// Served at /sitemap.xml so search engines can find every page.
export default function sitemap() {
  const pages = ["", "/about", "/projects", "/gallery", "/contact"];
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, priority: path === "" ? 1 : 0.8 })),
    ...projects.map((p) => ({ url: `${siteUrl}/projects/${p.slug}`, priority: 0.6 })),
  ];
}
