"use client";

import { useState } from "react";
import { Photo } from "@/components/ui/photo";

const PATHS = [
  {
    title: "Through water",
    text: "Follow the Pho Chhu downstream, with the valley rising around you and the Dzong appearing between the rivers.",
    src: "/images/punakha/path-water.jpg",
    mobileSrc: "/images/punakha/path-water-mobile.jpg",
    alt: "Water falling over mossy rock",
  },
  {
    title: "Through the fields",
    text: "Walking past rice paddy, and village homes, where a pilgrimage can feel more like a walk through everyday life.",
    src: "/images/punakha/path-fields.jpg",
    alt: "Golden ears of rice",
  },
  {
    title: "Through stories",
    text: "The prophecy of Guru Rinpoche, the stories of the Divine Madman, and generations that continue to tell them.",
    src: "/images/punakha/path-stories.jpg",
    alt: "Monks in red robes gathered above a forested valley",
  },
  {
    title: "Through the people",
    text: "A cup of suja in a village home, a roadside conversation, a local meal, and a quiet afternoon watching life carry on.",
    src: "/images/punakha/path-people.jpg",
    alt: "Families sharing a meal on a timber floor",
  },
  {
    title: "Through the landscape",
    text: "The rivers, hot springs, forests and mountain paths in a valley to wander through.",
    src: "/images/punakha/path-landscape.jpg",
    alt: "White prayer flags on a green hillside",
  },
];

export function ValleyPaths() {
  const [active, setActive] = useState(0);

  return (
    <>
      <div className="relative h-[283px] lg:h-[35.8vw]">
        {PATHS.map(({ title, src, mobileSrc, alt }, index) => (
          <div
            key={title}
            aria-hidden={index !== active}
            className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${
              index === active ? "" : "opacity-0"
            }`}
          >
            <Photo
              src={src}
              mobileSrc={mobileSrc}
              alt={alt}
              sizes="(min-width: 64rem) 100vw, 800px"
            />
          </div>
        ))}
      </div>
      <ul className="mx-[6.2%] mt-3 lg:mx-[3.3%] lg:mt-[25px]">
        {PATHS.map(({ title, text }, index) => {
          const open = index === active;
          return (
            <li key={title} className="relative border-b border-foreground/45">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`path-${index}`}
                  onClick={() => setActive(index)}
                  className="flex h-[33px] w-full cursor-pointer items-center justify-between text-left text-[11px] font-bold uppercase lg:h-[54px] lg:pl-[13px] lg:text-[21px]"
                >
                  {title}
                  {!open && (
                    <span
                      aria-hidden
                      className="font-sans text-[11px] font-normal opacity-60 lg:text-[29px]"
                    >
                      +
                    </span>
                  )}
                </button>
              </h3>
              <p
                id={`path-${index}`}
                className={
                  open
                    ? "pb-3 text-[10px] leading-[13px] lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-[67.3%] lg:right-0 lg:flex lg:items-center lg:pb-0 lg:text-sm lg:leading-[17px] xl:text-base xl:leading-[20px]"
                    : "hidden"
                }
              >
                {text}
              </p>
            </li>
          );
        })}
      </ul>
    </>
  );
}
