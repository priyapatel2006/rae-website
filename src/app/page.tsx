import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Carousel } from "@/components/ui/carousel";
import { PENDING_HREF } from "@/lib/links";
import { SeasonPanels } from "./season-panels";

const INTRO_GALLERY = [
  {
    src: "/images/home/window.jpg",
    alt: "Row of oranges on the sill of a dark timber window",
  },
  {
    src: "/images/home/intro-village.jpg",
    alt: "Hillside village among green rice terraces",
  },
  {
    src: "/images/home/intro-flags.jpg",
    alt: "White prayer flags standing on a hillside",
  },
  {
    src: "/images/home/intro-monks.jpg",
    alt: "Monks in red robes gathered above a forested valley",
  },
];

const HOTEL_GALLERY = [
  {
    src: "/images/home/hotel-lounge.jpg",
    alt: "Suite lounge with a low sofa and warm cove lighting",
    size: "aspect-[320/306] w-[280px] lg:mt-20 lg:w-[21.2vw]",
  },
  {
    src: "/images/home/hotel-bedroom.jpg",
    alt: "Bed with linen covers beside a dark timber doorway",
    size: "aspect-[274/377] w-[274px] lg:aspect-[320/441] lg:w-[21.2vw]",
  },
  {
    src: "/images/home/hotel-hallway.jpg",
    alt: "Glass-walled bathroom opening onto the bedroom",
    size: "aspect-[400/306] w-[340px] lg:mt-20 lg:w-[26.4vw]",
  },
  {
    src: "/images/home/hotel-suite.jpg",
    alt: "Bedroom facing carved Bhutanese windows",
    size: "aspect-[321/308] w-[280px] lg:mt-20 lg:w-[21.2vw]",
  },
  {
    src: "/images/home/hotel-roof.jpg",
    alt: "Painted timber eaves of a Bhutanese roof",
    size: "aspect-[274/377] w-[274px] lg:aspect-[320/441] lg:w-[21.2vw]",
  },
  {
    src: "/images/home/hotel-incense.jpg",
    alt: "Incense stick burning beside dark timber",
    size: "aspect-[400/306] w-[340px] lg:mt-20 lg:w-[26.4vw]",
  },
];

const STAYS = [
  {
    title: "Our suites",
    mobileTitle: "Suites",
    text: "One-bedroom sanctuaries where the outdoors draws in.",
    src: "/images/home/suites.jpg",
    alt: "Suite with a large bed, timber ceiling and carved windows",
    crop: "object-[80%_50%] lg:object-center",
  },
  {
    title: "Our rooms",
    mobileTitle: "Rooms",
    text: "Contemporary in form, shaped for quiet comfort.",
    src: "/images/home/rooms.jpg",
    alt: "Room with a pale sofa, armchair and round timber table",
    crop: "object-center",
  },
];

const EXPERIENCES = [
  {
    title: "The spiritual",
    text: "Sit in stillness where prayer flags meet the river wind. Here, the ancient is profound.",
    src: "/images/home/experience-spiritual.jpg",
    alt: "Butter lamp burning in a brass bowl",
  },
  {
    title: "The local",
    text: "Follow village footpaths through working farms and family homes.",
    src: "/images/home/experience-local.jpg",
    alt: "Villagers in traditional gho and kira among prayer flags",
  },
  // Draft copy below: Figma has no titles or captions for these four yet.
  {
    title: "The river",
    text: "Follow the river’s course through the valley by raft.",
    src: "/images/home/experience-river.jpg",
    alt: "Raft of paddlers on a green river",
  },
  {
    title: "The festive",
    text: "Watch masked dancers turn in colour and rhythm.",
    src: "/images/home/experience-festival.jpg",
    alt: "Masked dancer spinning in bright silk",
  },
  {
    title: "The table",
    text: "Share grains, warm tea, and the flavours of the land.",
    src: "/images/home/experience-table.jpg",
    alt: "Bowls of grain beside a cup of butter tea",
  },
  {
    title: "The sacred",
    text: "Climb quiet temple steps beneath painted walls.",
    src: "/images/home/experience-sacred.jpg",
    alt: "Monk climbing temple steps towards a mural",
  },
];

const sectionHeading = "text-[23px] uppercase lg:text-[32px]";
const bodyText = "text-[10px] leading-4 lg:text-lg lg:leading-[25px]";
const textLink =
  "inline-block text-[9px] font-bold uppercase leading-4 underline lg:font-semibold";
const banner =
  "flex h-[70px] items-center justify-center text-[13px] font-semibold uppercase text-background lg:h-[82px] lg:text-lg";

export default function Home() {
  return (
    <>
      <main>
        <section className="relative h-[602px] overflow-hidden bg-foreground lg:h-svh lg:min-h-[600px]">
          <Image
            src="/images/home/hero.jpg"
            alt="Golden prayer wheel in a painted temple"
            fill
            preload
            sizes="(min-width: 64rem) 100vw, 160vw"
            className="origin-[50%_11%] scale-[1.57] object-cover object-[50%_11%] lg:scale-100 lg:object-[50%_30%]"
          />
          <SiteHeader />
        </section>

        <section className="px-6 pb-[70px] pt-[39px] text-center lg:h-[982px] lg:pb-0 lg:pt-[110px]">
          <h1 className={`${sectionHeading} tracking-[0.07em]`}>
            RAÉ by Zhiwaling
          </h1>
          <p className="mt-2 text-[10px] opacity-80 lg:mt-[15px] lg:text-[22px] lg:leading-[27px] lg:opacity-55">
            A place of rest &amp; retreat in Bhutan’s Punakha Valley
          </p>
          <p
            className={`${bodyText} mx-auto mt-5 max-w-[306px] lg:mt-7 lg:max-w-[643px]`}
          >
            Situated at the entrance to the village of Youwakha, in the{" "}
            <span className="lg:hidden">warm, </span>terraced folds of Punakha,
            RAÉ is a contemporary boutique hotel rooted in the everyday life of
            rural Bhutan. Set near the path to Chimi Lhakhang, it is a quiet
            gateway to the sacred temple of fertility and the 17th-century
            Punakha Dzong.
          </p>
          <div className="mx-auto mt-10 w-[246px] lg:mt-[39px] lg:w-[638px]">
            <Carousel
              label="RAÉ and its valley"
              className="gap-3 lg:gap-6"
              bar={{
                className:
                  "-mx-[30.5px] mt-[30px] lg:mx-auto lg:mt-[115px] lg:w-[626px]",
              }}
            >
              {INTRO_GALLERY.map(({ src, alt }) => (
                <div
                  key={src}
                  className="relative h-[268px] w-full shrink-0 snap-center lg:h-[425px]"
                >
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(min-width: 64rem) 1080px, 680px"
                    className="object-cover"
                  />
                </div>
              ))}
            </Carousel>
          </div>
        </section>

        <section id="punakha" className="text-background">
          <div className="relative h-[527px] overflow-hidden text-center lg:h-[906px]">
            <Image
              src="/images/home/mural.jpg"
              alt="Temple bell hanging in front of a painted mural"
              fill
              sizes="(min-width: 64rem) 110vw, 190vw"
              className="origin-[88%_0%] scale-[1.85] object-cover object-[88%_0%] lg:origin-[76%_11%] lg:scale-[1.085] lg:object-[76%_11%]"
            />
            <div className="absolute inset-x-0 bottom-0 hidden h-[475px] bg-linear-to-t from-foreground/45 from-[24%] via-foreground/50 via-60% to-transparent lg:block" />
            <div className="relative px-6 pt-[213px] lg:pt-[595px]">
              <h2
                className={`${sectionHeading} mx-auto max-w-[292px] lg:max-w-none`}
              >
                In the western valley of Bhutan
              </h2>
              <p
                className={`${bodyText} mx-auto mt-2.5 max-w-[280px] lg:mt-6 lg:max-w-[500px]`}
              >
                Where the rivers feed the fields. The fields feed the villages.
                The villages carry the stories. The stories live alongside the
                Dzong. And the Dzong remains part of lived history.
              </p>
            </div>
          </div>
          <Link href="/punakha" className={`${banner} bg-black`}>
            Discover Punakha
          </Link>
        </section>

        <section
          id="hotel"
          className="pt-[63px] lg:min-h-[982px] lg:pb-[22px] lg:pt-[133px]"
        >
          <div className="px-6 text-center lg:grid lg:grid-cols-[655fr_431fr] lg:pl-[16.5%] lg:pr-[11.6%] lg:text-left">
            <h2 className="text-xl uppercase lg:text-[32px]">
              <span className="lg:hidden">
                Two quiet houses,
                <br />
                sit amid the warm
                <br />
                rice paddies of Punakha.
              </span>
              <span className="hidden lg:inline">
                Two quiet houses
                <br />
                sit amid the rice
                <br />
                paddies of Punakha.
              </span>
            </h2>
            <div
              className={`${bodyText} mx-auto mt-[26px] max-w-[292px] lg:row-span-2 lg:mx-0 lg:mt-[9px] lg:max-w-none`}
            >
              <p>Within their folds is where RAÉ begins.</p>
              <p className="mt-4 lg:mt-[25px]">
                A 16-key contemporary hotel that mirrors the vernacular of rural
                valley homes, it is a space of modern comfort, grounding, and
                deep rest, all held by warm Bhutanese hospitality.
              </p>
            </div>
            <a
              href={PENDING_HREF}
              className={`${textLink} mt-6 lg:mt-[25px] lg:w-fit lg:text-lg lg:leading-[25px] lg:opacity-70`}
            >
              Enter RAÉ
            </a>
          </div>
          <div className="mt-[39px] lg:mt-[97px]">
            <Carousel
              label="The hotel"
              initialIndex={1}
              className="items-center gap-3 lg:items-start lg:gap-[30px] lg:px-[30px]"
              bar={{
                className: "mx-auto mt-[26px] w-[307px] lg:mt-[92px] lg:w-[626px]",
              }}
            >
              {HOTEL_GALLERY.map(({ src, alt, size }) => (
                <div
                  key={src}
                  className={`relative shrink-0 snap-center ${size}`}
                >
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(min-width: 64rem) 27vw, 340px"
                    className="object-cover"
                  />
                </div>
              ))}
            </Carousel>
          </div>
        </section>

        <section
          id="stay"
          className="pt-[62px] text-center lg:pt-[82px]"
        >
          <h2 className={sectionHeading}>Accommodation</h2>
          <p
            className={`${bodyText} mx-auto mt-3 max-w-[296px] lg:mt-2.5 lg:max-w-[537px]`}
          >
            Designed with modern ease, traditional Bhutanese joinery, and low
            window seats for watching the paddies change with the light, our
            rooms and suites are{" "}
            <span className="lg:hidden">a window</span>
            <span className="hidden lg:inline">an opening</span> into the
            valley’s stillness.
          </p>
          <div className="mt-[47px] lg:mt-[63px]">
            <Carousel label="Suites and rooms" arrows>
              {STAYS.map(({ title, mobileTitle, text, src, alt, crop }) => (
                <article
                  key={src}
                  className="relative h-[573px] w-full shrink-0 snap-center text-background lg:h-[704px]"
                >
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(min-width: 64rem) 100vw, 310vw"
                    className={`object-cover ${crop}`}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-[264px] bg-linear-to-t from-foreground/45 via-foreground/50 via-[51%] to-transparent lg:h-[290px]" />
                  <h3 className="absolute inset-x-0 top-[249px] text-[23px] uppercase lg:top-[440px] lg:text-[32px] lg:tracking-[0.14em]">
                    <span className="lg:hidden">{mobileTitle}</span>
                    <span className="hidden lg:inline">{title}</span>
                  </h3>
                  <p
                    className={`${bodyText} absolute inset-x-0 top-[292px] mx-auto max-w-[154px] lg:top-[492px] lg:max-w-none`}
                  >
                    {text}
                  </p>
                  <a
                    href={PENDING_HREF}
                    aria-label={`Discover ${title.toLowerCase()}`}
                    className="absolute left-1/2 top-[491px] flex h-[25px] w-[95px] -translate-x-1/2 items-center justify-center bg-background font-heading text-[9px] font-light tracking-[0.37em] text-foreground lg:top-[565px] lg:h-[37px] lg:w-[182px] lg:text-[15px] lg:tracking-[0.16em]"
                  >
                    DISCOVER
                  </a>
                </article>
              ))}
            </Carousel>
          </div>
        </section>

        <section
          id="experiences"
          className="pt-[73px] lg:grid lg:min-h-[982px] lg:grid-cols-[566fr_837fr] lg:pl-[7.2%] lg:pt-[214px]"
        >
          <div className="px-6 text-center lg:pl-0 lg:pr-8 lg:pt-[180px] lg:text-left">
            <h2 className={sectionHeading}>Experiences</h2>
            <p
              className={`${bodyText} mx-auto mt-3 max-w-[338px] lg:mx-0 lg:mt-[13px] lg:max-w-[414px]`}
            >
              To know a place is to live within its fabric: to sip warm tea on a
              sunlit ledge, walk the footpaths of the surrounding village, and
              move at the quiet pace of the valley. Bring only your presence,
              and allow the valley to open this storied land to you, from its
              tables and traditions to the living and sacred in the everyday.{" "}
              <em className="not-italic lg:italic">Come, and live deeply.</em>
            </p>
            <a
              href={PENDING_HREF}
              className={`${textLink} mt-4 lg:mt-16 lg:text-base`}
            >
              <span className="lg:hidden">Discover</span>
              <span className="hidden lg:inline">Explore experiences</span>
            </a>
          </div>
          <div className="mt-[65px] min-w-0 lg:mt-0">
            <Carousel
              label="Experiences"
              className="gap-[37px] px-[57px] scroll-px-[57px] lg:gap-[21px] lg:pl-0 lg:pr-[18px] lg:scroll-px-0"
              bar={{
                className:
                  "mx-auto mt-[38px] w-[307px] lg:mx-0 lg:mt-[72px] lg:w-[95.7%]",
                thumbClassName: "w-[65px] lg:w-[24%]",
              }}
            >
              {EXPERIENCES.map(({ title, text, src, alt }) => (
                <article
                  key={src}
                  className="w-[234px] shrink-0 snap-start lg:w-[26.4vw]"
                >
                  <h3 className="font-sans text-[10px] font-semibold uppercase lg:text-lg lg:font-normal lg:leading-[25px]">
                    {title}
                  </h3>
                  <div className="relative mt-[21px] h-[341px] lg:mt-5 lg:h-[452px]">
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      sizes="(min-width: 64rem) 27vw, 300px"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-[17px] text-xs lg:mt-[31px] lg:max-w-[363px] lg:text-base lg:leading-[20px]">
                    {text}
                  </p>
                </article>
              ))}
            </Carousel>
          </div>
        </section>

        <section
          id="dining"
          className="relative mx-auto mt-[41px] h-[434px] w-[317px] overflow-hidden text-background lg:mt-0 lg:h-[984px] lg:w-full lg:text-center"
        >
          <Image
            src="/images/home/dining.jpg"
            alt="Bowls of grains, red rice and butter tea on a striped cloth"
            fill
            sizes="(min-width: 64rem) 100vw, 700px"
            className="object-cover object-[48%_50%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-[314px] bg-linear-to-t from-foreground/45 from-[24%] via-foreground/50 via-60% to-transparent lg:h-[584px]" />
          <div className="relative pl-[52px] pt-[219px] lg:pl-0 lg:pt-[607px]">
            <h2 className="text-xl leading-[25px] uppercase lg:text-[32px] lg:leading-[47px]">
              And to dine is <br className="lg:hidden" />
              to gather
            </h2>
            <p className="mt-2 max-w-[190px] text-xs leading-4 lg:mx-auto lg:mt-4 lg:max-w-[468px] lg:text-lg lg:leading-[25px]">
              In the philosophy of genuine happiness, RAÉ borrows from the land
              and its farmers. Three settings. One valley.
            </p>
            <a
              href={PENDING_HREF}
              className="mt-4 flex h-5 w-[98px] items-center justify-center bg-foreground font-heading text-[10px] font-light tracking-[0.37em] lg:mx-auto lg:mt-[66px] lg:h-[37px] lg:w-[182px] lg:text-[15px]"
            >
              DINE
            </a>
          </div>
        </section>

        <section className="px-10 pb-12 pt-[34px] text-center lg:px-[5.4%] lg:pb-[min(76px,7.7svh)] lg:pt-[min(120px,12.2svh)]">
          <h2
            className={`${sectionHeading} mx-auto max-w-[218px] lg:max-w-none`}
          >
            A valley for all seasons
          </h2>
          <p className={`${bodyText} mt-3.5 lg:mt-[3px]`}>
            Discover how Punakha changes throughout the year.
          </p>
          <a
            href={PENDING_HREF}
            className={`${textLink} mt-[21px] align-top lg:hidden`}
          >
            Plan your journey
          </a>
          <div className="mt-[30px] lg:mt-[min(63px,6.4svh)]">
            <SeasonPanels />
          </div>
        </section>

        <section id="journey" className="text-center text-background">
          <div className="relative h-[540px] lg:h-[907px]">
            <Image
              src="/images/home/journey.jpg"
              alt="Monk in red robes looking out over a misty valley"
              fill
              sizes="(min-width: 64rem) 100vw, 230vw"
              className="object-cover"
            />
            <h2
              className={`${sectionHeading} relative mx-auto max-w-[280px] pt-[259px] lg:max-w-none lg:pt-[460px]`}
            >
              <span className="lg:hidden">Arrive into a valley of slowness</span>
              <span className="hidden lg:inline">Arrive into the slowness</span>
            </h2>
          </div>
          <a
            href={PENDING_HREF}
            className={`${banner} bg-foreground lg:bg-foreground/70 lg:underline`}
          >
            Journey here
          </a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
