import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import ancileBackground from '../../../public/images/backgrounds/Ancile.png';
import { starfieldStyle } from '@/components/starfield-style';

export const metadata: Metadata = {
  title: 'Books',
  description:
    'Discover the books in The Humanity Blueprint series: Harbinger in the Night and Sojourner in the Sky.',
  alternates: {
    canonical: '/books/',
  },
};

export default function Books() {
  return (
    <section
      aria-labelledby="books-heading"
      className="relative isolate border-b border-white/10 bg-[#0B1020] px-6 py-20 sm:px-10 md:py-28 lg:px-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={starfieldStyle}
      />
      <div className="relative z-10 mx-auto max-w-[1280px]">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#5FE1FF]">
              The story so far
            </p>
            <h1
              id="books-heading"
              className="max-w-2xl text-3xl font-semibold tracking-[-0.04em] sm:text-5xl"
            >
              Two books. One expanding frontier.
            </h1>
          </div>
          <Link
            href="/characters"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#5FE1FF] transition-colors hover:text-white"
          >
            Explore characters
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <article className="group relative isolate flex min-h-[25rem] flex-col justify-end overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#101b29] p-7 sm:p-9">
            <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[82%]">
              <Image
                src="/images/backgrounds/Chindi.png"
                alt=""
                fill
                sizes="36rem"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(90deg,#101b29_0%,rgba(16,27,41,0.96)_38%,rgba(16,27,41,0.72)_68%,rgba(16,27,41,0.3)_100%)]"
            />
            <div className="relative max-w-[34rem]">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-[#5FE1FF]">
                Book one
              </p>
              <h2 className="max-w-md text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                Harbinger in the Night
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-6 text-[#E2E8F0]">
                As rival powers race to Mars, an object from interstellar
                space appears. A soldier, an engineer, and their allies must
                uncover its secret while a threat grows within their own ranks.
              </p>
              <Link
                href="/characters/harbinger-in-the-night"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#5FE1FF]"
              >
                Explore Harbinger characters
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>

          <article className="group relative isolate flex min-h-[25rem] flex-col justify-end overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#111827] p-7 sm:p-9">
            <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[82%]">
              <Image
                src={ancileBackground}
                alt=""
                fill
                sizes="36rem"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(90deg,#111827_0%,rgba(17,24,39,0.96)_38%,rgba(17,24,39,0.72)_68%,rgba(17,24,39,0.3)_100%)]"
            />
            <div className="relative max-w-[34rem]">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-[#F0A184]">
                Book two
              </p>
              <h2 className="max-w-md text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                Sojourner in the Sky
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-6 text-[#E2E8F0]">
                Thirty years after the Chindi crossed the void, a mysterious
                ship and a hostile political shift threaten a fragile peace.
                Michael Thompson, Gustav, and Koda &quot;Ghost&quot; Cheveyo
                must face an ancient enemy turning toward Earth.
              </p>
              <Link
                href="/characters/sojourner-in-the-sky"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#F0A184]"
              >
                Explore Sojourner characters
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
