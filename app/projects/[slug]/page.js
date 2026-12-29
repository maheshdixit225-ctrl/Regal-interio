import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import { projects } from "@/content/projects";
import { consultation } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? pageMetadata({ title: p.name, description: p.solved, path: `/projects/${slug}` }) : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;

  return (
    <article>
      <header className="wrap grid-page gap-y-8 pt-14 lg:pt-24">
        <h1 className="display text-hero col-span-4 text-oxblood lg:col-span-8">{p.name}</h1>
        <p className="col-span-4 lg:col-span-3 lg:col-start-10 lg:self-end">{p.place}, {p.room === "kitchens" ? "kitchen" : "wardrobe"}</p>
        <Photo image={p.cover} ratio="16 / 10" sizes="100vw" preload className="col-span-4 lg:col-span-12" />
      </header>
      <div className="wrap grid-page gap-y-6 py-16 lg:py-28">
        <h2 className="display text-section col-span-4 text-oxblood lg:col-span-4">The brief</h2>
        <div className="text-lead col-span-4 grid gap-4 lg:col-span-7 lg:col-start-6">{p.brief.map((t) => <p key={t}>{t}</p>)}</div>
      </div>
      {p.plan && (
        <section className="wrap bg-plaster py-16 lg:py-28">
          <h2 className="display text-section text-oxblood">The plan</h2>
          <Photo image={p.plan.image} sizes="(min-width: 64rem) 60vw, 100vw" className="mt-8 lg:w-2/3" />
          <p className="measure mt-4">{p.plan.caption}</p>
        </section>
      )}
      <div className="wrap grid-page gap-y-10 py-16 lg:py-28">
        {p.details.map((image, i) => (
          <Photo key={image.src} image={image} ratio={i % 2 ? "4 / 5" : "door"} sizes="(min-width: 64rem) 50vw, 100vw"
            className={i % 2 ? "col-span-4 lg:col-span-7 lg:col-start-6 lg:self-end" : "col-span-3 lg:col-span-4"} />
        ))}
      </div>
      <div className="wrap grid-page gap-y-6 bg-oxblood py-16 text-cream lg:py-28">
        <h2 className="display text-section col-span-4 lg:col-span-5">Materials used</h2>
        <ul className="text-lead col-span-4 lg:col-span-6 lg:col-start-7">
          {p.materials.map((m) => <li key={m} className="border-t border-gold py-3">{m}</li>)}
        </ul>
        <p className="col-span-4 mt-8 flex flex-wrap items-center gap-8 lg:col-span-12">
          <Link href={consultation.href} className="button button-light" data-page-consult>{consultation.label}</Link>
          {next && <Link href={`/projects/${next.slug}`} className="text-link">Next project: {next.name}</Link>}
        </p>
      </div>
    </article>
  );
}
