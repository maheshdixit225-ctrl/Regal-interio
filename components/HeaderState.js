"use client";

import { useEffect } from "react";

// Marks <html> as compact once the contact strip has scrolled away. The styles do the rest.
export default function HeaderState() {
  useEffect(() => {
    const root = document.documentElement;
    const strip = document.querySelector("[data-contact-bar]");
    const onScroll = () => root.toggleAttribute("data-compact", window.scrollY > (strip?.offsetHeight ?? 0) + 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
