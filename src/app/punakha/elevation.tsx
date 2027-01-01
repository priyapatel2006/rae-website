"use client";

import { useEffect, useRef, useState } from "react";

const ELEVATION = 1200;

const format = (metres: number) =>
  metres < 1000
    ? String(metres).padStart(4, "0")
    : metres.toLocaleString("en-US");

/** Counts up from 0000 as the heading scrolls into view. */
export function Elevation() {
  const ref = useRef<HTMLSpanElement>(null);
  const [metres, setMetres] = useState(0);

  useEffect(() => {
    const update = () => {
      if (!ref.current) return;
      const top = ref.current.getBoundingClientRect().top + window.scrollY;
      const start = Math.max(0, top - window.innerHeight);
      const end = Math.max(start + 1, top - window.innerHeight * 0.35);
      const progress = (window.scrollY - start) / (end - start);
      setMetres(Math.round(ELEVATION * Math.min(1, Math.max(0, progress))));
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <span ref={ref}>
      <span className="sr-only">{format(ELEVATION)}M</span>
      {/* The hidden final value holds the width so the heading stays still. */}
      <span aria-hidden className="inline-grid text-left">
        <span className="invisible col-start-1 row-start-1">
          {format(ELEVATION)}M
        </span>
        <span data-elevation className="col-start-1 row-start-1">
          {format(metres)}M
        </span>
      </span>
    </span>
  );
}
