import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'News',
  description:
    'Read release announcements and news from The Humanity Blueprint universe.',
  alternates: {
    canonical: '/news/',
  },
};

const announcements = [
  {
    date: '2026-12-04',
    dateLabel: 'December 4, 2026',
    category: 'Audiobook release',
    title: 'Sojourner in the Sky audiobook now on Audible',
    description:
      'The Audible edition of Sojourner in the Sky, narrated by Darren Eliker, is now available.',
    href: 'https://www.audible.com/search?keywords=Sojourner%20in%20the%20Sky%20Darren%20Eliker',
    linkLabel: 'Find it on Audible',
  },
  {
    date: '2026-11-13',
    dateLabel: 'November 13, 2026',
    category: 'Book release',
    title: 'Sojourner in the Sky is here',
    description:
      'The second book in The Humanity Blueprint series was released on November 13, 2026.',
    href: 'https://www.amazon.com/s?k=Sojourner+in+the+Sky+The+Humanity+Blueprint',
    linkLabel: 'Find it on Amazon',
  },
  {
    date: '2022-02-02',
    dateLabel: 'February 2, 2022',
    category: 'Audiobook release',
    title: 'Harbinger in the Night audiobook now on Audible',
    description:
      'The Audible edition of Harbinger in the Night, narrated by Darren Eliker, is now available.',
    href: 'https://www.audible.com/search?keywords=Harbinger%20in%20the%20Night%20Darren%20Eliker',
    linkLabel: 'Find it on Audible',
  },
  {
    date: '2021-12-14',
    dateLabel: 'December 14, 2021',
    category: 'Book release',
    title: 'Harbinger in the Night launches The Humanity Blueprint',
    description:
      'The first book in The Humanity Blueprint series was released on December 14, 2021.',
    href: 'https://www.amazon.com/s?k=Harbinger+in+the+Night+The+Humanity+Blueprint',
    linkLabel: 'Find it on Amazon',
  },
];

export default function News() {
  return (
    <div className="min-h-screen bg-[#050608] text-[#F8FAFC]">
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#5FE1FF]">
            Dispatches
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
            News
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#AAB6C7] sm:text-lg">
            Release announcements from The Humanity Blueprint universe.
          </p>
        </div>
      </section>

      <section
        aria-label="Release announcements"
        className="mx-auto max-w-6xl space-y-5 px-6 py-12 sm:px-10 sm:py-16"
      >
        {announcements.map((announcement) => (
          <article
            key={announcement.date}
            className="rounded-3xl border border-white/10 bg-[#0B1020]/90 p-6 sm:p-8"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#5FE1FF]">
                {announcement.category}
              </p>
              <time
                dateTime={announcement.date}
                className="text-sm text-[#94A3B8]"
              >
                {announcement.dateLabel}
              </time>
            </div>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              {announcement.title}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-[#AAB6C7] sm:text-base">
              {announcement.description}
            </p>
            <a
              href={announcement.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center rounded-full border border-[#5FE1FF]/40 px-5 text-sm font-medium text-[#5FE1FF] transition-colors hover:border-[#5FE1FF] hover:bg-[#5FE1FF]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5FE1FF]"
            >
              {announcement.linkLabel}
              <span aria-hidden="true" className="ml-2">
                ↗
              </span>
            </a>
          </article>
        ))}
      </section>
    </div>
  );
}
