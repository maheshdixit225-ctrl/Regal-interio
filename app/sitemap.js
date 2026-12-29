import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";

export default function sitemap() {
  return [
    "",
    "/home-interiors",
    ...services.map((s) => `/${s.slug}`),
    ...(projects.length ? ["/projects", ...projects.map((p) => `/projects/${p.slug}`)] : []),
    "/studio",
    "/contact",
    "/privacy",
    "/image-credits",
  ].map((path) => ({ url: `${site.url}${path}` }));
}
