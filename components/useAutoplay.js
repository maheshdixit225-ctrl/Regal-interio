"use client";

import { useEffect, useRef, useState } from "react";

// Moves something on every `delay` milliseconds, but only while it is on screen, not under keyboard
// focus or the pointer, and not behind the pop-up form. `steady` things, such as the front banner and the picture rows,
// carry on under the pointer and behind the form. Never starts by itself for people who ask for less motion.
export function useAutoplay(next, delay, { steady = false } = {}) {
  const ref = useRef(null);
  const step = useRef(next);
  const [playing, setPlaying] = useState(false);
  const [round, setRound] = useState(0); // a new round gives the full delay again

  useEffect(() => { step.current = next; });
  useEffect(() => { setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  useEffect(() => {
    if (!playing) return;
    let seen = false;
    const observer = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }, { threshold: 0.4 });
    observer.observe(ref.current);
    const timer = setInterval(() => {
      const busy = document.hidden || ref.current.matches(":has(:focus-visible)") || (!steady && (document.querySelector("dialog[open]") || ref.current.matches(":hover")));
      if (seen && !busy) step.current();
    }, delay);
    return () => { observer.disconnect(); clearInterval(timer); };
  }, [playing, delay, steady, round]);

  return { ref, playing, stop: () => setPlaying(false), restart: () => setRound((n) => n + 1), toggle: () => setPlaying((p) => !p) };
}
