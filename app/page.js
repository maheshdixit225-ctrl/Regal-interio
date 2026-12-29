import Link from "next/link";
import Consultation from "@/components/Consultation";
import FloorLine from "@/components/FloorLine";
import FloorPlan from "@/components/FloorPlan";
import Hero from "@/components/Hero";
import IncludedStages from "@/components/IncludedStages";
import MaterialsTable from "@/components/MaterialsTable";
import Photo from "@/components/Photo";
import Process from "@/components/Process";
import Questions from "@/components/Questions";
import SelectedProjects from "@/components/SelectedProjects";
import TwoRooms from "@/components/TwoRooms";
import { projects } from "@/content/projects";
import { cost, homes, intro } from "@/content/whole-home";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="wrap py-16 lg:py-24" aria-labelledby="intro-title">
        <div className="grid-page gap-y-8">
          <Photo image={intro.image} ratio="4 / 3" sizes="(min-width: 64rem) 52vw, 100vw" className="col-span-4 max-lg:order-2 lg:col-span-6 lg:-ml-[var(--margin)] lg:self-center" />
          <div className="col-span-4 lg:col-span-6 lg:col-start-7 lg:self-center">
            <h2 id="intro-title" className="display text-section text-oxblood">{intro.heading}</h2>
            <p className="text-lead mt-5">{intro.text[0]}</p>
            <p className="mt-4">{intro.text[1]}</p>
            <p className="mt-5 border-l-4 border-gold pl-5 font-medium">{intro.homes}</p>
            <Link href="/home-interiors" className="text-link mt-4">{intro.link}</Link>
          </div>
        </div>
      </section>

      <FloorPlan />
      <TwoRooms />
      <IncludedStages />
      <MaterialsTable />
      <SelectedProjects />
      <FloorLine from={projects.length ? "bg-cream" : "bg-plaster"} />
      <Process />

      <section className="wrap bg-plaster py-16 lg:py-24" aria-labelledby="homes-title">
        <div className="grid-page gap-y-4">
          <h2 id="homes-title" className="display text-section col-span-4 lg:col-span-6">{homes.heading}</h2>
          <p className="text-lead col-span-4 lg:col-span-5 lg:col-start-8 lg:self-end">{homes.lead}</p>
        </div>
        <ul className="mt-10 lg:mt-14">
          {homes.types.map(([name, word, text, first]) => (
            <li key={name} className="grid gap-x-8 gap-y-2 border-t border-gold-ink py-6 lg:grid-cols-[3fr_5fr_4fr] lg:py-7">
              <h3 className="display text-sub">{name}</h3>
              <p><strong>{word}.</strong> {text}</p>
              <p className="lg:border-l-4 lg:border-gold lg:pl-6"><strong>We start with</strong><br />{first}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap py-16 lg:py-24" aria-labelledby="cost-title">
        <div className="grid-page gap-y-8">
          <div className="col-span-4 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <h2 id="cost-title" className="display text-section">{cost.heading}</h2>
            <p className="text-lead mt-5">{cost.lead}</p>
          </div>
          <ul className="col-span-4 lg:col-span-8 lg:pl-8">
            {cost.factors.map(([name, more, less]) => (
              <li key={name} className="border-t border-gold py-5">
                <h3 className="font-bold text-oxblood">{name}</h3>
                <div className="mt-2 grid gap-x-8 gap-y-3 md:grid-cols-2">
                  <p><span className="font-medium text-gold-ink">Costs more</span><br />{more}</p>
                  <p><span className="font-medium text-gold-ink">Costs less</span><br />{less}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Questions />
      <Consultation />
    </>
  );
}
