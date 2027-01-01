"use client";

import { useEffect, useRef, useState } from "react";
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

const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));

/**
 * Rows scroll past a frame that stays in the middle of the screen. The line
 * under each row wipes the frame from one photo to the next, and clicking a
 * row opens it.
 */
export function ValleyPaths() {
  const list = useRef<HTMLUListElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [reached, setReached] = useState(-1);
  const [opened, setOpened] = useState<number | null>(null);

  useEffect(() => {
    const rows = list.current;
    const view = frame.current;
    if (!rows || !view) return;

    const update = () => {
      const { top, bottom, height } = view.getBoundingClientRect();
      const last = rows.children.length - 1;
      let current = 0;
      let seen = -1;
      Array.from(rows.children).forEach((row, index) => {
        const box = row.getBoundingClientRect();
        // Two pixels either side of the line leave a gap between photos.
        const cutTop = index === 0 ? 0 : clamp(box.top + 2 - top, height);
        const cutBottom =
          index === last ? 0 : clamp(bottom - box.bottom + 2, height);
        (view.children[index] as HTMLElement).style.clipPath =
          `inset(${cutTop}px 0px ${cutBottom}px)`;
        if (box.top <= top + height / 2) current = index;
        if (box.bottom <= window.innerHeight) seen = index;
      });
      setActive(current);
      setReached((before) => Math.max(before, seen));
    };

    const resize = new ResizeObserver(update);
    resize.observe(rows);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    // The frame must stay shorter than a row, or two photos show at rest.
    <div className="relative mx-[6.2%] border-t border-foreground/45 [--frame:110px] [--row:max(190px,26svh)] lg:mx-[3.3%] lg:[--frame:min(var(--row)-48px,24vw)] lg:[--row:max(300px,36svh)]">
      <ul ref={list}>
        {PATHS.map(({ title, text, src, mobileSrc, alt }, index) => {
          const open = index === opened;
          return (
            <li
              key={title}
              className="relative flex min-h-(--row) flex-col justify-end border-b border-foreground/45 pb-4 lg:pb-5"
            >
              <div
                id={`path-${index}`}
                inert={!open}
                className={`grid transition-[grid-template-rows,opacity] duration-700 ease-in-out motion-reduce:transition-none ${
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pb-6 pt-4 lg:flex lg:gap-[4%] lg:pb-10 lg:pt-5">
                    <div className="relative aspect-[3/2] lg:aspect-[2/1] lg:w-[58%]">
                      <Photo
                        src={src}
                        mobileSrc={mobileSrc}
                        alt={alt}
                        sizes="(min-width: 64rem) 115vw, 190vw"
                      />
                    </div>
                    <p className="hidden flex-1 text-lg leading-[25px] lg:block">
                      {text}
                    </p>
                  </div>
                </div>
              </div>

              <div
                className={`max-w-[calc(100%-150px)] transition-opacity duration-500 motion-reduce:transition-none lg:flex lg:max-w-none lg:items-end lg:justify-between ${
                  index === active || open ? "" : "opacity-60"
                }`}
              >
                <h3 className="overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`path-${index}`}
                    onClick={() => setOpened(open ? null : index)}
                    className="cursor-pointer text-left text-[13px] font-bold uppercase leading-[18px] lg:text-2xl lg:leading-9"
                  >
                    {/* Rises from behind the edge as its row comes into view. */}
                    <span
                      className={`block transition-transform duration-700 ease-out motion-reduce:transition-none ${
                        index <= reached ? "" : "translate-y-full"
                      }`}
                    >
                      {title}
                    </span>
                  </button>
                </h3>
                <p
                  className={`mt-1.5 text-[10px] leading-[13px] transition-opacity duration-500 lg:mt-0 lg:w-[30%] lg:pr-10 lg:text-sm lg:leading-[18px] xl:text-base xl:leading-5 ${
                    open ? "lg:opacity-0" : ""
                  }`}
                >
                  {text}
                </p>
              </div>
              <span
                aria-hidden
                className={`absolute bottom-4 right-0 text-lg leading-none opacity-60 transition-transform duration-500 lg:bottom-5 lg:text-[29px] ${
                  open ? "rotate-45" : ""
                }`}
              >
                +
              </span>
              {/* Makes the whole row clickable; the button serves the keyboard. */}
              <div
                aria-hidden
                onClick={() => setOpened(open ? null : index)}
                className="absolute inset-0 cursor-pointer"
              />
            </li>
          );
        })}
      </ul>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-4 right-6 lg:inset-y-5 lg:left-1/2 lg:right-auto lg:-translate-x-1/2"
      >
        <div
          className={`sticky top-[calc(50svh-var(--frame)/2)] size-(--frame) border border-foreground/45 bg-background p-1 transition-opacity duration-500 ${
            active === opened ? "opacity-0" : ""
          }`}
        >
          <div ref={frame} className="relative size-full">
            {PATHS.map(({ title, src, mobileSrc }, index) => (
              <div
                key={title}
                className="absolute inset-0"
                style={index > 0 ? { clipPath: "inset(100% 0 0)" } : undefined}
              >
                <Photo
                  src={src}
                  mobileSrc={mobileSrc}
                  alt=""
                  sizes="(min-width: 64rem) 100vw, 390px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
