import Image from "next/image";
import styles from "./Threshold.module.css";

// The door opens on every load and reload. Once it has opened it stays open while the
// visitor moves between pages, so returning to the home page does not repeat it.
const stayOpen = `setTimeout(function(){document.documentElement.dataset.door="open"},3000)`;

export function Leaf({ side }) {
  return (
    <div className={`${styles.leaf} ${styles[side]}`}>
      <span className={styles.panel} />
      <span className={styles.panel} />
      <span className={styles.panel} />
      {side === "right" && <span className={styles.handle} />}
    </div>
  );
}

// The wall, the floor and the doorway. Open with a picture behind it, or closed without one.
export default function Threshold({ image, labelledBy, children }) {
  return (
    <section className={`${styles.hero} ${image ? "" : styles.closed}`} aria-labelledby={labelledBy}>
      {image && <script dangerouslySetInnerHTML={{ __html: stayOpen }} />}

      <div className={styles.copy}>{children}</div>
      <div className={styles.floor} aria-hidden="true" />

      <div className={styles.doorway}>
        <div className={styles.light} aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="72.2" y1="0" x2="0" y2="100" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className={styles.frame} aria-hidden="true" />
        <div className={styles.opening}>
          {image && (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 64rem) 380px, (min-width: 48rem) 320px, 200px"
              className={styles.photo}
            />
          )}
          <div className={styles.leaves} aria-hidden="true">
            <Leaf side="left" />
            <Leaf side="right" />
          </div>
        </div>
      </div>

      {image?.concept && <p className={styles.note}>Design concept</p>}
    </section>
  );
}

export { styles as thresholdStyles };
