import EnquiryForm from "@/components/EnquiryForm";
import Photo from "@/components/Photo";
import { images } from "@/content/images";
import { contactLinks, known, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Book a consultation",
  description: "Book a design consultation with Regal Interio for your kitchen or wardrobes.",
  path: "/contact",
  image: "contact",
});

export default function ContactPage() {
  const address = known(site.address);
  const hours = known(site.hours);
  const mapUrl = known(site.mapUrl);
  return (
    <div className="wrap grid-page gap-y-12 bg-plaster pt-10 pb-20 lg:min-h-[calc(100svh-var(--header-h)-var(--bar-h))] lg:pt-20 lg:pb-32">
      <div className="col-span-4 lg:col-span-7">
        <h1 className="display text-[clamp(2.75rem,6vw,6rem)] leading-none text-oxblood">Book a consultation</h1>
        <p className="text-lead measure mt-5 mb-10 lg:mb-14">Three short steps. Then we call you to fix a time.</p>
        <EnquiryForm long links={contactLinks} />
      </div>
      <aside className="col-span-2 lg:col-span-3 lg:col-start-10" aria-label="Other ways to reach us">
        <Photo image={images.keralaDoor} ratio="door" sizes="(min-width: 64rem) 24vw, 50vw" />
        {(contactLinks.length > 0 || address || hours) && (
          <address className="mt-6 grid justify-items-start gap-1 not-italic max-lg:w-[calc(100vw-2*var(--margin))]">
            {contactLinks.map(({ kind, label, href }) => <a key={kind} href={href} className="text-link">{label}</a>)}
            {address && <span>{address}</span>}
            {hours && <span>{hours}</span>}
            {mapUrl && <a href={mapUrl} className="text-link">See it on a map</a>}
          </address>
        )}
      </aside>
    </div>
  );
}
