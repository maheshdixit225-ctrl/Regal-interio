"use client";

import Image from "next/image";
import { useState } from "react";
import { materials, materialsIntro } from "@/content/materials";
import styles from "./MaterialsTable.module.css";

export default function MaterialsTable() {
  const [[active, previous], setShown] = useState([materials[0].id, null]);
  const choose = (id) => id !== active && setShown([id, active]);
  const material = materials.find((m) => m.id === active);

  return (
    <section id="materials" className={`wrap -scroll-mt-7 lg:-scroll-mt-5 ${styles.section}`} aria-labelledby="materials-title">
      <div className={styles.intro}>
        <h2 id="materials-title" className="display text-section">{materialsIntro.heading}</h2>
        <p className="text-lead">{materialsIntro.lead}</p>
      </div>

      <div className={styles.table} role="group" aria-label="Material samples">
        {materials.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={m.id === active}
            aria-controls="material-detail"
            onClick={() => choose(m.id)}
            className={`${styles.sample} ${styles[m.id]}`}
          >
            <span className={styles.texture}>
              <Image src={m.swatch.src} alt="" fill sizes="(min-width: 64rem) 22vw, 48vw" />
            </span>
            <span className={styles.name}>{m.name}</span>
          </button>
        ))}
      </div>

      <div id="material-detail" className={styles.detail}>
        <div className={styles.photos}>
          {materials.map((m) => (
            <Image
              key={m.id}
              src={m.photo.src}
              alt={m.id === active ? m.photo.alt : ""}
              aria-hidden={m.id === active ? undefined : true}
              fill
              sizes="(min-width: 64rem) 55vw, 100vw"
              data-state={m.id === active ? "active" : m.id === previous ? "previous" : undefined}
              className={styles.photo}
            />
          ))}
        </div>
        <div className={styles.facts} aria-live="polite">
          <h3 className="display text-sub">{material.name}</h3>
          <dl>
            <div><dt>Works best</dt><dd>{material.best}</dd></div>
            <div><dt>Care</dt><dd>{material.care}</dd></div>
          </dl>
          <p className={styles.note}>Design concept</p>
        </div>
      </div>
    </section>
  );
}
