import Link from "next/link";
import Consultation from "@/components/Consultation";
import FloorPlan from "@/components/FloorPlan";
import IncludedStages from "@/components/IncludedStages";
import Photo from "@/components/Photo";
import SelectedProjects from "@/components/SelectedProjects";
import { rooms } from "@/content/rooms";
import { homeInteriors as page } from "@/content/whole-home";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: page.title, description: page.description, path: "/home-interiors", image: "home-interiors" });

export default function HomeInteriorsPage() {
  return (
    <>
      <section className="wrap bg-plaster" aria-labelledby="page-title">
        <div className="grid-page gap-y-8 pt-10 lg:pt-16">
          <h1 id="page-title" className="display col-span-4 text-[clamp(2.25rem,4.2vw,4.25rem)] leading-none text-oxblood lg:col-span-8">{page.heading}</h1>
          <p className="text-lead col-span-4 lg:col-span-4 lg:self-end">{page.lead}</p>
          <Photo image={page.image} ratio="2 / 1" sizes="100vw" quality={85} preload className="col-span-4 max-lg:-mx-[var(--margin)] lg:col-span-9 lg:-mb-16 lg:-ml-[var(--margin)]" />
          <nav aria-label="Rooms on this page" className="col-span-4 max-lg:pb-10 lg:col-span-3 lg:pl-4">
            <ul className="max-lg:grid max-lg:grid-cols-2 max-lg:gap-x-4">
              {rooms.map((room) => (
                <li key={room.slug} className="border-b border-gold-ink"><a href={`#${room.slug}`} className="flex min-h-11 items-center font-medium hover:text-oxblood">{room.name}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div className="lg:pt-16"><FloorPlan /></div>

      <div className="wrap grid gap-x-6 gap-y-12 py-12 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-16 lg:py-18">
        {rooms.map((room) => (
          <section key={room.slug} id={room.slug} aria-labelledby={`${room.slug}-title`}>
            {room.second ? (
              <div className="grid grid-cols-2 gap-2">
                {[room, room.second].map(({ image, position }) => <Photo key={image.src} image={image} ratio="2 / 3" position={position} sizes="(min-width: 64rem) 23vw, 50vw" />)}
              </div>
            ) : <Photo image={room.image} ratio="4 / 3" position={room.position} sizes="(min-width: 64rem) 46vw, 100vw" />}
            <h2 id={`${room.slug}-title`} className="display text-sub mt-4">{room.name}</h2>
            <p className="mt-1">{room.sentence}</p>
            {room.href
              ? <Link href={room.href} className="text-link mt-2">{room.slug === "kitchen" ? "See kitchens" : "See wardrobes"}</Link>
              : (
                <details className="group mt-3 border-y border-gold">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-medium hover:text-oxblood [&::-webkit-details-marker]:hidden">Sizes and storage<span aria-hidden="true" className="text-sub leading-none text-oxblood group-open:rotate-45">+</span></summary>
                  <dl className="grid gap-3 pb-5">
                    {room.points.map(([term, text]) => <div key={term}><dt className="font-bold">{term}</dt><dd>{text}</dd></div>)}
                    <div><dt className="font-bold">Avoid</dt><dd>{room.avoid}</dd></div>
                  </dl>
                </details>
              )}
          </section>
        ))}
      </div>

      <IncludedStages />
      <SelectedProjects heading="Homes we have finished" />
      <Consultation needs={["Full home"]} />
    </>
  );
}
