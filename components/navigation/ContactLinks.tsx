import { CopyEmailButton } from "@/components/navigation/CopyEmailButton";

// The Email (copies the address) + LinkedIn (new tab) pair. Used in the
// homepage header.
export type ContactLinksProps = {
  contact: { label: string; email: string; confirmation: string };
  linkedin: { label: string; href: string };
  className?: string;
};

// Shared focus ring (pink, like the rest of the site).
const focusRing =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-portfolio-pink-500";

// Case study eyebrow style (SectionHeading): Manrope extra bold 16px
// uppercase, in black. On hover they fade to the same green as
// "product designer" in the hero (150ms, DESIGN.md "Motion").
const linkClasses = `font-manrope text-[16px] font-extrabold leading-[20px] tracking-[0.48px] uppercase text-portfolio-grey-900 cursor-pointer transition-colors duration-150 ease-out hover:text-portfolio-green ${focusRing}`;

export function ContactLinks({ contact, linkedin, className = "" }: ContactLinksProps) {
  return (
    <nav aria-label="Contact" className={`flex items-center gap-6 sm:gap-12 ${className}`}>
      <CopyEmailButton
        label={contact.label}
        email={contact.email}
        confirmation={contact.confirmation}
        className={linkClasses}
      />
      <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className={linkClasses}>
        {linkedin.label}
      </a>
    </nav>
  );
}
