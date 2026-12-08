import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { investLikeAWoman } from "@/content/projects/invest-like-a-woman";
import { NextProjectSection } from "@/components/case-study/NextProjectSection";
import { OverviewPanel } from "@/components/case-study/OverviewPanel";
import { RichText } from "@/components/case-study/RichText";
import { SectionHeading } from "@/components/case-study/SectionHeading";
import { StickyHero } from "@/components/case-study/StickyHero";
import { Reveal, RevealNoScript } from "@/components/motion/Reveal";
import { CaseStudySectionNav } from "@/components/navigation/CaseStudySectionNav";

// Brand berry for text, switching to the logo's pink on dark backgrounds.
const ACCENT_TEXT = "text-ilw-berry-600 dark:text-ilw-pink-200";
const ACCENT_BG = "bg-ilw-berry-600 dark:bg-ilw-pink-200";

// Lines headings up with the text inside the overview panel (docs/DESIGN.md,
// "Layout Containers"), same value as the other case studies.
const TEXT_COLUMN = { marginLeft: "var(--case-text-inset, max(0px, calc((100% - 975px) / 2 + 40px)))" };

const SECTION = "mx-auto w-full max-w-[1220px] px-4 sm:px-10";
const CARD_HEADING =
  "font-manrope text-[24px] font-bold leading-[32px] tracking-[-0.5px] text-portfolio-grey-900 sm:text-[28px] sm:leading-[38px]";
const CARD_BODY = "font-manrope text-[16px] leading-[26px] text-portfolio-grey-900 sm:text-[18px] sm:leading-[28px]";

export const metadata: Metadata = {
  title: investLikeAWoman.meta.title,
  description: investLikeAWoman.meta.description,
  // Coming soon: keep the draft out of search engines. Remove when published.
  robots: { index: false },
};

export default function InvestLikeAWomanCaseStudyPage() {
  // Coming soon: the draft only opens on your own computer (npm run dev). The
  // live site shows "page not found". Remove these lines when publishing.
  if (process.env.NODE_ENV === "production") notFound();

  const { meta, hero, roleInfo, context, approach, solution, sectionNav } = investLikeAWoman;

  return (
    <main className="flex flex-col gap-24 pb-32 sm:gap-32">
      <RevealNoScript />

      {/* Hero: text that recedes on scroll, then the platform on the wine panel */}
      <section className="mx-auto flex w-full max-w-[1220px] flex-col items-center gap-16 px-4 pt-20 sm:px-10 lg:gap-[110px] lg:pt-32">
        <StickyHero
          textClassName="flex w-full max-w-[968px] flex-col gap-10 lg:gap-16"
          text={
            <>
              <Image src={hero.logo.src} alt={hero.logo.alt} width={56} height={56} className="size-14" priority />
              <div className="flex flex-col gap-6">
                <h1 className="font-manrope text-[40px] font-bold leading-[1.1] tracking-[-1.5px] text-portfolio-grey-900 sm:text-[56px] lg:text-[70px] lg:leading-[88px] lg:tracking-[-2.1px]">
                  {hero.headingLine1}
                  <br className="hidden lg:block" /> {hero.headingLine2}
                </h1>
                <p className="font-manrope text-[22px] leading-[1.4] tracking-[-0.5px] text-portfolio-grey-900 sm:text-[28px] lg:text-[40px] lg:leading-[60px] lg:tracking-[-1.2px]">
                  <RichText segments={hero.description} accentClass={ACCENT_TEXT} />
                </p>
              </div>
            </>
          }
        >
          <div className="flex w-full items-center justify-center rounded-case-mobile bg-ilw-wine-900 p-4 sm:rounded-case-2xl sm:p-10 lg:rounded-case-3xl lg:p-20">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              width={hero.image.width}
              height={hero.image.height}
              sizes="(min-width: 1220px) 980px, 90vw"
              priority
              className="h-auto w-full rounded-case-md"
            />
          </div>
        </StickyHero>
      </section>

      <CaseStudySectionNav
        sections={sectionNav}
        accentTextClass={ACCENT_TEXT}
        accentBgClass={ACCENT_BG}
        slug={meta.slug}
      >
        <section id="overview" className={`scroll-mt-16 ${SECTION}`}>
          <OverviewPanel
            accentClass={ACCENT_TEXT}
            facts={[
              { label: "My Role", ...roleInfo.role },
              { label: "Timeline", ...roleInfo.timeline },
              { label: "Team", ...roleInfo.team },
              { label: "Space", ...roleInfo.space },
            ]}
            impact={roleInfo.impact}
          />
        </section>

        {/* Context, then the challenge in a grey panel */}
        <section id="context" className={`scroll-mt-16 flex flex-col gap-12 sm:gap-16 ${SECTION}`}>
          <div className="w-full lg:max-w-[592px]" style={TEXT_COLUMN}>
            <SectionHeading
              reveal
              eyebrow={context.eyebrow}
              heading={context.heading}
              accentClass={ACCENT_TEXT}
              body={
                <div className="flex flex-col gap-4">
                  {context.paragraphs.map((paragraph, i) => (
                    <p key={i}>
                      <RichText segments={paragraph} />
                    </p>
                  ))}
                </div>
              }
            />
          </div>
          <Reveal
            preset="card"
            className="rounded-case-mobile bg-portfolio-grey-50 p-6 sm:rounded-case-3xl sm:p-10 lg:p-20"
          >
            <p className="max-w-3xl font-manrope text-[28px] font-bold leading-[1.4] tracking-[-0.5px] text-portfolio-grey-900 lg:text-[36px]">
              <RichText segments={context.challenge} accentClass={ACCENT_TEXT} />
            </p>
          </Reveal>
        </section>

        {/* My approach: three cards */}
        <section id="approach" className={`scroll-mt-16 flex flex-col gap-12 sm:gap-16 ${SECTION}`}>
          <div className="w-full lg:max-w-[592px]" style={TEXT_COLUMN}>
            <SectionHeading reveal eyebrow={approach.eyebrow} heading={approach.heading} accentClass={ACCENT_TEXT} />
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
            {approach.cards.map((card, i) => (
              <Reveal
                key={card.heading}
                preset="card"
                index={i}
                className="flex flex-col gap-3 rounded-case-mobile bg-portfolio-grey-50 p-6 sm:rounded-case-2xl sm:p-10"
              >
                <h3 className={CARD_HEADING}>{card.heading}</h3>
                <p className={CARD_BODY}>{card.body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Solution: one panel per screen, text above the screenshot */}
        <section id="solution" className={`scroll-mt-16 flex flex-col gap-12 sm:gap-16 ${SECTION}`}>
          <Reveal preset="text">
            <SectionHeading
              eyebrow={solution.eyebrow}
              heading={solution.heading}
              align="center"
              accentClass={ACCENT_TEXT}
            />
          </Reveal>
          <div className="flex flex-col gap-6 lg:gap-7">
            {solution.blocks.map((block) => (
              <Reveal
                key={block.heading}
                preset="card"
                className="flex flex-col items-center gap-12 rounded-case-mobile bg-portfolio-grey-50 p-6 sm:rounded-case-3xl sm:p-10 lg:p-20"
              >
                <div className="flex max-w-[592px] flex-col gap-3 text-center">
                  <h3 className={CARD_HEADING}>{block.heading}</h3>
                  <p className={CARD_BODY}>{block.body}</p>
                </div>
                <Image
                  src={block.image.src}
                  alt={block.image.alt}
                  width={block.image.width}
                  height={block.image.height}
                  sizes="(min-width: 1220px) 980px, 90vw"
                  className="h-auto w-full rounded-case-md shadow-[0px_8px_24px_0px_rgba(0,0,0,0.12)]"
                />
              </Reveal>
            ))}
          </div>
        </section>
      </CaseStudySectionNav>

      <NextProjectSection slug={meta.slug} />
    </main>
  );
}
