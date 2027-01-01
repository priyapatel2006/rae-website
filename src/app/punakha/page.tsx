import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Carousel } from "@/components/ui/carousel";
import { Photo } from "@/components/ui/photo";
import { PENDING_HREF, RESERVE_HREF } from "@/lib/links";
import { Elevation } from "./elevation";
import { Excursions } from "./excursions";
import { PeopleGallery } from "./people-gallery";
import { ValleyPaths } from "./valley-paths";

export const metadata: Metadata = {
  title: "Punakha",
  description:
    "Where the valley opens up, the road begins to descend, and the air changes.",
};

const FESTIVALS = [
  {
    title: "Punakha Drubchen & Tshechu",
    date: "February / March",
    text: "Dramatic re-enactments of 17th-century battles led by local militia (pazaps) alongside sacred masked dances inside the Dzong courtyard.",
    src: "/images/punakha/festival-drubchen.jpg",
    alt: "Masked dancers spinning in yellow silk in a dzong courtyard",
    mobileSrc: "/images/punakha/festival-drubchen-mobile.jpg",
    mobileAlt: "Masked dancer spinning in yellow silk",
  },
  {
    title: "Winter Migration of the Je Khenpo",
    date: "Autumn / Winter",
    text: "The ceremonial arrival of the Chief Abbot and the monastic body descending from Thimphu into the warmth of the valley.",
    src: "/images/punakha/festival-migration.jpg",
    alt: "Monk in orange robes reading outside a temple",
    mobileSrc: "/images/punakha/festival-migration-mobile.jpg",
    mobileAlt: "Group of monks in red robes",
  },
  {
    title: "Chimi Lhakhang Fertility Festival",
    text: "A two-day cultural celebration in Punakha with sacred blessing rituals, lively phallus races, and a 10+ km trail run around the 15th-century Fertility Temple, in honour of Lama Drukpa Kunley, Bhutan’s revered Divine Madman.",
    src: "/images/punakha/festival-fertility.jpg",
    alt: "Painted festival figures among leaves",
  },
];

const sectionHeading = "text-[19px] uppercase lg:text-[32px] lg:leading-[48px]";
const bodyText = "text-[10px] leading-[13px] lg:text-lg lg:leading-[25px]";
const smallText = "text-[10px] leading-3 lg:text-base lg:leading-5";
const textLink =
  "inline-block text-[10px] font-semibold uppercase leading-3 underline lg:text-base lg:leading-5";
const quote =
  "text-center text-[10px] font-medium leading-4 lg:text-lg lg:leading-[25px]";

export default function PunakhaPage() {
  return (
    <>
      <main>
        <SiteHeader variant="light" />
        <div className="relative h-[520px] lg:h-[784px]">
          <Image
            src="/images/punakha/hero.jpg"
            alt="White prayer flags standing on a hillside"
            fill
            preload
            sizes="(min-width: 64rem) 100vw, 930px"
            className="object-cover object-[39%_50%] lg:object-center"
          />
        </div>

        <section className="px-6 pb-[34px] pt-8 text-center lg:h-[442px] lg:pb-0 lg:pt-[168px]">
          <h1 className={sectionHeading}>
            Punakha • <Elevation />
          </h1>
          <p
            className={`${smallText} mx-auto mt-2 max-w-[235px] lg:mt-1 lg:max-w-none`}
          >
            Where the valley opens up, the road begins to descend, and the air
            changes.
          </p>
          <a href="#valley" className={`${textLink} mt-[22px] lg:mt-[58px]`}>
            Descend into the valley
          </a>
        </section>

        <div
          id="valley"
          className="relative h-[430px] lg:h-auto lg:aspect-[1512/541]"
        >
          <Photo
            src="/images/punakha/valley.jpg"
            alt="Hillside village among green rice terraces"
            mobileSrc="/images/punakha/valley-mobile.jpg"
            mobileAlt="Snowy peaks framed by prayer flags"
            sizes="(min-width: 64rem) 100vw, 430px"
          />
        </div>

        <section className="pb-[38px] pt-[34px] text-center lg:grid lg:grid-cols-[46.3vw_533px] lg:grid-rows-[auto_1fr] lg:gap-x-[2.7vw] lg:border-t lg:border-foreground lg:pb-[90px] lg:pl-[3.8vw] lg:pt-[94px] lg:text-left lg:max-xl:grid-cols-[46.3vw_1fr] lg:max-xl:pr-8">
          <p
            className={`${bodyText} mx-auto max-w-[280px] font-medium lg:col-start-2 lg:mx-0 lg:max-w-none lg:pt-[19vw]`}
          >
            At around 1,200 metres, Punakha is the{" "}
            <br className="lg:max-xl:hidden" />
            ancient valley that sits lower than much of Bhutan.
          </p>
          <div className="relative mx-auto mt-[15px] h-[225px] w-[179px] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:aspect-[700/880] lg:h-auto lg:w-full">
            <Image
              src="/images/punakha/monk-book.jpg"
              alt="Monk in red robes reading from a handwritten book"
              fill
              sizes="(min-width: 64rem) 47vw, 200px"
              className="object-cover"
            />
          </div>
          <div
            className={`${bodyText} mx-auto mt-9 max-w-[259px] space-y-[13px] lg:col-start-2 lg:mx-0 lg:mt-[149px] lg:max-w-none lg:space-y-[25px] lg:max-xl:mt-16`}
          >
            <p>
              There is a warmth that resides there, that you feel almost
              immediately.. greener, softer, filled with paddy fields stretching
              between the mountains.
            </p>
            <p>
              You pass small villages, local shops, and roadside stalls. Women
              roast rice, fumes of invisible smoke rising from their pan.
              Nearby, roasted-corn sellers line the road, peels decorating their
              entryway. A cup of suja, warm butter tea, pours endlessly out of a
              kettle in ritual. Men walk past carrying their traditional knives,
              often with a small cup of their own, ready for the drink that
              might be offered along the way.
            </p>
            <p>
              People sit outside their homes. Monks pass quietly through the
              village. There is a gentle humour in their being, an ease in the
              way they speak, and a warmth that makes the valley feel inviting
              before you have really understood why.
            </p>
          </div>
        </section>

        <section className="lg:border-t lg:border-foreground lg:pb-[76px] lg:pt-[86px]">
          <p className={quote}>“Nothing here exists in isolation.”</p>
          <div className="mt-10 lg:mt-[46px]">
            <PeopleGallery />
          </div>
          <div
            className={`${bodyText} mx-auto mt-[42px] max-w-[273px] space-y-[13px] text-center lg:mt-11 lg:max-w-[725px] lg:space-y-[25px]`}
          >
            <p>
              The river feeds the fields. The fields feed the villages. The
              villages carry the stories. <br className="hidden lg:block" />
              The stories live alongside the Dzong. And the Dzong remains part
              of everyday life.
            </p>
            <p>
              By evening, the light begins to settle over the valley.
              <br />
              The prayer flags catch the last of it. Somewhere, someone is
              pouring another cup of tea.
            </p>
          </div>
        </section>

        <section className="pt-[73px] lg:border-t lg:border-foreground lg:pb-[68px] lg:pt-[55px]">
          <div className="px-6 text-center">
            <h2 className={sectionHeading}>Enter into Punakha</h2>
            <p className={`${smallText} mt-1 lg:mt-0`}>
              There is more than one way to enter the valley.
            </p>
          </div>
          <div className="mt-[17px] lg:mt-[34px]">
            <ValleyPaths />
          </div>
        </section>

        <section className="pt-20 lg:border-t lg:border-foreground lg:pb-12 lg:pt-[117px]">
          <h2
            className={`${sectionHeading} mx-auto max-w-[200px] text-center lg:max-w-none`}
          >
            Excursions of the land
          </h2>
          <div className="mx-[35px] mt-6 lg:mx-0 lg:mt-[88px]">
            <Excursions />
          </div>
          <p
            className={`${quote} mx-auto mt-[38px] max-w-[179px] lg:mt-[111px] lg:max-w-none`}
          >
            “In Punakha, the ancient and the everyday never seem far apart.”
          </p>
        </section>

        <section className="pt-[49px] lg:border-y lg:border-foreground lg:pb-[78px] lg:pt-[106px]">
          <h2 className={`${sectionHeading} text-center`}>
            The valley festivals
          </h2>
          <div className="mx-[35px] mt-[60px] lg:mx-0 lg:mt-[49px]">
            <Carousel
              label="The valley festivals"
              arrows
              arrowClassName="top-[115px]! w-[35px]! invert first-of-type:-left-[35px]! last-of-type:-right-[35px]! lg:hidden"
              className="gap-3.5 lg:scroll-px-[4.3vw] lg:gap-[3vw] lg:px-[4.3vw]"
              bar={{
                className:
                  "mx-auto mt-9 w-[307px] lg:mt-[76px] lg:w-[52.7%]",
                thumbClassName: "w-[65px] lg:w-[48%]",
              }}
            >
              {FESTIVALS.map(
                ({ title, date, text, src, alt, mobileSrc, mobileAlt }) => (
                  <article
                    key={title}
                    className="flex w-[calc(50%-7px)] shrink-0 snap-start flex-col lg:w-[44.2vw]"
                  >
                    <div className="relative aspect-[158/230] w-full lg:aspect-[668/539]">
                      <Photo
                        src={src}
                        alt={alt}
                        mobileSrc={mobileSrc}
                        mobileAlt={mobileAlt}
                        sizes="(min-width: 64rem) 45vw, 75vw"
                      />
                    </div>
                    <div className="mt-[15px] min-h-[46px] lg:mt-[18px] lg:flex lg:min-h-[35px] lg:justify-between lg:gap-6 lg:pb-2">
                      <h3 className="font-sans text-[11px] font-semibold uppercase leading-[14px] lg:text-lg lg:leading-[22px]">
                        {title}
                      </h3>
                      {date && (
                        <p className="hidden shrink-0 text-base leading-5 lg:block">
                          {date}
                        </p>
                      )}
                    </div>
                    <p className="min-h-[55px] max-w-[137px] text-[9px] leading-[11px] lg:min-h-20 lg:max-w-[412px] lg:text-base lg:leading-5">
                      {text}
                    </p>
                    <a
                      href={PENDING_HREF}
                      aria-label={`Read the folklore of ${title}`}
                      className="w-fit pt-6 text-[9px] font-semibold uppercase leading-[11px] underline lg:pt-2.5 lg:text-base lg:leading-5"
                    >
                      Read <span className="lg:hidden">the </span>folklore
                    </a>
                  </article>
                ),
              )}
            </Carousel>
          </div>
        </section>

        <section className="px-6 pb-[78px] pt-[88px] text-center lg:pb-[77px] lg:pt-[51px]">
          <h2 className={sectionHeading}>Stay in the valley</h2>
          <p
            className={`${bodyText} mx-auto mt-2 max-w-[285px] lg:mt-[17px] lg:max-w-[550px]`}
          >
            Rooted between the rice fields of Punakha, RAÉ belongs entirely to
            the soil, water, and mountains that frame it. It is an extension of
            the valley, rising like it has always belonged there.{" "}
            <br className="hidden lg:block" />
            <em>And in many ways, it has.</em>
          </p>
          <div className="relative mx-auto mt-10 h-[282px] w-[238px] lg:mt-[52px] lg:h-[366px] lg:w-[306px]">
            <Photo
              src="/images/punakha/stay.jpg"
              alt="Golden temple roof against a blue sky"
              mobileSrc="/images/punakha/stay-mobile.jpg"
              mobileAlt="Punakha Dzong below green terraces"
              sizes="310px"
            />
          </div>
          <div className="mt-11 flex justify-center gap-5 lg:mt-11 lg:gap-[26px]">
            <Link href="/#hotel" className={textLink}>
              Discover RAÉ
            </Link>
            <a href={RESERVE_HREF} className={textLink}>
              Reserve
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
