import Link from "next/link";
import Consultation from "@/components/Consultation";
import OpenWardrobe from "@/components/OpenWardrobe";
import Photo from "@/components/Photo";
import Questions from "@/components/Questions";
import SelectedProjects from "@/components/SelectedProjects";
import { images } from "@/content/images";
import { wardrobes } from "@/content/wardrobes";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: wardrobes.title, description: wardrobes.description, path: "/wardrobes", image: "wardrobes" });

const places = [
  { cell: "col-span-4 lg:col-span-6 lg:col-start-7", ratio: "4 / 3", sizes: "(min-width: 64rem) 50vw, 100vw" },
  { cell: "col-span-3 lg:col-span-4 lg:-mt-[26rem]", ratio: "3 / 4", sizes: "(min-width: 64rem) 41vw, 75vw" },
  { cell: "col-span-4 lg:col-span-8 lg:col-start-5", ratio: "16 / 9", sizes: "(min-width: 64rem) 66vw, 100vw" },
];

export default function WardrobesPage() {
  return (
    <>
      <OpenWardrobe />

      <section className="wrap py-16 lg:py-24" aria-labelledby="types-title">
        <div className="grid-page gap-y-16 lg:gap-y-24">
          <div className="col-span-4 lg:col-span-5 lg:row-start-1">
            <h2 id="types-title" className="display text-section">{wardrobes.typesHeading}</h2>
            <p className="text-lead mt-4">{wardrobes.typesLead}</p>
          </div>
          {wardrobes.types.map((type, i) => (
            <div key={type.name} className={`${places[i].cell} ${i ? "" : "lg:row-start-1"}`}>
              <Photo image={type.image} ratio={places[i].ratio} sizes={places[i].sizes} />
              <h3 className="display text-sub mt-4">{type.name}</h3>
              <p className="measure mt-1">{type.text}</p>
              <p className="measure mt-3 font-medium">{type.space}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap bg-plaster py-16 lg:py-24" aria-labelledby="reach-title">
        <div className="grid-page gap-y-10">
          <div className="col-span-4 lg:col-span-4">
            <h2 id="reach-title" className="display text-section">{wardrobes.reachHeading}</h2>
            <p className="text-lead mt-5">{wardrobes.reachLead}</p>
          </div>
          {/* A wardrobe as a ruler: each band is as tall as the zone it describes */}
          <ol className="col-span-4 border-x-6 border-b-6 border-walnut lg:col-span-7 lg:col-start-6">
            {wardrobes.reach.map(({ name, top, size, text }, i) => (
              <li key={name} style={{ minHeight: `${size * 0.29}px` }}
                className={`border-t-6 border-walnut px-5 py-4 lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-6 lg:px-7 ${i === 2 ? "bg-gold text-oxblood-deep" : "bg-cream"}`}>
                <div>
                  <h3 className="display text-sub">{name}</h3>
                  <p className="font-medium">Up to {top}</p>
                </div>
                <p className="max-lg:mt-2">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-16 lg:py-24" aria-labelledby="fronts-title">
        <div className="grid-page gap-y-10">
          <Photo image={wardrobes.frontsImage} ratio="16 / 10" sizes="(min-width: 64rem) 66vw, 100vw" className="col-span-4 max-lg:-mx-[var(--margin)] [&>figcaption]:px-[var(--margin)] lg:col-span-8 lg:-ml-[var(--margin)]" />
          <Photo image={wardrobes.frontsDetail} ratio="door" sizes="24vw" className="max-lg:hidden lg:col-span-3 lg:col-start-10 lg:self-end" />
          <h2 id="fronts-title" className="display text-section col-span-4 lg:col-span-4 lg:mt-10">{wardrobes.frontsHeading}</h2>
          <dl className="col-span-4 lg:col-span-7 lg:col-start-6 lg:mt-10">
            {wardrobes.fronts.map(([name, text]) => (
              <div key={name} className="border-t border-gold py-4 lg:grid lg:grid-cols-[1fr_3fr] lg:gap-6"><dt className="font-bold">{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap bg-gold py-16 text-oxblood-deep lg:py-24" aria-labelledby="count-title">
        <div className="lg:ml-[25%]">
          <h2 id="count-title" className="display text-section">{wardrobes.countHeading}</h2>
          <p className="text-lead measure mt-5">{wardrobes.countLead}</p>
          <dl className="mt-10 lg:mt-14">
            {wardrobes.count.map(([name, text]) => (
              <div key={name} className="border-t border-oxblood-deep py-5 lg:grid lg:grid-cols-2 lg:items-baseline lg:gap-6"><dt className="display text-sub">{name}</dt><dd className="max-lg:mt-1">{text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <SelectedProjects room="wardrobes" heading="Wardrobes we have finished" />
      <Questions items={wardrobes.questions} heading={wardrobes.questionsHeading} />

      <section className="wrap pt-4 pb-20 lg:pb-64" aria-labelledby="weather-title">
        <div className="grid-page gap-y-5 border-t-2 border-gold pt-10 lg:pt-14">
          <h2 id="weather-title" className="display text-section col-span-4 lg:col-span-5">{wardrobes.noteHeading}</h2>
          <div className="col-span-4 lg:col-span-6 lg:col-start-7">
            <p className="text-lead">{wardrobes.note}</p>
            <Link href="/home-interiors" className="text-link mt-3">Planning the whole home?</Link>
          </div>
        </div>
      </section>

      <Consultation needs={["Wardrobe"]} heading="Tell us what you need to store" image={images.wardrobeDoor} />
    </>
  );
}
