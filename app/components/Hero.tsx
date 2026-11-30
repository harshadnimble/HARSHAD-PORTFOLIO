import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[690px] w-full items-start overflow-hidden bg-[radial-gradient(ellipse_at_76%_48%,#27371b_0%,#10140e_34%,#050706_76%)] text-white md:min-h-[min(780px,calc(100svh-4rem))]"
    >
      <div className="absolute inset-x-0 bottom-0 top-[190px] md:inset-y-0 md:left-auto md:right-0 md:w-[68%]">
        <Image
          src="/harshad.png"
          alt="Harshad Nimble seated at his keyboard"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 68vw"
          className="object-contain object-bottom md:object-right-bottom"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/25 via-transparent to-black/30 md:bg-gradient-to-r md:from-[#050706] md:via-[#050706]/85 md:via-40% md:to-transparent" />

      <div className="relative z-10 w-full px-6 pb-20 pt-10 sm:px-10 sm:pt-14 md:px-16 md:pt-24">
        <h1 className="whitespace-nowrap font-display text-[clamp(1.55rem,7.6vw,3rem)] font-bold leading-[0.92] tracking-tight text-white md:text-6xl">
          HARSHAD NIMBLE
        </h1>
        <p className="mt-4 font-display text-xl font-bold uppercase leading-tight text-lime sm:text-2xl md:text-3xl">
          Designer
        </p>
      </div>
    </section>
  );
}
