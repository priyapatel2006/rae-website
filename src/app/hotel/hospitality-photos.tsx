"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const PHOTOS = [
  {
    src: "/images/punakha/people-meal.jpg",
    alt: "Families in gho and kira sharing a meal on the floor",
  },
  {
    src: "/images/hotel/hospitality-roasting.jpg",
    alt: "Person roasting rice over a wood fire",
  },
  {
    src: "/images/punakha/people-market.jpg",
    alt: "Two people beside baskets of grain and chillies",
  },
  {
    src: "/images/punakha/people-village.jpg",
    alt: "Smiling child holding a wooden bowl",
  },
];

/** One photo that changes to the next as it travels up the screen. */
export function HospitalityPhotos() {
  const frame = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      if (!frame.current) return;
      const { top, height } = frame.current.getBoundingClientRect();
      const centre = (top + height / 2) / window.innerHeight;
      // First photo until 75% down the screen, last one from 25%.
      const step = Math.floor(((0.75 - centre) / 0.5) * (PHOTOS.length - 2)) + 1;
      setActive(Math.min(PHOTOS.length - 1, Math.max(0, step)));
    };
    const first = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      ref={frame}
      className="relative h-[222px] w-[186px] lg:h-[366px] lg:w-[308px]"
    >
      {PHOTOS.map(({ src, alt }, index) => (
        <Image
          key={src}
          src={src}
          alt={alt}
          aria-hidden={index !== active}
          fill
          sizes="310px"
          className={`object-cover transition-opacity duration-700 motion-reduce:transition-none ${
            index <= active ? "" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
