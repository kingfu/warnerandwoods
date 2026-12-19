import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { CharacterPageFrame } from './character-components';
import { characterBooks } from './character-data';

export const metadata: Metadata = {
  title: 'Characters',
  description:
    'Meet the people of The Humanity Blueprint and explore the character dossiers from both books in the science-fiction series.',
  alternates: {
    canonical: '/characters/',
  },
};

export default function Characters() {
  return (
    <CharacterPageFrame>
      <section className="relative border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_38%,rgba(128,101,171,0.18),transparent_42%),radial-gradient(ellipse_at_18%_78%,rgba(95,225,255,0.08),transparent_36%)]"
        />
        <div className="relative mx-auto max-w-[1280px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
          <p className="mb-5 flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-[#5FE1FF]">
            <span className="h-px w-8 bg-[#5FE1FF]" />
            Character dossiers
          </p>
          <div className="max-w-4xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[#94A3B8]">
              The Humanity Blueprint | Character archive
            </p>
            <h1 className="text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              The people of
              <span className="mt-2 block text-white/65">
                The Humanity Blueprint.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[#CBD5E1] sm:text-lg sm:leading-8">
              Choose a book to explore its characters, art, and story dossiers.
            </p>
          </div>
        </div>
      </section>

      <section className="relative border-b border-white/10 px-6 py-14 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-[1280px]">
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.2em] text-[#94A3B8]">
            Select a book
          </p>
          <div className="grid items-start gap-6 md:grid-cols-2">
            {characterBooks.map((book) => (
              <Link
                key={book.id}
                href={book.href}
                className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0B1020]/90 transition-colors duration-300 hover:border-[#5FE1FF]/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5FE1FF]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#111827]">
                  <Image
                    src={book.cover}
                    alt={`Cover art for ${book.title}`}
                    fill
                    sizes="(min-width: 768px) 45vw, 90vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: 'right center' }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050608]/95 via-[#050608]/10 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#5FE1FF]">
                      {book.volume} | {book.characters.length} character
                      profiles
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">
                      {book.title}
                    </h2>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/85 transition-colors group-hover:text-[#5FE1FF]">
                      View characters
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 py-14 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1280px] border-t border-white/10 pt-8">
          <p className="max-w-xl text-sm leading-6 text-[#94A3B8]">
            Start at the beginning: follow the discovery that brings these
            lives together.
          </p>
          <Link
            href="/books"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#5FE1FF]/40 px-5 text-sm font-medium text-[#5FE1FF] transition-colors hover:border-[#5FE1FF] hover:bg-[#5FE1FF]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5FE1FF]"
          >
            Explore the books
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </CharacterPageFrame>
  );
}
