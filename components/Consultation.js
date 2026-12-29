import { consultationSection } from "@/content/home";
import EnquiryForm from "./EnquiryForm";
import Photo from "./Photo";

export default function Consultation({ needs, heading = consultationSection.heading, image = consultationSection.image }) {
  return (
    <section className="wrap bg-plaster py-16 lg:py-32" aria-labelledby="consultation-title">
      <div className="grid-page gap-y-12">
        <Photo image={image} ratio="door" sizes="31vw" className="max-lg:hidden lg:col-span-4 lg:-mt-52" />
        <div className="col-span-4 -mx-2 bg-cream px-5 py-10 lg:col-span-7 lg:col-start-6 lg:mx-0 lg:p-14">
          <h2 id="consultation-title" className="display text-section text-oxblood">{heading}</h2>
          <p className="text-lead mt-4 mb-9">{consultationSection.lead}</p>
          <EnquiryForm needs={needs} />
        </div>
      </div>
    </section>
  );
}
