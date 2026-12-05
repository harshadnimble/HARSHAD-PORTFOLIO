"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  type MotionValue,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Rocket, Sparkles, Zap } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;
const GRADIENT = "from-[#C2F22E] to-[#A6D91D]";

const experience = [
  {
    company: "Sharpsell.ai",
    title: "Lead Motion Graphic Designer",
    location: "Andheri",
    period: "2026 – Present",
    description:
      "Led motion graphics, promotional videos, and digital creatives at SharpSell, ensuring brand consistency and delivering impactful visual content for AI-powered sales solutions.",
  },
  {
    company: "Filter Coffee Co.",
    title: "Senior Motion Graphic Designer",
    location: "Lower Parel",
    period: "2025 – 2026",
    description:
      "Designed engaging motion visuals for social media, ads, and product launches, increasing audience engagement and brand visibility.",
  },
  {
    company: "Logicloop & Realtte",
    title: "Senior Motion Graphic Designer",
    location: "Andheri",
    period: "2022 – 2023 / 2024 – 2025",
    description:
      "Adept at translating concepts into captivating visual narratives through advanced animation and design techniques.",
  },
  {
    company: "Primarc Peacan",
    title: "Senior Motion Graphic Designer",
    location: "Andheri",
    period: "2023 – 2024",
    description:
      "Creating visually compelling and dynamic animated elements, such as logos, text, and illustrations, to enhance storytelling and convey information in videos.",
  },
  {
    company: "Webshakers",
    title: "Senior Graphic Designer",
    location: "Malad",
    period: "2021 – 2022",
    description:
      "Proficient in design software, adept at collaborating with teams, and dedicated to delivering impactful designs that align with brand identity.",
  },
  {
    company: "Cyringe Media",
    title: "Associate Graphic Designer",
    location: "Malad",
    period: "2020 – 2021",
    description:
      "Entry-level Associate Graphic Designer with a passion for visual communication and a foundation in design principles.",
  },
  {
    company: "ED Marketing",
    title: "Graphic Designer",
    location: "Mira Road",
    period: "2018 – 2020",
    description:
      "Versatile Graphic Designer with a strong aesthetic sense and proficiency in industry-standard design tools.",
  },
];

const whyWorkWithMe = [
  { icon: Rocket, title: "Rapid Project Delivery", detail: "Clear scoping and a focused process get new work moving fast, from first sketch to final files." },
  { icon: Sparkles, title: "Precision & Aesthetics", detail: "Meticulous design craftsmanship with full control over layouts, typography, and every interactive detail." },
  { icon: Zap, title: "Future-Proofed Designs", detail: "An approach that stays current with the latest tools and trends in interactive design and user experience." },
];

const services = [
  { title: "Brand Identity", bullets: ["Visual Systems", "Logo & Mark", "Style Guides", "Art Direction"] },
  { title: "UI/UX Design", bullets: ["Wireframing", "Prototyping", "User Research", "Design Systems"] },
  { title: "Web Design", bullets: ["Responsive Layouts", "Landing Pages", "Design Handoff", "CMS-ready Builds"] },
  { title: "Motion & Video", bullets: ["Micro-interactions", "Motion Graphics", "Scroll Effects", "Reels & Edits"] },
  { title: "Brand Strategy", bullets: ["Market Research", "Positioning", "Naming", "Brand Guidelines"] },
];

const certifications = [
  { name: "Fundamentals of Digital Marketing", issuer: "Google · 2024" },
  { name: "Content and Creative Design Certification", issuer: "LinkedIn · 2023" },
  { name: "Digital Marketing Certified", issuer: "HubSpot Academy · 2023" },
  { name: "Apple Ads Certified", issuer: "Apple · 2022" },
];

const clients = ["Sharpsell.ai", "Lirante", "Sugee", "Cinetrade", "Sharpsell.ai", "Lirante", "Sugee", "Cinetrade"];
const clientPositions = [
  "left-[3%] top-[18%]",
  "right-[4%] top-[20%]",
  "left-[4%] top-[68%]",
  "right-[3%] top-[66%]",
  "left-[35%] top-[8%]",
  "right-[34%] top-[10%]",
  "left-[34%] top-[80%]",
  "right-[32%] top-[78%]",
];

const testimonials = [
  {
    quote: "An outstanding designer with a sharp eye for detail. The UI/UX work delivered exceeded all expectations.",
    name: "Rahul Sharma",
    title: "CTO, Sugee",
  },
  {
    quote: "Thoughtful design, clear communication, and a polished result from the first idea through delivery.",
    name: "Jayesh Patil",
    title: "CEO, Lirante",
  },
];

const questions: [string, string][] = [
  ["What kind of projects do you take on?", "I'm an independent visual designer who helps brands and products create clear, memorable digital experiences — covering brand identity, UI/UX, and motion design."],
  ["How quickly can you deliver a project?", "Timelines depend on scope — a brand identity system typically takes two to four weeks, while a small landing page can move in under a week."],
  ["Do you work with existing design systems and platforms?", "Yes. I can extend an existing design system or CMS setup rather than starting over, so the work fits with what your team already has."],
  ["What design standards do you follow?", "Every project follows accessible, semantic foundations and a consistent type and spacing system, so it feels coherent across every screen."],
  ["How do you stay current with design trends?", "I set aside time each month to experiment with new tools and interaction patterns, and study award-winning work to keep the craft sharp."],
];

function Reveal({
  children,
  className,
  delay = 0,
  as: Component = m.div,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: typeof m.div | typeof m.span;
}) {
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Component>
  );
}

function DrawLine({ className }: { className?: string }) {
  return (
    <m.span
      className={className}
      style={{ transformOrigin: "left" }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: EASE }}
    />
  );
}

function GradientCircleFill({ open }: { open?: boolean }) {
  return (
    <span
      className={`absolute inset-0 rounded-full bg-gradient-to-r ${GRADIENT} transition-transform duration-300 ease-in-out ${
        open ? "scale-100" : "scale-0 group-hover:scale-100"
      }`}
    />
  );
}

function ArrowBadge() {
  return (
    <span className="relative z-10 flex h-[3vw] w-[3vw] max-[1025px]:h-[7vw] max-[1025px]:w-[7vw] max-md:h-[9vw] max-md:w-[9vw] shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/30 transition-colors group-hover:border-black/30">
      <span className="transition-transform duration-300 ease-out group-hover:translate-x-[150%] group-hover:-translate-y-[150%]">
        <ArrowUpRight className="h-4 w-4 text-white transition-colors group-hover:text-black" />
      </span>
      <span className="absolute -translate-x-[150%] translate-y-[150%] transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0">
        <ArrowUpRight className="h-4 w-4 text-white transition-colors group-hover:text-black" />
      </span>
    </span>
  );
}

function SelectedWork() {
  return (
    <section id="selected-work" className="relative bg-black px-5 py-14 text-white sm:px-8 sm:py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1800px]">
        <h2 className="mb-10 font-display text-2xl font-semibold uppercase tracking-wide sm:mb-12 sm:text-3xl">Experience</h2>
        <div className="relative">
          <div aria-hidden="true" className="absolute bottom-5 left-[9px] top-5 border-l border-white/50" />
          <div className="space-y-8 sm:space-y-10">
            {experience.map((role, index) => (
              <article key={`${role.company}-${index}`} className="relative grid grid-cols-[20px_minmax(0,1fr)] gap-x-4 sm:gap-x-6 md:grid-cols-[20px_minmax(220px,0.75fr)_minmax(0,1.25fr)] md:gap-x-8">
                <span aria-hidden="true" className={`z-10 mt-1 h-3 w-3 rounded-full border border-white ${index === 0 ? "bg-white" : "bg-transparent"}`} />
                <div className="min-w-0 md:col-start-2">
                  <h3 className="font-display text-base font-semibold uppercase leading-tight sm:text-lg">{role.company}</h3>
                  <p className="mt-1 text-xs text-white/75 sm:text-sm">({role.title})</p>
                  <p className="mt-1 text-xs text-white/75 sm:text-sm">{role.location} / {role.period}</p>
                </div>
                <p className="col-start-2 mt-3 max-w-3xl text-sm leading-relaxed text-white/75 sm:text-base md:col-start-3 md:mt-0 md:text-lg">{role.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyWorkWithMe() {
  return (
    <section id="work-with-me" className="relative isolate min-h-screen overflow-hidden bg-black px-6 pb-16 text-white sm:px-10 md:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-r from-[#C2F22E] to-[#A6D91D] [mask-image:linear-gradient(to_bottom,#000_0%,transparent_100%)] md:h-64"
      />
      <div className="relative mx-auto max-w-[1800px] pt-56 md:pt-72">
        <Reveal className="text-center">
          <h2 className="whitespace-nowrap font-normal leading-[1.05] text-3xl sm:text-5xl md:text-[clamp(4rem,5.8vw,7rem)]">Why Work With Me?</h2>
          <p className="mt-8 text-base text-white/75 sm:text-lg md:text-2xl">Fast-track your Digital Projects</p>
        </Reveal>

        <div className="mt-14 grid gap-12 sm:grid-cols-3 sm:gap-8 md:mt-[16vh] md:gap-[4.5vw]">
          {whyWorkWithMe.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.08} className="flex flex-col">
                <Icon className="h-11 w-11 text-[#C2F22E]" strokeWidth={1.5} />
                <h3 className="mt-12 font-display text-2xl font-normal sm:text-3xl md:mt-14 md:text-[2rem]">{item.title}</h3>
                <p className="mt-6 flex-1 text-base leading-relaxed text-white/75 md:mt-10 md:text-xl">{item.detail}</p>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-16 flex justify-center md:mt-[10vh]">
          <Link
            href="/portfolio"
            className="group inline-flex min-h-20 items-center gap-5 rounded-full bg-gradient-to-r from-[#C2F22E] to-[#A6D91D] px-10 py-5 font-display text-2xl font-medium text-[#111111] shadow-[0_12px_40px_rgba(194,242,46,0.16)] transition duration-300 hover:scale-[0.98] hover:shadow-[0_16px_48px_rgba(194,242,46,0.28)] active:scale-95 sm:px-14 sm:text-3xl md:min-h-24 md:gap-7 md:px-16 md:text-4xl"
          >
            View Portfolio
            <ArrowUpRight className="h-7 w-7 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 md:h-9 md:w-9" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["80vw", "-90%"]);

  return (
    <section ref={sectionRef} id="services" className="relative h-[260vh] bg-black text-white">
      <div className="px-6 pt-[9vw] sm:px-10 md:pt-[9vw]">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="max-w-5xl text-[clamp(3.5rem,5.5vw,7rem)] font-normal leading-[1.05]">
              Design That Speaks<br />to Your Audience
            </h2>
            <p className="mt-8 max-w-3xl text-[4.5vw] leading-relaxed text-white/60 sm:text-[2.5vw] md:text-[1.25vw]">
              My practice is focused on solving real-world digital challenges with thoughtful design thinking —
              clarity, craft, and consistency for clients across industries.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="relative flex flex-1 items-center">
          <m.div style={{ x }} className="flex gap-5 px-[10vw] will-change-transform">
            {services.map((service) => (
              <a
                key={service.title}
                href="#"
                className="group relative flex h-[60vh] min-h-[26rem] w-[82vw] max-w-[33rem] shrink-0 flex-col justify-between overflow-hidden rounded-[1rem] border border-white/20 bg-black p-7 sm:w-[60vw] sm:p-8 md:w-[42vw] md:p-9 xl:w-[27vw] xl:p-10"
              >
                <div className={`radial-mask-bg-fill absolute inset-0 bg-gradient-to-r ${GRADIENT}`} />
                <div className="relative flex justify-end">
                  <ArrowBadge />
                </div>
                <div className="relative">
                  <h3 className="font-display text-[clamp(1.75rem,2.6vw,3rem)] font-normal transition-colors group-hover:text-black">{service.title}</h3>
                  <ul className="mt-5 space-y-4">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-3 text-[clamp(1rem,1.3vw,1.5rem)] text-white transition-colors group-hover:text-black">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2F22E] group-hover:bg-black" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            ))}
          </m.div>
        </div>
      </div>
    </section>
  );
}

function Awards() {
  return (
    <section
      id="awards"
      className="relative bg-black px-[4vw] py-24 text-white md:py-28"
    >
      <div className="mx-auto max-w-[1800px]">
        <Reveal>
          <h2 className="max-w-5xl text-[clamp(3.5rem,5.5vw,7rem)] font-normal leading-[1.05]">
            Awards and Industry<br />Recognition
          </h2>
        </Reveal>

        <div className="mt-20 md:mt-24">
          {certifications.map((item, index) => (
            <div key={item.name}>
              <Reveal delay={index * 0.05} className="py-8">
                <h3 className="font-display text-2xl font-normal sm:text-3xl">{item.name}</h3>
                <p className="mt-4 text-base tracking-wide text-white/50 sm:text-xl">{item.issuer}</p>
              </Reveal>
              <span className="relative block h-px w-full bg-transparent">
                <DrawLine className="absolute inset-0 h-px bg-white/30" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClientLogo({
  name,
  index,
  progress,
}: {
  name: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const x = useTransform(
    progress,
    [0.25, 0.65],
    [index % 2 === 0 ? "-16vw" : "16vw", "0vw"],
  );

  return (
    <m.span
      style={{ x }}
      className={`absolute ${clientPositions[index]} flex h-[9vw] min-w-[20vw] items-center justify-center whitespace-nowrap text-[clamp(1.25rem,3vw,3.5rem)] font-semibold tracking-tight text-white/60`}
    >
      {name}
    </m.span>
  );
}

function TrustedBy() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  const headingOpacity = useTransform(scrollYProgress, [0, 0.35, 0.55], [1, 1, 0]);
  const gridOpacity = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);
  const gridBlur = useTransform(scrollYProgress, [0.3, 0.6], [8, 2]);
  const gridFilter = useMotionTemplate`blur(${gridBlur}px)`;

  return (
    <section ref={sectionRef} id="clients" className="relative h-[180vh] bg-black text-center text-white">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center">
        <m.div style={{ opacity: headingOpacity }} className="relative z-20 w-3/5 max-lg:w-4/5">
          <h3 className="text-[8vw] leading-[1.15] text-white sm:text-[5.5vw] md:text-[4vw]">
            Trusted by Founders and Creatives, Built for Ambitious Brands.
          </h3>
        </m.div>
      </div>
      <div className="sticky top-0 z-10 -mt-[100vh] h-screen w-full overflow-hidden">
        <m.div style={{ opacity: gridOpacity, filter: gridFilter }} className="absolute inset-0">
          {clients.map((name, index) => (
            <ClientLogo key={`${name}-${index}`} name={name} index={index} progress={scrollYProgress} />
          ))}
        </m.div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const item = testimonials[active];

  const initials = (name: string) => name.split(" ").map((word) => word[0]).join("");

  return (
    <section id="testimonials" className="bg-black px-6 py-24 text-white sm:px-10 md:py-32">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2 className="text-center text-[9vw] font-normal leading-tight sm:text-[5.2vw] md:text-[4vw]">
            Don&apos;t Take It from Me, Take It from My Clients
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="relative overflow-hidden rounded-[2vw] border border-white/10 bg-white/5">
            <AnimatePresence mode="wait">
              <m.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="flex min-h-[20rem] flex-col items-center justify-center gap-5 px-8 py-16 text-center sm:px-16"
              >
                <div>
                  <p className="font-display text-xl font-medium text-[#ff6b00] sm:text-2xl">{item.name}</p>
                  <p className="mt-1 text-sm text-white">{item.title}</p>
                </div>
                <p className="max-w-xl text-lg leading-[1.6] text-white/70 sm:text-xl">“{item.quote}”</p>
              </m.div>
            </AnimatePresence>
          </div>

          <div className="relative -top-[2vw] mt-0 flex items-center justify-center gap-0">
            {testimonials.map((t, index) => (
              <button
                key={t.name}
                type="button"
                aria-label={`Show testimonial from ${t.name}`}
                aria-current={index === active}
                onClick={() => setActive(index)}
                className={`-ml-[0.6vw] flex h-[5vw] w-[5vw] max-w-16 max-h-16 min-h-11 min-w-11 items-center justify-center rounded-full p-[0.3vw] font-display text-sm font-medium transition-all duration-300 ${
                  index === active
                    ? `bg-gradient-to-r ${GRADIENT} text-[#111111] opacity-100`
                    : "bg-white/10 text-white/60 opacity-60 hover:opacity-100"
                }`}
              >
                <span className="flex h-full w-full items-center justify-center rounded-full bg-black">
                  {initials(t.name)}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex justify-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)}
              className="group relative flex size-12 items-center justify-center overflow-hidden rounded-full border border-white/20 text-white/75 transition-colors hover:text-white"
            >
              <GradientCircleFill />
              <ChevronLeft className="relative z-10 h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setActive((active + 1) % testimonials.length)}
              className="group relative flex size-12 items-center justify-center overflow-hidden rounded-full border border-white/20 text-white/75 transition-colors hover:text-white"
            >
              <GradientCircleFill />
              <ChevronRight className="relative z-10 h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="bg-black px-[6vw] py-20 text-white md:py-24">
      <div className="mx-auto max-w-[1536px]">
        <Reveal>
          <h2 className="text-center text-[clamp(3rem,5.5vw,7rem)] font-normal leading-[1.08]">Frequently Asked Questions</h2>
        </Reveal>

        <div className="mt-28 md:mt-40">
          {questions.map(([question, answer], index) => {
            const isOpen = open === index;

            return (
              <div key={question} className="border-b border-black/15 py-7 sm:py-8">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="group flex w-full items-center justify-between gap-6 text-left"
                >
                  <span className="text-lg font-normal sm:text-xl md:text-[1.75rem]">{question}</span>
                  <span className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-black/20 sm:size-14">
                    <GradientCircleFill open={isOpen} />
                    <span className="relative z-10 h-[2px] w-4 rounded-full bg-white" />
                    <span
                      className={`absolute z-10 h-[2px] w-4 rounded-full bg-white transition-transform duration-300 ease-out ${
                        isOpen ? "rotate-0" : "rotate-90"
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={`faq-answer-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[68rem] pt-4 pr-10 text-base leading-[1.65] text-white/75 sm:pt-5 sm:text-lg md:text-[1.4rem]">{answer}</p>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactFooter() {
  const [year, setYear] = useState(2026);
  const socials = [
    { label: "Behance", href: "https://www.behance.net/harshadnimble" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/harshad-nimble-43378a197/" },
  ];

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer id="portfolio-contact" className="relative overflow-hidden bg-black px-6 pb-16 pt-24 text-white sm:px-10 md:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(194,242,46,0.16),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <div className="flex flex-col gap-10 rounded-[2.5rem] border border-white/30 bg-white/5 px-8 py-12 backdrop-blur-2xl sm:px-12 sm:py-16">
            <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
              <p className="font-display text-lg font-medium sm:text-xl">Harshad Nimble</p>
              <div className="flex flex-col items-start gap-6 sm:items-end">
                <p className="text-left text-[7.5vw] font-normal leading-[1.15] sm:max-w-sm sm:text-right sm:text-[3.4vw] md:text-[2.6vw]">
                  Ready to Bring Your Vision to Life?
                </p>
                <a
                  href="mailto:harshadnimble@gmail.com"
                  className="inline-flex w-fit items-center gap-3 rounded-full bg-[#C2F22E] px-6 py-4 text-sm font-medium text-[#111111] transition-transform hover:scale-[1.03]"
                >
                  Get in Touch <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 border-t border-black/15 pt-10 sm:flex-row sm:items-end">
              <div>
                <h6 className="text-xs font-semibold uppercase tracking-[0.22em] text-white/75">Reach out</h6>
                <a
                  href="mailto:harshadnimble@gmail.com"
                  className="under-multi-parent mt-3 inline-block text-lg text-white"
                >
                  <span className="under-multi">harshadnimble@gmail.com</span>
                </a>
              </div>
              <ul className="flex gap-4">
                {socials.map((social) => (
                  <li key={social.label} className="group">
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="relative block overflow-hidden rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm transition-transform duration-300 group-hover:scale-95"
                    >
                      <span className="relative z-10 transition-colors duration-300 group-hover:text-white">{social.label}</span>
                      <span className="absolute inset-0 z-0 origin-center scale-0 rounded-full bg-white transition-transform duration-300 ease-in-out group-hover:scale-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col justify-between gap-2 text-sm text-white/45 sm:flex-row">
          <p>© {year} Harshad Nimble</p>
          <p>Visual Designer · Art Director</p>
        </div>
      </div>
    </footer>
  );
}

export default function PortfolioTwoSections() {
  return (
    <LazyMotion features={domAnimation}>
      <div className="bg-black text-white">
        <SelectedWork />
        <WhyWorkWithMe />
        <Services />
        <Awards />
        {/* <TrustedBy /> */}
        {/* <Testimonials /> */}
        <FAQ />
        <ContactFooter />
      </div>
    </LazyMotion>
  );
}
