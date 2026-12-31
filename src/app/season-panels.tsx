"use client";

import Image from "next/image";
import { useState } from "react";

// Figma only has months and copy for summer. The other three are drafts.
const SEASONS = [
  {
    name: "Autumn",
    image: "/images/home/season-autumn.jpg",
    crop: "object-[50%_85%] lg:object-[69%_78%]",
    months: "September–November",
    description:
      "Clear skies and crisp mornings; the terraces turn gold, and the valley gathers its rice.",
  },
  {
    name: "Winter",
    image: "/images/home/season-winter.jpg",
    crop: "object-[50%_24%] lg:object-[33%_27%]",
    months: "December–February",
    description:
      "Dry, bright days and cold nights; the fields rest, and the high peaks hold their snow.",
  },
  {
    name: "Spring",
    image: "/images/home/season-spring.jpg",
    crop: "object-[0%_20%] lg:object-[0%_60%]",
    months: "March–May",
    description:
      "Mild and slowly warming; blossom returns to the valley, and the fields are readied for planting.",
  },
  {
    name: "Summer",
    image: "/images/home/season-summer.jpg",
    crop: "object-bottom",
    months: "June–August",
    description:
      "Hot, humid, and wet, with the heaviest rain; the rice terraces turn greener, and mist befalls.",
  },
];

/** Fades text in once its panel has room for it, and out straight away. */
const reveal = (isActive: boolean) =>
  `motion-reduce:transition-none ${
    isActive
      ? "transition-opacity delay-300 duration-300"
      : "pointer-events-none invisible opacity-0"
  }`;

export function SeasonPanels() {
  const [active, setActive] = useState(SEASONS.length - 1);

  return (
    // On desktop the photo shrinks with the window so that the heading, photo
    // and text fit on one screen. It reaches the Figma height of 528px at 868px.
    <div className="flex h-[503px] flex-col overflow-x-clip [--photo:clamp(240px,calc(100svh-340px),528px)] lg:h-[calc(var(--photo)+112px)] lg:flex-row">
      {SEASONS.map(({ name, image, crop, months, description }, index) => {
        const isActive = index === active;
        return (
          <button
            key={name}
            type="button"
            aria-pressed={isActive}
            onClick={() => setActive(index)}
            onFocus={() => setActive(index)}
            onPointerEnter={(event) => {
              // Touch has no hover; a tap selects through onClick instead.
              if (event.pointerType === "mouse") setActive(index);
            }}
            className={`relative flex cursor-pointer min-h-0 min-w-0 basis-0 flex-col text-left transition-[flex-grow] duration-500 motion-reduce:transition-none ${
              isActive ? "grow-[348] lg:grow-[873]" : "grow-[52] lg:grow-[154]"
            }`}
          >
            <span className="relative block w-full flex-1 overflow-hidden lg:h-(--photo) lg:flex-none">
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 64rem) 58vw, 80vw"
                className={`object-cover ${crop}`}
              />
            </span>
            <span
              aria-hidden
              className={`absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-foreground/70 to-transparent transition-opacity duration-500 motion-reduce:transition-none lg:hidden ${
                isActive ? "" : "opacity-0"
              }`}
            />
            <span className="absolute left-10 top-4 whitespace-nowrap text-[9px] uppercase leading-4 text-background max-lg:[text-shadow:0_0_5px_var(--foreground)] lg:static lg:mt-3 lg:text-lg lg:leading-[25px] lg:text-foreground">
              <span
                className={`transition-opacity duration-500 motion-reduce:transition-none ${
                  isActive ? "" : "lg:opacity-55"
                }`}
              >
                {name}
              </span>
              <span className={`normal-case ${reveal(isActive)}`}>
                {" "}
                / {months}
              </span>
            </span>
            <span
              className={`absolute bottom-5 left-10 w-[220px] text-[10px] leading-4 text-background lg:bottom-auto lg:left-auto lg:top-[calc(var(--photo)+12px)] lg:w-[247px] lg:text-lg lg:leading-[25px] lg:text-foreground ${
                // Keep clear of the next season's label.
                index === SEASONS.length - 1 ? "lg:right-0" : "lg:right-8"
              } ${reveal(isActive)}`}
            >
              {description}
            </span>
          </button>
        );
      })}
    </div>
  );
}
