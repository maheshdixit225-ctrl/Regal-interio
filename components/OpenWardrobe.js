"use client";

import { useState } from "react";
import { wardrobes } from "@/content/wardrobes";
import { Leaf } from "./WardrobeLeaf";
import styles from "./OpenWardrobe.module.css";

const range = (n) => Array.from({ length: n }, (_, i) => i);

// The inside, drawn as an elevation: 3 bays under one loft. Areas are [x, y, width, height].
const AREAS = {
  luggage: [20, 20, 1160, 150],
  hanging: [20, 186, 378, 594],
  shoes: [20, 796, 378, 184],
  sarees: [414, 186, 372, 378],
  jewellery: [414, 580, 372, 72],
  drawers: [414, 668, 372, 312],
};

function Suitcase({ x, w, h, tone }) {
  return (
    <g>
      <path d={`M${x + w / 2 - 28} ${166 - h}v-12h56v12`} fill="none" className={styles.outline} />
      <rect x={x} y={166 - h} width={w} height={h} className={tone} />
      <path d={`M${x + 24} ${166 - h}v${h}M${x + w - 24} ${166 - h}v${h}`} className={styles.outline} />
    </g>
  );
}

const Garment = ({ x, y, w, h, tone, flare = 0 }) => (
  <g>
    <path d={`M${x + w / 2} ${y - 22}v14`} fill="none" className={styles.outline} />
    <path d={`M${x + w / 2 - 12} ${y - 8}h24l${w / 2 - 12} 22l${flare} ${h}h${-w - flare * 2}l${flare} ${-h}z`} className={tone} />
  </g>
);

const CONTENTS = {
  luggage: (
    <>
      <Suitcase x={60} w={230} h={112} tone={styles.oxblood} />
      <Suitcase x={320} w={170} h={90} tone={styles.gold} />
      {range(3).map((i) => <rect key={i} x={560} y={130 - i * 34} width={250} height={32} rx={14} className={i % 2 ? styles.cream : styles.plaster} />)}
      <Suitcase x={880} w={250} h={104} tone={styles.plaster} />
    </>
  ),
  hanging: (
    <>
      <path d="M20 222H398" className={styles.rail} />
      <Garment x={48} y={246} w={62} h={500} tone={styles.oxblood} flare={10} />
      <Garment x={126} y={246} w={54} h={430} tone={styles.cream} />
      <Garment x={196} y={246} w={54} h={470} tone={styles.gold} flare={6} />
      <Garment x={266} y={246} w={52} h={410} tone={styles.plaster} />
      <Garment x={334} y={246} w={44} h={440} tone={styles.oxblood} />
    </>
  ),
  shoes: (
    <>
      {[0, 1].map((row) => (
        <g key={row}>
          <path d={`M20 ${878 + row * 88}H398`} className={styles.outline} />
          {range(4).map((i) => (
            <path key={i} d={`M${42 + i * 90} ${874 + row * 88}v-36h22c4 16 20 20 40 22v14z`} className={(i + row) % 3 === 0 ? styles.oxblood : (i + row) % 2 ? styles.plaster : styles.gold} />
          ))}
        </g>
      ))}
    </>
  ),
  sarees: (
    <>
      {range(4).map((row) => (
        <g key={row}>
          <path d={`M414 ${278 + row * 95}H786`} className={styles.outline} />
          {range(2).map((col) => range(4).map((k) => (
            <rect key={`${col}${k}`} x={432 + col * 176} y={260 + row * 95 - k * 15} width={160} height={14} rx={3}
              className={[styles.oxblood, styles.gold, styles.cream, styles.plaster][(row + col * 2 + k) % 4]} />
          )))}
        </g>
      ))}
    </>
  ),
  jewellery: (
    <>
      <rect x={414} y={580} width={372} height={72} className={styles.oxblood} />
      {range(5).map((i) => <path key={i} d={`M${476 + i * 62} 580v72`} className={styles.outline} />)}
      {range(6).map((i) => <circle key={i} cx={445 + i * 62} cy={616} r={i % 2 ? 11 : 18} fill="none" className={styles.jewel} />)}
    </>
  ),
  drawers: (
    <>
      {[[668, 76], [752, 100], [860, 120]].map(([y, h]) => (
        <g key={y}>
          <rect x={414} y={y} width={372} height={h} className={styles.front} />
          <path d={`M540 ${y + 22}h120`} className={styles.rail} />
        </g>
      ))}
    </>
  ),
};

export default function OpenWardrobe() {
  const { heading, lead, sections } = wardrobes;
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState(sections[0].id);
  const section = sections.find((s) => s.id === active);
  const choose = (id) => { setActive(id); setOpen(true); };

  return (
    <section className={`wrap ${styles.section}`} aria-labelledby="page-title">
      <div className={styles.head}>
        <h1 id="page-title" className={`display ${styles.title}`}>{heading}</h1>
        <p className="text-lead">{lead}</p>
      </div>

      <div className={styles.side}>
        <div className={styles.choices} role="group" aria-label="Parts of the wardrobe">
          {sections.map(({ id, name }) => (
            <button key={id} type="button" aria-pressed={id === active} onClick={() => choose(id)}>{name}</button>
          ))}
        </div>
        <div className={styles.text} aria-live="polite">
          <h2 className="display text-sub">{section.name}</h2>
          <p>{section.text}</p>
        </div>
      </div>

      <div className={styles.stage} data-open={open}>
        <div className={styles.carcass}>
          <svg viewBox="0 0 1200 1000" aria-hidden="true">
            <rect width="1200" height="1000" className={styles.back} />
            {Object.entries(CONTENTS).map(([id, content]) => (
              <g key={id} onClick={() => choose(id)} className={styles.part} data-active={id === active}>
                <rect x={AREAS[id][0]} y={AREAS[id][1]} width={AREAS[id][2]} height={AREAS[id][3]} fill="transparent" />
                {content}
              </g>
            ))}
            {/* Third bay: short hanging above more drawers, drawn as context */}
            <g className={styles.context}>
              <path d="M802 222H1180" className={styles.rail} />
              {range(6).map((i) => <Garment key={i} x={826 + i * 58} y={246} w={48} h={250 + (i % 3) * 26} tone={[styles.cream, styles.oxblood, styles.plaster][i % 3]} />)}
              {range(3).map((i) => <rect key={i} x={802} y={612 + i * 124} width={378} height={118} className={styles.front} />)}
              {range(3).map((i) => <path key={i} d={`M930 ${640 + i * 124}h120`} className={styles.rail} />)}
            </g>
            <path d="M10 10H1190V990H10zM10 178H1190M406 178V990M794 178V990M10 788H406M406 572H794M406 660H794" className={styles.frame} />
            <rect x={AREAS[active][0]} y={AREAS[active][1]} width={AREAS[active][2]} height={AREAS[active][3]} className={styles.marker} />
          </svg>
        </div>
        <div className={styles.leaves} aria-hidden="true">
          <Leaf side="left" />
          <Leaf side="right" />
        </div>
      </div>
      <button type="button" className={`text-link ${styles.toggle}`} onClick={() => setOpen(!open)}>
        {open ? "Close the doors" : "Open the doors"}
      </button>
    </section>
  );
}
