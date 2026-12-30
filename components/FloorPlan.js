"use client";

import Link from "next/link";
import { useState } from "react";
import { roomLink, rooms } from "@/content/rooms";
import { plan } from "@/content/whole-home";
import Photo from "./Photo";
import styles from "./FloorPlan.module.css";

const share = (value, of) => `${(value / of) * 100}%`;

// An apartment at 1200 x 800. The buttons lie under the drawing, so the lines stay sharp over a chosen room.
function Drawing() {
  return (
    <svg viewBox="-8 -8 1216 816" aria-hidden="true" className={styles.drawing}>
      <g className={styles.furniture}>
        {/* Kitchen: counters, hob and sink. Dining table and chairs. */}
        <path d="M0 60H290M60 60V280M95 12h50v36h-50zM12 150h36v60h-36z" />
        <circle cx="205" cy="30" r="11" /><circle cx="240" cy="30" r="11" />
        <path d="M365 110h150v80h-150zM385 88h32v18h-32zM424 88h32v18h-32zM463 88h32v18h-32zM385 194h32v18h-32zM424 194h32v18h-32zM463 194h32v18h-32z" />
        {/* Children: two beds and a table. Bath. Wardrobes. */}
        <path d="M600 120h75v140h-75zM690 120h75v140h-75zM600 150h75M690 150h75M800 90h50v110h-50z" />
        <path d="M876 200h108v64h-108zM886 210h88v44h-88zM876 100h40v50h-40z" /><circle cx="964" cy="122" r="16" />
        <path d="M1012 100h40v168h-40zM1148 12h40v256h-40zM1012 156h40M1012 212h40M1148 76h40M1148 140h40M1148 204h40" />
        {/* Foyer cabinet. Living room sofas, table and TV unit. */}
        <path d="M12 480h110v28h-110zM210 470h70v220h-70zM210 700h70v70h-70zM290 705h170v65h-170zM330 540h90v90h-90zM540 460h28v230h-28z" />
        {/* Pooja platform. Study table and shelves. Bed with side tables. */}
        <path d="M40 700h100v80h-100zM60 716h60v48h-60zM700 480h115v60h-115zM740 552h40v36h-40zM596 760h220v28h-220zM670 760v28M744 760v28" />
        <path d="M925 560h180v210h-180zM925 730h180M940 738h70v24h-70zM1020 738h70v24h-70zM875 730h40v40h-40zM1115 730h40v40h-40z" />
      </g>
      <path className={styles.walls} d="M0 0H1200V800H0zM290 0V90M290 180V280M580 0V280M860 0V280M1000 0V280M0 280H90M160 280H370M500 280H620M700 280H890M960 280H1040M1130 280H1200M180 280V340M180 430V560M180 650V800M0 520H180M580 280V300M580 370V800M580 370H650M730 370H880M960 370H1200M830 370V800" />
      <path className={styles.opening} d="M0 340V450" />
      <path className={styles.swing} d="M0 340H110A110 110 0 0 1 0 450M650 370V450A80 80 0 0 0 730 370M880 370V450A80 80 0 0 0 960 370M620 280V200A80 80 0 0 1 700 280M890 280V210A70 70 0 0 1 960 280" />
    </svg>
  );
}

export default function FloorPlan() {
  const [active, setActive] = useState("living-room");
  const button = (room, className, style) => (
    <button key={room.slug} type="button" aria-pressed={room.slug === active} aria-controls="room-detail" onClick={() => setActive(room.slug)}
      className={`${className} ${room.main ? styles.main : ""}`} style={style}>
      {room.short}
    </button>
  );

  return (
    <section className={`wrap ${styles.section}`} aria-labelledby="plan-title">
      <div className={styles.intro}>
        <h2 id="plan-title" className="display text-section">{plan.heading}</h2>
        <p className="text-lead mt-4">{plan.lead}</p>
      </div>

      <div className={styles.plan}>
        <div className={styles.sheet} role="group" aria-label="Rooms on the plan" data-plan>
          {rooms.map((room) => {
            const [x, y, w, h] = room.plan;
            return button(room, styles.room, { left: share(x, 1200), top: share(y, 800), width: share(w, 1200), height: share(h, 800), paddingTop: share(room.label ?? 36, 1200) });
          })}
          <Drawing />
        </div>
        <div className={styles.list} role="group" aria-label="Rooms">{rooms.map((room) => button(room, styles.item))}</div>
      </div>

      <div id="room-detail" className={styles.detail} aria-live="polite">
        {rooms.map((room) => (
          <div key={room.slug} hidden={room.slug !== active} className={styles.one}>
            <Photo image={room.image} ratio="4 / 3" position={room.position} sizes="(min-width: 64rem) 36vw, 100vw" />
            <h3 className="display text-sub mt-5">{room.name}</h3>
            <p className="mt-1">{room.sentence}</p>
            <ul>{room.points.slice(0, 2).map(([term, text]) => <li key={term}><strong>{term}.</strong> {text}</li>)}</ul>
            <Link href={roomLink(room)} className="text-link mt-3">{room.main ? `See ${room.name === "Kitchen" ? "kitchens" : "wardrobes"}` : `More on ${room.name.toLowerCase()}`}</Link>
          </div>
        ))}
      </div>
    </section>
  );
}
