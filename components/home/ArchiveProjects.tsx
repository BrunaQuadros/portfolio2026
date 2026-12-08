import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";

// Older projects on the homepage: three slightly tilted covers that never
// overlap, introduced by the paragraph above them (page.tsx). Each cover is one link.
// - From xl: the row is as wide as the case study cards (1220px).
// - Desktop with a mouse: only the covers show. Hovering one (or reaching it
//   with the keyboard) straightens it, grows it to 104%, and its name and
//   description slide out from under it, so the image is never covered. They
//   use the empty space above the closing section, so nothing jumps.
// - Phones, tablets and touch screens have no hover, so there the name and
//   description are always visible under the cover.
// - Scroll: the covers rise in one after another (Reveal "card").
// - Reduced motion: the same changes, without the animation.

export type ArchiveProject = {
  name: string;
  description: string;
  cover: string;
  href: string;
  // Opens in a new tab (project hosted on another site)
  external?: boolean;
};

// Left to right. The middle cover also sits 40px lower on desktop.
const POSITIONS = [
  { tilt: "-rotate-3", offset: "" },
  { tilt: "rotate-2", offset: "lg:mt-10" },
  { tilt: "-rotate-2", offset: "" },
];

// `lg:pointer-fine:` means "desktop width and a mouse". There the caption is
// hidden and takes no space until the cover is hovered or focused.
const CAPTION_HIDDEN =
  "lg:pointer-fine:pointer-events-none lg:pointer-fine:absolute lg:pointer-fine:inset-x-0 lg:pointer-fine:top-full lg:pointer-fine:-translate-y-3 lg:pointer-fine:pt-5 lg:pointer-fine:opacity-0";
const CAPTION_SHOWN =
  "lg:pointer-fine:group-hover/project:translate-y-0 lg:pointer-fine:group-hover/project:opacity-100 lg:pointer-fine:group-focus-visible/project:translate-y-0 lg:pointer-fine:group-focus-visible/project:opacity-100";

type ArchiveProjectsProps = {
  // Hidden heading for screen readers
  title: string;
  projects: ArchiveProject[];
};

export function ArchiveProjects({ title, projects }: ArchiveProjectsProps) {
  return (
    <div>
      <h2 className="sr-only">{title}</h2>
      <ul className="grid gap-12 sm:grid-cols-3 sm:gap-5 xl:-mx-10">
        {projects.map((project, index) => (
          <li key={project.name} className={POSITIONS[index % POSITIONS.length].offset}>
            <Reveal preset="card" index={index} fadeIn>
              <ArchiveProjectLink project={project} tiltClass={POSITIONS[index % POSITIONS.length].tilt} />
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

// A plain link, not next/link: these pages are HTML files outside Next.js
// (see next.config.ts) or other sites, so they need a full page load.
function ArchiveProjectLink({ project, tiltClass }: { project: ArchiveProject; tiltClass: string }) {
  const newTabProps = project.external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a
      href={project.href}
      {...newTabProps}
      className="group/project relative flex flex-col gap-6 outline-none"
    >
      {/* The focus outline is on the cover, so it follows its shape and size */}
      <span
        className={`relative block aspect-[7/5] overflow-hidden rounded-case-mobile transition-[rotate,scale] duration-300 ease-out group-hover/project:rotate-0 group-hover/project:scale-[1.04] group-focus-visible/project:rotate-0 group-focus-visible/project:scale-[1.04] group-focus-visible/project:outline-2 group-focus-visible/project:outline-offset-4 group-focus-visible/project:outline-portfolio-green motion-reduce:transition-none sm:rounded-case-xl ${tiltClass}`}
      >
        {/* Decorative: the name and description say what it is */}
        <Image src={project.cover} alt="" fill sizes="(min-width: 640px) 420px, 90vw" className="object-cover" />
      </span>

      <span
        className={`block font-manrope transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${CAPTION_HIDDEN} ${CAPTION_SHOWN}`}
      >
        <span className="block text-xl text-portfolio-grey-900">
          {project.name}
        </span>
        <span className="block text-base text-portfolio-grey-500">{project.description}</span>
        {project.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </span>
    </a>
  );
}
