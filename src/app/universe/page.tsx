import Image from 'next/image';
import type { Metadata } from 'next';
import baikonurCosmodrome from '../../../public/images/characters/Khazakhstan_Harbinger_Web.webp';
import hubSojourner from '../../../public/images/characters/TheHub_Sojourner_Web.webp';
import tymeCorpHarbinger from '../../../public/images/characters/TymeCorpHQ_Harbinger_Web.webp';
import tymeCorpSojourner from '../../../public/images/characters/TymeCorpHQ_Sojourner_Web.webp';

const keyLocations = [
  {
    name: 'Baikonur Cosmodrome',
    detail: 'Kazakhstan',
    book: 'Harbinger in the Night',
    image: baikonurCosmodrome,
    alt: 'Baikonur Cosmodrome in Kazakhstan in Harbinger in the Night',
  },
  {
    name: 'TymeCorp HQ',
    detail: 'Los Angeles, CA',
    book: 'Harbinger in the Night',
    image: tymeCorpHarbinger,
    alt: 'TymeCorp headquarters overlooking Los Angeles in Harbinger in the Night',
  },
  {
    name: 'TymeCorp HQ',
    detail: 'Washington, DC',
    book: 'Sojourner in the Sky',
    image: tymeCorpSojourner,
    alt: 'TymeCorp headquarters in Washington, DC, in Sojourner in the Sky',
  },
  {
    name: 'The Hub',
    detail: 'TymeCorp Space Station',
    book: 'Sojourner in the Sky',
    image: hubSojourner,
    alt: 'The Hub, TymeCorp space station in orbit above Earth',
  },
];

export const metadata: Metadata = {
  title: 'The Universe',
  description:
    'Explore the world of The Humanity Blueprint, from Mars and TymeCorp to the technology and discoveries shaping humanity’s future.',
  alternates: {
    canonical: '/universe/',
  },
};

export default function Universe() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex flex-col min-h-screen py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-12">The Universe</h1>
          
          <div className="prose prose-invert max-w-none text-gray-300">
            <p className="mb-6">Welcome to the expansive universe of The Humanity Blueprint. Here you&apos;ll find detailed information about the world-building elements that make this story unique.</p>
            
            <h2 className="text-2xl font-bold mt-8 mb-4 text-cyan-300">World Overview</h2>
            <p className="mb-4">
              <em>Harbinger in the Night</em> begins with a new race to reach Mars
              and an object arriving from interstellar space, drawing TymeCorp
              engineers and a CIA special-operations team into a crisis of
              competing powers, hidden agendas, and a potentially malignant AI.
            </p>
            <p className="mb-6">
              Three decades later, <em>Sojourner in the Sky</em> follows a
              transformed Earth, where orbital infrastructure, longevity
              nanites, and quantum intelligence reshape humanity&apos;s place
              among the stars. As political forces target TymeCorp&apos;s
              technology, a cloaked ship appears and the ancient enemy Chindi
              once fled turns toward Earth.
            </p>
            
            <section aria-labelledby="key-locations-heading" className="not-prose my-10">
              <h2
                id="key-locations-heading"
                className="mb-5 text-2xl font-bold text-cyan-300"
              >
                Key Locations
              </h2>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {keyLocations.map((location) => (
                  <article
                    key={`${location.book}-${location.detail}`}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1020]"
                  >
                    <div className="relative aspect-video">
                      <Image
                        src={location.image}
                        alt={location.alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5FE1FF]">
                        {location.book}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-[#F8FAFC]">
                        {location.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#AAB6C7]">
                        {location.detail}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
            
            <h2 className="text-2xl font-bold mt-8 mb-4 text-cyan-300">Technology</h2>
            <p className="mb-6">Advanced AI systems, interstellar travel technology, and revolutionary bioengineering are central to the story&apos;s development.</p>
          </div>
        </div>
      </div>
    </div>
  );
}