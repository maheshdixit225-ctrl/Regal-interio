import styles from "./OpenWardrobe.module.css";

// One tall shutter of two panelled doors, with a plain inner face seen when it stands open
export function Leaf({ side }) {
  return (
    <div className={`${styles.leaf} ${styles[side]}`}>
      <div className={styles.face}>
        <span /><span /><span /><span />
        <i />
      </div>
      <div className={styles.inner} />
    </div>
  );
}
