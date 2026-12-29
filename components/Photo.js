import Image from "next/image";
import styles from "./Photo.module.css";

// A photograph in a square-cornered frame. `ratio` is a CSS aspect-ratio; "door" is 1 : 2.1.
export default function Photo({ image, ratio, sizes, className = "", note = true, position, ...props }) {
  const aspect = ratio === "door" ? "1 / 2.1" : (ratio ?? `${image.width} / ${image.height}`);
  return (
    <figure className={className}>
      <div className={styles.frame} style={{ aspectRatio: aspect }}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} className={styles.image} style={{ objectPosition: position }} {...props} />
      </div>
      {note && image.concept && <figcaption className={styles.note}>Design concept</figcaption>}
    </figure>
  );
}
