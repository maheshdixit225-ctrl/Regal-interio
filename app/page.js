import Link from "next/link";
import Consultation from "@/components/Consultation";
import FloorLine from "@/components/FloorLine";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import MaterialsTable from "@/components/MaterialsTable";
import Process from "@/components/Process";
import Questions from "@/components/Questions";
import RoomWall from "@/components/RoomWall";
import SelectedProjects from "@/components/SelectedProjects";
import { kitchenGallery, planNote, wardrobeGallery } from "@/content/home";
import { projects } from "@/content/projects";
import { contactLinks } from "@/content/site";
import { intro } from "@/content/whole-home";

const whatsapp = contactLinks.find(({ kind }) => kind === "whatsapp");

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="wrap py-12 lg:py-18" aria-labelledby="intro-title">
        <div className="grid-page items-end gap-y-4 pb-8 lg:pb-10">
          <h2 id="intro-title" className="display text-section col-span-4 text-oxblood lg:col-span-6">{intro.heading}</h2>
          <div className="col-span-4 lg:col-span-5 lg:col-start-8">
            <p className="text-lead">{intro.text}</p>
            <Link href="/home-interiors" className="text-link mt-1">{intro.link}</Link>
          </div>
        </div>
        <RoomWall />
      </section>

      <Gallery id="kitchens-title" {...kitchenGallery} link={{ href: "/kitchens", label: "See kitchens" }} ground="bg-plaster" />
      <Gallery id="wardrobes-title" {...wardrobeGallery} link={{ href: "/wardrobes", label: "See wardrobes" }} />
      <MaterialsTable />
      <SelectedProjects />
      <FloorLine from={projects.length ? "bg-cream" : "bg-plaster"} />
      <Process />

      <section className="wrap bg-gold py-12 text-oxblood-deep" aria-labelledby="note-title">
        <div className="grid-page items-center gap-y-5">
          <h2 id="note-title" className="display text-section col-span-4 lg:col-span-5">{planNote.heading}</h2>
          <p className="text-lead col-span-4 lg:col-span-4">{planNote.text}</p>
          {whatsapp && <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className="button col-span-4 justify-self-start lg:col-span-3 lg:justify-self-end">Send on WhatsApp</a>}
        </div>
      </section>

      <Questions />
      <Consultation />
    </>
  );
}
