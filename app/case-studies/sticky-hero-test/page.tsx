import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ecoMio } from "@/content/projects/eco-mio";
import { faircado } from "@/content/projects/faircado";
import { RichText } from "@/components/case-study/RichText";
import { StickyHero } from "@/components/case-study/StickyHero";
import { AutoPlayVideo } from "@/components/media/AutoPlayVideo";

// Temporary page for trying the sticky recede effect. It holds copies of the
// two case study heroes, so the live pages stay untouched. Delete this folder
// once the effect has been moved onto the real pages.

export const metadata: Metadata = {
  title: "Sticky hero test",
  robots: { index: false, follow: false },
};

// Same sizes as the live heroes' text blocks.
const TEXT_BLOCK = "flex w-full max-w-[968px] flex-col gap-10 lg:gap-16";
const HEADING =
  "font-manrope font-bold text-[40px] leading-[1.1] tracking-[-1.5px] text-portfolio-grey-900 sm:text-[56px] lg:text-[70px] lg:leading-[88px] lg:tracking-[-2.1px]";
const INTRO =
  "font-manrope text-[22px] leading-[1.4] tracking-[-0.5px] text-portfolio-grey-900 sm:text-[28px] lg:text-[40px] lg:leading-[60px] lg:tracking-[-1.2px]";
const ECO_MIO_ACCENT_TEXT = "text-eco-mio-blue-500";

function FaircadoHero() {
  const { hero } = faircado;
  const text = (
    <>
      <div className="relative size-16">
        <Image src={hero.logo.src} alt={hero.logo.alt} fill priority />
      </div>
      <div className="flex flex-col gap-6">
        <h1 className={HEADING}>
          {hero.headingLine1}
          <br className="hidden lg:block" /> {hero.headingLine2Before}{" "}
          <span className="group relative inline-block size-[1.25em] translate-x-0.5 overflow-hidden align-[-0.28em]">
            <Image src={hero.headingStar.src} alt={hero.headingStar.alt} width={96} height={96} className="size-full" />
            <Image
              src={hero.headingStarGlasses.src}
              alt={hero.headingStarGlasses.alt}
              width={96}
              height={96}
              aria-hidden
              className="absolute inset-0 size-full -translate-y-full -rotate-6 opacity-0 transition-[translate,rotate,opacity] ease-[cubic-bezier(0.34,1.56,0.64,1)] [transition-duration:500ms,500ms,150ms] group-hover:translate-y-0 group-hover:rotate-0 group-hover:opacity-100"
            />
          </span>{" "}
          {hero.headingLine2After}
        </h1>
        <p className={INTRO}>
          {hero.descriptionLead}
          <span className="text-faircado-green-500">{hero.descriptionAccent1}</span>
          {hero.descriptionMid1}
          <br className="hidden lg:block" /> {hero.descriptionMid2}
          <span className="text-faircado-green-500">{hero.descriptionAccent2}</span>
          {hero.descriptionTail}
        </p>
      </div>
    </>
  );

  return (
    <StickyHero text={text} textClassName={TEXT_BLOCK}>
      <div className="relative w-full aspect-[9/13] overflow-hidden rounded-case-mobile bg-portfolio-grey-50 sm:aspect-[16/10] sm:rounded-case-2xl lg:aspect-[1220/728] lg:rounded-case-3xl">
        <Image
          src="/images/case-studies/faircado/badge-featured-app-store.png"
          alt="Featured by App Store"
          width={518}
          height={172}
          className="absolute left-[5%] top-[3%] w-[36%] object-contain lg:left-[3.6%] lg:top-[6%] lg:w-[24%]"
        />
        <video
          src="/videos/case-studies/faircado/hero-cover-video.mp4"
          className="absolute left-[58.5%] top-[2%] h-[98%] w-[84%] -translate-x-1/2 object-contain object-bottom sm:left-[58%] sm:top-[4%] sm:h-[98%] sm:w-[62%] lg:left-[37.54%] lg:top-[10.74%] lg:h-[97.5%] lg:w-[44.93%] lg:translate-x-0 lg:object-center"
          autoPlay
          muted
          loop
          playsInline
          aria-label={hero.image.alt}
        />
      </div>
    </StickyHero>
  );
}

function EcoMioHero() {
  const { hero } = ecoMio;
  const text = (
    <>
      <span className="flex size-16 items-center justify-center rounded-md bg-eco-mio-blue-500">
        <Image src={hero.logo.src} alt={hero.logo.alt} width={52} height={52} className="size-[81%]" priority />
      </span>
      <div className="flex flex-col gap-6">
        <h1 className={HEADING}>
          {hero.headingLine1}
          <br className="hidden lg:block" /> {hero.headingLine2}
        </h1>
        <p className={`${INTRO} xl:w-max xl:max-w-none`}>
          <RichText segments={hero.description} accentClass={ECO_MIO_ACCENT_TEXT} breakClass="hidden xl:inline" />
        </p>
      </div>
    </>
  );

  return (
    <StickyHero text={text} textClassName={TEXT_BLOCK}>
      <div className="relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-case-mobile bg-eco-mio-blue-500 p-4 sm:gap-6 sm:rounded-case-2xl sm:p-10 lg:aspect-[1220/728] lg:rounded-case-3xl lg:p-[80px]">
        <Image
          src={hero.clientLogo.src}
          alt={hero.clientLogo.alt}
          width={hero.clientLogo.width}
          height={hero.clientLogo.height}
          className="h-auto w-[6%] self-start lg:absolute lg:left-[5.18%] lg:top-[9.03%] lg:w-[3.71%]"
        />
        <AutoPlayVideo
          src={hero.video.src}
          alt={hero.video.alt}
          startOnView
          className="aspect-[1800/1210] w-full rounded-case-md shadow-[0px_8px_24px_0px_rgba(0,0,0,0.12)] lg:h-full lg:w-auto lg:max-w-full"
        />
      </div>
    </StickyHero>
  );
}

const SWITCH_LINK = "flex min-h-11 items-center rounded-full px-4 font-manrope text-[14px] font-bold text-portfolio-grey-900";

export default async function StickyHeroTestPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const { hero } = await searchParams;
  const showEcoMio = hero === "eco-mio";

  return (
    <main className="flex flex-col gap-24 pb-32 sm:gap-32">
      {/* Same section classes as the live heroes. */}
      <section className="mx-auto flex w-full max-w-[1220px] flex-col items-center gap-16 px-4 pt-20 sm:px-10 lg:gap-[110px] lg:pt-32">
        {showEcoMio ? <EcoMioHero /> : <FaircadoHero />}
      </section>

      {/* Blank panels, only there to give the page room to scroll. */}
      <div className="mx-auto flex w-full max-w-[1220px] flex-col gap-6 px-4 sm:px-10">
        <div className="h-screen rounded-case-mobile bg-portfolio-grey-50 sm:rounded-case-2xl" />
        <div className="h-screen rounded-case-mobile bg-portfolio-grey-50 sm:rounded-case-2xl" />
      </div>

      <nav aria-label="Choose a hero to test" className="fixed bottom-6 right-6 z-50 flex rounded-full bg-white shadow-[0px_8px_24px_0px_rgba(0,0,0,0.12)]">
        <Link href="/case-studies/sticky-hero-test?hero=faircado" aria-current={showEcoMio ? undefined : "page"} className={SWITCH_LINK}>
          Faircado
        </Link>
        <Link href="/case-studies/sticky-hero-test?hero=eco-mio" aria-current={showEcoMio ? "page" : undefined} className={SWITCH_LINK}>
          eco.mio
        </Link>
      </nav>
    </main>
  );
}
