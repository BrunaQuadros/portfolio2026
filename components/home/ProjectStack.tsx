"use client";

import { Children, useEffect, useRef, type FocusEvent, type ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

// The homepage case study cards, stacked like a deck while scrolling: each card
// stops near the top of the screen and the next one slides up over it. The
// covered card shrinks 4% and darkens a little, so the new one stands out.
//
// The `stack:` variant (globals.css) decides where this runs: desktop screens
// tall enough for a whole card, and only if the visitor allows motion.
// Everywhere else the cards scroll normally and rise in (Reveal "card").

// Where each card stops, in px from the top of the screen. 12px apart, so the
// top edges of the cards underneath stay visible.
const STOP_CLASSES = ["stack:top-4", "stack:top-7", "stack:top-10"];

// Below this, a card counts as fully visible (keyboard focus, see below).
const BARELY_COVERED = 0.05;

type ProjectStackProps = { label: string; className: string; children: ReactNode };

export function ProjectStack({ label, className, children }: ProjectStackProps) {
  const sectionRef = useCoveredAmount();

  // A card reached with the keyboard may be hidden under the next one. Scroll
  // back to where it is on top.
  const uncoverFocusedCard = (event: FocusEvent<HTMLDivElement>) => {
    const section = sectionRef.current;
    const card = event.currentTarget;
    const covered = Number(card.style.getPropertyValue("--covered"));
    if (!section || !event.target.matches(":focus-visible") || !(covered > BARELY_COVERED)) return;

    // The card's place in the page before it got stuck: below all earlier cards.
    const cards = [...section.children] as HTMLElement[];
    const gap = parseFloat(getComputedStyle(section).rowGap);
    const earlierCards = cards.slice(0, cards.indexOf(card));
    const offset = earlierCards.reduce((total, earlier) => total + earlier.offsetHeight + gap, 0);
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: sectionTop + offset - stopPosition(card) });
  };

  return (
    <section ref={sectionRef} aria-label={label} className={className}>
      {Children.map(children, (card, index) => (
        <div onFocus={uncoverFocusedCard} className={`stack:sticky ${STOP_CLASSES[index % STOP_CLASSES.length]}`}>
          {/* The first card has its own landing animation (page.tsx). When
              stacking, the scroll itself brings the others in. */}
          <Reveal preset="card" disabled={index === 0} className="stack:transform-none!">
            <div className="relative origin-top stack:scale-[calc(1-0.04*var(--covered,0))]">
              {card}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 hidden rounded-case-3xl bg-black opacity-[calc(0.12*var(--covered,0))] stack:block dark:opacity-[calc(0.4*var(--covered,0))]"
              />
            </div>
          </Reveal>
        </div>
      ))}
    </section>
  );
}

function stopPosition(card: HTMLElement) {
  return parseFloat(getComputedStyle(card).top) || 0;
}

// Writes --covered on every card: 0 while nothing is over it, 1 once the next
// card covers it, 2 once two cards do. Written straight onto the elements (no
// React re-render while scrolling), at most once per frame.
function useCoveredAmount() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const cards = [...section.children] as HTMLElement[];
      let covered = 0;
      // From the last card up, adding how far each one has slid over the rest
      for (let index = cards.length - 1; index >= 0; index--) {
        const card = cards[index];
        card.style.setProperty("--covered", covered.toFixed(3));
        const distanceToStop = card.getBoundingClientRect().top - stopPosition(card);
        covered += Math.min(1, Math.max(0, 1 - distanceToStop / card.offsetHeight));
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return sectionRef;
}
