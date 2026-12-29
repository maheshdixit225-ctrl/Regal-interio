import Consultation from "@/components/Consultation";
import KitchenHeights from "@/components/KitchenHeights";
import KitchenPlan from "@/components/KitchenPlan";
import Photo from "@/components/Photo";
import Questions from "@/components/Questions";
import SelectedProjects from "@/components/SelectedProjects";
import { images } from "@/content/images";
import { kitchens } from "@/content/kitchens";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: kitchens.title, description: kitchens.description, path: "/kitchens", image: "kitchens" });

export default function KitchensPage() {
  return (
    <>
      <section aria-labelledby="page-title">
        <Photo image={kitchens.image} ratio="auto" sizes="100vw" preload note={false} className="[&>div]:h-[62svh] lg:[&>div]:h-[74svh]" />
        <div className="wrap grid-page gap-y-5 pt-10 pb-20 lg:pt-14 lg:pb-32">
          <h1 id="page-title" className="display col-span-4 text-[clamp(2.75rem,6vw,6rem)] leading-none text-oxblood lg:col-span-7">{kitchens.heading}</h1>
          <div className="col-span-4 lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-lead">{kitchens.lead}</p>
            <p className="mt-4 text-small">Design concept</p>
          </div>
        </div>
      </section>

      <section className="wrap pb-20 lg:pb-32" aria-labelledby="layouts-title">
        <div className="grid-page gap-y-4 pb-10 lg:pb-16">
          <h2 id="layouts-title" className="display text-section col-span-4 text-oxblood lg:col-span-6">{kitchens.layoutsHeading}</h2>
          <p className="text-lead col-span-4 lg:col-span-5">{kitchens.layoutsLead}</p>
          <p className="col-span-4 flex flex-wrap gap-x-6 text-small lg:col-span-7">
            <span className="flex items-center gap-2"><span className="size-4 bg-oxblood" />Hob</span>
            <span className="flex items-center gap-2"><span className="size-4 border border-walnut bg-cream" />Sink and fridge (crossed)</span>
            <span className="flex items-center gap-2"><span className="size-4 border border-walnut bg-plaster" />Counter</span>
          </p>
        </div>
        <ul>
          {kitchens.layouts.map((layout) => (
            <li key={layout.name} className="grid-page items-end gap-y-6 border-t border-gold py-8 lg:py-10">
              <div className="col-span-4 lg:order-2 lg:col-span-5 lg:col-start-8 lg:self-start">
                <h3 className="display text-sub text-oxblood">{layout.name}</h3>
                <p className="mt-2">{layout.suits}</p>
                <p className="mt-3 font-medium">{layout.space}</p>
              </div>
              <div className="col-span-4 lg:order-1 lg:col-span-5 lg:row-start-1"><KitchenPlan {...layout} /></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap bg-plaster py-20 lg:py-32" aria-labelledby="heights-title">
        <div className="grid-page gap-y-10">
          <div className="col-span-4 lg:col-span-5">
            <h2 id="heights-title" className="display text-section text-oxblood">{kitchens.heightsHeading}</h2>
            <p className="text-lead mt-5">{kitchens.heightsLead}</p>
          </div>
          <div className="col-span-4 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1"><KitchenHeights /></div>
          <dl className="col-span-4 lg:col-span-5 lg:self-end">
            {kitchens.heights.map(([name, size, text]) => (
              <div key={name} className="border-t border-gold-ink py-4">
                <dt className="flex flex-wrap justify-between gap-x-4"><span className="font-bold text-oxblood">{name}</span><span className="font-medium">{size}</span></dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap bg-oxblood pt-20 text-cream lg:pt-32" aria-labelledby="storage-title">
        <div className="grid-page gap-y-12">
          <div className="col-span-4 lg:col-span-4">
            <h2 id="storage-title" className="display text-section">{kitchens.storageHeading}</h2>
            <p className="text-lead mt-5">{kitchens.storageLead}</p>
          </div>
          <dl className="col-span-4 lg:col-span-7 lg:col-start-6">
            {kitchens.storage.map(([term, text]) => (
              <div key={term} className="border-t border-gold py-5 lg:grid lg:grid-cols-[2fr_5fr] lg:gap-6">
                <dt className="font-medium">{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Photo image={kitchens.storageImage} ratio="21 / 9" sizes="(min-width: 64rem) 75vw, 100vw" className="mt-12 -mr-[var(--margin)] pb-10 lg:mt-20 lg:ml-[25%] lg:pb-16" />
      </section>

      <section className="wrap py-20 lg:py-36" aria-labelledby="finishes-title">
        <div className="grid-page gap-y-14">
          <h2 id="finishes-title" className="display text-section col-span-4 text-oxblood lg:col-span-4 lg:col-start-9">{kitchens.finishesHeading}</h2>
          {kitchens.finishes.map(({ image, title, text }, i) => (
            <div key={title} className={i ? "col-span-3 col-start-2 lg:col-span-4 lg:col-start-9 lg:self-end" : "col-span-4 lg:col-span-7 lg:row-span-2 lg:row-start-1"}>
              <Photo image={image} ratio={i ? "3 / 4" : "1 / 1"} sizes={i ? "(min-width: 64rem) 32vw, 75vw" : "(min-width: 64rem) 58vw, 100vw"} />
              <h3 className="display text-sub mt-4 text-oxblood">{title}</h3>
              <p className="measure mt-1">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap bg-oxblood-deep py-20 text-cream lg:py-28" aria-labelledby="shutters-title">
        <h2 id="shutters-title" className="display text-section max-w-[12em]">{kitchens.shuttersHeading}</h2>
        <table className="mt-10 w-full text-left align-top max-lg:block lg:mt-16">
          <thead className="max-lg:sr-only">
            <tr>{["Finish", "Look", "Upkeep", "Best for"].map((h) => <th key={h} scope="col" className="pr-6 pb-3 font-bold">{h}</th>)}</tr>
          </thead>
          <tbody className="max-lg:block">
            {kitchens.shutters.map(([name, ...cells]) => (
              <tr key={name} className="border-t border-gold max-lg:block max-lg:py-5">
                <th scope="row" className="display text-sub pr-6 max-lg:mb-1 max-lg:block lg:w-1/5 lg:py-5">{name}</th>
                {cells.map((cell, i) => (
                  <td key={cell} className="pr-6 align-middle max-lg:block lg:py-5">
                    <span className="font-bold lg:hidden">{["Look", "Upkeep", "Best for"][i]}: </span>{cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="wrap py-20 lg:py-0" aria-labelledby="points-title">
        <div className="grid-page gap-y-10">
          <Photo image={kitchens.pointsImage} ratio="5 / 7" sizes="(min-width: 64rem) 42vw, 75vw" className="col-span-3 max-lg:order-2 lg:col-span-5 lg:-ml-[var(--margin)] lg:pb-20 lg:[&>figcaption]:pl-[var(--margin)]" />
          <div className="col-span-4 lg:col-span-6 lg:col-start-7 lg:self-center lg:py-28">
            <h2 id="points-title" className="display text-section text-oxblood">{kitchens.pointsHeading}</h2>
            <p className="text-lead mt-5">{kitchens.pointsLead}</p>
            <dl className="mt-8">
              {kitchens.points.map(([name, text]) => (
                <div key={name} className="grid grid-cols-[5.5rem_1fr] border-t border-gold py-4"><dt className="font-bold">{name}</dt><dd>{text}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <SelectedProjects room="kitchens" heading="Kitchens we have finished" />
      <Questions items={kitchens.questions} heading={kitchens.questionsHeading} />
      <Consultation room="Kitchen" heading="Tell us about your kitchen" image={images.heroKitchen} />
    </>
  );
}
