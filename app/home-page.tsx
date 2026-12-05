import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { profile, education } from "./lib/profile";

const projects = [
  { title: "Acelabs", type: "Skincare campaign", image: "/projects/acelabs/radiant-ritual.jpg", href: "/portfolio/acelabs", tone: "bg-[#d8f0bb]" },
  { title: "Connplex", type: "Cinema brand campaign", image: "/projects/connplex/gallery/image-01.jpg", href: "/portfolio/connplex", tone: "bg-[#e8d7c8]" },
  { title: "Earthy Staples", type: "Food & lifestyle", image: "/projects/earthy-staples/gallery/image-01.jpg", href: "/portfolio/earthy-staples", tone: "bg-[#d6c6a2]" },
  { title: "7 Aces", type: "Sports campaign", image: "/projects/7-aces/gallery/image-01.jpg", href: "/portfolio/7-aces", tone: "bg-[#c7d6e7]" },
];

const experience = [
  { company: "Sharpsell.ai", role: "Lead Visual Designer", period: "2026 — Present", detail: "Leading visual design across product, brand, and campaigns for an AI-powered sales platform." },
  { company: "Filter Coffee Co.", role: "Senior Motion Graphic Designer", period: "2025 — 2026", detail: "Created motion-led campaigns and digital creative for product launches and social channels." },
  { company: "Logicloop & Realtte", role: "Senior Motion Graphic Designer", period: "2022 — 2025", detail: "Built visual narratives and campaign systems across a range of digital projects." },
  { company: "Webshakers", role: "Senior Graphic Designer", period: "2021 — 2022", detail: "Designed brand and digital work with close collaboration across creative teams." },
];

const strengths = [
  ["01", "Clear thinking", "I bring structure to complex ideas and turn them into visual systems people can use."],
  ["02", "One connected craft", "Brand, interface, motion, and campaign work come together under one visual point of view."],
  ["03", "Made to work in the real world", "Every decision is shaped around the people, context, and product the design needs to serve."],
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#050605] text-white">
      <header className="relative z-20 px-4 pt-5 sm:px-8 sm:pt-7">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-[1480px] items-center justify-between rounded-full border border-white/35 bg-[#151515]/95 p-1.5 text-xs backdrop-blur-md sm:px-2 sm:py-2 sm:text-sm">
          <Link href="#home" className="rounded-full bg-[#c2f22e] px-5 py-3 font-semibold text-black sm:px-7">Home</Link>
          <div className="hidden flex-1 items-center justify-evenly sm:flex">
            <Link className="px-2 py-3 text-white/70 transition-colors hover:text-[#c2f22e]" href="#about">About</Link>
            <Link className="px-2 py-3 text-white/70 transition-colors hover:text-[#c2f22e]" href="#experience">Experience</Link>
            <Link className="px-2 py-3 text-white/70 transition-colors hover:text-[#c2f22e]" href="#work">Projects</Link>
          </div>
          <Link href="#home" className="flex items-center gap-2 px-2 font-bold tracking-wide"><span className="grid size-7 place-items-center rounded-full bg-[#c2f22e] text-[10px] text-black">HN</span><span>HARSHAD</span></Link>
          <div className="hidden flex-1 items-center justify-evenly sm:flex">
            <Link className="px-2 py-3 text-white/70 transition-colors hover:text-[#c2f22e]" href="#about">About me</Link>
            <Link className="px-2 py-3 text-white/70 transition-colors hover:text-[#c2f22e]" href="/portfolio">Portfolio</Link>
          </div>
          <Link href="#contact" className="rounded-full border border-white/35 px-4 py-3 transition-colors hover:border-[#c2f22e] hover:text-[#c2f22e] sm:px-6">Contact <span className="hidden sm:inline">↗</span></Link>
        </nav>
      </header>

      <section id="home" className="relative isolate min-h-[760px] overflow-hidden px-5 pb-0 pt-20 sm:min-h-[820px] sm:px-10 sm:pt-24 lg:min-h-[1400px] lg:px-16 lg:pt-28">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_53%_80%,rgba(130,181,38,.25),transparent_42%),radial-gradient(ellipse_at_100%_60%,rgba(40,50,25,.2),transparent_40%)]" />
        <div className="relative z-10 mx-auto max-w-[1480px]">
          <p className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-white/60 sm:text-sm"><span className="h-px w-9 bg-[#c2f22e]" /> Independent visual designer · Mumbai, India</p>
          <h1 className="max-w-[1100px] font-display text-[clamp(3.1rem,10.8vw,10rem)] font-bold uppercase leading-[.82] tracking-[-.075em]">Harshad<br /><span className="ml-[9vw]">Nimble<span className="text-[#c2f22e]">.</span></span></h1>
          <div className="ml-[10vw] mt-7 flex items-center gap-4 sm:mt-10"><span className="text-[clamp(1.5rem,4vw,3.5rem)] font-bold uppercase tracking-tight text-[#c2f22e]">Designer</span><span className="h-px w-14 bg-[#c2f22e]/60 sm:w-24" /><p className="max-w-44 text-xs leading-relaxed text-white/60 sm:max-w-56 sm:text-sm">Brand identity, visual design & digital experiences.</p></div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[65%] sm:h-[75%] lg:left-[33%] lg:right-[3%] lg:h-[85%]">
          <Image src="/harshad.png" alt="Harshad Nimble at his keyboard" fill priority sizes="(max-width: 768px) 100vw, 68vw" className="object-contain object-bottom" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#050605] via-[#050605]/55 to-transparent" />
        </div>
        <div className="absolute bottom-8 left-5 z-10 flex items-center gap-2 text-[10px] uppercase tracking-[.2em] text-white/60 sm:left-10 lg:left-16"><ArrowDown size={14} className="text-[#c2f22e]" /> Scroll to explore</div>
        <a href="https://www.behance.net/harshadnimble" target="_blank" rel="noreferrer" className="absolute bottom-8 right-5 z-10 inline-flex items-center gap-2 text-xs font-medium text-white/70 transition-colors hover:text-[#c2f22e] sm:right-10 lg:right-16">View my work <MoveUpRight size={15} /></a>
      </section>

      <section id="about" className="relative mx-auto grid max-w-[1480px] gap-0 px-5 py-16 sm:px-10 sm:py-20 lg:grid-cols-[110px_1fr] lg:px-16 lg:py-24">
        <div className="hidden items-center justify-center rounded-l-[28px] bg-[#c2f22e] lg:flex"><span className="[writing-mode:vertical-rl] rotate-180 font-display text-4xl font-bold tracking-tight text-[#151515]">About me</span></div>
        <div className="rounded-[24px] border border-white/20 bg-[#151515] p-7 sm:p-10 lg:rounded-l-none lg:rounded-r-[28px] lg:p-14">
          <div className="flex items-center gap-3 lg:hidden"><span className="h-1 w-8 bg-[#c2f22e]"/><span className="text-xs uppercase tracking-[.25em] text-[#c2f22e]">A little about me</span></div>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">Design that makes<br className="hidden sm:block"/> ideas feel <span className="text-[#c2f22e]">clear.</span></h2>
          <p className="mt-6 max-w-4xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">{profile.bio} I work across brand identity, digital product, and motion, bringing each piece together into a thoughtful and memorable experience.</p>
          <div className="mt-10 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2">
            <div><p className="text-xs uppercase tracking-[.22em] text-[#c2f22e]">Education</p><h3 className="mt-3 text-lg font-semibold">{education[0].school}</h3><p className="mt-1 text-sm text-white/55">{education[0].location} · {education[0].period}</p></div>
            <div><p className="text-xs uppercase tracking-[.22em] text-[#c2f22e]">What I do</p><p className="mt-3 text-lg font-semibold">Brand · Digital · Motion</p><p className="mt-1 text-sm text-white/55">From first idea to the final details.</p></div>
          </div>
        </div>
      </section>

      <section id="experience" className="relative px-5 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(91,119,39,.16),transparent_64%)]" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-center text-xs uppercase tracking-[.25em] text-white/45">The path so far</p><h2 className="mt-3 text-center font-display text-3xl font-bold sm:text-5xl">My <span className="text-[#c2f22e]">Work Experience</span></h2>
          <div className="relative mt-12 sm:mt-16">
            <div aria-hidden className="absolute bottom-8 left-2 top-8 border-l border-dashed border-white/35 md:left-1/2 md:-translate-x-1/2" />
            <div className="space-y-9 md:space-y-0">{experience.map((role, index) => <article key={role.company} className="relative grid grid-cols-[20px_minmax(0,1fr)] gap-x-5 md:min-h-[150px] md:grid-cols-[1fr_34px_1fr] md:gap-x-8">
              <span className={`z-10 mt-1 size-4 rounded-full border-2 border-white ${index % 2 === 0 ? "bg-[#c2f22e]" : "bg-[#18202b]"} md:col-start-2 md:justify-self-center`} />
              <div className={`md:row-start-1 ${index % 2 === 0 ? "md:col-start-1 md:pr-5 md:text-right" : "md:col-start-3 md:pl-5"}`}><h3 className="font-display text-lg font-bold sm:text-xl">{role.company}</h3><p className="mt-1 text-sm text-white/55">{role.period}</p></div>
              <div className={`col-start-2 mt-2 md:row-start-1 md:mt-0 ${index % 2 === 0 ? "md:col-start-3 md:pl-5" : "md:col-start-1 md:row-start-1 md:pr-5 md:text-right"}`}><p className="font-semibold text-[#c2f22e]">{role.role}</p><p className="mt-2 max-w-md text-sm leading-relaxed text-white/60 md:ml-auto">{role.detail}</p></div>
            </article>)}</div>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-10 lg:px-16 lg:py-20"><div className="mx-auto grid max-w-6xl overflow-hidden rounded-[28px] border border-white/10 bg-[#151515] md:grid-cols-[.9fr_1.1fr]">
        <div className="relative min-h-[280px] overflow-hidden bg-[radial-gradient(ellipse_at_55%_80%,rgba(132,181,36,.3),transparent_54%)] md:min-h-[440px]"><Image src="/harshadnimble.png" alt="Harshad Nimble, visual designer" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-contain object-bottom" /></div>
        <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16"><p className="text-xs uppercase tracking-[.24em] text-[#c2f22e]">A thoughtful design partner</p><h2 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-6xl">Why work<br/>with <span className="text-[#c2f22e]">me?</span></h2><p className="mt-5 max-w-lg text-sm leading-7 text-white/60 sm:text-base">I bring a considered point of view, a collaborative process, and the range to make a brand feel consistent wherever people meet it.</p><div className="mt-8 grid gap-5 sm:grid-cols-3">{strengths.map(([number, title, detail])=><div key={number} className="border-t border-white/20 pt-4"><span className="text-xs text-[#c2f22e]">{number}</span><h3 className="mt-2 font-semibold">{title}</h3><p className="mt-2 text-xs leading-relaxed text-white/55">{detail}</p></div>)}</div></div>
      </div></section>

      <section id="work" className="relative px-5 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_85%,rgba(81,112,35,.16),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl">
          <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10"><div><p className="text-xs uppercase tracking-[.25em] text-white/45">Selected projects</p><h2 className="mt-3 max-w-xl font-display text-3xl font-bold leading-tight sm:text-5xl">Let&apos;s look at my <span className="text-[#c2f22e]">work.</span></h2></div><Link href="/portfolio" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#c2f22e] px-5 py-3 text-xs font-semibold text-black transition-transform hover:-translate-y-0.5 sm:px-6 sm:text-sm">See all <ArrowUpRight size={15}/></Link></div>
          <div className="grid gap-4 sm:grid-cols-2">{projects.map((project, index)=><Link key={project.title} href={project.href} className="group relative block overflow-hidden rounded-[20px] border border-white/10 bg-[#151515]">
            <div className={`relative aspect-[1.5] overflow-hidden ${project.tone}`}><Image src={project.image} alt={`${project.title} project artwork`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"/><span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-white/60 bg-black/20 text-white backdrop-blur-sm transition-colors group-hover:bg-[#c2f22e] group-hover:text-black"><ArrowUpRight size={18}/></span><span className="absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-1.5 text-[10px] uppercase tracking-wide text-white backdrop-blur-sm">0{index+1} / Selected work</span></div>
            <div className="flex items-center justify-between gap-4 p-5 sm:p-6"><div><h3 className="font-display text-xl font-bold sm:text-2xl">{project.title}</h3><p className="mt-1 text-xs text-white/55 sm:text-sm">{project.type}</p></div><ArrowRight className="text-[#c2f22e] transition-transform group-hover:translate-x-1" size={20}/></div>
          </Link>)}</div>
        </div>
      </section>

      <section className="overflow-hidden py-12 sm:py-16"><div className="mx-auto max-w-5xl px-5 text-center sm:px-10"><p className="text-xs uppercase tracking-[.25em] text-white/45">Good work comes from good collaboration</p><h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">Ideas become <span className="text-[#c2f22e]">experiences.</span></h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">A few of the teams and brands I&apos;ve partnered with across identity, campaigns, and digital design.</p></div><div className="mt-10 border-y border-white/10 bg-[#111] py-6"><div className="flex min-w-max animate-marquee items-center gap-12 px-6 font-display text-lg font-semibold text-white/70 sm:gap-20 sm:text-2xl">{["Sharpsell.ai","Filter Coffee Co.","Sugee","Connplex","Earthy Staples","Acelabs","Bharti Jewellers","Sharpsell.ai","Filter Coffee Co.","Sugee","Connplex","Earthy Staples","Acelabs","Bharti Jewellers"].map((name,index)=><span key={`${name}-${index}`} className="flex items-center gap-12 sm:gap-20"><span>{name}</span><i className="size-2 rounded-full bg-[#c2f22e]"/></span>)}</div></div></section>

      <section id="contact" className="px-5 py-20 sm:px-10 sm:py-28 lg:px-16"><div className="mx-auto max-w-5xl text-center"><p className="text-xs uppercase tracking-[.25em] text-white/45">Have a project in mind?</p><h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-6xl">Let&apos;s make something <span className="text-[#c2f22e]">meaningful.</span></h2><p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">Tell me what you&apos;re working on. I&apos;d love to hear about it.</p><a href="mailto:harshadnimble@gmail.com" className="mx-auto mt-8 inline-flex items-center gap-5 rounded-full border border-white/35 p-1.5 pl-5 text-sm transition-colors hover:border-[#c2f22e] sm:pl-7">harshadnimble@gmail.com<span className="grid size-11 place-items-center rounded-full bg-[#c2f22e] text-black"><ArrowUpRight size={19}/></span></a></div></section>

      <div aria-hidden className="overflow-hidden rounded-[18px] bg-[#c2f22e] py-4 text-black"><div className="flex min-w-max animate-marquee items-center gap-6 whitespace-nowrap px-3 font-display text-2xl font-medium sm:text-3xl">{Array.from({length:2},(_,i)=><span key={i} className="flex items-center gap-6">{["Brand Identity","Visual Design","Digital Experiences","Art Direction","Motion Design"].map((item)=><span key={`${i}-${item}`}>{item} <b className="text-[#7055f7]">✦</b></span>)}</span>)}</div></div>

      <footer className="mx-4 mb-4 mt-14 rounded-[26px] border border-white/10 bg-[#171717] px-6 py-8 sm:mx-8 sm:px-10 sm:py-10 lg:mx-12 lg:px-14"><div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-center"><h2 className="font-display text-3xl font-bold sm:text-4xl">Let&apos;s connect <span className="text-[#c2f22e]">there.</span></h2><a href="mailto:harshadnimble@gmail.com" className="inline-flex w-fit items-center gap-3 rounded-full bg-[#c2f22e] px-6 py-3 text-sm font-semibold text-black">Hire me <ArrowUpRight size={16}/></a></div><div className="mt-8 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4"><div className="lg:col-span-2"><Link href="#home" className="flex items-center gap-2 font-bold"><span className="grid size-7 place-items-center rounded-full bg-[#c2f22e] text-xs text-black">HN</span> HARSHAD NIMBLE</Link><p className="mt-4 max-w-sm text-xs leading-6 text-white/55">Independent visual designer creating thoughtful brand systems and digital experiences.</p><div className="mt-4 flex gap-4 text-xs text-white/65"><a href={profile.behance} target="_blank" rel="noreferrer" className="hover:text-[#c2f22e]">Behance ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#c2f22e]">LinkedIn ↗</a></div></div><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#c2f22e]">Explore</p><div className="mt-4 flex flex-col gap-3 text-xs text-white/65"><Link href="#about" className="hover:text-white">About</Link><Link href="#experience" className="hover:text-white">Experience</Link><Link href="/portfolio" className="hover:text-white">Portfolio</Link></div></div><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#c2f22e]">Get in touch</p><a href="mailto:harshadnimble@gmail.com" className="mt-4 inline-block text-xs text-white/65 hover:text-white">harshadnimble@gmail.com</a></div></div><div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-[10px] text-white/40 sm:flex-row"><span>© {new Date().getFullYear()} Harshad Nimble</span><span>Visual Designer · Mumbai, India</span></div></footer>
    </main>
  );
}
