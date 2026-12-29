import Link from "next/link";
import { services } from "@/content/services";
import { specialities } from "@/content/whole-home";
import Photo from "./Photo";
import styles from "./TwoRooms.module.css";

export default function TwoRooms() {
  return (
    <section className={`wrap ${styles.section}`} aria-labelledby="rooms-title">
      <div className={styles.rooms}>
        <div className={styles.title}>
          <h2 id="rooms-title" className="display text-section">{specialities.heading}</h2>
          <p className="text-lead mt-4">{specialities.lead}</p>
        </div>
        {services.map((service, i) => (
          <article key={service.slug} className={`${styles.room} ${i % 2 ? styles.narrow : styles.wide}`}>
            <Photo image={service.image} ratio="auto" sizes={i % 2 ? "(min-width: 64rem) 36vw, 68vw" : "(min-width: 64rem) 62vw, 100vw"} className={styles.photo} />
            <div className={styles.text}>
              <h3 className="display text-sub">{service.name}</h3>
              <p>{service.sentence}</p>
              <dl className={styles.details}>
                {specialities[service.slug]?.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}
              </dl>
              <Link href={`/${service.slug}`} className={`text-link ${styles.link}`}>{service.link}</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
