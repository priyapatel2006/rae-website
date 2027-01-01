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

export function SiteHeader() {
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
    <header ref={hero} className="absolute inset-0 z-10 text-background">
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
        />
      </button>

      <Logo className="mx-auto mt-7 w-[92px] lg:mt-[81px] lg:w-[216px]" />

      <a
        href={RESERVE_HREF}
        className="absolute right-[4.9%] top-20 hidden h-[37px] w-[182px] items-center justify-center bg-foreground font-heading text-[15px] font-light tracking-[0.37em] lg:flex"
      >
        RESERVE
      </a>

      <nav
        aria-label="Main"
        className="absolute inset-x-0 bottom-0 hidden h-[61px] items-center justify-between bg-foreground/20 pl-[12.6%] pr-[9.9%] font-heading text-[15px] font-light lg:flex"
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
