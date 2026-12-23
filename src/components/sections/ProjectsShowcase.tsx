import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  MotionValue,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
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
/** Share of a project's scroll, on each side of its middle, where the screen holds. */
const HOLD = 0.3;
/** Distance between one project's info and the next, in viewport heights. */
const INFO_GAP_VH = 62;

/**
 * Where the laptop is along the list of projects, as a decimal: 2 is level with
 * the third one, 2.5 is halfway to the next. It always moves with the scroll,
 * only slower when it meets a project, so there is time to read. It starts
 * before the first one and stays with the last.
 */
function projectPosition(progress: number) {
  const raw = Math.min(projects.length - 1, progress * projects.length - 0.5);
  const index = Math.floor(raw);
  const t = raw - index;
  const eased = t * t * (3 - 2 * t);
  return index + 0.3 * t + 0.7 * eased;
}

/** On mobile, where the laptop starts, in viewport heights from the top. */
const MOBILE_TOP_VH = 7;
/** Room the laptop and the longest info need on mobile, in pixels. */
const MOBILE_CONTENT_PX = 660;

/**
 * Desktop or mobile layout, and how far down the laptop travels over the whole
 * section (in viewport heights). On mobile that is whatever space is left once
 * the laptop and its info fit.
 */
function useStage() {
  const [stage, setStage] = useState({ isDesktop: false, travel: 12 });
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    let width = 0;
    const update = () => {
      // Mobile browsers resize when their toolbar hides: only width matters.
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      const h = window.innerHeight;
      const free = ((h - MOBILE_CONTENT_PX) / h) * 100;
      // Same size as in the laptop's className below.
      const laptop = Math.min(width * 0.41, 672, h * 0.95) * 0.66 + 16;
      const freeDesktop = ((h - laptop) / h) * 100 - 12;
      setStage({
        isDesktop: query.matches,
        travel: query.matches
          ? Math.min(46, Math.max(10, freeDesktop))
          : Math.min(24, Math.max(5, free)),
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return stage;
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
    const hold = HOLD / n;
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

function ProjectInfo({
  project,
  index,
  progress,
  isDesktop,
}: {
  project: Project;
  index: number;
  progress: MotionValue<number>;
  isDesktop: boolean;
}) {
  // The info is already there, dimmed, before the laptop arrives, and lights up
  // as they meet. On mobile it leaves behind the laptop, so it fades out fast.
  const opacity = useTransform(progress, (v) => {
    const distance = projectPosition(v) - index;
    if (!isDesktop && distance > 0) return Math.max(0, 1 - 5 * distance);
    return Math.max(0.45, 1.1 - 1.3 * Math.abs(distance));
  });
  // Only the project the laptop is at catches clicks.
  const pointerEvents = useTransform(progress, (v) =>
    Math.abs(projectPosition(v) - index) < 0.5 ? "auto" : "none"
  );

  return (
    <motion.div
      style={{ height: `${INFO_GAP_VH}vh`, opacity, pointerEvents }}
      className="relative flex items-start justify-center pt-[calc(min(72vw,20rem)*0.66_+_2.75rem)] lg:items-center lg:justify-start lg:pt-0"
    >
      <div className="w-full max-w-md lg:w-[36%] lg:max-w-none">
        <h3 className="font-display text-display font-medium">{project.title}</h3>
        <p className="mt-4 max-w-md text-sm text-ink-muted md:text-base">
          {project.description}
        </p>

        <div className="mt-4 flex max-w-md flex-wrap items-center gap-2 lg:mt-6">
          <span className="rounded-full bg-blueberry text-[#1F0A18] px-3 py-1.5 font-display text-xs font-medium">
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
      </motion.div>
    </div>
  );
}

/** The rail the laptop travels along, with ruler ticks rushing past it (desktop). */
function Rail({ progress }: { progress: MotionValue<number> }) {
  const ticksY = useTransform(progress, [0, 1], ["0vh", `${-(SPEED_SCREENS - 1) * 100}vh`]);
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 hidden w-px lg:left-[71%] lg:block"
    >
      <motion.div style={{ y: ticksY, height: `${SPEED_SCREENS * 100}vh` }} className="relative">
        {TICKS.map((i) => (
          <span
            key={i}
            className={`absolute h-px -translate-x-1/2 bg-fg/25 ${i % 5 === 0 ? "w-6" : "w-2.5"}`}
            style={{ top: `${(i / TICKS.length) * 100}%` }}
          />
        ))}
      </motion.div>
      <div className="absolute inset-x-0 bottom-[8%] top-[8%] bg-fg/10">
        <motion.div
          style={{ scaleY: progress }}
          className="h-full w-full origin-top bg-gradient-to-b from-cherry to-lime"
        />
      </div>
    </div>
  );
}

export default function ProjectsShowcase() {
  const still = usePrefersReducedMotion();
  const { isDesktop, travel } = useStage();
  const ref = useRef<HTMLDivElement>(null);
  const n = projects.length;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // One continuous descent over the whole section: the laptop never goes back up.
  const descent = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  // Desktop: around the middle of the screen. Mobile: down from the top.
  const laptopVh = useTransform(descent, (v) => (isDesktop ? v - 0.5 : v) * travel);
  const laptopY = useMotionTemplate`${laptopVh}vh`;

  // The info rises with the page while the laptop goes down, and they line up
  // when they meet: side by side on desktop, right under it on mobile.
  const infoVh = useTransform([scrollYProgress, laptopVh], ([v, laptop]: number[]) =>
    isDesktop
      ? 50 + laptop - (projectPosition(v) + 0.5) * INFO_GAP_VH
      : MOBILE_TOP_VH + laptop - projectPosition(v) * INFO_GAP_VH
  );
  const infoY = useMotionTemplate`${infoVh}vh`;

  // Back layer: the numbers sit on a tall track that rises past the laptop,
  // like the page sliding by the bottle.
  // Each number is centred on screen halfway through its project.
  const trackY = useTransform(scrollYProgress, [0, 1], ["50vh", `${-(n - 0.5) * 100}vh`]);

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

          <div className="relative mx-auto h-full max-w-7xl">
            <Rail progress={scrollYProgress} />

            {/* Info track: each project rises with the scroll and leaves through the top */}
            <motion.div style={{ y: infoY }} className="absolute inset-x-0 top-0 z-20">
              {projects.map((p, i) => (
                <ProjectInfo
                  key={p.title}
                  project={p}
                  index={i}
                  progress={scrollYProgress}
                  isDesktop={isDesktop}
                />
              ))}
            </motion.div>

            {/* The laptop, travelling down */}
            <div className="pointer-events-none absolute inset-x-0 top-[7vh] z-30 flex justify-center lg:inset-y-0 lg:z-10 lg:items-center lg:left-[42%] lg:right-0">
              <motion.div
                aria-hidden
                style={{ y: laptopY, rotate }}
                className="w-[72vw] max-w-xs lg:w-[min(41vw,42rem,95vh)] lg:max-w-none"
              >
                <LaptopMockup>
                  <ScreenStrip progress={scrollYProgress} />
                </LaptopMockup>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
