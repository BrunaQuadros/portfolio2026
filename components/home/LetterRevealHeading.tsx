"use client";

import { motion, type Variants } from "motion/react";

// A heading whose letters rise in one after another when it scrolls into view
// (after emanuelserbanoiu.com's closing section): each letter starts 40px low
// and invisible, and moves up over 450ms, 25ms after the letter before it.
// Each line starts on its own, just before it scrolls into view.
// Under reduced motion the heading is simply shown. That is done in CSS
// (motion-reduce:), because the server can't know the visitor's setting and
// would otherwise send letters that stay hidden.

const LETTER_SECONDS = 0.45;
const LETTER_STAGGER_SECONDS = 0.025;
const LETTER_START_Y = 40;
const LETTER_EASE = [0.27, 0, 0.51, 1] as const;

const letterVariants: Variants = {
  hidden: { opacity: 0, y: LETTER_START_Y },
  shown: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: LETTER_SECONDS, ease: LETTER_EASE, delay: index * LETTER_STAGGER_SECONDS },
  }),
};

// One line, split into words (kept whole so a line never breaks mid-word)
// and each word into letters.
function AnimatedLine({ text }: { text: string }) {
  let letterIndex = 0;
  return (
    <motion.span
      aria-hidden
      className="block whitespace-nowrap"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px 40px 0px" }}
    >
      {text.split(" ").map((word, wordIndex) => (
        <span key={wordIndex}>
          {wordIndex > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {[...word].map((letter, i) => (
              <motion.span
                key={i}
                data-reveal=""
                custom={letterIndex++}
                variants={letterVariants}
                className="inline-block motion-reduce:transform-none! motion-reduce:opacity-100!"
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </span>
      ))}
    </motion.span>
  );
}

type LetterRevealHeadingProps = {
  lines: string[];
  id?: string;
  className?: string;
};

export function LetterRevealHeading({ lines, id, className = "" }: LetterRevealHeadingProps) {
  return (
    <h2 id={id} className={className}>
      {/* Screen readers read the full sentence once, not letter by letter. */}
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line) => (
        <AnimatedLine key={line} text={line} />
      ))}
    </h2>
  );
}
