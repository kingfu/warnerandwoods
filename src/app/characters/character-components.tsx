import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { CharacterBook, CharacterProfile } from './character-data';

const starfieldStyle = {
  backgroundImage:
    'radial-gradient(circle at 23px 41px, rgba(255,255,255,0.42) 0.8px, transparent 1.7px), radial-gradient(circle at 84px 121px, rgba(95,225,255,0.34) 0.7px, transparent 1.6px), radial-gradient(circle at 221px 74px, rgba(255,255,255,0.3) 0.7px, transparent 1.6px), radial-gradient(circle at 302px 203px, rgba(255,255,255,0.36) 1px, transparent 2px), radial-gradient(circle at 54px 277px, rgba(95,225,255,0.28) 0.6px, transparent 1.5px), radial-gradient(circle at 179px 343px, rgba(255,255,255,0.32) 0.8px, transparent 1.7px)',
  backgroundSize:
    '277px 239px, 397px 337px, 523px 419px, 313px 557px, 467px 293px, 593px 487px',
};

export function CharacterPageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#050608] text-[#F8FAFC]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={starfieldStyle}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

function CharacterProfileCard({
  character,
}: {
  character: CharacterProfile;
}) {
  return (
    <article className="group self-start overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0B1020]/90 transition-colors duration-300 hover:border-[#5FE1FF]/35">
      <div className="relative aspect-video overflow-hidden bg-[#111827]">
        {character.image ? (
          <Image
            src={character.image}
            alt={`Landscape image of ${character.name}`}
            fill
            sizes="(min-width: 1280px) 25rem, (min-width: 768px) 45vw, 90vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div
            role="img"
            aria-label={`Landscape image pending for ${character.name}`}
            className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(95,225,255,0.12),transparent_58%),linear-gradient(135deg,#111827,#050608)]"
          >
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/55">
              Landscape image pending
            </span>
          </div>
        )}
        {character.image && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050608]/85 via-transparent to-[#050608]/10"
          />
        )}
        <span className="absolute bottom-4 left-5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white/75">
          File {character.file}
        </span>
      </div>
      <div className="p-5 sm:p-6">
        {character.role && (
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#5FE1FF]">
            {character.role}
          </p>
        )}
        <h2 className="mt-2 text-xl font-semibold tracking-[-0.025em] sm:text-2xl">
          {character.name}
        </h2>
        {character.bio && (
          <p className="mt-3 text-sm leading-6 text-[#AAB6C7]">{character.bio}</p>
        )}
        {character.details && character.details.length > 0 && (
          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
            {character.details.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-[0.6rem] font-medium uppercase tracking-[0.17em] text-[#94A3B8]">
                  {label}
                </dt>
                <dd className="mt-1 text-xs leading-5 text-white/85">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}

export function CharacterBookPage({ book }: { book: CharacterBook }) {
  return (
    <CharacterPageFrame>
      <section className="relative border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_38%,rgba(128,101,171,0.18),transparent_42%),radial-gradient(ellipse_at_18%_78%,rgba(95,225,255,0.08),transparent_36%)]"
        />
        <div className="relative mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
          <Link
            href="/characters"
            className="inline-flex min-h-10 items-center text-xs font-medium uppercase tracking-[0.18em] text-[#94A3B8] transition-colors hover:text-[#5FE1FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5FE1FF]"
          >
            <span aria-hidden="true" className="mr-2">
              ←
            </span>
            All books
          </Link>
          <p className="mt-8 flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-[#5FE1FF]">
            <span className="h-px w-8 bg-[#5FE1FF]" />
            {book.volume} | Character dossiers
          </p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h1 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                {book.title}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-7 text-[#CBD5E1] sm:text-lg sm:leading-8">
                {book.description}
              </p>
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#94A3B8] lg:pb-2">
              Light spoilers
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label={`${book.title} characters`}
        className="relative border-b border-white/10 px-6 py-12 sm:px-10 sm:py-16 lg:px-16"
      >
        <div className="mx-auto max-w-[1280px]">
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.2em] text-[#94A3B8]">
            {book.characters.length} character profiles
          </p>
          <div className="grid items-start gap-5 md:grid-cols-2">
            {book.characters.map((character) => (
              <CharacterProfileCard
                key={`${book.id}-${character.name}`}
                character={character}
              />
            ))}
          </div>

        </div>
      </section>

      <section className="relative px-6 py-14 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm leading-6 text-[#94A3B8]">
            Continue exploring the characters and stories of The Humanity
            Blueprint.
          </p>
          <Link
            href="/characters"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#5FE1FF]/40 px-5 text-sm font-medium text-[#5FE1FF] transition-colors hover:border-[#5FE1FF] hover:bg-[#5FE1FF]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5FE1FF]"
          >
            Choose another book
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </CharacterPageFrame>
  );
}
