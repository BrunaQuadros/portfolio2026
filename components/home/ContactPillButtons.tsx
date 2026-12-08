"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { EASE_OUT_SOFT } from "@/components/motion/Reveal";

// The two big outlined pill buttons at the bottom of the homepage
// (after emanuelserbanoiu.com, in the portfolio green instead of yellow):
// - LinkedIn (opens in a new tab) and Email (copies the address).
// - Resting: green outline and green text, transparent inside.
// - Hover: a green circle grows up from the bottom edge and fills the pill,
//   the text turns white, or black in dark mode where the green is lighter
//   (fill 240ms, text 200ms). Touch screens skip it.
// - Press: the pill shrinks to 98% (140ms springy).
// - Email click: copies, fills the pill, and swaps "Email" for "Copied" with
//   a small blur and scale cross-fade (250ms). Back to "Email" after 1.5s.
// - Reduced motion: every change is instant.
// Sizes scale with the screen: 40px text from 1440px wide, 20px on small
// tablets, and a little less on phones so both pills stay side by side.

const COPIED_MS = 1500;

// The pill itself. Outline drawn as an inset shadow so it never adds size.
const pillClasses =
  "group/pill relative isolate inline-grid max-w-full cursor-pointer select-none place-items-center overflow-hidden rounded-full font-inter-optical [font-variation-settings:'opsz'_32] text-[length:clamp(16px,6.25vw-5px,20px)] sm:text-[length:clamp(20px,2.7778vw,40px)] font-normal leading-[1.2] text-portfolio-green antialiased shadow-[inset_0_0_0_clamp(2.5px,0.2778vw,4px)_var(--color-portfolio-green)] [transition:color_200ms_cubic-bezier(0.12,0.23,0.5,1),scale_140ms_cubic-bezier(0.22,1,0.36,1)] hover:text-white dark:hover:text-portfolio-ink active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-portfolio-green motion-reduce:transition-none data-[copied=true]:text-white dark:data-[copied=true]:text-portfolio-ink";

// The growing fill circle: parked as a small dot just under the pill, grows up
// to cover it on hover (or while "Copied" shows).
const fillClasses =
  "pointer-events-none absolute left-[-20%] top-full -z-10 aspect-square w-[140%] origin-top translate-y-[2px] scale-[0.15] rounded-full bg-portfolio-green transition-[translate,scale] duration-[240ms] ease-[cubic-bezier(0.12,0.23,0.5,1)] group-hover/pill:-translate-y-[65%] group-hover/pill:scale-100 group-data-[copied=true]/pill:-translate-y-[65%] group-data-[copied=true]/pill:scale-100 motion-reduce:transition-none";

// Label + icon row. Padding in em so it scales with the text.
const contentClasses =
  "col-start-1 row-start-1 inline-flex items-center justify-center gap-[0.4em] py-[0.5375em] transition-[opacity,scale,filter] duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

function PillIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="size-[1.1em] shrink-0"
    >
      {children}
    </svg>
  );
}

const ArrowUpRightIcon = () => (
  <PillIcon>
    <path d="M6 18L18 6M18 6H9M18 6V15" />
  </PillIcon>
);

const CopyIcon = () => (
  <PillIcon>
    <path d="M16 12.9V17.1C16 20.6 14.6 22 11.1 22H6.9C3.4 22 2 20.6 2 17.1V12.9C2 9.4 3.4 8 6.9 8H11.1C14.6 8 16 9.4 16 12.9Z" />
    <path d="M22 6.9V11.1C22 14.6 20.6 16 17.1 16H16V12.9C16 9.4 14.6 8 11.1 8H8V6.9C8 3.4 9.4 2 12.9 2H17.1C20.6 2 22 3.4 22 6.9Z" />
  </PillIcon>
);

const CopiedIcon = () => (
  <PillIcon>
    <path d="M22 11.1V6.9C22 3.4 20.6 2 17.1 2H12.9C9.4 2 8 3.4 8 6.9V8H11.1C14.6 8 16 9.4 16 12.9V16H17.1C20.6 16 22 14.6 22 11.1Z" />
    <path d="M16 17.1V12.9C16 9.4 14.6 8 11.1 8H6.9C3.4 8 2 9.4 2 12.9V17.1C2 20.6 3.4 22 6.9 22H11.1C14.6 22 16 20.6 16 17.1Z" />
    <path d="M6.08008 15L8.03008 16.95L11.9201 13.05" />
  </PillIcon>
);

type ContactPillButtonsProps = {
  linkedin: { label: string; href: string };
  email: { label: string; address: string; copiedLabel: string };
};

export function ContactPillButtons({ linkedin, email }: ContactPillButtonsProps) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Clear a pending timer if the page is left while "Copied" shows.
  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email.address);
      setCopied(true);
      clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopied(false), COPIED_MS);
    } catch {
      // Browser refused clipboard access: open the mail app instead.
      window.location.href = `mailto:${email.address}`;
    }
  };

  return (
    // Entrance on scroll: grows from 90% size and 90% opacity (600ms
    // ease-out-soft). Under reduced motion it is simply shown.
    <motion.nav
      aria-label="Get in touch"
      data-reveal=""
      initial={{ opacity: 0.9, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px 40px 0px" }}
      transition={{ duration: 0.6, ease: EASE_OUT_SOFT }}
      className="motion-reduce:transform-none! motion-reduce:opacity-100! flex w-full flex-wrap items-center gap-[clamp(12px,1.6667vw,24px)]"
    >
      <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className={pillClasses}>
        <span aria-hidden className={fillClasses} />
        <span className={`${contentClasses} pl-[1.55em] pr-[1.32em]`}>
          <span className="whitespace-nowrap">{linkedin.label}</span>
          <ArrowUpRightIcon />
        </span>
      </a>

      <button type="button" onClick={copyEmail} data-copied={copied} className={pillClasses}>
        <span aria-hidden className={fillClasses} />
        {/* "Email": blurs out and grows slightly while "Copied" shows. */}
        <span
          className={`${contentClasses} pl-[1.55em] pr-[1.45em] ${copied ? "pointer-events-none scale-[1.12] opacity-0 blur-[4px]" : ""}`}
        >
          <span className="whitespace-nowrap">{email.label}</span>
          <CopyIcon />
        </span>
        {/* "Copied": blurred and small until the email is copied. */}
        <span
          aria-hidden
          className={`${contentClasses} pointer-events-none pl-[1.1em] pr-[1.05em] ${copied ? "" : "scale-[0.75] opacity-0 blur-[4px]"}`}
        >
          <span className="whitespace-nowrap">{email.copiedLabel}</span>
          <CopiedIcon />
        </span>
      </button>

      {/* Screen reader announcement, only filled in when the email is copied. */}
      <span aria-live="polite" className="sr-only">
        {copied ? email.copiedLabel : ""}
      </span>
    </motion.nav>
  );
}
