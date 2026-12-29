"use client";

import { useEffect, useRef, useState } from "react";

// Moves something on every `delay` milliseconds, but only while it is on screen, not under the pointer or
// keyboard focus, and not behind the pop-up form. Never starts by itself for people who ask for less motion.
export function useAutoplay(next, delay) {
  const ref = useRef(null);
  const step = useRef(next);
  const [playing, setPlaying] = useState(false);

  useEffect(() => { step.current = next; });
  useEffect(() => { setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  useEffect(() => {
    if (!playing) return;
    let seen = false;
    const observer = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }, { threshold: 0.4 });
    observer.observe(ref.current);
    const timer = setInterval(() => {
      const busy = document.hidden || document.querySelector("dialog[open]") || ref.current.matches(":hover, :has(:focus-visible)");
      if (seen && !busy) step.current();
    }, delay);
    return () => { observer.disconnect(); clearInterval(timer); };
  }, [playing, delay]);

  return { ref, playing, stop: () => setPlaying(false), toggle: () => setPlaying((p) => !p) };
}
