export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#10110f] px-0 py-9 text-white md:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(ellipse_at_bottom_right,rgba(205,251,63,0.2),transparent_65%)]"
      />
      <div className="relative flex min-h-[338px] items-stretch gap-4 md:gap-[17px]">
        <div className="my-auto flex h-[500px] w-[300px] shrink-0 items-center justify-center rounded-r-[21px] bg-lime text-ink md:w-[150px]">
          <span className="-rotate-90 whitespace-nowrap font-display text-[4.5rem] font-bold leading-none tracking-tight">
            Experience
          </span>
        </div>

        <div className="flex-1 rounded-[21px] border border-white/20 bg-[#191919] px-5 py-7 md:px-[19px] md:py-8">
          <h2 id="about-heading" className="font-display text-[2.4rem] font-bold leading-tight md:text-[4.6rem]">
            About Me
          </h2>
          <p className="mt-2 max-w-7xl text-sm leading-[1.35] text-white/95 md:text-[25px]">
            Saya Aprionawan Sakti atau biasa dikenal sebagai Haesak, seorang desainer grafis dengan pengalaman sekitar 6 tahun. Saya berpengalaman mengerjakan berbagai proyek seperti flyer, logo, undangan pernikahan, dan desain media sosial. Selain itu, saya juga mengerjakan video editing menggunakan CapCut untuk kebutuhan klien.
          </p>

          <h3 className="mt-4 font-display text-[2.4rem] font-bold leading-tight md:text-[3.6rem]">
            Education
          </h3>
          <div className="mt-2 space-y-1 text-[25px] leading-5 text-white/95">
            <p>ascdascasaasc</p>
            <p>ascasc</p>
            <p className="pt-4">ascasc</p>
          </div>
        </div>
      </div>
    </section>
  );
}
