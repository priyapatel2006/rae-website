"use client";

import Image from "next/image";
import {
  type ComponentProps,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { withBase } from "@/lib/with-base";
import { ProgressBar } from "./progress-bar";

/** Scroll offset at which `slide` rests, following its CSS snap alignment. */
function restingOffset(el: HTMLElement, slide: HTMLElement) {
  const centred = getComputedStyle(slide).scrollSnapAlign.includes("center");
  const offset = centred
    ? slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2
    : slide.offsetLeft -
      (parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0);
  return Math.min(Math.max(0, offset), el.scrollWidth - el.clientWidth);
}

const scrollBehavior = (): ScrollBehavior =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

export function Carousel({
  label,
  children,
  className = "",
  initialIndex = 0,
  arrows = false,
  arrowClassName = "",
  bar,
}: {
  label: string;
  children: ReactNode;
  className?: string;
  /** Slide to centre on load when the slides overflow. */
  initialIndex?: number;
  arrows?: boolean;
  arrowClassName?: string;
  bar?: Omit<ComponentProps<typeof ProgressBar>, "progress" | "onPointerDown">;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const snapTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const dragged = useRef(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = scroller.current;
    const slide = el?.children[initialIndex] as HTMLElement | undefined;
    if (!el || !slide || initialIndex === 0) return;
    el.scrollLeft = restingOffset(el, slide);
  }, [initialIndex]);

  useEffect(() => () => clearTimeout(snapTimer.current), []);

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0);
  };

  const move = (direction: 1 | -1) => {
    const el = scroller.current;
    el?.scrollBy({
      left: direction * el.clientWidth,
      behavior: scrollBehavior(),
    });
  };

  /** Follows the pointer until release, then settles on the nearest slide. */
  const drag = (
    event: ReactPointerEvent<HTMLElement>,
    offsetFor: (clientX: number) => number,
    /** Extra travel, relative to the drag, so short flicks change slide. */
    momentum = 0,
  ) => {
    const el = scroller.current;
    if (!el || event.button !== 0) return;
    event.preventDefault();
    clearTimeout(snapTimer.current);
    el.style.scrollSnapType = "none";
    const from = el.scrollLeft;
    const controller = new AbortController();
    const { signal } = controller;

    const onMove = (e: PointerEvent) => {
      if (Math.abs(e.clientX - event.clientX) > 5) dragged.current = true;
      el.scrollLeft = offsetFor(e.clientX);
    };
    const onEnd = () => {
      controller.abort();
      const target = el.scrollLeft + (el.scrollLeft - from) * momentum;
      const nearest = Array.from(el.children, (slide) =>
        restingOffset(el, slide as HTMLElement),
      ).reduce((a, b) =>
        Math.abs(b - target) < Math.abs(a - target) ? b : a,
      );
      el.scrollTo({ left: nearest, behavior: scrollBehavior() });
      // Restoring snapping mid-scroll would cut the animation short.
      snapTimer.current = setTimeout(() => {
        el.style.scrollSnapType = "";
      }, 600);
    };
    window.addEventListener("pointermove", onMove, { signal });
    window.addEventListener("pointerup", onEnd, { signal });
    window.addEventListener("pointercancel", onEnd, { signal });
  };

  const dragSlides = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragged.current = false;
    // Touch already scrolls natively, and links must stay clickable.
    if (event.pointerType !== "mouse") return;
    if ((event.target as Element).closest("a")) return;
    const startX = event.clientX;
    const startLeft = event.currentTarget.scrollLeft;
    drag(event, (x) => startLeft + startX - x, 2);
  };

  /** Stops a drag that ends on a button from also clicking it. */
  const blockDragClick = (event: ReactMouseEvent) => {
    // Keyboard clicks have no detail and never follow a drag.
    if (!dragged.current || event.detail === 0) return;
    event.preventDefault();
    event.stopPropagation();
  };

  const dragBar = (event: ReactPointerEvent<HTMLDivElement>) => {
    const el = scroller.current;
    const thumb = event.currentTarget.querySelector("[data-thumb]");
    if (!el || !thumb) return;
    const track = event.currentTarget.getBoundingClientRect();
    const { left, right, width } = thumb.getBoundingClientRect();
    const onThumb = event.clientX >= left && event.clientX <= right;
    const grip = onThumb ? event.clientX - left : width / 2;
    const offsetFor = (x: number) =>
      ((x - grip - track.left) / (track.width - width)) *
      (el.scrollWidth - el.clientWidth);
    drag(event, offsetFor);
    if (!onThumb) el.scrollLeft = offsetFor(event.clientX);
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="relative">
        <div
          ref={scroller}
          onScroll={onScroll}
          onPointerDown={dragSlides}
          onClickCapture={blockDragClick}
          tabIndex={0}
          className={`relative flex cursor-grab snap-x active:cursor-grabbing snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
        >
          {children}
        </div>
        {arrows && (
          <>
            <button
              type="button"
              aria-label="Previous slide"
              disabled={progress < 0.01}
              onClick={() => move(-1)}
              className={`absolute left-0 top-1/2 flex size-14 -translate-y-1/2 items-center justify-center disabled:opacity-0 lg:left-12 ${arrowClassName}`}
            >
              <Image
                unoptimized
                src={withBase("/icons/chevron.svg")}
                alt=""
                width={20}
                height={17}
                className="rotate-90"
              />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              disabled={progress > 0.99}
              onClick={() => move(1)}
              className={`absolute right-0 top-1/2 flex size-14 -translate-y-1/2 items-center justify-center disabled:opacity-0 lg:right-12 ${arrowClassName}`}
            >
              <Image
                unoptimized
                src={withBase("/icons/chevron.svg")}
                alt=""
                width={20}
                height={17}
                className="-rotate-90"
              />
            </button>
          </>
        )}
      </div>
      {bar && (
        <ProgressBar progress={progress} onPointerDown={dragBar} {...bar} />
      )}
    </div>
  );
}
