import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Media Archive',
  description:
    'Watch official videos and explore media from The Humanity Blueprint science-fiction universe.',
  alternates: {
    canonical: '/media/',
  },
};

export default function Media() {
  return (
    <div className="min-h-screen bg-[#050608] text-[#F8FAFC]">
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#5FE1FF]">
            The Humanity Blueprint
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
            Media archive
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#AAB6C7] sm:text-lg">
            Watch the stories and signals bringing this universe to life.
          </p>
        </div>
      </section>

      <section
        aria-label="Video features"
        className="mx-auto grid max-w-6xl gap-6 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[minmax(0,1.7fr)_minmax(18rem,0.8fr)]"
      >
        <article className="overflow-hidden rounded-3xl border border-white/10 bg-[#0B1020]">
          <video
            controls
            playsInline
            preload="none"
            poster="/images/characters/TheHub_Sojourner_Web.webp"
            aria-label="Sojourner in the Sky sizzle reel"
            className="block aspect-video w-full bg-black"
          >
            <source
              src="/images/characters/Sojourner%20Sizzle.mp4"
              type="video/mp4"
            />
            Your browser does not support MP4 playback.
          </video>
          <div className="p-6 sm:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#5FE1FF]">
              Official sizzle reel
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Sojourner in the Sky
            </h2>
          </div>
        </article>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          <article className="overflow-hidden rounded-3xl border border-white/10 bg-[#0B1020]">
            <video
              controls
              playsInline
              preload="none"
              poster="/images/characters/TymeCorpHQ_Sojourner_Web.webp"
              aria-label="TymeCorp company commercial"
              className="block aspect-video w-full bg-black"
            >
              <source
                src="/images/characters/TymeCorp_Commercial.mp4"
                type="video/mp4"
              />
              Your browser does not support MP4 playback.
            </video>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#5FE1FF]">
                Company commercial
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                TymeCorp
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#AAB6C7]">
                The technology company featured in both books of The Humanity
                Blueprint.
              </p>
            </div>
          </article>

          <article className="flex flex-col rounded-3xl border border-white/10 bg-[#0B1020] p-6 sm:p-8">
            <div className="flex aspect-video items-center justify-center rounded-2xl border border-dashed border-[#5FE1FF]/25 bg-[radial-gradient(ellipse_at_center,rgba(95,225,255,0.12),transparent_65%),#050608]">
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#94A3B8]">
                Coming soon
              </span>
            </div>
            <p className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-[#5FE1FF]">
              Next transmission
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              More video features are on the way
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#AAB6C7]">
              A new feature will join the media archive soon.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
