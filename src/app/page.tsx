import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import sojournerCover from '../../public/images/books/sojourner-cover.jpg';
import { starfieldStyle } from '@/components/starfield-style';

export const metadata: Metadata = {
  title: 'The Humanity Blueprint',
  description:
    'Follow humanity’s first steps beyond Earth in The Humanity Blueprint, a near-future science-fiction saga of Mars, first contact, and discovery.',
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return (
    <div
      className="overflow-hidden bg-[#050608] text-[#F8FAFC]"
      style={starfieldStyle}
    >
      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[linear-gradient(180deg,#050608_0%,#0B1020_62%,#050608_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_42%,rgba(128,101,171,0.2),transparent_44%),radial-gradient(ellipse_at_18%_75%,rgba(95,225,255,0.08),transparent_34%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" style={starfieldStyle} />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-[#5FE1FF]">
              <span className="h-px w-8 bg-[#5FE1FF]" />
              An ongoing science-fiction saga
              <span className="h-px w-8 bg-[#5FE1FF]" />
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl xl:text-6xl">
              The Humanity
              <span className="mt-1 block text-white/75">Blueprint</span>
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-[#5FE1FF] sm:text-2xl">
              The future is closer than you think.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#CBD5E1] sm:text-lg sm:leading-8">
              Follow humanity&apos;s first steps beyond Earth, from the race to
              Mars to a discovery that changes everything.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/books"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#5FE1FF] px-6 text-sm font-semibold text-[#050608] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5FE1FF]"
              >
                Start with Book One
                <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 20 20" fill="none">
                  <path d="M3.5 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </Link>
              <Link
                href="/universe"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-6 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5FE1FF]"
              >
                Explore the universe
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#5FE1FF]/50 px-6 text-sm font-medium text-[#5FE1FF] transition-colors hover:border-[#5FE1FF] hover:bg-[#5FE1FF]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5FE1FF]"
              >
                Join the Mission
              </Link>
            </div>
          </div>

          <div className="relative mx-auto mt-12 grid max-w-[1320px] grid-cols-1 items-center gap-y-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,2.4fr)_minmax(0,0.8fr)] md:gap-x-6 xl:gap-x-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(161,133,204,0.2),rgba(95,225,255,0.08)_42%,transparent_72%)] blur-2xl"
            />

            <figure className="relative z-10 order-2 mx-auto w-full max-w-[14rem] md:order-1">
              <div className="relative aspect-[5/8] overflow-hidden border border-white/15 bg-[#11131b] shadow-[0_28px_70px_rgba(0,0,0,0.55)]">
                <Image
                  src="/images/books/harbinger-cover.jpg"
                  alt="Harbinger in the Night, Book One of The Humanity Blueprint"
                  fill
                  priority
                  sizes="(min-width: 1280px) 14rem, (min-width: 1024px) 12rem, 55vw"
                  className="object-cover object-right"
                />
              </div>
              <figcaption className="mt-4 text-center">
                <span className="block text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#5FE1FF]">
                  Book One
                </span>
                <span className="mt-1 block text-sm font-medium leading-tight text-white">
                  Harbinger in the Night
                </span>
                <span className="mt-2 flex justify-center gap-4 text-xs font-medium text-[#5FE1FF]">
                  <a
                    href="https://www.amazon.com/Harbinger-Night-Humanity-Blueprint-Book-ebook/dp/B09MY7NZ3S"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buy Harbinger in the Night on Amazon"
                    className="inline-flex min-h-8 items-center underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5FE1FF]"
                  >
                    Amazon
                  </a>
                  <a
                    href="https://www.audible.com/pd/Harbinger-in-the-Night-Audiobook/B09R8WNXQT"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buy Harbinger in the Night on Audible"
                    className="inline-flex min-h-8 items-center underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5FE1FF]"
                  >
                    Audible
                  </a>
                </span>
              </figcaption>
            </figure>

            <section
              aria-label="Sojourner in the Sky sizzle reel"
              className="relative z-10 order-first mx-auto w-full min-w-0 max-w-[54rem] overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_32px_90px_rgba(0,0,0,0.65)] md:order-2"
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                controls
                preload="auto"
                poster="/images/characters/TheHub_Sojourner_Web.webp"
                aria-label="Sojourner in the Sky sizzle reel"
                className="block aspect-video w-full object-cover"
              >
                <source
                  src="/images/characters/Original/Sojourner%20Sizzle%20WEB.mp4"
                  type="video/mp4"
                />
                Your browser does not support MP4 playback.
              </video>
            </section>

            <figure className="relative z-10 order-3 mx-auto w-full max-w-[14rem]">
              <div className="relative aspect-[5/8] overflow-hidden border border-white/15 bg-[#11131b] shadow-[0_28px_70px_rgba(0,0,0,0.55)]">
                <Image
                  src={sojournerCover}
                  alt="Sojourner in the Sky, Book Two of The Humanity Blueprint"
                  fill
                  sizes="(min-width: 1280px) 14rem, (min-width: 1024px) 12rem, 55vw"
                  className="object-cover object-right"
                />
              </div>
              <figcaption className="mt-4 text-center">
                <span className="block text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#5FE1FF]">
                  Book Two
                </span>
                <span className="mt-1 block text-sm font-medium leading-tight text-white">
                  Sojourner in the Sky
                </span>
                <span className="mt-2 flex justify-center gap-4 text-xs font-medium text-[#5FE1FF]">
                  <a
                    href="https://www.amazon.com/Sojourner-Sky-Humanity-Blueprint-Book-ebook/dp/B0HQDWJGBL"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buy Sojourner in the Sky on Amazon"
                    className="inline-flex min-h-8 items-center underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5FE1FF]"
                  >
                    Amazon
                  </a>
                  <a
                    href="https://www.audible.com/pd/Sojourner-in-the-Sky-Audiobook/B0HTVLH495"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buy Sojourner in the Sky on Audible"
                    className="inline-flex min-h-8 items-center underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5FE1FF]"
                  >
                    Audible
                  </a>
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="mx-auto mt-10 max-w-3xl border-t border-white/10 pt-4 text-center text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#94A3B8]">
            Three volumes. One expanding universe.
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden px-6 py-20 sm:px-10 md:py-28 lg:px-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_100%,rgba(95,225,255,0.12),transparent_55%)]"
        />
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#5FE1FF]">
            The Humanity Blueprint
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
            The next chapter starts at the edge of the known.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#94A3B8]">
            Follow the discoveries, people, and ideas shaping humanity&apos;s future among the stars.
          </p>
          <Link
            href="/universe"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#5FE1FF]/50 px-6 text-sm font-medium text-[#5FE1FF] transition-colors hover:border-[#5FE1FF] hover:bg-[#5FE1FF]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5FE1FF]"
          >
            Explore the universe
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
