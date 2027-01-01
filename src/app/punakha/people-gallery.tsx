"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Carousel } from "@/components/ui/carousel";

const PEOPLE = [
  {
    src: "/images/punakha/people-gho.jpg",
    alt: "Person in a checked gho facing a wall painted with an orange emblem",
  },
  {
    src: "/images/punakha/people-bridge.jpg",
    alt: "Person crossing a suspension bridge hung with prayer flags",
  },
  {
    src: "/images/punakha/people-market.jpg",
    alt: "Two people beside baskets of grain and chillies",
  },
  {
    src: "/images/punakha/people-village.jpg",
    alt: "Smiling child holding a wooden bowl",
  },
  {
    src: "/images/punakha/people-meal.jpg",
    alt: "Families in gho and kira sharing a meal on the floor",
  },
  {
    src: "/images/punakha/people-monks.jpg",
    alt: "People sitting in a shaft of light in a dark room",
  },
];

const stepButton =
  "absolute top-1/2 flex size-14 -translate-y-1/2 cursor-pointer items-center justify-center text-3xl";

/** Photos that open full screen when clicked. */
export function PeopleGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const photo = PEOPLE[active];
  const step = (by: number) =>
    setActive((active + by + PEOPLE.length) % PEOPLE.length);

  return (
    <>
      <Carousel
        label="The valley and its people"
        initialIndex={1}
        className="items-center gap-1 px-[calc(50vw-104px)] lg:gap-[2.05vw] lg:px-[3.8vw]"
        bar={{
          className:
            "mx-auto mt-[28px] w-[307px] lg:mt-[65px] lg:w-[62.8%]",
        }}
      >
        {PEOPLE.map(({ src, alt }, index) => (
          <button
            key={src}
            type="button"
            aria-label={`Expand photo: ${alt}`}
            onClick={() => {
              setActive(index);
              dialog.current?.showModal();
            }}
            className="focus-slide relative h-[318px] w-[208px] shrink-0 cursor-zoom-in snap-center lg:aspect-[444/594] lg:h-auto lg:w-[29.4vw]"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 64rem) 30vw, 240px"
              className="object-cover"
            />
          </button>
        ))}
      </Carousel>

      <dialog
        ref={dialog}
        aria-label="The valley and its people"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-foreground text-background transition duration-300 motion-reduce:transition-none starting:open:scale-90 starting:open:opacity-0"
      >
        <div
          onClick={() => dialog.current?.close()}
          className="absolute inset-x-4 inset-y-16 cursor-zoom-out lg:inset-x-20 lg:inset-y-10"
        >
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="100vw"
            className="object-contain"
          />
        </div>
        <button
          type="button"
          aria-label="Close photo"
          onClick={() => dialog.current?.close()}
          className="absolute right-3 top-2 size-11 cursor-pointer text-3xl font-light leading-none lg:right-6 lg:top-6"
        >
          ×
        </button>
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => step(-1)}
          className={`${stepButton} left-0 lg:left-4`}
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={() => step(1)}
          className={`${stepButton} right-0 lg:right-4`}
        >
          ›
        </button>
      </dialog>
    </>
  );
}
