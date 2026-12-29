import Link from "next/link";
import Photo from "./Photo";

const spans = [
  { cell: "col-span-4 lg:col-span-8", ratio: "4 / 3", sizes: "(min-width: 64rem) 66vw, 100vw" },
  { cell: "col-span-3 lg:col-span-3 lg:col-start-10 lg:self-end", ratio: "door", sizes: "(min-width: 64rem) 25vw, 75vw" },
  { cell: "col-span-4 lg:col-span-5 lg:col-start-3", ratio: "4 / 5", sizes: "(min-width: 64rem) 41vw, 100vw" },
];

export default function ProjectList({ projects, level: Heading = "h3" }) {
  return (
    <div className="grid-page gap-y-16">
      {projects.map((p, i) => {
        const { cell, ratio, sizes } = spans[i % spans.length];
        return (
          <article key={p.slug} className={`relative ${cell}`}>
            <Photo image={p.cover} ratio={ratio} sizes={sizes} />
            <Heading className="display text-sub mt-4 text-oxblood">
              <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link>
            </Heading>
            <p>{p.place}, {p.room === "kitchens" ? "kitchen" : "wardrobe"}</p>
            <p className="measure mt-1">{p.solved}</p>
          </article>
        );
      })}
    </div>
  );
}
