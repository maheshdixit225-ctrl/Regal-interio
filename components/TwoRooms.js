import Link from "next/link";
import { services } from "@/content/services";
import Photo from "./Photo";
import styles from "./TwoRooms.module.css";

export default function TwoRooms() {
  return (
    <section className={`wrap ${styles.section}`} aria-labelledby="rooms-title">
      <div className={styles.rooms}>
        <h2 id="rooms-title" className={`display text-section ${styles.title}`}>
          Start with the room you use most
        </h2>
        {services.map((service, i) => (
          <article key={service.slug} className={`${styles.room} ${i % 2 ? styles.narrow : styles.wide}`}>
            <Photo
              image={service.image}
              ratio="auto"
              note={false}
              sizes={i % 2 ? "(min-width: 64rem) 36vw, 68vw" : "(min-width: 64rem) 62vw, 100vw"}
              className={styles.photo}
            />
            <div className={styles.text}>
              <h3 className="display text-sub">{service.name}</h3>
              <p>{service.sentence}</p>
              <Link href={`/${service.slug}`} className={`text-link ${styles.link}`}>{service.link}</Link>
              {service.image.concept && <p className={styles.note}>Design concept</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
