// Homepage copy and assets. Wording is preserved verbatim from the approved
// Figma design (Portfolio 2026, Homepage frame); only markup was adapted.

const IMG = "/images/home";
const FAIRCADO_IMG = "/images/case-studies/faircado";

type ImageAsset = { src: string; alt: string };

// startAt: second of the clip shown while the card is not hovered.
type VideoAsset = { src: string; alt: string; startAt: number };

// Two phone mockups (image + video frozen until hover), or one wide panel
// with a website screenshot (still image or hover-play video) on a
// brand-colored background.
export type ProjectCardMedia =
  | {
      kind: "phones";
      image: ImageAsset;
      video: VideoAsset;
    }
  | {
      kind: "panel";
      // A video here starts once the card is scrolled into view, see AutoPlayVideo.
      screen: ({ type: "image" } & ImageAsset) | ({ type: "video"; startAt?: number } & ImageAsset);
      // "bottom": screenshot inset at the top and cropped below.
      // "fill": covers the whole panel, for videos with their own background.
      crop: "bottom" | "fill";
      // Tailwind background class using a color token from globals.css.
      backgroundClass: string;
      // Adds a 1px grey stroke (portfolio-grey-200) around the panel.
      bordered?: boolean;
    };

export type HomeProjectCard = {
  href: string;
  // logoBackgroundClass: optional brand-colored square behind the logo, for
  // logos that sit inset on a tile (eco.mio).
  company: { logo: ImageAsset; logoBackgroundClass?: string; name: string };
  headingLine1: string;
  headingLine2: string;
  descriptionLine1: string;
  descriptionLine2: string;
  highlights: { icon: ImageAsset; label: string }[];
  media: ProjectCardMedia;
  // Case study not published yet: the card isn't clickable and the mouse
  // cursor shows these words. Remove it to make the card a link again.
  comingSoonLabel?: string;
};

// A paragraph split into pieces so some words can be bold.
export type TextSegment = { text: string; bold?: boolean };

export type ExperienceEntry = {
  dates: string;
  // Where the bar starts and ends in the chart, in years. Decimals are months:
  // 2024.5 is July 2024. Only whole years are known so far, so each bar runs
  // from January to January, and the current job runs to the end of 2026.
  start: number;
  end: number;
  // A job she has now, in green
  current?: boolean;
  role: string;
  company: string;
  // What the company does
  field: string;
  logo: {
    src: string;
    // Tailwind background class (color token) for the square tile behind the logo
    tileClass: string;
    // Size and position of the logo inside its tile, copied from Figma
    imageClass: string;
  };
};

export const home = {
  header: {
    // Stacked on two lines, top left
    nameLine1: "bruna",
    nameLine2: "quadros",
    // Copies the email and shows the confirmation instead of opening a mail app
    contact: { label: "Email", email: "bruna.quadros@gmail.com", confirmation: "Email copied" },
    // Opens in a new tab
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/bruna-todeschini-de-quadros-53922150/",
    },
  },
  hero: {
    // Reads: "Hi, I'm Bruna, senior product designer with work across
    // consumer apps, B2B SaaS, and EdTech" (Dec 2026 wording, no emojis;
    // only the portrait photo stays inline.)
    // 3D waving hand before "Hi": Apple emoji pose rendered in a soft 3D
    // clay style (owner generated it with ChatGPT, thiings.co style as the
    // texture reference). Decorative, so empty alt.
    wave: { src: `${IMG}/emoji-wave-hand-3d-v2.webp`, alt: "" },
    greeting: "Hi, I'm Bruna,",
    portrait: {
      src: `${IMG}/portrait-bruna-cutout.png`,
      // Dark mode copy with the white halo around the hair cleaned up
      darkSrc: `${IMG}/portrait-bruna-cutout-dark.png`,
      // Slides in on hover over the portrait
      hoverSrc: `${IMG}/portrait-bruna-hover.webp`,
      alt: "Portrait of Bruna",
    },
    // In green
    accent: "senior product designer",
    across: "with work across",
    // The small browser window (HeroBrowserCard) sits between these two
    fields: "consumer apps, B2B SaaS, and",
    lastField: "EdTech",
  },
  projects: [
    {
      href: "/case-studies/faircado",
      company: {
        logo: { src: `${FAIRCADO_IMG}/logo-faircado.svg`, alt: "" },
        name: "faircado",
      },
      headingLine1: "Redefining visual search:",
      headingLine2: "from MVP to star feature",
      descriptionLine1: "How I drove image search adoption from 40% to 89%",
      descriptionLine2: "on a second-hand shopping app.",
      highlights: [
        { icon: { src: `${IMG}/icon-highlight-designer.png`, alt: "" }, label: "Senior product designer" },
        { icon: { src: `${IMG}/icon-highlight-zero-to-one.png`, alt: "" }, label: "0 → 1 product" },
        { icon: { src: `${IMG}/icon-highlight-adoption.png`, alt: "" }, label: "40% → 89% adoption" },
        { icon: { src: `${IMG}/icon-highlight-cart.png`, alt: "" }, label: "E-commerce · consumer app" },
      ],
      media: {
        kind: "phones",
        image: {
          src: `${IMG}/faircado-phone-model-training.png`,
          alt: "Faircado app scanning a photo of a pink sweater with the image search camera",
        },
        video: {
          src: "/videos/case-studies/faircado/refine-text-search.mp4",
          alt: "Faircado image search results being refined with a text query",
          startAt: 3,
        },
      },
    },
    {
      href: "/case-studies/eco-mio",
      company: {
        logo: { src: `${IMG}/logo-eco-mio.jpg`, alt: "" },
        logoBackgroundClass: "bg-eco-mio-blue-500",
        name: "eco.mio",
      },
      headingLine1: "Automating sales demos",
      headingLine2: "to cut 30h of work/month",
      descriptionLine1: "How I built a client-ready demo maker that turned 5 hours",
      descriptionLine2: "of work into 30 minutes at a B2B climate tech company.",
      highlights: [
        { icon: { src: `${IMG}/icon-highlight-designer.png`, alt: "" }, label: "AI Product Engineer" },
        { icon: { src: `${IMG}/icon-highlight-bolt.png`, alt: "" }, label: "Streamlining a cross-team process" },
        { icon: { src: `${IMG}/icon-highlight-adoption.png`, alt: "" }, label: "5-hour process → 30 minutes" },
        { icon: { src: `${IMG}/icon-highlight-tree.png`, alt: "" }, label: "Climate tech · B2B SaaS" },
      ],
      media: {
        kind: "panel",
        screen: {
          type: "video",
          src: "/videos/home/eco-mio-demo-studio-new-demo-flow.mp4",
          // Resting frame and play start: 1.7s, half a second before the
          // "New demo" click (owner's pick). The video plays from here only
          // while the card is hovered.
          startAt: 1.7,
          alt: "Demo Studio: creating a new flight demo for a client by entering a name, picking Flight and confirming, then the demo is created and ready to edit",
        },
        crop: "fill",
        backgroundClass: "bg-eco-mio-blue-500",
        bordered: true,
      },
    },
    {
      href: "/case-studies/invest-like-a-woman",
      // To publish: remove this line, add the case study back to
      // caseStudyOrder.ts, and remove `robots` and `notFound` from its page.tsx.
      comingSoonLabel: "Coming soon",
      company: {
        logo: { src: "/images/case-studies/invest-like-a-woman/logo.svg", alt: "" },
        name: "ILG",
      },
      headingLine1: "Growing a community",
      headingLine2: "to 50+ members",
      descriptionLine1: "Solo building an online investment platform for women,",
      descriptionLine2: "with R$47,000 in revenue and growing.",
      highlights: [
        { icon: { src: `${IMG}/icon-highlight-designer.png`, alt: "" }, label: "Founding product designer" },
        // \u2060 is invisible: it keeps "end-to-end" on one line on phones.
        { icon: { src: `${IMG}/icon-highlight-bolt.png`, alt: "" }, label: "Designed and coded end-\u2060to-\u2060end" },
        // Numbers from the owner, 2026-12-08
        { icon: { src: `${IMG}/icon-highlight-adoption.png`, alt: "" }, label: "50+ members · R$47,000 revenue" },
        { icon: { src: `${IMG}/emoji-mobile-phone.png`, alt: "" }, label: "EdTech · membership platform" },
      ],
      media: {
        kind: "panel",
        screen: {
          // Made from the Figma frame "Comunidade / Home (PT)", translated to
          // English only in the video. The window runs to the bottom edge of the card.
          // Plays while the card is hovered, like eco.mio.
          type: "video",
          src: "/videos/home/invest-like-a-woman-home-scroll.mp4",
          alt: "Scrolling through the platform's home page: the current lesson, mentorships, talks, tools and market news",
        },
        crop: "fill",
        backgroundClass: "bg-ilw-wine-900",
        bordered: true,
      },
    },
    // Impact Hero card removed for now (Nov 2026) until its case study
    // exists. Its logo, portal image and color token are still in place;
    // the card's content is in git history (commit 0e50db6, content/home.ts).
  ] satisfies HomeProjectCard[],

  // Paragraph right before the work timeline. Ending reworded by the owner, 2026-12-08.
  experienceIntro: [
    { text: "With over " },
    { text: "6 years of experience in Product Design,", bold: true },
    { text: " including co-founding a design studio, I thrive on " },
    { text: "strategy, outcomes and systems", bold: true },
    { text: " beyond aesthetics." },
  ] satisfies TextSegment[],

  // Paragraph that introduces the older projects right below it
  // (three lines on desktop)
  archiveIntro: [
    { text: "Beyond product, I design " },
    { text: "brands, websites and design systems.", bold: true },
    { text: " Here's more of my work, from an impact-tech company to a renewable energy platform in Germany." },
  ] satisfies TextSegment[],

  // Older projects (ArchiveProjects), left to right. Names, descriptions and
  // covers come from the previous portfolio's project list.
  archive: {
    // Only read by screen readers: the paragraph above already introduces them
    title: "From the archives",
    projects: [
      {
        name: "Impact Hero",
        description: "Branding, website & product design for an impact-tech company",
        cover: "/images/case-studies/impact-hero/cover.webp",
        href: "/case-studies/impact-hero",
      },
      {
        name: "GridLink",
        description: "B2B SaaS dashboard for an online platform connecting renewable energy projects in Germany",
        cover: "/images/case-studies/gridlink/cover.webp",
        href: "/case-studies/gridlink",
      },
      {
        name: "Crypto",
        description: "Mobile app redesign for a European NFT marketplace",
        cover: "/images/case-studies/crypto/cover.webp",
        href: "/case-studies/crypto",
      },
    ],
  },

  // Title of ExperienceChart (not on the page now): first part in green, second in grey
  experienceTitle: { accent: "6+ years,", rest: "strategy beyond aesthetics" },

  // Work timeline (ExperienceTimeline), newest first. `start`, `end` and
  // `current` are only used by ExperienceChart, which is not on the page now.
  experience: [
    {
      dates: "2026 - Now",
      start: 2026,
      end: 2027,
      current: true,
      role: "Senior Product Designer",
      company: "eco.mio",
      field: "Corporate travel booking",
      logo: {
        src: `${IMG}/logo-timeline-eco-mio.png`,
        tileClass: "bg-eco-mio-blue-500",
        // Mark about 3px bigger than in Figma (owner's direction): image
        // scaled up from 152.51% to 170%, kept centered in the tile.
        imageClass: "left-[-34.3%] top-[-35%] size-[170%]",
      },
    },
    {
      // Started at the same time as eco.mio (owner).
      dates: "2026 - Now",
      start: 2026,
      end: 2027,
      current: true,
      role: "Founding Product Designer",
      // The short name the owner uses everywhere (2026-12-08)
      company: "ILG",
      field: "Community and financial education for Brazilian women in Europe",
      logo: {
        // Star favicon from Figma (ILG Platform DS); the file has its own background
        src: "/images/case-studies/invest-like-a-woman/logo.svg",
        tileClass: "",
        imageClass: "inset-0 size-full",
      },
    },
    {
      dates: "2024 - 2026",
      start: 2024,
      end: 2026,
      role: "Product Designer → Senior Product Designer",
      company: "Faircado",
      field: "Second-hand shopping app",
      logo: {
        src: `${IMG}/logo-timeline-faircado.png`,
        tileClass: "bg-faircado-green-400",
        imageClass: "left-[10.02%] top-[9.36%] size-[79.71%]",
      },
    },
    {
      dates: "2022 - 2024",
      start: 2022,
      end: 2024,
      role: "Senior Product Designer",
      company: "Impact Hero",
      field: "Climate Tech",
      logo: {
        src: `${IMG}/logo-timeline-impact-hero.png`,
        // Light tile in both themes (grey-900 is the near-white grey in dark mode)
        tileClass: "bg-portfolio-grey-100 dark:bg-portfolio-grey-900",
        imageClass: "left-[11.87%] top-[12.6%] size-[75.93%]",
      },
    },
    {
      dates: "2020 - 2022",
      start: 2020,
      end: 2022,
      role: "Co-Founder & Product Designer",
      company: "VanBruben",
      field: "Design Studio",
      logo: {
        src: `${IMG}/logo-timeline-vanbruben.png`,
        tileClass: "bg-portfolio-ink dark:bg-portfolio-grey-100",
        // V about 3px smaller than in Figma (owner's direction): image
        // scaled down from 77.09% to 70.85%, kept centered in the tile.
        imageClass: "left-[15.33%] top-[14.83%] size-[70.85%]",
      },
    },
  ] satisfies ExperienceEntry[],

  // Last section of the homepage. Same wording and
  // two-line split as emanuelserbanoiu.com's closing section (owner's
  // direction, 2026-12-02). Email copies header.contact.email; LinkedIn
  // opens header.linkedin.href.
  closing: {
    line1: "Let's connect, I'm",
    line2: "only one click away",
    linkedinLabel: "LinkedIn",
    emailLabel: "Email",
    copiedLabel: "Copied",
  },
};
