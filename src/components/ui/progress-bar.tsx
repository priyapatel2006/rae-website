import type { PointerEventHandler } from "react";

export function ProgressBar({
  progress,
  className = "",
  thumbClassName = "w-[65px]",
  onPointerDown,
}: {
  /** Scroll position from 0 to 1. */
  progress: number;
  className?: string;
  thumbClassName?: string;
  onPointerDown?: PointerEventHandler<HTMLDivElement>;
}) {
  return (
    <div
      aria-hidden
      onPointerDown={onPointerDown}
      // The pseudo-element enlarges the hit area of the 3px bar.
      className={`relative h-[3px] cursor-pointer touch-none before:absolute before:inset-x-0 before:-inset-y-3 ${className}`}
    >
      <div className="absolute inset-x-0 top-px h-px bg-foreground/15 lg:top-0 lg:h-[3px]" />
      <div
        data-thumb
        className={`absolute h-full bg-foreground/50 ${thumbClassName}`}
        style={{
          left: `${progress * 100}%`,
          transform: `translateX(-${progress * 100}%)`,
        }}
      />
    </div>
  );
}
