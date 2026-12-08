"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { HomeSectionTitle, type HomeSectionTitleText } from "@/components/home/HomeSectionTitle";
import { EASE_OUT_SOFT } from "@/components/motion/Reveal";
import type { ExperienceEntry } from "@/content/home";

// Work history as a chart, after emanuelserbanoiu.com, in the portfolio
// colors: a title over a grey card, one row per job (newest first), and a bar
// showing when each job happened.
//
// From lg: (desktop): logo and name on the left, bar on the right. Hovering a
// row (or reaching it with Tab) fades the others to 35%, shows a dotted line
// per year, and shows the role, dates and field next to the bar.
// Below lg: there is no hover, so each row shows everything: name, role,
// dates and field, then the bar underneath.
//
// Entrance: bars draw from left to right, oldest job first, 110ms apart.
// Reduced motion shows everything in place (motion-reduce: classes).

const ROW_STAGGER_SECONDS = 0.11;

// `order` counts from the oldest job (0) to the newest.
const nameVariants: Variants = {
  hidden: { opacity: 0, x: -12 },
  shown: (order: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASE_OUT_SOFT, delay: order * ROW_STAGGER_SECONDS },
  }),
};

// 12px is the smaller of the two bar radii (phones), so corners are never cut.
const barVariants: Variants = {
  hidden: { clipPath: "inset(0% 100% 0% 0% round 12px)" },
  shown: (order: number) => ({
    clipPath: "inset(0% 0% 0% 0% round 12px)",
    transition: { duration: 0.9, ease: EASE_OUT_SOFT, delay: order * ROW_STAGGER_SECONDS },
  }),
};

// Everything in a row that fades while another row is hovered or focused.
const dimClasses =
  "transition-opacity duration-[350ms] ease-out-soft motion-reduce:transition-none lg:group-has-[li:hover]/chart:opacity-35 lg:group-has-[li:focus-visible]/chart:opacity-35 lg:group-hover/row:opacity-100! lg:group-focus-visible/row:opacity-100!";

type ExperienceChartProps = {
  title: HomeSectionTitleText;
  entries: ExperienceEntry[];
};

export function ExperienceChart({ title, entries }: ExperienceChartProps) {
  const firstYear = Math.floor(Math.min(...entries.map((entry) => entry.start)));
  const lastYear = Math.ceil(Math.max(...entries.map((entry) => entry.end)));
  const yearCount = lastYear - firstYear;
  // Where a date falls across the chart, e.g. "28.5%"
  const toPercent = (year: number) => `${((year - firstYear) / yearCount) * 100}%`;

  return (
    // As wide as the paragraphs around it: 1024px, centered (owner's direction)
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 lg:gap-8">
      <HomeSectionTitle {...title} />

      <motion.div
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.3 }}
        className="group/chart relative rounded-case-mobile bg-portfolio-grey-50 p-6 font-inter-optical [font-variation-settings:'opsz'_32] sm:rounded-case-xl sm:p-10"
      >
        {/* One dotted line per year, only while a row is hovered or focused.
            left-90 = 40px card padding + the 320px name column. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-10 left-90 right-10 hidden opacity-0 transition-opacity duration-300 ease-out-soft group-has-[li:focus-visible]/chart:opacity-100 group-has-[li:hover]/chart:opacity-100 motion-reduce:transition-none lg:block"
        >
          {Array.from({ length: yearCount + 1 }, (_, i) => (
            <span
              key={i}
              style={{ "--line-left": toPercent(firstYear + i) } as CSSProperties}
              className="absolute inset-y-0 left-(--line-left) w-1 -translate-x-1/2 bg-[radial-gradient(circle,var(--color-portfolio-grey-400)_1.5px,transparent_2px)] bg-size-[4px_10px] bg-repeat-y"
            />
          ))}
        </div>

        {/* Desktop rows are 52px tall, 12px apart. The 12px is padding inside
            the rows (-my-1.5 evens it out), so moving the mouse down the list
            never falls in a gap. */}
        <ol aria-label="Work experience" className="relative flex flex-col gap-10 lg:-my-1.5 lg:gap-0">
          {entries.map((entry, index) => (
            <ExperienceRow
              key={entry.company}
              entry={entry}
              order={entries.length - 1 - index}
              barLeft={toPercent(entry.start)}
              barRight={toPercent(firstYear + lastYear - entry.end)}
              // Details go on the side of the bar with more room
              detailsSide={entry.start - firstYear > lastYear - entry.end ? "left" : "right"}
            />
          ))}
        </ol>
      </motion.div>
    </div>
  );
}

type ExperienceRowProps = {
  entry: ExperienceEntry;
  order: number;
  // Distance from each end of the chart to the bar
  barLeft: string;
  barRight: string;
  detailsSide: "left" | "right";
};

function ExperienceRow({ entry, order, barLeft, barRight, detailsSide }: ExperienceRowProps) {
  const barColors = entry.current
    ? "border-portfolio-green bg-portfolio-green/20 group-hover/row:bg-portfolio-green/25"
    : "border-portfolio-grey-500 bg-portfolio-grey-500/20 group-hover/row:bg-portfolio-grey-500/25";

  const detailsPosition =
    detailsSide === "left"
      ? "right-[calc(100%-var(--bar-left)+14px)] text-right translate-x-1"
      : "left-[calc(100%-var(--bar-right)+14px)] -translate-x-1";

  return (
    <li
      // Focusable so keyboard and touch visitors can also open the details
      tabIndex={0}
      style={{ "--bar-left": barLeft, "--bar-right": barRight } as CSSProperties}
      className="group/row flex flex-col gap-3 rounded-case-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-portfolio-green lg:flex-row lg:items-center lg:gap-0 lg:py-1.5"
    >
      <div className={`lg:w-80 lg:shrink-0 ${dimClasses}`}>
        <motion.div
          data-reveal=""
          custom={order}
          variants={nameVariants}
          className="flex items-center gap-3.5 motion-reduce:transform-none! motion-reduce:opacity-100!"
        >
          <span className={`relative size-7 shrink-0 overflow-hidden rounded-md ${entry.logo.tileClass}`}>
            <Image
              src={entry.logo.src}
              alt=""
              width={88}
              height={88}
              className={`absolute max-w-none ${entry.logo.imageClass}`}
            />
          </span>
          <span className="whitespace-nowrap text-xl text-portfolio-grey-900 lg:text-[28px] lg:leading-[34px]">
            {entry.company}
          </span>
        </motion.div>
      </div>

      {/* Phones and tablets: role and field always visible */}
      <p className="text-base text-portfolio-grey-900 lg:hidden">
        {entry.role}
        <span className="block text-sm text-portfolio-grey-600">
          {entry.dates} · {entry.field}
        </span>
      </p>

      <div className="relative h-8 lg:h-13 lg:flex-1">
        {/* Card-colored backing, so the dotted lines never show through a bar */}
        <span aria-hidden className="absolute inset-y-0 left-(--bar-left) right-(--bar-right) rounded-case-md bg-portfolio-grey-50 lg:rounded-2xl" />
        <span aria-hidden className={`absolute inset-y-0 left-(--bar-left) right-(--bar-right) ${dimClasses}`}>
          <motion.span
            data-reveal=""
            custom={order}
            variants={barVariants}
            className={`absolute inset-0 rounded-case-md border-3 transition-colors duration-300 motion-reduce:[clip-path:none]! lg:rounded-2xl ${barColors}`}
          />
        </span>

        {/* Desktop: role, dates and field next to the bar, on hover or focus */}
        <p
          className={`pointer-events-none absolute top-0 hidden whitespace-nowrap bg-portfolio-grey-50 text-lg text-portfolio-grey-900 opacity-0 transition-[opacity,translate] duration-[250ms] ease-out-soft group-hover/row:translate-x-0 group-hover/row:opacity-100 group-focus-visible/row:translate-x-0 group-focus-visible/row:opacity-100 motion-reduce:transition-none lg:block ${detailsPosition}`}
        >
          <span className={entry.current ? "text-portfolio-green" : ""}>{entry.role}</span>
          <span className="block text-base text-portfolio-grey-600">
            {entry.dates} · {entry.field}
          </span>
        </p>
      </div>
    </li>
  );
}
