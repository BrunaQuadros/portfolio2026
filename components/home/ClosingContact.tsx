import { LetterRevealHeading } from "@/components/home/LetterRevealHeading";
import { ContactPillButtons } from "@/components/home/ContactPillButtons";

// Last section of the homepage, built to the specs of emanuelserbanoiu.com's
// closing section, in the portfolio colors:
// - 1024px wide block, centered.
// - Two-line heading in Plus Jakarta Sans semibold, 117px, line-height 1,
//   tracking -3px, lines 8px apart. It stays 117px while the longest line
//   (1030px) fits between the page margins (80px in total), then shrinks with
//   the screen, so it is always exactly two lines, phones included.
//   The second line sits 3px further left so its round "o" lines up by eye.
//   Letters rise in on scroll (LetterRevealHeading).
// - 80px down to the buttons on desktop, 48px below (Vertical Rhythm).
// - 192px above and below the section on desktop: the 106px page gap + 86px,
//   and the 128px page padding + 64px.
type ClosingContactProps = {
  line1: string;
  line2: string;
  linkedin: { label: string; href: string };
  email: { label: string; address: string; copiedLabel: string };
};

export function ClosingContact({ line1, line2, linkedin, email }: ClosingContactProps) {
  return (
    <section
      aria-labelledby="closing-heading"
      className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 sm:px-0 lg:mb-16 lg:mt-[86px] lg:gap-20"
    >
      <LetterRevealHeading
        id="closing-heading"
        lines={[line1, line2]}
        className="flex flex-col gap-2 [&>:last-child]:-ml-[0.0256em] font-closing-heading text-[length:min(117px,calc((100vw-80px)*0.1135))] font-semibold leading-none tracking-[-0.0256em] text-portfolio-grey-900"
      />
      <ContactPillButtons linkedin={linkedin} email={email} />
    </section>
  );
}
