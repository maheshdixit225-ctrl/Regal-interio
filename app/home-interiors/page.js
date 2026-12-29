import Link from "next/link";
import Consultation from "@/components/Consultation";
import IncludedStages from "@/components/IncludedStages";
import Photo from "@/components/Photo";
import SelectedProjects from "@/components/SelectedProjects";
import { images } from "@/content/images";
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
          <Photo image={images.diningHall} ratio="2 / 1" sizes="100vw" preload className="col-span-4 max-lg:-mx-[var(--margin)] lg:col-span-9 lg:-mb-16 lg:-ml-[var(--margin)]" />
          <nav aria-label="Rooms on this page" className="col-span-4 max-lg:pb-10 lg:col-span-3 lg:pl-4">
            <ul className="max-lg:grid max-lg:grid-cols-2 max-lg:gap-x-4">
              {rooms.map((room) => (
                <li key={room.slug} className="border-b border-gold-ink"><a href={`#${room.slug}`} className="flex min-h-11 items-center font-medium hover:text-oxblood">{room.name}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="wrap pt-12 lg:pt-36" aria-labelledby="handle-title">
        <div className="grid-page gap-y-8">
          <h2 id="handle-title" className="display text-section col-span-4 lg:col-span-4">{page.handleHeading}</h2>
          <dl className="col-span-4 grid gap-x-10 md:grid-cols-2 lg:col-span-8">
            {page.handle.map(([term, text]) => <div key={term} className="border-t border-gold py-5"><dt className="font-bold">{term}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
      </section>

      <div className="py-12 lg:py-18">
        {rooms.map((room, i) => {
          const flip = i % 2;
          const tall = room.image.height > room.image.width;
          return (
            <section key={room.slug} id={room.slug} aria-labelledby={`${room.slug}-title`} className={`wrap py-10 lg:py-16 ${room.main ? "bg-plaster" : ""}`}>
              <div className="grid-page items-center gap-y-6">
                <Photo image={room.image} ratio={tall ? "4 / 5" : "4 / 3"} sizes={tall ? "(min-width: 64rem) 34vw, 100vw" : "(min-width: 64rem) 50vw, 100vw"}
                  className={`col-span-4 ${tall ? "lg:col-span-4" : "lg:col-span-6"} ${flip ? (tall ? "lg:order-2 lg:col-start-9" : "lg:order-2 lg:col-start-7") : ""}`} />
                <div className={`col-span-4 ${tall ? "lg:col-span-7" : "lg:col-span-6"} ${flip ? "lg:order-1 lg:col-start-1 lg:row-start-1 lg:pr-8" : tall ? "lg:col-start-6" : "lg:pl-8"}`}>
                  <h2 id={`${room.slug}-title`} className="display text-section">{room.name}</h2>
                  <p className="mt-3">{room.text}</p>
                  <dl className="mt-5 grid gap-x-8 md:grid-cols-2">
                    {room.points.map(([term, text]) => <div key={term} className="border-t border-gold py-3"><dt className="font-bold">{term}</dt><dd>{text}</dd></div>)}
                  </dl>
                  <p className="mt-3 border-l-4 border-gold pl-5"><strong>A common mistake.</strong> {room.avoid}</p>
                  {room.href && <Link href={room.href} className="text-link mt-4">{room.slug === "kitchen" ? "See kitchens in detail" : "See wardrobes in detail"}</Link>}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="wrap pb-12 lg:pb-18" aria-labelledby="connect-title">
        <div className="grid-page gap-y-8 border-t-2 border-gold pt-12 lg:pt-16">
          <div className="col-span-4 lg:col-span-7">
            <h2 id="connect-title" className="display text-section">{page.connectHeading}</h2>
            <p className="text-lead mt-4">{page.connectLead}</p>
            <dl className="mt-6">
              {page.connect.map(([term, text]) => <div key={term} className="border-t border-gold py-4 lg:grid lg:grid-cols-[1fr_2fr] lg:gap-6"><dt className="font-bold">{term}</dt><dd>{text}</dd></div>)}
            </dl>
          </div>
          <Photo image={page.connectImage} ratio="4 / 5" sizes="(min-width: 64rem) 33vw, 100vw" className="col-span-4 lg:col-span-4 lg:col-start-9" />
        </div>
      </section>

      <IncludedStages />
      <SelectedProjects heading="Homes we have finished" />
      <Consultation needs={["Full home"]} />
    </>
  );
}
