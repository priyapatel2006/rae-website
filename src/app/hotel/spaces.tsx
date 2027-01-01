"use client";

import { useState } from "react";

const SPACES = [
  {
    title: "RAÉ Cafe",
    text: "Open to all travellers visiting Punakha, the café and boulangerie at RAÉ offers fresh daily bakes, specialty coffee, and desserts alongside a thoughtful global menu – an easy stop along the valley road. Our handicraft store sits right beside for those looking to take a piece of Bhutan home.",
  },
  {
    title: "All day dining",
    text: "An intimate all-day restaurant with a patio opening directly onto the rice paddy fields of Punakha – serving elevated comfort food rooted in the subtropical valley that harvests much of Bhutan’s wild produce.",
  },
  {
    title: "The bar",
    text: "Housed in the attic amid an unbroken panorama of the mountains, our evening lounge centres around a feature bar pouring locally inspired cocktails and the classics, with the valley sky outside, stretching as far as the eye can see.",
  },
  {
    title: "Spa and wellness",
    text: "Twin treatment rooms tucked beneath the attic eaves, designed for quiet grounding through Bhutanese signature therapies that draw from the land and its deep-rooted local rituals of healing.",
  },
  {
    title: "The conference room",
    text: "A contemporary, light-filled meeting space for focused leadership retreats, small gatherings, and private workshops away from the rush of the city.",
  },
];

/** Headings that open their paragraph when clicked, one at a time. */
export function Spaces() {
  const [opened, setOpened] = useState<number | null>(0);

  return (
    <ul>
      {SPACES.map(({ title, text }, index) => {
        const open = index === opened;
        return (
          <li key={title} className="border-b border-foreground/30">
            <h3 className="font-sans">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`space-${index}`}
                onClick={() => setOpened(open ? null : index)}
                className="flex h-[34px] w-full cursor-pointer items-center justify-between text-left text-[11px] font-semibold uppercase lg:h-[50px] lg:pr-4 lg:text-lg lg:font-medium"
              >
                {title}
                <span
                  aria-hidden
                  className={`text-base font-normal leading-none opacity-60 transition-transform duration-300 motion-reduce:transition-none lg:text-[29px] ${
                    open ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={`space-${index}`}
              inert={!open}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out motion-reduce:transition-none ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[330px] pb-4 text-[10px] leading-[13px] lg:max-w-[500px] lg:pb-6 lg:text-lg lg:leading-5">
                  {text}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
