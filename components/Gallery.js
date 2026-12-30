"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./Gallery.module.css";
import { useAutoplay } from "./useAutoplay";

// A heading and a row of large pictures that moves along by itself, by swipe or by the arrows
export default function Gallery({ id, heading, lead, items, link, ground = "", as: Heading = "h2" }) {
  const move = (way) => {
    const row = auto.ref.current.querySelector("ul");
    const one = row.children[1].offsetLeft - row.children[0].offsetLeft;
    const end = row.scrollWidth - row.clientWidth;
    const left = way > 0 && row.scrollLeft > end - 8 ? 0 : way < 0 && row.scrollLeft < 8 ? end : row.scrollLeft + way * one;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({ left, behavior: calm ? "auto" : "smooth" });
  };
  const auto = useAutoplay(() => move(1), 3500, { steady: true });
  const press = (way) => { auto.restart(); move(way); };

  return (
    <section ref={auto.ref} className={`${styles.section} ${ground}`} aria-labelledby={id}>
      <div className={styles.top}>
        <div>
          <Heading id={id} className="display text-section">{heading}</Heading>
          <p className="text-lead mt-3">{lead}</p>
        </div>
        <div className={styles.controls}>
          <button type="button" onClick={auto.toggle} aria-label={auto.playing ? `Pause: ${heading}` : `Play: ${heading}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={auto.playing ? "M9 6v12M15 6v12" : "M9 6l9 6-9 6z"} /></svg>
          </button>
          <button type="button" onClick={() => press(-1)} aria-label={`Previous: ${heading}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button type="button" onClick={() => press(1)} aria-label={`Next: ${heading}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
      </div>
      <ul className={styles.row} tabIndex={0} aria-label={heading} onPointerDown={auto.restart}>
        {items.map(({ name, text, note, image, position }) => (
          <li key={name}>
            <div className={styles.picture}>
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 90rem) 420px, (min-width: 64rem) 31vw, (min-width: 40rem) 46vw, 82vw" style={{ objectPosition: position }} />
            </div>
            <h3 className="display text-sub">{name}</h3>
            <p>{text}</p>
            {note && <p className={styles.note}>{note}</p>}
          </li>
        ))}
      </ul>
      {link && <div className={styles.foot}><Link href={link.href} className="text-link">{link.label}</Link></div>}
    </section>
  );
}
