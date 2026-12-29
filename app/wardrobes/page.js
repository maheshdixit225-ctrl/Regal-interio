import Consultation from "@/components/Consultation";
import Gallery from "@/components/Gallery";
import OpenWardrobe from "@/components/OpenWardrobe";
import Photo from "@/components/Photo";
import Questions from "@/components/Questions";
import SelectedProjects from "@/components/SelectedProjects";
import { wardrobeGallery } from "@/content/home";
import { images } from "@/content/images";
import { wardrobes } from "@/content/wardrobes";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: wardrobes.title, description: wardrobes.description, path: "/wardrobes", image: "wardrobes" });

export default function WardrobesPage() {
  return (
    <>
      <OpenWardrobe />

      <Gallery id="types-title" {...wardrobeGallery} />

      <section className="wrap bg-plaster py-12 lg:py-18" aria-labelledby="fronts-title">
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

      <section className="wrap bg-gold py-12 text-oxblood-deep lg:py-18" aria-labelledby="count-title">
        <div className="lg:ml-[25%]">
          <h2 id="count-title" className="display text-section">{wardrobes.countHeading}</h2>
          <p className="text-lead measure mt-5">{wardrobes.countLead}</p>
          <dl className="mt-8 lg:mt-10">
            {wardrobes.count.map(([name, text]) => (
              <div key={name} className="border-t border-oxblood-deep py-5 lg:grid lg:grid-cols-2 lg:items-baseline lg:gap-6"><dt className="display text-sub">{name}</dt><dd className="max-lg:mt-1">{text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <SelectedProjects room="wardrobes" heading="Wardrobes we have finished" />
      <Questions items={wardrobes.questions} heading={wardrobes.questionsHeading} />

      <Consultation needs={["Wardrobe"]} heading="Tell us what you need to store" image={images.wardrobeHinged} />
    </>
  );
}
