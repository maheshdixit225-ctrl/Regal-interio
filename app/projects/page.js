import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectList from "@/components/ProjectList";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: "Projects", description: "Home interiors, kitchens and wardrobes completed by Regal Interio.", path: "/projects" });

export default async function ProjectsPage({ searchParams }) {
  if (!projects.length) notFound();
  const { room } = await searchParams;
  const current = services.some((s) => s.slug === room) ? room : null;
  const shown = projects.filter((p) => !current || p.room === current);
  const filters = [{ href: "/projects", label: "All", slug: null }, ...services.map((s) => ({ href: `/projects?room=${s.slug}`, label: s.name, slug: s.slug }))];

  return (
    <div className="wrap pt-14 pb-24 lg:pt-24 lg:pb-24">
      <h1 className="display text-hero text-oxblood">Projects</h1>
      <nav aria-label="Filter by room" className="mt-8 mb-12 flex flex-wrap gap-x-8 lg:mb-20">
        {filters.map(({ href, label, slug }) => (
          <Link key={label} href={href} scroll={false} aria-current={slug === current ? "true" : undefined} className={slug === current ? "text-link text-oxblood" : "inline-flex min-h-11 items-center font-medium"}>
            {label}
          </Link>
        ))}
      </nav>
      {shown.length ? <ProjectList projects={shown} level="h2" /> : <p className="text-lead">Nothing to show for this room yet.</p>}
    </div>
  );
}
