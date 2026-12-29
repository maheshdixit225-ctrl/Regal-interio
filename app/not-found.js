import Link from "next/link";
import Threshold, { thresholdStyles } from "@/components/Threshold";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Threshold labelledBy="lost-title">
      <h1 id="lost-title" className="display text-hero">This door stays shut.</h1>
      <p className={`text-lead ${thresholdStyles.lead}`}>There is no page at this address. It may have moved, or the link may be wrong.</p>
      <Link href="/" className="button button-light">Back to the entrance</Link>
    </Threshold>
  );
}
