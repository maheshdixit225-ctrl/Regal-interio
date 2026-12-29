import Link from "next/link";
import { projects } from "@/content/projects";
import ProjectList from "./ProjectList";

// Renders nothing until there are real projects
export default function SelectedProjects({ room, heading = "Homes we have finished" }) {
  const chosen = projects.filter((p) => !room || p.room === room).slice(0, 3);
  if (!chosen.length) return null;
  return (
    <section className="wrap py-20 lg:py-32" aria-labelledby="projects-title">
      <h2 id="projects-title" className="display text-section mb-12 text-oxblood">{heading}</h2>
      <ProjectList projects={chosen} />
      <Link href={room ? `/projects?room=${room}` : "/projects"} className="text-link mt-12">See all projects</Link>
    </section>
  );
}
