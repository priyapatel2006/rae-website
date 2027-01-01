"use client";

import Image from "next/image";
import Link from "next/link";
import { type RefObject, useEffect, useRef, useState } from "react";
import { NAV_LINKS, RESERVE_HREF } from "@/lib/links";
import { withBase } from "@/lib/with-base";
import { Logo } from "./logo";

/** True once past the hero while scrolling up; false while scrolling down. */
function useStickyVisible(hero: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y <= (hero.current?.offsetHeight ?? 0)) setVisible(false);
      // Ignore tiny movements so the bar doesn't flicker.
      else if (Math.abs(y - lastY) < 6) return;
      else setVisible(y < lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hero]);

  return visible;
}

export function SiteHeader({
  variant = "overlay",
}: {
  /** `overlay` sits on top of a hero photo, `light` sits above it. */
  variant?: "overlay" | "light";
}) {
  const light = variant === "light";
  const hero = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const stickyVisible = useStickyVisible(hero);

  // The menu is mobile only, so close it if the window grows past `lg`.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => desktop.matches && menu.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <header
      ref={hero}
      className={
        light
          ? "relative z-10 flow-root h-[77px] lg:h-[199px]"
          : "absolute inset-0 z-10 text-background"
      }
    >
      <div
        data-sticky-header
        inert={!stickyVisible}
        className={`fixed inset-x-0 top-0 z-10 flex h-16 items-center justify-center border-b border-foreground bg-background text-foreground transition-transform duration-300 motion-reduce:transition-none lg:h-[134px] lg:justify-between lg:pl-[5.9%] lg:pr-[7.7%] ${
          stickyVisible ? "" : "-translate-y-full"
        }`}
      >
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => menu.current?.showModal()}
          className="absolute left-3 flex size-11 items-center justify-center lg:hidden"
        >
          <span
            className="h-3.5 w-4 bg-current mask-size-[100%_100%]"
            style={{ maskImage: `url(${withBase("/icons/menu.svg")})` }}
          />
        </button>
        <Logo className="w-[92px] lg:w-[110px] xl:w-[153px]" />
        <nav
          aria-label="Sticky"
          className="hidden gap-5 font-heading text-sm font-light lg:flex xl:gap-7 xl:text-[15px] min-[90rem]:gap-10"
        >
          {NAV_LINKS.map(({ label, href }) => (
            <Link key={label} href={href} className="hover:underline">
              {label}
            </Link>
          ))}
        </nav>
        <a
          href={RESERVE_HREF}
          className="hidden h-[37px] w-[140px] items-center justify-center bg-foreground font-heading text-[13px] font-light tracking-[0.37em] text-background lg:flex xl:w-[182px] xl:text-[15px]"
        >
          RESERVE
        </a>
      </div>

      <button
        type="button"
        aria-label="Open menu"
        onClick={() => menu.current?.showModal()}
        className="absolute left-3 top-[22px] flex size-11 items-center justify-center lg:hidden"
      >
        <Image
          unoptimized
          src={withBase("/icons/menu.svg")}
          alt=""
          width={16}
          height={14}
          className={light ? "brightness-0" : ""}
        />
      </button>

      <Logo
        className={`mx-auto mt-7 w-[92px] ${
          light ? "lg:mt-8 lg:w-[178px]" : "lg:mt-[81px] lg:w-[216px]"
        }`}
      />

      <a
        href={RESERVE_HREF}
        className={`absolute items-center justify-center bg-foreground font-heading font-light tracking-[0.37em] lg:flex lg:h-[37px] lg:text-[15px] ${
          light
            ? "right-[5.2%] top-[35px] flex h-5 w-[77px] text-[6.5px] text-background lg:right-[7.7%] lg:top-[51px] lg:w-[171px]"
            : "right-[4.9%] top-20 hidden lg:w-[182px]"
        }`}
      >
        RESERVE
      </a>

      <nav
        aria-label="Main"
        className={`absolute inset-x-0 bottom-0 hidden items-center justify-between font-heading text-[15px] font-light lg:flex ${
          light
            ? "h-[65px] border-y border-foreground pl-[11.8%] pr-[10.9%]"
            : "h-[61px] bg-foreground/20 pl-[12.6%] pr-[9.9%]"
        }`}
      >
        {NAV_LINKS.map(({ label, href }) => (
          <Link key={label} href={href} className="hover:underline">
            {label}
          </Link>
        ))}
      </nav>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-foreground text-background"
      >
        <div className="flex min-h-full flex-col items-center gap-10 px-6 pb-12 pt-7">
          <Logo className="w-[92px]" />
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => menu.current?.close()}
            className="absolute left-3 top-[22px] size-11 text-2xl font-light leading-none"
          >
            ×
          </button>
          <nav
            aria-label="Mobile"
            className="flex flex-col items-center gap-6 font-heading text-lg font-light"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <Link key={label} href={href} onClick={() => menu.current?.close()}>
                {label}
              </Link>
            ))}
          </nav>
          <a
            href={RESERVE_HREF}
            className="flex h-[37px] w-[182px] items-center justify-center border border-background font-heading text-[15px] font-light tracking-[0.37em]"
          >
            RESERVE
          </a>
        </div>
      </dialog>
    </header>
  );
}
