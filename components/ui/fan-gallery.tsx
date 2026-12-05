"use client";

import * as React from "react";
import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export interface FanCard {
  src: string;
  label: string;
  tags: string[];
  href?: string;
}

export interface FanGalleryProps {
  title?: React.ReactNode;
  cards: FanCard[];
  /** Milliseconds between automatic moves. Set to 0 to stop. */
  interval?: number;
  className?: string;
}

const ease = [0.42, 0, 0, 1] as const;

function wrapDist(index: number, position: number, count: number) {
  let distance = (((index - position) % count) + count) % count;
  if (distance > count / 2) distance -= count;
  return distance;
}

function Card({
  card,
  index,
  count,
  position,
  step,
  radius,
}: {
  card: FanCard;
  index: number;
  count: number;
  position: MotionValue<number>;
  step: number;
  radius: number;
}) {
  const rotate = useTransform(position, (value) => wrapDist(index, value, count) * step);
  const opacity = useTransform(position, (value) => {
    const distance = Math.abs(wrapDist(index, value, count));
    return distance <= 2 ? 1 : Math.max(0, 1 - (distance - 2) * 2);
  });
  const zIndex = useTransform(position, (value) => Math.round(20 - Math.abs(wrapDist(index, value, count)) * 4));

  return (
    <motion.div
      className="absolute left-1/2 top-0 -ml-[calc(var(--card-width)/2)] h-[var(--card-height)] w-[var(--card-width)] overflow-hidden rounded-xl border border-white/10 bg-[#171717]"
      style={{ rotate, opacity, zIndex, transformOrigin: `50% ${radius}px` }}
      data-fan-index={index}
    >
      <img src={card.src} alt={card.label} draggable={false} className="pointer-events-none h-full w-full select-none object-cover" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
    </motion.div>
  );
}

export function FanGallery({
  title = <>Selected work,<br />made with intention</>,
  cards,
  interval = 3600,
  className,
}: FanGalleryProps) {
  const count = cards.length;
  const start = Math.floor(count / 2);
  const position = useMotionValue(start);
  const [active, setActive] = React.useState(start);
  const [hold, setHold] = React.useState(false);
  const [tick, setTick] = React.useState(0);
  const dragging = React.useRef<{ x: number; position: number; moved: boolean } | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [geometry, setGeometry] = React.useState({ width: 200, height: 260, step: 19, radius: 800, heightTotal: 320 });

  React.useEffect(() => {
    const fit = () => {
      const viewport = window.innerWidth;
      if (viewport < 640) {
        setGeometry({ width: 200, height: 260, step: 19, radius: 800, heightTotal: 320 });
        return;
      }
      const available = Math.min(viewport, 1600) - 48;
      const radius = Math.min(1250, Math.round(available / 1.31));
      const width = Math.round(radius * 0.205);
      const height = Math.round(radius * 0.265);
      setGeometry({ width, height, step: 15, radius, heightTotal: Math.round(height * 0.87 + width * 0.5 + radius * 0.134 + 24) });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useMotionValueEvent(position, "change", (value) => {
    const next = ((Math.round(value) % count) + count) % count;
    setActive((previous) => (previous === next ? previous : next));
  });

  const target = React.useRef(start);
  const goTo = React.useCallback((next: number) => {
    target.current = next;
    animate(position, next, { duration: 0.9, ease });
    setTick((current) => current + 1);
  }, [position]);
  const stepBy = (distance: number) => goTo(target.current + distance);
  const pick = (index: number) => goTo(target.current + Math.round(wrapDist(index, target.current, count)));

  React.useEffect(() => {
    if (!interval || hold || !inView || reduceMotion || count < 2) return;
    const timeout = window.setTimeout(() => goTo(target.current + 1), interval);
    return () => window.clearTimeout(timeout);
  }, [tick, active, hold, inView, interval, reduceMotion, count, goTo]);

  const pixelsPerCard = geometry.radius * Math.sin((geometry.step * Math.PI) / 180);
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    position.stop();
    dragging.current = { x: event.clientX, position: position.get(), moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragging.current;
    if (!drag) return;
    const distance = event.clientX - drag.x;
    if (Math.abs(distance) > 4) drag.moved = true;
    position.set(drag.position - distance / pixelsPerCard);
  };
  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragging.current;
    if (!drag) return;
    if (drag.moved) {
      const distance = event.clientX - drag.x;
      let next = Math.round(position.get());
      if (next === Math.round(drag.position) && Math.abs(distance) > 30) next += distance < 0 ? 1 : -1;
      goTo(next);
    } else {
      const hit = document.elementsFromPoint(event.clientX, event.clientY)
        .find((element) => element instanceof HTMLElement && element.dataset.fanIndex !== undefined) as HTMLElement | undefined;
      if (hit) pick(Number(hit.dataset.fanIndex));
      else goTo(target.current);
    }
    dragging.current = null;
  };
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") stepBy(1);
    if (event.key === "ArrowLeft") stepBy(-1);
  };
  const style = {
    "--card-width": `${geometry.width}px`,
    "--card-height": `${geometry.height}px`,
  } as React.CSSProperties;

  if (!count) return null;

  return (
    <section className={["w-full overflow-hidden bg-transparent py-16 text-white sm:py-20 md:py-28", className].filter(Boolean).join(" ")}>
      <h2 className="mx-auto max-w-[18ch] px-6 text-center font-display text-[clamp(2.25rem,4.4vw,4rem)] font-semibold leading-[1.08] tracking-tight">
        {title}
      </h2>

      <div
        ref={containerRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected portfolio projects"
        onKeyDown={onKeyDown}
        onPointerEnter={(event) => event.pointerType === "mouse" && setHold(true)}
        onPointerLeave={() => setHold(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative mx-auto mt-12 w-full max-w-[1600px] cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c2f22e] md:mt-16"
        style={{ ...style, height: geometry.heightTotal }}
      >
        {cards.map((card, index) => (
          <Card key={card.src} card={card} index={index} count={count} position={position} step={geometry.step} radius={geometry.radius} />
        ))}
      </div>

      <div className="mx-auto mt-7 flex max-w-[620px] items-center justify-between gap-4 px-5 sm:px-6">
        <button type="button" aria-label="Previous project" onClick={() => stepBy(-1)} className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/20 bg-[#151515] text-white transition-colors hover:border-[#c2f22e] hover:text-[#c2f22e]"><ArrowLeft className="size-4" strokeWidth={1.6} /></button>
        <div className="flex min-h-[82px] flex-col items-center justify-center gap-2 text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active} className="flex flex-col items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.1 } }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
              {cards[active].href ? <Link href={cards[active].href} className="inline-flex items-center gap-2 font-display text-xl font-semibold transition-colors hover:text-[#c2f22e] sm:text-2xl">{cards[active].label}<ArrowUpRight size={16}/></Link> : <p className="font-display text-xl font-semibold sm:text-2xl">{cards[active].label}</p>}
              <div className="flex flex-wrap justify-center gap-1.5">{cards[active].tags.map((tag) => <span key={tag} className="rounded-md border border-white/10 bg-[#151515] px-2.5 py-1 text-xs text-white/65">{tag}</span>)}</div>
            </motion.div>
          </AnimatePresence>
        </div>
        <button type="button" aria-label="Next project" onClick={() => stepBy(1)} className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#c2f22e] text-black transition-colors hover:bg-[#d4ff43]"><ArrowRight className="size-4" strokeWidth={1.6} /></button>
      </div>
    </section>
  );
}

export default FanGallery;
