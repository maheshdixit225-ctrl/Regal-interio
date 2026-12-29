import { consultationSection } from "@/content/home";
import { contactLinks } from "@/content/site";
import EnquiryForm from "./EnquiryForm";
import Photo from "./Photo";

export default function Consultation({ room, heading = consultationSection.heading, image = consultationSection.image }) {
  return (
    <section className="wrap bg-plaster py-20 lg:py-32" aria-labelledby="consultation-title">
      <div className="grid-page gap-y-12">
        <Photo
          image={image}
          ratio="door"
          sizes="31vw"
          className="max-lg:hidden lg:col-span-4 lg:-mt-52"
        />
        <div className="col-span-4 lg:col-span-6 lg:col-start-6">
          <h2 id="consultation-title" className="display text-section text-oxblood">{heading}</h2>
          <p className="text-lead mt-4 mb-10">{consultationSection.lead}</p>
          <EnquiryForm room={room} links={contactLinks} />
          {contactLinks.length > 0 && (
            <div className="mt-10 border-t border-gold pt-6">
              <p>If you would sooner talk now, these reach us directly.</p>
              <p className="mt-2 flex flex-wrap gap-x-8">
                {contactLinks.map(({ kind, label, href }) => <a key={kind} href={href} className="text-link">{label}</a>)}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
