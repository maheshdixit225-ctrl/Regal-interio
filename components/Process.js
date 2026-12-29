"use client";

import { useEffect, useRef, useState } from "react";
import { processIntro, steps } from "@/content/process";
import ProcessDrawing from "./ProcessDrawing";
import styles from "./Process.module.css";

export default function Process() {
  // Without JavaScript the drawing simply shows the finished wardrobe
  const [step, setStep] = useState(steps.length - 1);
  const list = useRef(null);

  useEffect(() => {
    const items = [...list.current.children];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setStep(items.indexOf(e.target))),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    // Before the section is reached the drawing should be at its beginning
    if (list.current.getBoundingClientRect().top > window.innerHeight / 2) setStep(0);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" className={`wrap -scroll-mt-7 lg:-scroll-mt-5 ${styles.section}`} aria-labelledby="process-title">
      <div className={styles.title}>
        <h2 id="process-title" className="display text-section">{processIntro.heading}</h2>
        <p className="text-lead mt-4">{processIntro.lead}</p>
      </div>
      <div className={styles.sticky}>
        <ProcessDrawing step={step} sizes="40vw" />
      </div>
      <ol ref={list} className={styles.steps}>
        {steps.map((s, i) => (
          <li key={s.title} data-current={i === step || undefined}>
            <div className={styles.own}>
              <ProcessDrawing step={i} sizes="70vw" />
            </div>
            <h3 className="display text-sub">
              <span className={styles.number}>{i + 1}</span> {s.title}
            </h3>
            <p>{s.text}</p>
            <dl className={styles.pair}>
              <div><dt>You decide</dt><dd>{s.decide}</dd></div>
              <div><dt>You receive</dt><dd>{s.receive}</dd></div>
            </dl>
          </li>
        ))}
      </ol>
    </section>
  );
}
