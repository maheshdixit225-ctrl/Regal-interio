import Image from "next/image";
import { imageCredits } from "@/content/image-credits";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: "Image credits", description: "Photographers and licences for the pictures on this website.", path: "/image-credits" });

export default function ImageCreditsPage() {
  return (
    <div className="wrap py-12 lg:py-18">
      <h1 className="display text-hero text-oxblood">Image credits</h1>
      <p className="text-lead measure mt-6 mb-12">
        The photographs and 3D views on this website show design ideas. They are not finished Regal Interio work. We thank the photographers who share them. Adapted versions of CC BY-SA pictures are offered under the same licence.
      </p>
      <ul>
        {imageCredits.map((c) => (
          <li key={c.title} className="grid grid-cols-[72px_1fr] gap-5 border-t border-gold py-4">
            <Image src={`/images/${c.files[0]}.jpg`} alt="" width={72} height={96} className="h-24 w-18 object-cover" />
            <div>
              <p>{c.source ? <a href={c.source} className="font-medium underline decoration-gold underline-offset-4">{c.title}</a> : <span className="font-medium">{c.title}</span>}</p>
              <p>{c.creator}</p>
              <p className="text-small">{c.licenseUrl ? <a href={c.licenseUrl} className="underline decoration-gold underline-offset-4">{c.license}</a> : c.license}. {c.changes}.</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
