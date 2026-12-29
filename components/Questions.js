import { faqs } from "@/content/faqs";
import { known } from "@/content/site";
import JsonLd from "./JsonLd";
import styles from "./Questions.module.css";

export default function Questions({ items = faqs, heading = "Asked at almost every first meeting" }) {
  const answered = items.filter(({ a }) => known(a));
  return (
    <section id="questions" className={`wrap -scroll-mt-7 lg:-scroll-mt-5 ${styles.section}`} aria-labelledby="questions-title">
      <h2 id="questions-title" className={`display text-section ${styles.title}`}>{heading}</h2>
      <div className={styles.list}>
        {answered.map(({ q, a }, i) => (
          <details key={q} open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: answered.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }}
      />
    </section>
  );
}
