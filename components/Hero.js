import Link from "next/link";
import { hero } from "@/content/home";
import { consultation } from "@/content/site";
import Threshold, { thresholdStyles } from "./Threshold";

export default function Hero() {
  return (
    <Threshold image={hero.image} labelledBy="hero-title">
      <h1 id="hero-title" className="display text-hero">
        {hero.headline}
      </h1>
      <p className={`text-lead ${thresholdStyles.lead}`}>{hero.lead}</p>
      <Link href={consultation.href} className="button button-light" data-page-consult>
        {consultation.label}
      </Link>
    </Threshold>
  );
}
