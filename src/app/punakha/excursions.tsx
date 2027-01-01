"use client";

import Image from "next/image";
import { type ReactNode, useRef } from "react";
import { Carousel } from "@/components/ui/carousel";
import { Photo } from "@/components/ui/photo";
import { RESERVE_HREF } from "@/lib/links";

type Picture = { src: string; alt: string };

type Excursion = {
  card: {
    title: string;
    text: string;
    /** Used instead of the main photo on mobile. */
    mobilePhoto?: Picture;
  };
  title: string;
  subtitle?: string;
  summary: string;
  facts: {
    way: string;
    fromRae: string;
    duration: string;
    difficulty: string;
  };
  photo: Picture;
  /** `focus` keeps the subject in view when cropped on mobile. */
  band: Picture & { focus?: string };
  story: [ReactNode[], ReactNode[]];
  gallery: Picture[];
  quote: string;
};

const EXCURSIONS: Excursion[] = [
  {
    card: {
      title: "Chimi Lhakhang",
      text: "A 15th-century fertility shrine reached through the terraced paddies of Lobesa, where ancient faith, irreverent humor, and phallus painted village doorways sit side by side.",
      mobilePhoto: {
        src: "/images/punakha/card-chimi-mobile.jpg",
        alt: "Chimi Lhakhang under a cloudy sky",
      },
    },
    title: "Chimi Lhakhang",
    subtitle: "The Temple of Fertility",
    summary:
      "On a gentle hillock at the edge of the Punakha valley lies Chimi Lhakhang, widely known as the Temple of Fertility. Established in 1499 following the subduing of a local legend by Lama Drukpa Kunley, the monastery remains forever linked to the famed “Divine Madman” as a revered sanctuary of faith, humor, and unconventional wisdom.",
    facts: {
      way: "A Walk",
      fromRae: "20 Mins",
      duration: "2 Hours",
      difficulty: "Easy",
    },
    photo: {
      src: "/images/punakha/chimi-main.jpg",
      alt: "Young monks reading in a painted temple",
    },
    band: {
      src: "/images/punakha/chimi-band.jpg",
      alt: "Village road lined with stone walls and timber houses",
      focus: "object-[94%_50%]",
    },
    story: [
      [
        "The road ends at Sopsokha; from there, the fields take over. For about a kilometer, the path wanders through rice and mustard fields, past weathered farmhouses and strings of prayer flags, before climbing gently toward a small hillock. The walk takes no more than twenty minutes, but the landscape invites you to slow down. At the top, beneath the open sky, sits Chimi Lhakhang.",
      ],
      [
        "Its story belongs to Lama Drukpa Kunley, the Divine Madman – a wandering saint and yogi who came to Bhutan from Tibet, leaving behind a trail of laughter, poetry, and teachings that refused to follow conventional rules.",
        "Here, centuries later, pilgrims still make the journey seeking both protection and grace. Altars house the sacred wooden phallus brought from Tibet by the Divine Madman, used by lamas to bestow fertility blessings, while expectant parents draw sacred bamboo slips to choose their unborn child’s name.",
      ],
    ],
    gallery: [
      {
        src: "/images/punakha/chimi-1.jpg",
        alt: "Butter lamp burning in a brass bowl",
      },
      {
        src: "/images/punakha/chimi-2.jpg",
        alt: "Craftsperson carving wood by hand",
      },
    ],
    quote:
      "“There is something deeply compelling about arriving somewhere, where the ancient lore feels remarkably present.”",
  },
  {
    card: {
      title: "Punakha Dzong",
      text: "A majestic 17th-century fortress resting at the confluence of the Pho Chhu and Mo Chhu rivers, serving as both Bhutan’s historical coronation site and the living winter seat of its monastic body.",
      mobilePhoto: {
        src: "/images/punakha/card-dzong-mobile.jpg",
        alt: "Monk crossing a courtyard of Punakha Dzong",
      },
    },
    title: "Punakha Dzong",
    subtitle: "A 17th century fortress",
    summary:
      "Majestically positioned at the confluence of the Pho Chhu and Mo Chhu rivers, Punakha Dzong is a revered 17th-century fortress-monastery, house to the nation’s treasured relics. Today, it remains the living winter home of the monastic body and the beating spiritual heart of the kingdom.",
    facts: {
      way: "A Drive",
      fromRae: "15 Mins",
      duration: "2 Hours",
      difficulty: "Easy",
    },
    photo: {
      src: "/images/punakha/dzong-main.jpg",
      alt: "Carved golden door beneath a painted lintel",
    },
    band: {
      src: "/images/punakha/dzong-band.jpg",
      alt: "Person in a kira walking past painted temple pillars",
    },
    story: [
      [
        "Long before the white walls of Punakha Dzong rose above the valley, there was a prophecy. It is said that in the 8th century, Guru Rinpoche looked upon the confluence of the Pho Chhu and Mo Chhu rivers and foretold that a great fortress would one day stand where the waters met.",
        "In 1637, Zhabdrung Ngawang Namgyal, known colloquially as The Bearded Lama, fulfilled that prophecy, laying the foundations of Pungtang Dechen Phodrang, the “Palace of Great Happiness.”",
      ],
      [
        "Constructed without a single nail or written plan, the Dzong became the seat of his rule, uniting Bhutan under a single spiritual and political order. Centuries later, in 1907, His Majesty King Ugyen Wangchuck was enthroned here as Bhutan’s first hereditary King, cementing the fortress as the birthplace of the nation’s monarchy.",
        "Today, its sacred halls guard the preserved remains of Bhutan’s unifier, and as prayer flags stir above the rivers, the fortress still stands, having weathered centuries of fire, earthquakes, and floods.",
      ],
    ],
    gallery: [
      {
        src: "/images/punakha/dzong-1.jpg",
        alt: "Looking up at the timber balconies of the dzong",
      },
      {
        src: "/images/punakha/dzong-2.jpg",
        alt: "White walls and red roofs of the dzong above trees",
      },
    ],
    quote:
      "“This is a memory, a prayer; a living thread between what Bhutan was and what it continues to be.”",
  },
  {
    card: {
      title: "Khamsum Yulley Namgyal Chorten",
      text: "A striking four story pagoda perched above the northern valley, built by the Queen Mother to ward off negative forces and bring peace to the kingdom.",
    },
    title: "Khamsum Yulley Namgyal Chorten",
    summary:
      "Built not as a place for worship alone, but as a living protector for the kingdom and the world, the Chorten is a striking pagoda-style stupa of four-stories, built to ward off negative energy, bring harmony and foster universal peace for Bhutan and the world.",
    facts: {
      way: "A Drive & Hike",
      fromRae: "1 Hour 20 Mins",
      duration: "3 Hours",
      difficulty: "Moderate",
    },
    photo: {
      src: "/images/punakha/chorten-main.jpg",
      alt: "Four-storey chorten with a golden spire above the trees",
    },
    band: {
      src: "/images/punakha/chorten-band.jpg",
      alt: "Chorten overlooking a river winding through green fields",
      focus: "object-[4%_50%]",
    },
    story: [
      [
        "Long before its gilded pagoda roof comes into sight, the journey to Khamsum Yulley Namgyal Chorten begins at the edge of the Mo Chhu River. Crossing a traditional suspension bridge, the path leads through vibrant paddy fields, past timbered sheds, and up a pine-scented hillside in a gradual 45 minute ascent that sets a meditative rhythm. At the top of this hill stands a four-story stupa unlike any other in Bhutan.",
      ],
      [
        "Commissioned by Her Majesty Queen Mother Ashi Tshering Yangdon Wangchuck and consecrated in 2004, its four tiers were shaped strictly according to sacred scriptures rather than standard architectural blueprints, translating complex tantric geometry into physical space. Each level houses intricate, fierce representations of protector deities, to subdue negative energy and safeguard the realm.",
        "There, in this presence, a moment of quiet reflection can be found, high above the valley floor.",
      ],
    ],
    gallery: [
      {
        src: "/images/punakha/chorten-1.jpg",
        alt: "Stone path leading through a garden gate",
      },
      {
        src: "/images/punakha/chorten-2.jpg",
        alt: "Row of small white stupas with golden spires",
      },
    ],
    quote:
      "“It stands as though from this very height, the valley is quietly watched, and forever protected.”",
  },
  {
    card: {
      title: "Sangchhen Dorji Lhuendrup Lhakhang Nunnery",
      text: "High on a pine forested ridge overlooking Punakha, this peaceful sanctuary shelters a community of nuns alongside a massive bronze statue of Avalokiteshvara.",
    },
    title: "Sangchhen Dorji Lhuendrup Nunnery",
    summary:
      "Steeped in ancient prophecy and tradition, the nunnery is a center of devotion and higher learning. Constructed as a Buddhist college in traditional style, home to roughly 120 nuns, the complex serves as a living preserve for monastic training and sacred crafts – from thangka painting and sculpting to fine embroidery.",
    facts: {
      way: "A Drive",
      fromRae: "20 Mins",
      duration: "1 Hour",
      difficulty: "Easy",
    },
    photo: {
      src: "/images/punakha/nunnery-main.jpg",
      alt: "Hilltop stupa in mist above strings of prayer flags",
    },
    band: {
      src: "/images/punakha/nunnery-band.jpg",
      alt: "Group in red robes walking past a temple wall",
      focus: "object-[30%_50%]",
    },
    story: [
      [
        "Elevated 350 meters above the Punakha valley floor, Sangchhen Dorji Lhuendrup Lhakhang sits along a pine-covered ridge as a temple of devotion and higher learning. Commissioned as an act of royal patronage by the maternal grandparents of His Majesty the King, the complex fulfilled a long-standing prophecy that a place of spiritual study for women would one day grace the ancient grounds of Omalatsekha.",
      ],
      [
        <>
          Translating to ‘the house of gods’ -{" "}
          <em>
            the enlightened beings such as the Buddha, his followers, and other
            deities
          </em>
          , the central lhakhang holds a multi-tiered roof housing a sacred
          14-foot, eleven-faced bronze statue of Avalokiteshvara.
        </>,
        <>
          Just opposite the main temple stands a remarkable white stupa. Its
          gilded harmika (<em>the top</em>) is painted with the all-seeing eyes
          of the Buddha, looking out across the valley floor toward the quiet
          stillness of the surrounding pine forest.
        </>,
      ],
    ],
    gallery: [
      {
        src: "/images/punakha/nunnery-1.jpg",
        alt: "Temple bell beside a painted mural",
      },
      {
        src: "/images/punakha/nunnery-2.jpg",
        alt: "Carved and painted dragon on a temple panel",
      },
    ],
    quote:
      "“Standing at the edge of the ridge, you feel as though the entire valley has paused to listen.”",
  },
  {
    card: {
      title: "Punakha Suspension Bridge",
      text: "Stretching 160 meters across the rush of the Pho Chhu, this prayer flag draped footbridge quietly connects the ancient Dzong to the surrounding farming villages.",
    },
    title: "Punakha Bridge",
    subtitle: "Bhutan’s longest suspension",
    summary:
      "Suspended high above the rushing Pho Chhu River, Bhutan’s longest suspension footbridge dates back to 1637, spanning 180 meters between the dzong and surrounding farming villages – carrying locals, the occasional cattle, and fluttering prayer flags across the water.",
    facts: {
      way: "A Drive",
      fromRae: "20 Mins",
      duration: "1 Hour 15 Mins",
      difficulty: "Easy",
    },
    photo: {
      src: "/images/punakha/bridge-main.jpg",
      alt: "Suspension footbridge hung with prayer flags",
    },
    band: {
      src: "/images/punakha/bridge-band.jpg",
      alt: "Prayer flags strung across a forested hillside",
    },
    story: [
      [
        "Dating back to 1637, when Punakha served as Bhutan’s royal capital, the iconic Punakha Suspension Bridge traces its lineage to the visionary saint and master bridge-builder of the 1400s, Thangtong Gyalpo. Held by heavy iron chains and metal netting, it carries everyday life and a quiet sense of adventure in equal measure!",
      ],
      [
        "Originally engineered to link Punakha Dzong with the surrounding villages of Shengana, Samdingkha, and Sangkha, the bridge remains a living artery for local life. Stepping onto it is a swaying adventure over the water, rewarding travelers.. and the occasional crossing cattle! – with open views along the riverbed and a quiet moment for local tea on the far bank.",
      ],
    ],
    gallery: [
      {
        src: "/images/punakha/bridge-1.jpg",
        alt: "Monks walking past a stone temple",
      },
      {
        src: "/images/punakha/bridge-2.jpg",
        alt: "Ripening ears of rice",
      },
    ],
    quote:
      "“When a herd holds up foot traffic, think wryly as the locals do: ‘The cattle need somewhere to cross, too!’”",
  },
];

const factLabel = "uppercase opacity-60";

function ExcursionPopUp({
  title,
  subtitle,
  summary,
  facts,
  photo,
  band,
  story,
  gallery,
  quote,
}: Excursion) {
  return (
    <>
      <form method="dialog" className="sticky top-2 z-10 h-0 lg:top-10">
        <button
          aria-label="Close"
          className="ml-2 flex size-11 cursor-pointer items-center justify-center rounded-full bg-background/80 font-heading text-xl font-bold leading-none lg:ml-10 lg:size-16 lg:text-[40px]"
        >
          <span aria-hidden className="opacity-50">
            X
          </span>
        </button>
      </form>

      <div className="lg:grid lg:min-h-[1012px] lg:grid-cols-2 lg:pt-[50px]">
        <div className="relative h-[367px] lg:order-last lg:mr-[4.4vw] lg:h-[883px]">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 64rem) 55vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="px-[35px] pt-[34px] text-[10px] leading-[14px] lg:pl-[5.8vw] lg:pr-10 lg:pt-60 lg:text-lg lg:leading-5">
          <p className="text-[9px] font-semibold uppercase lg:text-lg lg:leading-[25px]">
            Excursions of the land
          </p>
          <div className="lg:mt-[35px] lg:min-h-[136px]">
            <h2 className="mt-2 max-w-[577px] text-[25px] uppercase leading-[30px] lg:mt-0 lg:text-4xl lg:leading-[1.17] xl:text-[47px]">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-[9px] uppercase opacity-90 lg:text-lg lg:leading-[25px]">
                {subtitle}
              </p>
            )}
          </div>
          <p className="mt-4 max-w-[487px] lg:mt-0 lg:min-h-[201px] lg:pb-8">
            {summary}
          </p>
          <dl className="mt-5 grid w-fit grid-cols-[77px_76px_65px_auto] gap-x-0.5 text-[9px] leading-4 lg:mt-0 lg:grid-cols-[auto_auto_auto_auto] lg:gap-x-5 lg:text-base lg:leading-[33px] xl:gap-x-8 xl:text-lg xl:leading-[33px]">
            <dt className={factLabel}>The way</dt>
            <dd className="font-medium">{facts.way}</dd>
            <dt className={factLabel}>Duration</dt>
            <dd className="font-medium">{facts.duration}</dd>
            <dt className={factLabel}>From RAÉ</dt>
            <dd className="font-medium">{facts.fromRae}</dd>
            <dt className={factLabel}>Difficulty</dt>
            <dd className="font-medium">{facts.difficulty}</dd>
          </dl>
          <a
            href={RESERVE_HREF}
            className="mt-9 flex h-[23px] w-24 items-center justify-center bg-foreground font-heading text-[11px] font-light tracking-[0.37em] text-background lg:mt-[62px] lg:h-[37px] lg:w-[182px] lg:text-[15px]"
          >
            INQUIRE
          </a>
        </div>
      </div>

      <div className="relative mt-[54px] h-[285px] lg:mt-0 lg:h-[24.5vw]">
        <Image
          src={band.src}
          alt={band.alt}
          fill
          sizes="(min-width: 64rem) 100vw, 1200px"
          className={`object-cover lg:object-center ${band.focus ?? ""}`}
        />
      </div>

      <div className="grid gap-4 px-[35px] pt-[43px] text-[10px] leading-[14px] lg:grid-cols-2 lg:gap-[8.4vw] lg:px-[5.8vw] lg:pt-[165px] lg:text-lg lg:leading-[22px]">
        {story.map((paragraphs, column) => (
          <div key={column} className="space-y-4 lg:max-w-[569px] lg:space-y-[22px]">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-[69px] lg:mt-[105px]">
        <Carousel
          label={`Photos of ${title}`}
          className="scroll-px-[35px] gap-8 px-[35px] lg:scroll-px-[4.3vw] lg:gap-[3vw] lg:px-[4.3vw]"
          bar={{
            className: "ml-[37px] mt-7 w-[307px] lg:hidden",
          }}
        >
          {gallery.map(({ src, alt }) => (
            <div
              key={src}
              className="relative h-[296px] w-[238px] shrink-0 snap-start lg:aspect-[668/539] lg:h-auto lg:w-[44.2vw]"
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(min-width: 64rem) 45vw, 390px"
                className="object-cover"
              />
            </div>
          ))}
        </Carousel>
      </div>

      <p className="mx-auto max-w-[302px] py-[98px] text-center text-sm leading-[17px] lg:max-w-[671px] lg:pb-[145px] lg:pt-[170px] lg:text-[26px] lg:leading-8">
        {quote}
      </p>
      <a
        href={RESERVE_HREF}
        className="flex h-[45px] items-center justify-center bg-black font-heading text-[11px] font-light uppercase tracking-[0.37em] text-background lg:h-[82px] lg:font-sans lg:text-lg lg:font-semibold lg:tracking-normal lg:underline"
      >
        Inquire
      </a>
    </>
  );
}

/** Cards that open each excursion as a pop-up on the same page. */
export function Excursions() {
  const popUps = useRef<(HTMLDialogElement | null)[]>([]);

  return (
    <>
      <Carousel
        label="Excursions of the land"
        arrows
        arrowClassName="top-[115px]! w-[35px]! invert first-of-type:-left-[35px]! last-of-type:-right-[35px]! lg:hidden"
        className="gap-4 lg:grid lg:cursor-auto lg:grid-cols-5 lg:gap-[2.7vw] lg:px-[5.8vw] lg:active:cursor-auto"
        bar={{ className: "mx-auto mt-[35px] w-[307px] lg:hidden" }}
      >
        {EXCURSIONS.map(({ card, photo }, index) => (
          <article
            key={card.title}
            className="relative flex w-[calc(50%-8px)] shrink-0 snap-start flex-col lg:w-auto"
          >
            <div className="relative aspect-[158/230] w-full lg:aspect-[235/341]">
              <Photo
                src={photo.src}
                mobileSrc={card.mobilePhoto?.src}
                alt={photo.alt}
                mobileAlt={card.mobilePhoto?.alt}
                sizes="(min-width: 64rem) 20vw, 50vw"
              />
            </div>
            <h3 className="mt-[15px] font-sans text-[11px] font-semibold uppercase leading-[13px] lg:mt-[22px] lg:min-h-[118px] xl:min-h-[89px] lg:text-lg lg:leading-[22px]">
              {card.title}
            </h3>
            <p className="mt-1.5 text-[9px] leading-[11px] lg:mt-0 lg:min-h-[140px] lg:text-sm lg:leading-[18px] xl:text-base xl:leading-5">
              {card.text}
            </p>
            <button
              type="button"
              aria-label={`Discover ${card.title}`}
              onClick={() => popUps.current[index]?.showModal()}
              // The pseudo-element makes the whole card clickable.
              className="mt-auto w-fit cursor-pointer pt-[13px] text-[9px] font-semibold uppercase leading-[11px] underline before:absolute before:inset-0 lg:pt-4 lg:text-base lg:leading-5"
            >
              Discover
            </button>
          </article>
        ))}
      </Carousel>

      {EXCURSIONS.map((excursion, index) => (
        <dialog
          key={excursion.title}
          ref={(element) => {
            popUps.current[index] = element;
          }}
          aria-label={excursion.title}
          className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-background text-left text-foreground transition duration-500 motion-reduce:transition-none starting:open:translate-y-16 starting:open:opacity-0"
        >
          <ExcursionPopUp {...excursion} />
        </dialog>
      ))}
    </>
  );
}
