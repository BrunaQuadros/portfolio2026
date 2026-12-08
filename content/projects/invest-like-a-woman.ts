import type { InvestLikeAWomanContent } from "./types";

const IMG = "/images/case-studies/invest-like-a-woman";

// Invest Like a Woman case study copy. First draft (2026-12-08), not yet
// approved by the owner. Facts come from the project's own code history and
// design docs. Still missing, to add only with the owner's facts: team,
// results and learnings. Text in [brackets] is a gap to fill before publishing.
export const investLikeAWoman: InvestLikeAWomanContent = {
  sectionNav: [
    { id: "context", label: "Context" },
    { id: "approach", label: "My approach" },
    { id: "solution", label: "Solution" },
  ],
  meta: {
    slug: "invest-like-a-woman",
    title: "Growing a community to 50+ members",
    description:
      "How I designed and coded the members' platform of ILG, a financial education company for Brazilian women.",
    year: "2026",
  },
  hero: {
    logo: { src: `${IMG}/logo.svg`, alt: "ILG logo" },
    headingLine1: "Growing a community",
    headingLine2: "to 50+ members",
    description: [
      "ILG teaches Brazilian women to invest. I ",
      { text: "designed and coded", accent: true },
      " the platform where they learn, practice and meet.",
    ],
    image: {
      src: `${IMG}/home-dashboard.webp`,
      alt: "Platform home page greeting Bruna, with a card to continue the last lesson and the next lesson below it",
      width: 1800,
      height: 1148,
    },
  },
  roleInfo: {
    role: { title: "Founding Product Designer", subtitle: "Design and code" },
    timeline: { title: "Ongoing", subtitle: "Since 2026" },
    team: { title: "[Team]", subtitle: "[to confirm]" },
    space: { title: "EdTech", subtitle: "Personal finance" },
    impact: [
      [
        "Shipped ",
        { text: "learning paths, an investor quiz, tools and a community feed", bold: true },
        " on one platform.",
      ],
      [
        "Created a ",
        { text: "live design system", bold: true },
        " that documents the product's colors, type and components.",
      ],
    ],
  },
  context: {
    eyebrow: "Context",
    heading: "Guided, not lectured",
    paragraphs: [
      ["The members are Brazilian women, from first-time to intermediate investors."],
      [
        "They need lessons, calculators, market news and each other. ",
        { text: "And a clear place to start.", bold: true },
      ],
    ],
    challenge: [
      "How can we bring learning, tools and community together and ",
      { text: "always show her the next step?", accent: true },
    ],
  },
  approach: {
    eyebrow: "My approach",
    heading: "One system, from design to code",
    cards: [
      {
        heading: "Set the rules first",
        body: "I turned colors, type and components into a live design system inside the product.",
      },
      {
        heading: "Design in the real product",
        body: "I built the screens in code, so every decision was tested with real content.",
      },
      {
        heading: "Ship small, keep refining",
        body: "I released in small steps, then came back to navigation, lessons and the home page.",
      },
    ],
  },
  solution: {
    eyebrow: "Solution",
    heading: "Every screen points to what's next",
    blocks: [
      {
        heading: "Pick up where she left off",
        body: "Home opens with her last lesson, her progress and one button to continue.",
        image: {
          src: `${IMG}/home-dashboard.webp`,
          alt: "Home page with a Continue button on the last lesson, a streak card and the next live session",
          width: 1800,
          height: 1148,
        },
      },
      {
        heading: "A quiz that ends in a plan",
        body: "She gets her investor profile, then ordered steps: emergency fund first, allocation second.",
        image: {
          src: `${IMG}/investor-quiz-result.webp`,
          alt: "Quiz result showing the profile A Prudente, its expected return and risk, and numbered next steps",
          width: 1800,
          height: 1148,
        },
      },
      {
        heading: "Finishing leads to the next path",
        body: "Each completed path gives her a certificate and suggests where to go next.",
        image: {
          src: `${IMG}/path-certificate.webp`,
          alt: "Completion page with a certificate in Bruna's name for the asset classes path and a download button",
          width: 1800,
          height: 1148,
        },
      },
    ],
  },
};
