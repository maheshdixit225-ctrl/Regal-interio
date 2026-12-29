import { included } from "@/content/whole-home";

// The one full gold section of a page
export default function IncludedStages() {
  return (
    <section className="wrap bg-gold py-16 text-oxblood-deep lg:py-24" aria-labelledby="included-title">
      <div className="grid-page gap-y-4">
        <h2 id="included-title" className="display text-section col-span-4 lg:col-span-7">{included.heading}</h2>
        <p className="text-lead col-span-4 lg:col-span-4 lg:col-start-9 lg:self-end">{included.lead}</p>
      </div>
      <ol className="mt-10 lg:mt-14">
        {included.stages.map(([name, text, items]) => (
          <li key={name} className="grid gap-x-8 gap-y-2 border-t border-oxblood-deep py-6 lg:grid-cols-[3fr_4fr_5fr]">
            <h3 className="display text-sub">{name}</h3>
            <p>{text}</p>
            <ul className="font-medium lg:columns-2 lg:gap-8">{items.map((item) => <li key={item} className="break-inside-avoid border-b border-oxblood-deep/40 py-1.5">{item}</li>)}</ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
