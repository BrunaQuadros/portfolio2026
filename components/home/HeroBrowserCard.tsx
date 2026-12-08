// Small browser window that sits inside the homepage hero sentence, between
// "and" and "EdTech" (after adasilv2.framer.website): a sidebar, a content
// area, a cursor and a black button. Always visible, still at rest.
// On hover it tilts (Settle curve, DESIGN.md "Motion"), floats, and the button
// and cursor glide and click together. Under reduced motion it stays still.
// Drawn in SVG so it stays crisp and every color is a token. Sized in em so it
// scales with the heading. Stays a light window in dark mode (theme-light),
// so it stands out on the dark page. Decorative, so hidden from screen readers.
export function HeroBrowserCard() {
  return (
    <span
      aria-hidden
      // The hover area is this outer box, which never moves, so the card can't
      // slip out from under the mouse. align -0.2em centers it on the capitals.
      className="group/saas mx-[0.1em] inline-block w-[1.6em] cursor-pointer align-[-0.2em]"
    >
      <span className="block transition-[rotate] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-safe:group-hover/saas:-rotate-8">
        {/* Inner wrapper floats up and down while hovered (saas-float). */}
        <span className="block motion-safe:group-hover/saas:animate-saas-float">
          <BrowserIllustration />
        </span>
      </span>
    </span>
  );
}

function BrowserIllustration() {
  return (
    <svg
      viewBox="0 0 200 140"
      className="theme-light block h-auto w-full overflow-visible drop-shadow-[0px_8px_24px_rgba(0,0,0,0.12)]"
    >
      {/* Window */}
      <rect x="1" y="1" width="198" height="138" rx="14" className="fill-white stroke-portfolio-grey-200" strokeWidth="2" />

      {/* Window buttons, top left */}
      <circle cx="16" cy="14" r="4" className="fill-faircado-green-500" />
      <circle cx="28" cy="14" r="4" className="fill-portfolio-grey-200" />
      <circle cx="40" cy="14" r="4" className="fill-portfolio-grey-200" />

      {/* Sidebar: one selected item in blue, two grey ones */}
      <circle cx="18" cy="38" r="4" className="fill-eco-mio-blue-500" />
      <rect x="26" y="34" width="30" height="8" rx="4" className="fill-eco-mio-blue-500" />
      <rect x="14" y="50" width="8" height="8" rx="4" className="fill-portfolio-grey-100" />
      <rect x="26" y="51" width="26" height="6" rx="3" className="fill-portfolio-grey-100" />
      <rect x="14" y="64" width="8" height="8" rx="4" className="fill-portfolio-grey-100" />
      <rect x="26" y="65" width="22" height="6" rx="3" className="fill-portfolio-grey-100" />

      {/* Main content area */}
      <rect x="66" y="28" width="122" height="98" rx="6" className="fill-portfolio-grey-50" />
      <rect x="74" y="36" width="20" height="5" rx="2.5" className="fill-portfolio-grey-200" />
      <rect x="74" y="48" width="32" height="30" rx="4" className="fill-portfolio-grey-100" />
      <rect x="111" y="48" width="32" height="30" rx="4" className="fill-portfolio-grey-100" />
      <rect x="148" y="48" width="32" height="30" rx="4" className="fill-portfolio-grey-100" />
      <rect x="74" y="92" width="80" height="5" rx="2.5" className="fill-portfolio-grey-200" />
      <rect x="74" y="104" width="50" height="5" rx="2.5" className="fill-portfolio-grey-100" />

      {/* Black button with the cursor on it. The two move as one: while
          hovered they glide across the content area, press like a click and
          glide back (globals.css saas-drag). transform-box makes the press
          shrink around the pair's own center instead of the SVG corner. */}
      <g className="[transform-box:fill-box] origin-center motion-safe:group-hover/saas:animate-saas-drag">
        <rect x="122" y="70" width="58" height="22" rx="11" className="fill-portfolio-ink" />
        <path
          d="M0 0 L0 17 L4.5 12.5 L7.5 19.5 L10.5 18.2 L7.6 11.4 L13.5 11.4 Z"
          transform="translate(104 50)"
          className="fill-portfolio-ink stroke-white"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
