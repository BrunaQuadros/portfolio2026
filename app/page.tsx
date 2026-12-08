import type { Metadata } from "next";
import Image from "next/image";
import { home } from "@/content/home";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { ArchiveProjects } from "@/components/home/ArchiveProjects";
import { ProjectCard } from "@/components/home/ProjectCard";
import { ProjectStack } from "@/components/home/ProjectStack";
import { ExperienceTimeline } from "@/components/home/ExperienceTimeline";
import { StatementParagraph } from "@/components/home/StatementParagraph";
import { DotGrid } from "@/components/home/DotGrid";
import { ClosingContact } from "@/components/home/ClosingContact";
import { HeroBrowserCard } from "@/components/home/HeroBrowserCard";
import { RevealNoScript } from "@/components/motion/Reveal";

// Link preview for the homepage (WhatsApp, Telegram, LinkedIn, Slack...):
// shows the name as the title and "Product Designer" underneath. Set here,
// not in the layout, so case study links keep their own previews.
export const metadata: Metadata = {
  openGraph: {
    title: "Bruna Todeschini de Quadros",
    description: "Product Designer",
    url: "https://www.brunatquadros.com/",
    siteName: "Bruna Todeschini de Quadros",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Bruna Todeschini de Quadros",
    description: "Product Designer",
  },
};

// Portrait swap animation (inspired by emanuelserbanoiu.com), triggered by
// hovering the portrait itself (the frame is a `group`):
// - the original photo stays in place
// - on hover, the new photo slides in from the right and covers it, landing
//   with a slight springy overshoot ("Settle" curve, DESIGN.md "Motion")
// - on leave, it slides back out to the right
// Under reduced motion there is no movement, the new photo just fades in.
const SWAP_TRANSITION =
  "transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:translate-x-0 motion-reduce:duration-150 motion-reduce:ease-out";
const HOVER_PHOTO_SHOWN =
  "translate-x-full opacity-0 motion-safe:opacity-100 group-hover:translate-x-0 group-hover:opacity-100";

// Hand wave on hover: one wave per hover (animate-hand-wave in globals.css),
// swinging from the wrist, low and right of center in this pose. No movement
// under reduced motion.
const HAND_WAVE = "cursor-default origin-[70%_85%] motion-safe:hover:animate-hand-wave";

// Inline emoji/portrait inside the hero sentence. Sized in em so they scale
// with the heading at every breakpoint (same approach as the Faircado hero
// star, see DESIGN.md "Inline heading icons").
function HeroInlineImage({
  src,
  alt,
  sizeClass,
  // Vertical position against the text. The default suits the 1.35em
  // portrait; smaller images pass their own value to stay centered.
  alignClass = "align-[-0.3em]",
  rounded = false,
  hoverSrc,
  darkSrc,
  hoverClass = "",
}: {
  src: string;
  alt: string;
  sizeClass: string;
  alignClass?: string;
  rounded?: boolean;
  // Optional second photo that slides in when the portrait is hovered (see SWAP_TRANSITION).
  hoverSrc?: string;
  // Optional dark mode version of the main image (shown instead of src in dark mode).
  darkSrc?: string;
  // Optional extra classes for the frame, e.g. a hover animation (the hand's wave).
  hoverClass?: string;
}) {
  const shape = `size-full object-cover ${rounded ? "rounded-full" : ""}`;
  return (
    <span
      // Both portraits are cut-outs, so the frame supplies the grey background.
      // overflow-hidden + the round shape clip the sliding photo to the circle.
      className={`relative mx-[0.1em] inline-block ${sizeClass} ${alignClass} ${hoverSrc ? "group cursor-pointer overflow-hidden bg-portfolio-grey-100" : ""} ${rounded ? "rounded-full" : ""} ${hoverClass}`}
    >
      <Image
        src={src}
        alt={alt}
        width={160}
        height={160}
        className={`${shape} ${darkSrc ? "dark:hidden" : ""}`}
      />
      {darkSrc && (
        <Image src={darkSrc} alt={alt} width={160} height={160} className={`hidden dark:block ${shape}`} />
      )}
      {hoverSrc && (
        <Image
          src={hoverSrc}
          alt=""
          aria-hidden
          width={160}
          height={160}
          className={`absolute inset-0 bg-portfolio-grey-100 ${SWAP_TRANSITION} ${HOVER_PHOTO_SHOWN} ${shape}`}
        />
      )}
    </span>
  );
}

export default function Home() {
  const { header, hero, projects, archiveIntro, archive, experienceIntro, experience, closing } = home;

  return (
    // `relative isolate` so the dot grid can sit behind every block on the
    // page (negative z-index) while staying above this white background.
    <div className="relative isolate flex flex-1 flex-col bg-white dark:bg-portfolio-grey-25">
      {/* Cursor dot grid (DotGrid, DESIGN.md "Motion"): behind the whole
          homepage. The project cards cover it, so the dots show around them. */}
      <DotGrid className="-z-10" />
      <RevealNoScript />
      <SiteHeader {...header} />

      <main className="mx-auto flex w-full max-w-[1220px] flex-col gap-24 px-4 pb-32 pt-24 sm:px-10 lg:gap-[106px] lg:pt-[271px]">
        {/* Hero sentence. One h1 with inline images and no fixed line
            breaks: every line takes as many words as fit. From lg: it runs 40px
            wider on the right (to the edge of the cards) so "consumer" fits on
            the second line.
            From lg: the size is 5.6vw capped at text-hero (70px, same as the case
            study titles), so small laptops shrink it instead of breaking a line.
            Left-aligned with the text inside the project cards below: the cards
            pad their copy 24px (phones), 0 net from sm: (40px padding minus the
            40px breakout) and 40px net from 1220px (80px minus 40px), the width
            where the cards go side by side. */}
        {/* Landing: the sentence fades in (no movement) just after the header drops in. */}
        <h1 className="motion-safe:animate-text-fade motion-safe:[animation-delay:200ms] w-full px-6 sm:px-0 lg:w-[calc(100%+2.5rem)] lg:pl-10 font-manrope text-[11vw] font-semibold leading-[1.4] tracking-[-0.04em] text-portfolio-grey-900 sm:text-[7vw] lg:text-[length:min(5.6vw,var(--text-hero))]">
          {/* Decorative 3D hand (empty alt), 1em: 20% smaller than the Faircado hero star.
              align -0.14em centers it on the capital letters (Manrope caps ~0.72em tall). */}
          <HeroInlineImage src={hero.wave.src} alt={hero.wave.alt} sizeClass="size-[1em]" alignClass="align-[-0.14em]" hoverClass={HAND_WAVE} />
          {hero.greeting}{" "}
          <HeroInlineImage src={hero.portrait.src} alt={hero.portrait.alt} hoverSrc={hero.portrait.hoverSrc} darkSrc={hero.portrait.darkSrc} sizeClass="size-[1.35em]" rounded />{" "}
          <span className="text-portfolio-green">{hero.accent}</span> {hero.across} {hero.fields}{" "}
          <HeroBrowserCard /> {hero.lastField}
        </h1>

        {/* Full-bleed container (DESIGN.md "Layout Containers"): breaks out of
            the section padding from sm: up so the panel reaches 1220px. Cards
            are spaced like case study sections (96px, 128px from sm:). */}
        <ProjectStack
          label="Selected work"
          // Landing: the first card's grey panel rises from below, last.
          // lg:-mt-10: 66px below the hero on desktop instead of the page's
          // 106px gap (owner's direction 2026-11-23); the gap below is set
          // on the next section.
          className="lg:-mt-10 motion-safe:[&>:first-child]:animate-hero-card-rise motion-safe:[&>:first-child]:[animation-delay:450ms] flex flex-col gap-24 sm:gap-32 sm:-mx-10 sm:w-[calc(100%+5rem)]"
        >
          {/* Desktop: the cards stack while scrolling. Phones: they rise in. */}
          {projects.map((project) => (
            <ProjectCard key={project.href} {...project} />
          ))}
        </ProjectStack>

        {/* About: paragraph and work timeline, paragraph and older projects.
            96px apart on phones, 128px from lg:. On phones the 24px side
            padding lines the text up with the hero and the card copy.
            lg:mt-[86px]: 192px below the case studies on desktop (106px page
            gap + 86px), the same space as above the closing section. */}
        <section aria-label="Experience and other projects" className="flex flex-col gap-24 px-6 sm:px-0 lg:mt-[86px] lg:gap-32">
          <StatementParagraph segments={experienceIntro} />
          <ExperienceTimeline entries={experience} />
          {/* Closer together: the paragraph introduces these projects */}
          <div className="flex flex-col gap-12 lg:gap-16">
            <StatementParagraph segments={archiveIntro} />
            <ArchiveProjects {...archive} />
          </div>
        </section>

        {/* Closing: "Let's connect, I'm only one click away" + LinkedIn and
            Email pill buttons. */}
        <ClosingContact
          line1={closing.line1}
          line2={closing.line2}
          linkedin={{ label: closing.linkedinLabel, href: header.linkedin.href }}
          email={{ label: closing.emailLabel, address: header.contact.email, copiedLabel: closing.copiedLabel }}
        />
      </main>
    </div>
  );
}
