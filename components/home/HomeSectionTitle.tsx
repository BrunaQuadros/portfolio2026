"use client";

import { motion } from "motion/react";
import { EASE_OUT_SOFT } from "@/components/motion/Reveal";

// Small uppercase title over a homepage block ("6+ years, ...", "From
// the archives"), after emanuelserbanoiu.com: Manrope bold 22px, the first part
// in green and the rest, if any, in grey. Rises 64px with a fade on scroll.
export type HomeSectionTitleText = { accent: string; rest?: string };

export function HomeSectionTitle({ accent, rest }: HomeSectionTitleText) {
  return (
    <motion.h2
      data-reveal=""
      initial={{ opacity: 0, y: 64 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 40px 0px" }}
      transition={{ duration: 0.6, ease: EASE_OUT_SOFT }}
      className="font-manrope text-[22px] font-bold uppercase leading-[1.2] text-portfolio-grey-500 motion-reduce:transform-none! motion-reduce:opacity-100!"
    >
      <span className="text-portfolio-green">{accent}</span> {rest}
    </motion.h2>
  );
}
