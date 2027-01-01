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

const heading = "text-xl leading-[2.05] tracking-[0.02em] uppercase";
const list =
  "text-[15px] leading-[2.05] tracking-[0.02em] uppercase opacity-75";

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

export function SiteFooter() {
  return (
    <footer className="bg-foreground px-10 pb-10 pt-16 text-background lg:h-[714px] lg:px-0 lg:pb-0 lg:pt-[218px]">
      <div className="lg:mx-[8%]">
        <div className="grid gap-12 lg:h-[378px] lg:grid-cols-[432fr_433fr_209fr_210fr] lg:gap-0">
          <div>
            <h2 className={heading}>Contact us</h2>
            <address className="mt-4 text-[15px] not-italic leading-[1.76] tracking-[0.02em]">
              <p className="max-w-[306px] uppercase opacity-75">
                Teoprongchu Village, 11001, Punakha, Bhutan
              </p>
              <a
                href="tel:+9758271278"
                className="mt-[26px] block w-fit opacity-75 hover:underline"
              >
                +975 8 271 278
              </a>
              <a
                href={RESERVE_HREF}
                className="block w-fit tracking-[0.04em] opacity-75 hover:underline"
              >
                {RESERVATIONS_EMAIL}
              </a>
            </address>
            <a
              href={RESERVE_HREF}
              className="mt-10 flex h-[37px] w-[182px] items-center justify-center border border-background font-heading text-[15px] font-light tracking-[0.37em] lg:mt-[78px]"
            >
              INQUIRE
            </a>
          </div>

          <div className="relative h-[300px] w-[244px]">
            <Image
              src="/images/home/footer-dzong.jpg"
              alt="Archive photograph of a dzong beside a covered bridge"
              fill
              sizes="410px"
              className="object-cover object-[30%_50%]"
            />
          </div>

          <div>
            <h2 className={heading}>Discover</h2>
            <div className="mt-4">
              <LinkList
                links={NAV_LINKS.map(({ label, href }) => ({
                  label: FOOTER_LABELS[label] ?? label,
                  href,
                }))}
              />
            </div>
          </div>

          <div>
            <h2 className={heading}>Resources</h2>
            <div className="mt-4">
              <LinkList links={pending(RESOURCES)} />
            </div>
            <h2 className={`${heading} mt-8 lg:mt-5`}>Our hotels</h2>
            <div className="mt-2">
              <LinkList links={pending(HOTELS)} />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-background/85 pt-7 lg:mt-0 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-heading text-xs font-light uppercase leading-[2.05] tracking-[0.02em] lg:text-[15px]">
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
            />
            <div className="flex items-center gap-8">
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
          </div>
        </div>
      </div>
    </footer>
  );
}
