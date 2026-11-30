const imageAssets = Array.from({ length: 10 }, (_, index) => ({
  src: `/projects/bharat-vedica/gallery/image-${String(index + 1).padStart(2, "0")}.jpg`,
  kind: "image" as const,
}));

const videoAssets = Array.from({ length: 3 }, (_, index) => ({
  src: `/projects/bharat-vedica/gallery/video-${String(index + 1).padStart(2, "0")}.mp4`,
  kind: "video" as const,
}));

const gallery = [...imageAssets, ...videoAssets];

export default function BharatVedicaProjectPage() {
  return (
    <main className="min-h-screen bg-[#111210] px-5 py-8 text-[#f6f6ef] sm:px-8 md:px-12 md:py-12">
      <div className="mx-auto max-w-7xl">
        <a
          href="/portfolio"
          className="inline-flex min-h-11 items-center text-sm font-medium text-white/70 transition-colors hover:text-white"
        >
          <span aria-hidden="true" className="mr-2">←</span>
          Back to portfolio
        </a>

        <header className="mb-10 mt-10 max-w-3xl sm:mb-14 md:mt-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/55">Selected project</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Bharat Vedica Organics
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
            Social campaign work celebrating Bharat Vedica&apos;s A2 Gir Cow Ghee, traditional Vedic processes,
            and the rituals around the product.
          </p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
            {gallery.length} project assets · {imageAssets.length} images · {videoAssets.length} videos
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {gallery.map((asset, index) => (
            <figure key={asset.src} className="overflow-hidden bg-[#ecebed]">
              {asset.kind === "video" ? (
                <video
                  aria-label={`Bharat Vedica campaign video ${index - imageAssets.length + 1}`}
                  className="aspect-[4/3] w-full object-contain"
                  controls
                  playsInline
                  preload="metadata"
                >
                  <source src={asset.src} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={asset.src}
                  alt={`Bharat Vedica campaign visual ${index + 1}`}
                  className="aspect-[4/3] w-full object-contain"
                  loading="lazy"
                />
              )}
            </figure>
          ))}
        </div>
      </div>
    </main>
  );
}
