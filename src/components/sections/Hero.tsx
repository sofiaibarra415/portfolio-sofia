import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "@/components/motion/MagneticButton";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { scrollToHash } from "@/lib/lenis";

const PHRASE = "Turning ideas into experiences";

/**
 * One giant line that slides on its own, forever. It holds the phrase twice and
 * moves by exactly one copy, so the loop has no visible jump.
 */
function PhraseRow({ textClass, slow = false }: { textClass: string; slow?: boolean }) {
  return (
    <p
      className={`flex w-max whitespace-nowrap text-[19vw] motion-reduce:animate-none motion-reduce:text-[5vw] ${
        slow ? "animate-phrase-slow" : "animate-phrase"
      }`}
    >
      <span className={`pr-[8vw] ${textClass}`}>{PHRASE}</span>
      <span className={`pr-[8vw] motion-reduce:hidden ${textClass}`}>{PHRASE}</span>
    </p>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = usePrefersReducedMotion();

  // The intro drifts and fades as the hero leaves the screen. The hero itself
  // is one screen tall: it never holds the page back.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const introY = useTransform(scrollYProgress, [0, 1], ["0vh", "20vh"]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0, 0]);

  return (
    // The nav bar above takes 6rem, so both together fill the first screen.
    <section
      id="home"
      ref={ref}
      className="relative flex h-[calc(100svh-6rem)] min-h-[34rem] w-full items-center justify-center overflow-hidden"
    >
      {/* Back layer */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex select-none flex-col justify-between py-[3vh] font-display font-bold uppercase leading-none"
      >
        <PhraseRow textClass="text-transparent [-webkit-text-stroke:1px_rgb(var(--c-fg)/0.2)]" />
        <PhraseRow
          slow
          textClass="bg-gradient-to-r from-cherry/25 to-lime/25 bg-clip-text text-transparent"
        />
      </div>

      {/* Front layer: intro */}
      <motion.div
        style={still ? undefined : { y: introY, opacity: introOpacity }}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        <span className="font-display text-sm tracking-[0.2em] text-ink-faint">
          FULL-STACK DEVELOPER
        </span>
        <h1 className="mt-5 font-display text-hero font-medium">
          <span className="bg-gradient-to-r from-cherry to-lime bg-clip-text text-transparent">
            Hi! I&apos;m Sofía.
          </span>
        </h1>
        <p className="mt-5 max-w-xl text-ink-muted">
          I build web products end to end, from the interface people touch
          to the APIs and data behind it.
        </p>
        <div className="mt-8">
          <MagneticButton>
            <Link
              href="/#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToHash("#projects");
              }}
              className="inline-block rounded-full bg-gradient-to-r from-cherry to-lime px-8 py-3 font-display font-medium text-bg transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              View Projects
            </Link>
          </MagneticButton>
        </div>
      </motion.div>
    </section>
  );
}
