import Image from "next/image";
import Link from "next/link";
import {
  NAV_LINKS,
  PENDING_HREF,
  RESERVATIONS_EMAIL,
  RESERVE_HREF,
} from "@/lib/links";
import { withBase } from "@/lib/with-base";

const RESOURCES = ["Hotel policy", "Privacy policy", "Terms & conditions"];
const HOTELS = ["Zhiwaling Heritage", "Ascent by Zhiwaling", "RAÉ by Zhiwaling"];
const FOOTER_LABELS: Record<string, string> = {
  Stay: "Stay at RAÉ",
  Journey: "Journey here",
};

const heading =
  "whitespace-nowrap text-[13px] leading-[2.05] tracking-[0.02em] uppercase lg:text-xl";
const list =
  "whitespace-nowrap text-[11px] leading-[23px] tracking-[0.02em] uppercase opacity-75 lg:text-[15px] lg:leading-[2.05]";

function LinkList({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className={list}>
      {links.map(({ label, href }) => (
        <li key={label}>
          <Link href={href} className="hover:underline">
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

const pending = (labels: string[]) =>
  labels.map((label) => ({ label, href: PENDING_HREF }));

function SocialLinks({ className }: { className: string }) {
  return (
    <div className={`items-center gap-8 ${className}`}>
      <a href={PENDING_HREF} aria-label="Facebook">
        <Image
          unoptimized
          src={withBase("/icons/facebook.svg")}
          alt=""
          width={12}
          height={19}
        />
      </a>
      <a href={PENDING_HREF} aria-label="Instagram">
        <Image
          unoptimized
          src={withBase("/icons/instagram.svg")}
          alt=""
          width={20}
          height={20}
        />
      </a>
      <a href={PENDING_HREF} aria-label="LinkedIn">
        <Image
          unoptimized
          src={withBase("/icons/linkedin.png")}
          alt=""
          width={21}
          height={20}
        />
      </a>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-foreground px-6 pb-[45px] pt-16 text-background lg:h-[714px] lg:px-0 lg:pb-0 lg:pt-[218px]">
      <div className="mx-auto max-w-[354px] lg:mx-[8%] lg:max-w-none">
        <div className="grid grid-cols-2 lg:h-[378px] lg:grid-cols-[432fr_433fr_209fr_210fr]">
          <div className="order-last col-span-2 mt-12 flex flex-col items-center text-center lg:order-none lg:col-span-1 lg:mt-0 lg:block lg:text-left">
            <h2 className={heading}>Contact us</h2>
            <address className="text-[11px] not-italic leading-[19px] tracking-[0.02em] lg:mt-4 lg:text-[15px] lg:leading-[1.76]">
              <p className="max-w-[218px] uppercase opacity-75 lg:max-w-[306px]">
                Teoprongchu Village, 11001, Punakha, Bhutan
              </p>
              <a
                href="tel:+9758271278"
                className="mx-auto block w-fit opacity-75 hover:underline lg:mx-0 lg:mt-[26px]"
              >
                +975 8 271 278
              </a>
              <a
                href={RESERVE_HREF}
                className="mx-auto block w-fit tracking-[0.04em] opacity-75 hover:underline lg:mx-0"
              >
                {RESERVATIONS_EMAIL}
              </a>
            </address>
            <a
              href={RESERVE_HREF}
              className="order-first mb-[26px] flex h-9 w-[143px] items-center justify-center border border-background font-heading text-[15px] font-light tracking-[0.37em] lg:mb-0 lg:mt-[78px] lg:h-[37px] lg:w-[182px]"
            >
              INQUIRE
            </a>
            <SocialLinks className="mt-3 flex lg:hidden" />
          </div>

          <div className="relative hidden h-[300px] w-[244px] lg:block">
            <Image
              src="/images/home/footer-dzong.jpg"
              alt="Archive photograph of a dzong beside a covered bridge"
              fill
              sizes="410px"
              className="object-cover object-[30%_50%]"
            />
          </div>

          <div className="pl-[30px] lg:pl-0">
            <h2 className={heading}>Discover</h2>
            <div className="mt-2 lg:mt-4">
              <LinkList
                links={NAV_LINKS.map(({ label, href }) => ({
                  label: FOOTER_LABELS[label] ?? label,
                  href,
                }))}
              />
            </div>
          </div>

          <div className="pl-[18px] lg:pl-0">
            <h2 className={heading}>Resources</h2>
            <div className="mt-2 lg:mt-4">
              <LinkList links={pending(RESOURCES)} />
            </div>
            <h2 className={`${heading} mt-6 lg:mt-5`}>Our collection</h2>
            <div className="mt-1 lg:mt-2">
              <LinkList links={pending(HOTELS)} />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-6 flex w-[234px] flex-col items-center gap-[52px] border-t border-background/85 pt-[38px] lg:mt-0 lg:w-auto lg:flex-row lg:justify-between lg:gap-6 lg:pt-7">
          <p className="w-[262px] text-center font-heading text-[9px] font-light uppercase leading-[2.05] tracking-[0.02em] lg:w-auto lg:text-left lg:text-[15px]">
            © 2026 RAÉ by Zhiwaling | All rights reserved | Designed by{" "}
            <span className="underline">AJC</span>
          </p>
          <div className="flex items-center justify-between lg:w-[421px]">
            <Image
              unoptimized
              src={withBase("/icons/footer-mark.svg")}
              alt=""
              width={123}
              height={28}
              className="w-[93px] lg:w-[123px]"
            />
            <SocialLinks className="hidden lg:flex" />
          </div>
        </div>
      </div>
    </footer>
  );
}
