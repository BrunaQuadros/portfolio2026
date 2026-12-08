"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue } from "motion/react";

// Wrapper for a project card whose case study isn't published yet. It is not a
// link. While the mouse is over it, the normal cursor is replaced by a small
// green pill ("Coming soon") that follows the mouse.
// Touch screens have no mouse: ProjectCard shows the same words as a chip.
type ComingSoonCardProps = {
  label: string;
  className: string;
  children: ReactNode;
};

export function ComingSoonCard({ label, className, children }: ComingSoonCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  // Last mouse position on the screen
  const mouse = useRef({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  // Pill position, measured from the card's top left corner
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const placePill = () => {
    const card = cardRef.current?.getBoundingClientRect();
    if (!card) return;
    x.set(mouse.current.x - card.left);
    y.set(mouse.current.y - card.top);
  };

  const followMouse = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    mouse.current = { x: event.clientX, y: event.clientY };
    placePill();
    setIsHovered(true);
  };

  // Scrolling moves the card under a still mouse, so keep the pill in place.
  useEffect(() => {
    if (!isHovered) return;
    window.addEventListener("scroll", placePill, { passive: true });
    return () => window.removeEventListener("scroll", placePill);
  });

  return (
    <div
      ref={cardRef}
      // Videos in the card play while any part of it is hovered (AutoPlayVideo)
      data-video-hover-area
      onPointerEnter={followMouse}
      onPointerMove={followMouse}
      onPointerLeave={() => setIsHovered(false)}
      className={`relative ${isHovered ? "cursor-none" : "cursor-default"} ${className}`}
    >
      {children}
      {/* Outer span follows the mouse, inner pill is centered on it and fades */}
      <motion.span aria-hidden style={{ x, y }} className="pointer-events-none absolute left-0 top-0 z-10">
        <span
          className={`block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-portfolio-green px-4 py-2 font-manrope text-base font-bold text-white transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-none dark:text-portfolio-ink ${isHovered ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
        >
          {label}
        </span>
      </motion.span>
    </div>
  );
}
