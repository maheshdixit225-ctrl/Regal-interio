import Link from "next/link";
import Photo from "@/components/Photo";
import { consultation, contactLinks, known, site } from "@/content/site";
import { studio } from "@/content/studio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: studio.title, description: studio.description, path: "/studio", image: "studio" });

export default function StudioPage() {
  const address = known(site.address);
  const hours = known(site.hours);
  const mapUrl = known(site.mapUrl);
  return (
    <>
      <section className="wrap pt-12 lg:pt-14" aria-labelledby="page-title">
        <div className="grid-page gap-y-10">
          <h1 id="page-title" className="display text-hero col-span-4 text-oxblood lg:col-span-9">{studio.heading}</h1>
          <div className="text-lead col-span-4 grid gap-5 lg:col-span-5 lg:self-end lg:pb-14">
            {studio.intro.map((t) => <p key={t}>{t}</p>)}
          </div>
          <Photo image={studio.image} ratio="9 / 8" sizes="(min-width: 64rem) 50vw, 100vw" preload className="col-span-4 max-lg:-mr-[var(--margin)] lg:relative lg:z-1 lg:col-span-6 lg:col-start-7 lg:-mr-[var(--margin)]" />
        </div>
      </section>

      <section className="wrap py-12 lg:py-18" aria-labelledby="making-title">
        <div className="grid-page gap-y-12">
          <Photo image={studio.makingImage} ratio="4 / 5" sizes="(min-width: 64rem) 32vw, 75vw" className="col-span-3 max-lg:order-2 lg:col-span-4" />
          <div className="col-span-4 lg:col-span-6 lg:col-start-6 lg:self-end">
            <h2 id="making-title" className="display text-section mb-8">{studio.makingHeading}</h2>
            <dl>
              {studio.making.map(({ title, text }) => (
                <div key={title} className="border-t border-gold py-5">
                  <dt className="font-bold">{title}</dt>
                  <dd className="measure">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="wrap bg-plaster py-12 lg:py-18" aria-labelledby="meeting-title">
        <div className="grid-page gap-y-4">
          <h2 id="meeting-title" className="display text-section col-span-4 lg:col-span-6">{studio.meetingHeading}</h2>
          <p className="text-lead col-span-4 lg:col-span-5 lg:col-start-8 lg:self-end">{studio.meetingLead}</p>
        </div>
        {studio.meeting.map(({ title, items }) => (
          <div key={title} className="mt-8 grid gap-x-8 gap-y-2 border-t border-gold-ink pt-6 lg:grid-cols-[3fr_9fr]">
            <h3 className="display text-sub">{title}</h3>
            <ul className="grid gap-x-10 gap-y-3 md:grid-cols-2">{items.map((item) => <li key={item} className="border-l-4 border-gold pl-4">{item}</li>)}</ul>
          </div>
        ))}
      </section>

      <section className="wrap bg-gold py-12 text-oxblood-deep lg:py-18" aria-labelledby="visit-title">
        <div className="grid-page gap-y-8">
          <h2 id="visit-title" className="display col-span-4 text-[clamp(2.25rem,4.2vw,4.25rem)] leading-none lg:col-span-6">{studio.visitHeading}</h2>
          <div className="col-span-4 lg:col-span-5 lg:col-start-8">
            <p className="text-lead">{studio.visit}</p>
            {(address || hours) && (
              <address className="mt-6 grid justify-items-start not-italic">
                {address && <span>{address}</span>}
                {hours && <span>{hours}</span>}
                {mapUrl && <a href={mapUrl} className="text-link">See it on a map</a>}
              </address>
            )}
            <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href={consultation.href} className="button">{consultation.label}</Link>
              {contactLinks.map(({ kind, short, href }) => <a key={kind} href={href} className="text-link">{short}</a>)}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
