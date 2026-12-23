import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import MagneticButton from "@/components/motion/MagneticButton";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { scrollToHash } from "@/lib/lenis";

/**
 * Floating labels around the intro. `speed` is how far (in viewport heights)
 * each one travels while the hero scrolls: different speeds = parallax depth.
 */
const TAGS = [
  { label: "React", left: "8%", top: "30%", speed: 0.9, rotate: -8, color: "bg-cherry text-white", mobile: true },
  { label: "Node.js", left: "80%", top: "26%", speed: 1.3, rotate: 6, color: "bg-lime text-bg", mobile: true },
  { label: "TypeScript", left: "14%", top: "70%", speed: 1.6, rotate: 5, color: "bg-blueberry text-[#1F0A18]", mobile: false },
  { label: "Next.js", left: "76%", top: "68%", speed: 0.7, rotate: -5, color: "bg-ink text-bg", mobile: true },
  { label: "Firebase", left: "4%", top: "52%", speed: 1.1, rotate: 10, color: "bg-bg-elevated ring-1 ring-fg/15", mobile: false },
  { label: "APIs", left: "88%", top: "48%", speed: 1.8, rotate: -12, color: "bg-blueberry text-[#1F0A18]", mobile: false },
  { label: "Figma", left: "24%", top: "18%", speed: 1.4, rotate: 4, color: "bg-bg-elevated ring-1 ring-fg/15", mobile: false },
];

function FloatingTag({
  tag,
  progress,
  still,
}: {
  tag: (typeof TAGS)[number];
  progress: MotionValue<number>;
  still: boolean;
}) {
  const y = useTransform(progress, [0, 1], ["0vh", `${-tag.speed * 60}vh`]);
  const rotate = useTransform(progress, [0, 1], [tag.rotate, tag.rotate * -1.5]);

  return (
    <motion.span
      aria-hidden
      style={still ? { rotate: tag.rotate } : { y, rotate }}
      className={`whitespace-nowrap rounded-full px-4 py-2 font-display text-sm font-medium shadow-lg md:px-5 md:text-base ${tag.color} ${
        tag.mobile ? "inline-block" : "hidden md:inline-block"
      }`}
    >
      {tag.label}
    </motion.span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Back layer: one phrase split in two rows that slide in opposite directions.
  // The slide is short enough that no letter ever leaves the screen.
  const row1X = useTransform(scrollYProgress, [0, 1], ["0vw", "12vw"]);
  const row2X = useTransform(scrollYProgress, [0, 1], ["0vw", "-4vw"]);

  // Front layer: the intro drifts up slower than the tags and fades out.
  const introY = useTransform(scrollYProgress, [0, 1], ["0vh", "-25vh"]);
  const introOpacity = useTransform(scrollYProgress, [0.4, 0.9], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className={`relative ${still ? "" : "h-[200vh]"}`}
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Back layer */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex select-none flex-col justify-between px-[4vw] py-[14vh] font-display font-bold uppercase leading-none"
        >
          <motion.p
            style={still ? undefined : { x: row1X }}
            className="self-start whitespace-nowrap text-[12vw] text-transparent md:text-[8.5vw] [-webkit-text-stroke:1px_rgb(var(--c-fg)/0.16)]"
          >
            Turning <br className="md:hidden" />ideas
          </motion.p>
          <motion.p
            style={still ? undefined : { x: row2X }}
            className="self-end whitespace-nowrap bg-gradient-to-r from-cherry/25 to-lime/25 bg-clip-text text-right text-[12vw] text-transparent md:text-[8.5vw]"
          >
            into <br className="md:hidden" />experiences
          </motion.p>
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

        {/* Front layer: floating tags */}
        {!still && TAGS.map((tag) => (
          <div
            key={tag.label}
            className="absolute z-20 -translate-x-1/2"
            style={{ left: tag.left, top: tag.top }}
          >
            <FloatingTag tag={tag} progress={scrollYProgress} still={still} />
          </div>
        ))}
      </div>
    </section>
  );
}
