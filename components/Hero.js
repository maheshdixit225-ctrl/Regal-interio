"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { hero, slogan } from "@/content/home";
import { consultation } from "@/content/site";
import EnquiryForm from "./EnquiryForm";
import styles from "./Hero.module.css";
import { Leaf } from "./Threshold";
import { useAutoplay } from "./useAutoplay";

// The front door opens on every load and reload. Afterwards it stays open while the visitor moves between pages.
const stayOpen = `setTimeout(function(){document.documentElement.dataset.door="open"},3000)`;
const { slides } = hero;

// The door swings open on a full-width picture, which then changes from room to room
export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [all, setAll] = useState(false); // the other pictures wait until the first one has had the network to itself
  const auto = useAutoplay(() => {
    const next = (current + 1) % slides.length;
    const picture = auto.ref.current.querySelectorAll("img")[next];
    if (picture?.complete && picture.naturalWidth) setCurrent(next); // on a slow connection, wait for the picture
  }, 3000, { steady: true });
  const go = (n) => {
    setAll(true);
    auto.restart(); // the chosen picture gets its full time, then the banner carries on
    setCurrent((n + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setTimeout(() => setAll(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={auto.ref} className={styles.hero} aria-labelledby="hero-title">
      <script dangerouslySetInnerHTML={{ __html: stayOpen }} />
      <div className={styles.pictures}>
        {slides.map(({ name, image, position }, i) => (i === 0 || all) && (
          <Image key={name} src={image.src} alt={i === current ? image.alt : ""} aria-hidden={i === current ? undefined : true} fill sizes="100vw" quality={85}
            preload={i === 0} loading={i ? "eager" : undefined} data-current={i === current || undefined} className={styles.picture} style={{ objectPosition: position }} />
        ))}
        <div className={styles.doors} aria-hidden="true">
          <Leaf side="left" />
          <Leaf side="right" />
        </div>
      </div>

      <div className={styles.panel}>
        <h1 id="hero-title" className="display text-[clamp(2.375rem,3.2vw,3rem)] leading-none">{hero.headline}</h1>
        <div className={styles.captions}>
          {slides.map(({ name, text, href, link }, i) => (
            <p key={name} data-current={i === current || undefined}>
              {text} <Link href={href}>{link}</Link>
            </p>
          ))}
        </div>
        <Link href={consultation.href} className={`button ${styles.book}`}>{consultation.label}</Link>
        <div className={styles.controls} role="group" aria-label="Pictures">
          {slides.map(({ name }, i) => (
            <button key={name} type="button" aria-pressed={i === current} onClick={() => go(i)}>{name}</button>
          ))}
          <button type="button" className={styles.pause} onClick={auto.toggle} aria-label={auto.playing ? "Pause the pictures" : "Play the pictures"}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={auto.playing ? "M8 5v14M16 5v14" : "M8 5l11 7-11 7z"} /></svg>
          </button>
        </div>
      </div>

      {/* Wide screens only: on a phone the pop-up brings the same form */}
      <div className={styles.enquiry} data-banner-form>
        <h2 className="display text-sub text-oxblood">{slogan}</h2>
        <EnquiryForm direct={false} compact />
      </div>
    </section>
  );
}
