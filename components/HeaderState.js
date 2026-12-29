"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Marks <html> as compact once scrolled. The header's consultation link becomes the solid
// button only while no other consultation button is on screen.
export default function HeaderState() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    // The contact bar scrolls away first; the header sticks after that
    const bar = document.querySelector("[data-contact-bar]");
    const onScroll = () => root.toggleAttribute("data-compact", window.scrollY > 24 + (bar?.offsetHeight ?? 0));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) visible[isIntersecting ? "add" : "delete"](target);
      root.toggleAttribute("data-header-button", visible.size === 0);
    });
    const buttons = document.querySelectorAll("[data-page-consult]");
    root.toggleAttribute("data-header-button", buttons.length === 0);
    buttons.forEach((button) => observer.observe(button));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
