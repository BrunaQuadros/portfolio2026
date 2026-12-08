import { RichText } from "@/components/case-study/RichText";
import { Reveal } from "@/components/motion/Reveal";
import type { RichSegment } from "@/content/projects/types";

// "My Role / Timeline / Team / Space" row with the "My Impact" list under it,
// in one grey panel. Same look as the panels on the Faircado and eco.mio
// pages, which still have their own copy; new case studies use this one.
type OverviewFact = { label: string; title: string; subtitle: string };

type OverviewPanelProps = {
  facts: OverviewFact[];
  impact: RichSegment[][];
  // Brand color of the labels
  accentClass: string;
};

const VALUE_CLASSES = "font-manrope text-[15px] font-bold leading-[24px] sm:text-[18px] sm:leading-[28px]";

export function OverviewPanel({ facts, impact, accentClass }: OverviewPanelProps) {
  const labelClasses = `font-manrope text-[16px] font-extrabold uppercase tracking-[0.48px] ${accentClass}`;

  return (
    <Reveal
      preset="card"
      className="flex w-full flex-col gap-10 rounded-case-mobile bg-portfolio-grey-50 p-6 sm:rounded-case-xl sm:p-10 lg:p-[60px]"
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:flex lg:justify-between">
        {facts.map((fact, i) => (
          <Reveal key={fact.label} preset="list" index={i} className="flex flex-col gap-2">
            <p className={labelClasses}>{fact.label}</p>
            <div>
              <p className={`text-portfolio-grey-900 ${VALUE_CLASSES}`}>{fact.title}</p>
              <p className={`text-portfolio-grey-600 ${VALUE_CLASSES}`}>{fact.subtitle}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal preset="list" index={facts.length} className="flex flex-col gap-2">
        <p className={labelClasses}>My Impact</p>
        <ul className="list-disc space-y-1 pl-5 font-manrope text-[15px] leading-[24px] text-portfolio-grey-900 sm:text-[18px] sm:leading-[28px]">
          {impact.map((bullet, i) => (
            <li key={i}>
              <RichText segments={bullet} />
            </li>
          ))}
        </ul>
      </Reveal>
    </Reveal>
  );
}
