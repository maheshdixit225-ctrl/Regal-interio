"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./MobileMenu.module.css";

export default function MobileMenu({ links, consultation, contacts }) {
  const dialog = useRef(null);
  const close = () => dialog.current?.close();

  // Close if the window grows into the desktop layout
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 75rem)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <div className={styles.wrap}>
      <button type="button" className={styles.toggle} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        Menu
      </button>

      <dialog ref={dialog} className={styles.panel} aria-label="Menu">
        <div className={styles.inner}>
          <div className={styles.top}>
            <Image src="/brand/logo-on-oxblood.png" alt="Regal Interio" width={1520} height={308} sizes="196px" className={styles.logo} />
            <button type="button" className={styles.toggle} onClick={close}>
              Close
            </button>
          </div>

          <nav aria-label="Menu" className={styles.links}>
            {links.map(({ href, label }) => (
              <Link key={href} href={href} onClick={close} className="display">
                {label}
              </Link>
            ))}
          </nav>

          <div className={styles.foot}>
            <Link href={consultation.href} onClick={close} className="button button-light">
              {consultation.label}
            </Link>
            {contacts.length > 0 && (
              <p className={styles.contact}>
                {contacts.map(({ kind, short, href }) => (
                  <a key={kind} href={href}>{short}</a>
                ))}
              </p>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
