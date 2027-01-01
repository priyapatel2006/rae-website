import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Carousel } from "@/components/ui/carousel";
import { Photo } from "@/components/ui/photo";
import { RESERVE_HREF } from "@/lib/links";
import { withBase } from "@/lib/with-base";
import { HospitalityPhotos } from "./hospitality-photos";
import { Spaces } from "./spaces";

export const metadata: Metadata = {
  title: "The Hotel",
  description:
    "A contemporary hotel of sixteen keys across two houses, Chimi and Kinley, in Bhutan’s Punakha valley.",
};

const ROOMS = [
  {
    src: "/images/home/hotel-lounge.jpg",
    alt: "Suite lounge with a low sofa and warm cove lighting",
    size: "lg:mt-20 lg:aspect-[320/306] lg:w-[21.2vw]",
  },
  {
    src: "/images/home/hotel-bedroom.jpg",
    alt: "Bed with linen covers beside a dark timber doorway",
    size: "lg:aspect-[320/441] lg:w-[21.2vw]",
  },
  {
    src: "/images/home/hotel-hallway.jpg",
    alt: "Glass-walled bathroom opening onto the bedroom",
    size: "lg:mt-20 lg:aspect-[400/306] lg:w-[26.4vw]",
  },
  {
    src: "/images/home/hotel-suite.jpg",
    alt: "Bedroom facing carved Bhutanese windows",
    size: "lg:mt-20 lg:aspect-[321/308] lg:w-[21.2vw]",
  },
  {
    src: "/images/home/hotel-roof.jpg",
    alt: "Painted timber eaves of a Bhutanese roof",
    size: "lg:aspect-[320/441] lg:w-[21.2vw]",
  },
  {
    src: "/images/home/hotel-incense.jpg",
    alt: "Incense stick burning beside dark timber",
    size: "lg:mt-20 lg:aspect-[400/306] lg:w-[26.4vw]",
  },
];

const bodyText = "text-[10px] leading-[13px] lg:text-lg lg:leading-5";
const label =
  "text-[9px] font-semibold uppercase leading-3 lg:text-lg lg:leading-[25px]";
const largeHeading =
  "text-[19px] uppercase leading-[27px] lg:text-4xl lg:leading-[1.17] xl:text-[47px]";

export default function HotelPage() {
  return (
    <>
      <main>
        <SiteHeader variant="light" />
        <div className="relative h-[520px] lg:h-[784px]">
          <Photo
            src="/images/hotel/hero.jpg"
            alt="Person with prayer beads seated beside a large prayer wheel"
            mobileSrc="/images/hotel/hero-mobile.jpg"
            mobileAlt="Carved prayer wheel beneath a painted roof"
            sizes="(min-width: 64rem) 105vw, 410px"
          />
        </div>

        <section className="flex flex-col pb-[26px] pt-[41px] text-center lg:border-t lg:border-foreground lg:pb-[88px] lg:pt-[70px]">
          <h1 className="mx-auto max-w-[230px] text-[19px] uppercase leading-[27px] lg:max-w-none lg:text-[32px] lg:leading-[45px]">
            In the Ancient Capital of Bhutan,{" "}
            <span className="block whitespace-nowrap font-sans text-[10px] font-normal leading-[15px] lg:font-heading lg:text-[32px] lg:font-light lg:leading-[45px]">
              RAÉ begins with a grain
            </span>
          </h1>
          <p
            className={`${bodyText} order-last mx-auto mt-[29px] max-w-[320px] lg:order-none lg:mt-[37px] lg:max-w-[646px] lg:leading-[25px]`}
          >
            Within Bhutan’s most fertile valley, a contemporary hotel rests
            gently within its surroundings. With sixteen keys across two houses,
            and a 20-minute path to Chimi Lhakhang, RAÉ sits amid the everyday
            rural life of Punakha. Here, the days run as still as the mountains,
            and all of humankind <em>slows down.</em>
          </p>
          <div className="mt-[27px] lg:mt-[142px]">
            <Carousel
              label="Inside RAÉ"
              initialIndex={1}
              className="items-center gap-1 px-[calc(50vw-112px)] lg:items-start lg:gap-[30px] lg:px-[49px]"
              bar={{
                className:
                  "mx-auto mt-[28px] w-[307px] lg:mt-[91px] lg:w-[626px]",
              }}
            >
              {ROOMS.map(({ src, alt, size }) => (
                <div
                  key={src}
                  className={`focus-slide relative h-[308px] w-[223px] shrink-0 snap-center lg:h-auto ${size}`}
                >
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(min-width: 64rem) 32vw, 410px"
                    className="object-cover"
                  />
                </div>
              ))}
            </Carousel>
          </div>
        </section>

        <section className="flex flex-col border-t border-foreground pb-8 pt-7 text-center lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:pb-[106px] lg:pl-[6.6%] lg:pr-[3.7%] lg:pt-[76px] lg:text-left">
          <div className="contents lg:block lg:max-w-[490px]">
            <p
              className={`${label} flex items-center justify-center gap-3.5 lg:justify-start lg:gap-7`}
            >
              The hotel
              <span className="flex items-center gap-1 font-normal lg:gap-1.5">
                <span
                  className="size-2.5 bg-current mask-size-[100%_100%] lg:size-[18px]"
                  style={{ maskImage: `url(${withBase("/icons/key.svg")})` }}
                />
                16 keys
              </span>
            </p>
            <h2 className="mt-[22px] text-[19px] uppercase leading-[27px] lg:mt-[33px] lg:text-4xl lg:leading-[1.375] xl:text-[40px]">
              <span className="block font-sans text-[9px] font-normal leading-[14px] lg:font-heading lg:text-[length:inherit] lg:font-light lg:leading-[inherit]">
                Set in two houses,
              </span>
              Chimi &amp; Kinley
            </h2>
            <p
              className={`${bodyText} order-last mx-auto mt-7 max-w-[258px] lg:order-none lg:mx-0 lg:mt-6 lg:max-w-none`}
            >
              Built as two houses – Chimi and Kinley, and bound together by an
              ancient doorway and a sacred chorten, RAÉ mirrors the vernacular
              of Punakha’s rural homes. Hand-hewn stone, black-slate roofs,
              traditional Rabsels, and timber floorboards hold its sixteen rooms
              in the language of Bhutanese belonging,{" "}
              <em>as though it had always been here.</em>
            </p>
          </div>
          <div className="relative mx-auto mt-[13px] h-[323px] w-[257px] lg:mx-0 lg:mt-0 lg:aspect-[706/883] lg:h-auto lg:w-[46.3vw] lg:shrink-0">
            <Photo
              src="/images/hotel/house.jpg"
              alt="Painted timber gable beneath a slate roof"
              mobileSrc="/images/hotel/house-mobile.jpg"
              mobileAlt="Chimi Lhakhang under a cloudy sky"
              sizes="(min-width: 64rem) 47vw, 260px"
            />
          </div>
        </section>

        <section className="relative flex h-[596px] flex-col items-center justify-center border-y border-foreground text-center text-background lg:h-[1065px]">
          <Photo
            src="/images/hotel/rest.jpg"
            alt="Incense stick burning beside dark timber"
            mobileSrc="/images/hotel/rest-mobile.jpg"
            sizes="(min-width: 64rem) 100vw, 410px"
          />
          <div className="relative w-[242px] pt-9 lg:w-[509px] lg:pt-16">
            <h2 className="text-[19px] uppercase leading-7 lg:text-[40px] lg:leading-[45px]">
              RAÉ is to rest deeply amid still mountains
            </h2>
            <div className="mt-3 flex gap-3.5 text-[11px] uppercase leading-[14px] lg:mt-[25px] lg:gap-[33px] lg:text-lg lg:leading-[25px]">
              <p className="mr-auto font-semibold">Discover</p>
              <Link href="/#stay" className="hover:underline">
                Our rooms
              </Link>
              <Link href="/#stay" className="hover:underline">
                Our suites
              </Link>
            </div>
          </div>
        </section>

        <section className="flex flex-col border-b border-foreground pb-[68px] pt-7 lg:px-[4.8%] lg:pb-[122px] lg:pt-[71px]">
          <div className="relative order-2 mt-[18px] h-[283px] lg:order-none lg:mt-0 lg:aspect-[1374/461] lg:h-auto">
            <Photo
              src="/images/hotel/spaces.jpg"
              alt="Green chillies in a basket beside a bowl on a timber board"
              mobileSrc="/images/hotel/spaces-mobile.jpg"
              mobileAlt="Chimi Lhakhang under a cloudy sky"
              sizes="(min-width: 64rem) 92vw, 440px"
            />
          </div>
          <div className="contents lg:mt-[61px] lg:grid lg:grid-cols-[673fr_616fr_84fr]">
            <div className="text-center lg:text-left">
              <p className={label}>The spaces</p>
              <h2
                className={`${largeHeading} mt-5 lg:mt-6 lg:max-w-[360px]`}
              >
                Gather and be present
              </h2>
            </div>
            <div className="order-3 mx-[6.4%] mt-3.5 lg:mx-0 lg:-mt-3">
              <Spaces />
            </div>
          </div>
        </section>

        <section className="pt-[46px] text-center lg:pt-[151px]">
          <h2
            className={`${largeHeading} lg:text-[47px] lg:leading-[55px]`}
          >
            Arrive into{" "}
            <span className="flex items-center justify-center gap-2 lg:mt-[15px] lg:gap-3">
              Slowness
              <span className="relative h-5 w-32 lg:h-[55px] lg:w-[347px]">
                <Photo
                  src="/images/hotel/slowness.jpg"
                  alt=""
                  mobileSrc="/images/hotel/slowness-mobile.jpg"
                  sizes="(min-width: 64rem) 350px, 130px"
                />
              </span>
            </span>
          </h2>
          <div
            className={`${bodyText} mx-auto mt-[22px] max-w-[318px] space-y-[13px] lg:mt-[68px] lg:max-w-[670px] lg:space-y-5`}
          >
            <p>
              The journey to RAÉ begins long before the first step through its
              doors.
            </p>
            <p>
              Leaving Thimphu, the road climbs among the clouds before the
              descent begins. Over the next few hours, the mountains gradually
              soften, and the pines shadow the curved roads. The landscape
              changes almost imperceptibly. The air grows warmer, the green
              becomes fuller, and villages begin appearing along the road. The
              pace begins to shift, to gently slow down, and soon, you arrive.
            </p>
          </div>
          <Link
            href="/#journey"
            className="mt-5 inline-block text-[9px] font-semibold leading-5 underline lg:mt-[47px] lg:text-lg lg:leading-5"
          >
            Plan Your Journey
          </Link>
          <div className="relative mt-[19px] h-[304px] lg:mt-[46px] lg:aspect-[1512/459] lg:h-auto">
            <Photo
              src="/images/hotel/weaving.jpg"
              alt="Hand-woven striped cloth on a backstrap loom"
              mobileSrc="/images/hotel/weaving-mobile.jpg"
              mobileAlt="Threads stretched across a loom"
              sizes="(min-width: 64rem) 100vw, 410px"
            />
          </div>
        </section>

        <section className="pb-6 pt-[41px] text-center lg:border-t lg:border-foreground lg:pb-[120px] lg:pt-[225px]">
          <div className="lg:grid lg:grid-cols-[456fr_308fr_63fr_443fr_107fr] lg:items-center lg:pl-[8.9%] lg:text-left">
            <div>
              <h2
                className={`${largeHeading} mx-auto max-w-[265px] leading-[29px] lg:mx-0 lg:max-w-[385px]`}
              >
                In the land of Bhutanese hospitality
              </h2>
              <p className="mt-0.5 text-[9px] uppercase leading-[13px] lg:mt-[18px] lg:text-lg lg:leading-5">
                A Zhiwaling hotel
              </p>
            </div>
            <div className="mt-4 flex justify-center lg:mt-0">
              <HospitalityPhotos />
            </div>
            <div
              className={`${bodyText} mx-auto mt-5 max-w-[265px] space-y-[13px] lg:col-start-4 lg:mx-0 lg:mt-0 lg:max-w-none lg:space-y-5`}
            >
              <p>
                Born from Bhutan, the land we call home, Zhiwaling is our
                hospitality extended to the world that visits our pristine
                kingdom.
              </p>
              <p>
                Some call it one of the last Shangri-Las in the world. Some say
                it remains guarded by the Thunder Dragon. For us, it is simply
                the ground beneath our feet, the home of our community, and the
                living lineage we carry, one that now finds its quietest
                expression at RAÉ in Punakha.
              </p>
            </div>
          </div>
          <p className={`${bodyText} mt-[33px] px-6 lg:mt-[166px]`}>
            “In Bhutan, as at RAÉ, our hospitality is our way of life.”
          </p>
          <div
            className={`${bodyText} mt-2 flex justify-center gap-2 lg:mt-5 lg:gap-3`}
          >
            <Link href="/#journey" className="underline">
              Journey Here
            </Link>
            <span aria-hidden>|</span>
            <a href={RESERVE_HREF} className="underline">
              Reserve
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
