import { statement } from "@/content/home";
import Photo from "./Photo";

export default function Statement() {
  return (
    <section aria-label="What we believe" className="wrap bg-oxblood text-cream py-24 lg:py-44">
      <div className="grid-page items-end gap-y-14">
        <p className="display text-sub col-span-4 lg:order-2 lg:col-span-7 lg:col-start-6 lg:self-start lg:text-section lg:leading-[1.15]! lg:text-[clamp(1.9rem,2.7vw,2.6rem)]!">
          {statement.text}
        </p>
        <Photo
          image={statement.image}
          ratio="1 / 1"
          sizes="(min-width: 64rem) 25vw, 50vw"
          className="col-span-2 lg:order-1 lg:col-span-3 lg:row-start-1 lg:mt-56"
        />
      </div>
    </section>
  );
}
