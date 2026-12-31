"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { slogan } from "@/content/home";
import { images } from "@/content/images";
import { contactLinks } from "@/content/site";
import styles from "./Enquire.module.css";

const EnquiryForm = dynamic(() => import("./EnquiryForm"));
const whatsapp = contactLinks.find(({ kind }) => kind === "whatsapp");

// The "Enquire now" tab, the WhatsApp button and the pop-up form. This sits in the layout, which stays
// mounted between pages, so the pop-up opens once when the site is loaded or reloaded and not on each page.
export default function Enquire() {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    if (!dialog.current.open) dialog.current.showModal();
  };

  useEffect(() => {
    // After the front door has finished opening
    const timer = setTimeout(() => {
      let enquired = false;
      try { enquired = sessionStorage.getItem("enquired") === "1"; } catch {}
      // On wide screens the home page has the form in its banner, and nothing should cover the pictures
      const inBanner = document.querySelector("[data-banner-form]")?.offsetWidth > 0;
      const busy = inBanner || document.querySelector("dialog[open]") || document.activeElement?.closest("form");
      if (!enquired && !busy && !["/contact", "/privacy"].includes(window.location.pathname)) show();
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <a href="/contact" className={styles.tab} onClick={(event) => { event.preventDefault(); show(); }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5h18v13H3zM3 6l9 7 9-7" /></svg>
        <span>Enquire now</span>
      </a>
      {whatsapp && (
        <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className={styles.whatsapp} aria-label="Message us on WhatsApp (opens in a new tab)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
        </a>
      )}

      <dialog ref={dialog} className={styles.dialog} aria-labelledby="enquire-title" onClose={() => setOpen(false)}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}>
        {open && (
          <div className={styles.inner}>
            <div className={styles.picture}><Image src={images.wardrobeGlass.src} alt="" fill sizes="300px" /></div>
            <div className={styles.body}>
              <button type="button" className={styles.close} aria-label="Close the form" onClick={() => dialog.current.close()}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
              </button>
              <h2 id="enquire-title" className="display text-sub text-oxblood">{slogan}</h2>
              <p className={styles.lead}>Leave your number and we will call you to arrange a consultation.</p>
              <EnquiryForm direct={false} compact />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
