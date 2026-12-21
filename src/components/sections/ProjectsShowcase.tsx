import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  MotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  transform as interpolate,
} from "framer-motion";
import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import { Project, projects } from "@/data/projects";
import LaptopMockup from "@/components/motion/LaptopMockup";
import ProjectCard from "@/components/common/ProjectCard";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import SectionHeading from "@/components/common/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const pad = (n: number) => String(n).padStart(2, "0");
/** Scroll length of each project, in viewport heights. */
const SCREENS_PER_PROJECT = 1.2;

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

function Header() {
  return (
    <div className="px-6 pt-24 md:pt-32">
      <SectionHeading title="Projects" subtitle="Things I've built so far" />
    </div>
  );
}

/** Fallback for people who prefer reduced motion: the plain card grid. */
function ProjectGrid() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 pb-24">
      <Header />
      <div className="grid grid-cols-1 justify-items-center gap-6 pt-12 sm:grid-cols-2 md:grid-cols-3">
        {projects.map((project, i) => (
          <RevealOnScroll key={project.title} delay={i * 0.08}>
            <ProjectCard project={project} />
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}

/**
 * The screen shows every project stacked in one tall strip. Scrolling slides
 * the strip, holding each project while its info is shown and moving to the
 * next one in between, so it reads as one laptop browsing all of them.
 */
function useScreenOffset(progress: MotionValue<number>) {
  const n = projects.length;
  const input: number[] = [];
  const output: string[] = [];
  projects.forEach((_, i) => {
    const hold = 0.3 / n;
    input.push(Math.max(0, i / n + 0.5 / n - hold), Math.min(1, i / n + 0.5 / n + hold));
    output.push(`${(-i * 100) / n}%`, `${(-i * 100) / n}%`);
  });
  return useTransform(progress, input, output);
}

function ScreenStrip({ progress }: { progress: MotionValue<number> }) {
  const y = useScreenOffset(progress);
  return (
    <motion.div
      style={{ y, height: `${projects.length * 100}%` }}
      className="absolute inset-x-0 top-0"
    >
      {projects.map((project) => (
        <div
          key={project.title}
          className="relative flex flex-col"
          style={{ height: `${100 / projects.length}%` }}
        >
          <div className="flex h-[8%] shrink-0 items-center gap-1.5 bg-[#26263a] px-[2%]">
            <span className="h-1.5 w-1.5 rounded-full bg-blueberry" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#F7C948]" />
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            <span className="ml-[3%] truncate rounded bg-white/10 px-2 text-[9px] text-ink-muted md:text-[11px]">
              {project.liveUrl ? new URL(project.liveUrl).host : "live demo coming soon"}
            </span>
          </div>
          <div className="relative flex-1">
            <Image
              src={project.img}
              alt={project.title}
              fill
              sizes="(min-width: 1024px) 40vw, 75vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      ))}
    </motion.div>
  );
}

/**
 * Height of each project's block of info, in viewport heights. It matches the
 * scroll distance per project so the info moves exactly with the page.
 */
const INFO_BLOCK_VH = ((projects.length * SCREENS_PER_PROJECT - 1) / projects.length) * 100;

function ProjectInfo({
  project,
  index,
  progress,
  height,
}: {
  project: Project;
  index: number;
  progress: MotionValue<number>;
  height: number;
}) {
  const n = projects.length;
  const centre = (index + 0.5) / n;
  const span = 1 / n;

  // Fades in from below, fades out as it leaves through the top.
  // (Function form: framer's hardware-accelerated path rejects ranges that
  // reach outside 0–1, which the first and last projects need.)
  const opacity = useTransform(progress, (v) =>
    interpolate(
      v,
      [centre - 0.75 * span, centre - 0.3 * span, centre + 0.25 * span, centre + 0.6 * span],
      [0, 1, 1, 0]
    )
  );
  // The notes rush past the laptop faster than the text.
  const roleY = useTransform(progress, [centre - span, centre + span], ["40vh", "-40vh"]);
  const stackY = useTransform(progress, [centre - span, centre + span], ["70vh", "-70vh"]);

  return (
    <motion.div
      style={{ height: `${height}vh`, opacity }}
      className="relative flex items-start pt-[13vh] lg:items-center lg:pt-0"
    >
      <div className="w-full lg:w-[38%]">
        <span className="font-display text-sm tracking-[0.2em] text-ink-faint">
          {pad(index + 1)} / {pad(n)}
        </span>
        <h3 className="mt-3 font-display text-display font-medium">{project.title}</h3>
        <p className="mt-4 max-w-md text-sm text-ink-muted md:text-base">
          {project.description}
        </p>

        {/* Notes inline on mobile */}
        <div className="mt-4 flex flex-wrap items-center gap-2 lg:hidden">
          <span className="rounded-full bg-blueberry px-3 py-1.5 font-display text-xs font-medium">
            {project.role}
          </span>
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-lime px-3 py-1.5 font-display text-xs font-medium text-bg"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded text-ink transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry"
            >
              Live Preview <ArrowUpRight size={18} />
            </a>
          )}
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded text-ink transition-colors hover:text-cherry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry"
            >
              View Code <GithubLogo size={18} />
            </a>
          )}
        </div>
      </div>

      {/* Notes flying past the laptop (desktop) */}
      <motion.div style={{ y: roleY }} className="absolute right-0 top-[30%] hidden lg:block">
        <span className="inline-block rotate-6 rounded-full bg-blueberry px-5 py-2.5 font-display text-base font-medium shadow-xl">
          {project.role}
        </span>
      </motion.div>
      <motion.div
        style={{ y: stackY }}
        className="absolute bottom-[30%] left-[44%] hidden max-w-xs -rotate-3 flex-wrap gap-2 lg:flex"
      >
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-lime px-3 py-1.5 font-display text-sm font-medium text-bg shadow-xl"
          >
            {tech}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Speed layer: marks rushing up past the laptop, so the descent reads */
/* as a long trip, like the page flying past the bottle.               */
/* ------------------------------------------------------------------ */

/** How many screens of marks fly past during the whole section. */
const SPEED_SCREENS = 6;

/** Deterministic pseudo-random numbers, so server and client render the same. */
function seeded(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const STREAKS = Array.from({ length: 90 }, (_, i) => ({
  left: seeded(i) * 100,
  top: seeded(i + 100) * 100,
  length: 4 + seeded(i + 200) * 10,
  color: seeded(i + 300) > 0.8 ? "bg-cherry/50" : seeded(i + 300) > 0.65 ? "bg-lime/40" : "bg-fg/10",
}));

const TICKS = Array.from({ length: SPEED_SCREENS * 10 }, (_, i) => i);

function SpeedLayer({ progress }: { progress: MotionValue<number> }) {
  const y = useTransform(progress, [0, 1], ["0vh", `${-(SPEED_SCREENS - 1) * 100}vh`]);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        style={{ y, height: `${SPEED_SCREENS * 100}vh` }}
        className="absolute inset-x-0 top-0"
      >
        {STREAKS.map((s, i) => (
          <span
            key={i}
            className={`absolute w-px ${s.color}`}
            style={{ left: `${s.left}%`, top: `${s.top}%`, height: `${s.length}vh` }}
          />
        ))}
        {/* Ruler ticks along the laptop's rail */}
        <div className="absolute inset-y-0 hidden lg:left-[71%] lg:block">
          {TICKS.map((i) => (
            <span
              key={i}
              className={`absolute h-px -translate-x-1/2 bg-fg/25 ${i % 5 === 0 ? "w-6" : "w-2.5"}`}
              style={{ top: `${(i / TICKS.length) * 100}%` }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsShowcase() {
  const still = usePrefersReducedMotion();
  const isDesktop = useIsDesktop();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const n = projects.length;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(n - 1, Math.floor(v * n)));
  });

  // The info moves at exactly scroll speed: block i is centred on screen
  // halfway through its stretch of scroll.
  const infoY = useTransform(scrollYProgress, (v) => `${50 - v * n * INFO_BLOCK_VH}vh`);

  // One continuous descent over the whole section: the laptop never goes back up.
  const descent = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  const amplitude = isDesktop ? 30 : 12;
  const laptopY = useTransform(descent, [0, 1], [`${-amplitude}vh`, `${amplitude}vh`]);

  // Back layer: the numbers sit on a tall track that rises past the laptop,
  // like the page sliding by the bottle.
  // Each number is centred on screen halfway through its project.
  const trackY = useTransform(scrollYProgress, [0, 1], ["50vh", `${-(n - 0.5) * 100}vh`]);

  // A rail beside the laptop that fills as it goes down.
  const railFill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Tilts with scroll speed and settles back, like the bottle swaying.
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 30 });
  const rotate = useTransform(velocity, [-2500, 0, 2500], [5, 0, -5]);

  if (still) return <ProjectGrid />;

  return (
    <section id="projects">
      <Header />

      <div ref={ref} style={{ height: `${n * SCREENS_PER_PROJECT * 100}vh` }}>
        <div className="sticky top-0 h-screen overflow-hidden px-6 md:px-12 lg:pr-28">
          <SpeedLayer progress={scrollYProgress} />

          {/* Back: track of giant numbers rising past the laptop */}
          <motion.div
            aria-hidden
            style={{ y: trackY }}
            className="pointer-events-none absolute inset-x-0 top-0 select-none"
          >
            {projects.map((p, i) => (
              <div key={p.title} className="relative h-screen">
                <span className="absolute right-0 top-[14%] font-display text-[45vw] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--c-fg)/0.14)] lg:right-[8%] lg:text-[26vw]">
                  {pad(i + 1)}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Rail the laptop travels along (desktop) */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-[8%] top-[8%] hidden w-px bg-fg/10 lg:left-[71%] lg:block"
          >
            <motion.div
              style={{ scaleY: railFill }}
              className="h-full w-full origin-top bg-gradient-to-b from-cherry to-lime"
            />
          </div>

          <div className="relative mx-auto h-full max-w-7xl">
            {/* Info track: each project rises with the scroll and leaves through the top */}
            <motion.div style={{ y: infoY }} className="absolute inset-x-0 top-0 z-20">
              {projects.map((p, i) => (
                <ProjectInfo
                  key={p.title}
                  project={p}
                  index={i}
                  progress={scrollYProgress}
                  height={INFO_BLOCK_VH}
                />
              ))}
            </motion.div>

            {/* The laptop, travelling down */}
            <div className="pointer-events-none absolute inset-x-0 bottom-[6%] top-[52%] z-10 flex items-center justify-center lg:inset-y-0 lg:left-[42%] lg:right-0">
              <motion.div
                aria-hidden
                style={{ y: laptopY, rotate }}
                className="w-[64vw] max-w-xs lg:w-[30vw] lg:max-w-lg"
              >
                <LaptopMockup>
                  <ScreenStrip progress={scrollYProgress} />
                </LaptopMockup>
              </motion.div>
            </div>
          </div>

          {/* Progress */}
          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
            {projects.map((p, i) => (
              <span
                key={p.title}
                className={`h-1 rounded-full transition-all duration-500 ${
                  i === active ? "w-8 bg-gradient-to-r from-cherry to-lime" : "w-3 bg-fg/15"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
