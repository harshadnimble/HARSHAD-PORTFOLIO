"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export type LogoEntry = {
  icon: React.ReactNode;
  name?: string;
  id?: string;
};

export type LogoCloudSwapProps = {
  logos: LogoEntry[];
  title?: string;
  subtitle?: string;
  interval?: number;
  stagger?: number;
  className?: string;
};

const WIPE_DURATION = 0.92;
const WIPE_TIMES = [0, 0.4, 1];

function LogoItem({
  logo,
  index,
  waving,
  stagger,
  count,
  onDone,
}: {
  logo: LogoEntry;
  index: number;
  waving: boolean;
  stagger: number;
  count: number;
  onDone: () => void;
}) {
  return (
    <motion.div
      role="img"
      aria-label={logo.name ?? "Client logo"}
      animate={waving ? {
        clipPath: ["inset(0 0% 0 0)", "inset(0 100% 0 0)", "inset(0 0% 0 0)"],
        filter: ["blur(0px)", "blur(7px)", "blur(0px)"],
        opacity: [1, 0.2, 1],
      } : { clipPath: "inset(0 0% 0 0)", filter: "blur(0px)", opacity: 1 }}
      transition={waving ? {
        clipPath: { duration: WIPE_DURATION, times: WIPE_TIMES, ease: ["easeIn", [0.16, 1, 0.3, 1]], delay: index * stagger },
        filter: { duration: WIPE_DURATION * 0.9, times: WIPE_TIMES, ease: "easeInOut", delay: index * stagger },
        opacity: { duration: WIPE_DURATION * 0.85, times: WIPE_TIMES, ease: "easeInOut", delay: index * stagger },
      } : { duration: 0.3, ease: "easeOut" }}
      onAnimationComplete={() => { if (waving && index === count - 1) onDone(); }}
      whileHover={{ scale: 1.06, opacity: 1, filter: "blur(0px)", transition: { type: "spring", stiffness: 340, damping: 24 } }}
      className="flex min-h-16 min-w-28 shrink-0 cursor-default items-center justify-center px-3 sm:min-w-36"
    >
      <span className="flex h-10 items-center justify-center">{logo.icon}</span>
    </motion.div>
  );
}

export default function LogoCloudSwap({
  logos,
  title = "Good work is built together",
  subtitle = "A few teams and brands I’ve partnered with across identity, campaigns, and digital design.",
  interval = 4800,
  stagger = 0.1,
  className = "",
}: LogoCloudSwapProps) {
  const [waving, setWaving] = React.useState(false);
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    if (prefersReducedMotion || interval <= 0) return;
    const timer = window.setInterval(() => setWaving(true), interval);
    return () => window.clearInterval(timer);
  }, [interval, prefersReducedMotion]);

  return (
    <section className={`w-full bg-transparent px-5 py-14 text-white sm:py-20 ${className}`}>
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-[10px] uppercase tracking-[.28em] text-[#c2f22e]">Selected collaborations</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {subtitle && <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/55">{subtitle}</p>}
      </div>
      <div className="mx-auto mt-9 max-w-5xl border-y border-white/10 sm:mt-12">
        <div className="hidden flex-wrap items-center justify-center divide-x divide-white/10 sm:flex">
          {logos.map((logo, index) => <LogoItem key={logo.id ?? logo.name ?? index} logo={logo} index={index} waving={waving} stagger={stagger} count={logos.length} onDone={() => setWaving(false)} />)}
        </div>
        <div className="grid grid-cols-2 place-items-center divide-x divide-y divide-white/10 sm:hidden">
          {logos.map((logo, index) => <LogoItem key={logo.id ?? logo.name ?? index} logo={logo} index={index} waving={waving} stagger={stagger} count={logos.length} onDone={() => setWaving(false)} />)}
        </div>
      </div>
    </section>
  );
}
