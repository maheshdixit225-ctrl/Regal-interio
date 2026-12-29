import Image from "next/image";
import { images } from "@/content/images";
import styles from "./ProcessDrawing.module.css";

// Drawn over the finished photograph (2804 x 4200 px), so the lines become that wardrobe.
const shelves = [780, 1222];
const lights = [478, 885, 1292];
const hinges = [[1000, 540], [1000, 2400], [1000, 3370], [2700, 520], [2700, 2400], [2700, 3400]];
const hangers = [1400, 1690, 1990, 2310];

function Dim({ x1, y1, x2, y2, label, at }) {
  const vertical = x1 === x2;
  const tick = (x, y) => (vertical ? `M${x - 35} ${y}h70` : `M${x} ${y - 35}v70`);
  return (
    <g>
      <path d={`M${x1} ${y1}L${x2} ${y2}${tick(x1, y1)}${tick(x2, y2)}`} />
      <text x={at[0]} y={at[1]} className={styles.label}>
        {label.map((line, i) => <tspan key={line} x={at[0]} dy={i ? "1.1em" : 0}>{line}</tspan>)}
      </text>
    </g>
  );
}

// step: 0 measure, 1 design, 2 materials, 3 making, 4 installed
export default function ProcessDrawing({ step, sizes }) {
  return (
    <div className={styles.stage} data-step={step} aria-hidden="true">
      <div className={styles.veneer}>
        <Image src={images.swatchWalnut.src} alt="" fill sizes={sizes} />
      </div>
      <svg viewBox="0 0 2804 4200" className={styles.drawing}>
        <g className={styles.made}>
          <path d="M985 380H2740V780H985zM985 812H2740V1222H985zM985 1254H2740V1420H985z" className={styles.shade} />
          <path d="M985 1254L1110 1600V3200L985 3510zM2740 1254L2490 1600V3200L2740 3510z" className={styles.shade} />
          {lights.map((y) => <path key={y} d={`M1000 ${y}H2690`} className={styles.light} />)}
          {hinges.map(([x, y]) => <rect key={`${x}-${y}`} x={x - 22} y={y - 55} width="44" height="110" className={styles.hinge} />)}
        </g>
        <g className={styles.lines}>
          <path d="M0 350L2804 300M130 4180V385M930 4180V380M985 4180V375M2740 4180V340M130 385L2740 340" />
        </g>
        <g className={`${styles.lines} ${styles.design}`}>
          {shelves.map((y) => <path key={y} d={`M985 ${y + 10}L2740 ${y - 6}M985 ${y + 42}L2740 ${y + 26}M130 ${y + 34}H930`} />)}
          <path d="M1040 1408H2590M1040 1452H2590M150 1430H930M1110 1600V3200H2490V1600M1110 3200L985 3510H2740L2490 3200M985 3910H2740M130 3510H930" />
          {hangers.map((x) => <path key={x} d={`M${x} 1430v80m-130 230l130-230l130 230z`} />)}
          <path d="M1770 3530v40M1900 3530v40M730 4180V200L960 380" />
        </g>
        <g className={`${styles.lines} ${styles.dims}`}>
          <Dim x1={985} y1={180} x2={2740} y2={180} label={["3 ft (900 mm)"]} at={[1310, 130]} />
        </g>
        <g className={`${styles.lines} ${styles.dims} ${styles.design}`}>
          <Dim x1={1230} y1={1830} x2={1230} y2={3190} label={["Hanging", "3 ft (900 mm)"]} at={[1330, 2460]} />
          <Dim x1={1230} y1={3520} x2={1230} y2={3900} label={["8 in (200 mm)"]} at={[1330, 3760]} />
        </g>
      </svg>
      <div className={styles.photo}>
        <Image src={images.wardrobeFull.src} alt="" fill sizes={sizes} />
      </div>
    </div>
  );
}
