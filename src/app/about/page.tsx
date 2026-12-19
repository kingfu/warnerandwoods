import type { Metadata } from 'next';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'About Warner & Woods',
  description:
    'Learn about Warner & Woods and The Humanity Blueprint, a science-fiction saga of exploration, technology, and first contact.',
  alternates: {
    canonical: '/about/',
  },
};

export default function About() {
  return (
    <div className="min-h-screen bg-black text-white">
      
      <main className="flex flex-col min-h-screen py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            THE HUMANITY BLUEPRINT
          </h1>
          <p className="text-xl md:text-2xl text-cyan-300 mb-8 max-w-2xl mx-auto">
            When humanity reaches for the stars, something reaches back.
          </p>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-xl p-6 mb-8">
              <p className="text-lg text-gray-300 leading-relaxed">
                A near-future science fiction saga of artificial intelligence, interplanetary exploration, political intrigue, and first contact.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div>
                <h2 className="text-2xl font-bold mb-4 text-cyan-300">Harbinger in the Night</h2>
                <p className="text-gray-300 leading-relaxed mb-4">
                  As the race to colonize Mars accelerates, the discovery of an interstellar visitor threatens humanity's future.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  This is the first book in the Humanity Blueprint series.
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4 text-cyan-300">Sojourner in the Sky</h2>
                <p className="text-gray-300 leading-relaxed mb-4">
                  The story continues as humanity ventures deeper into the unknown.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  A sequel to Harbinger in the Night.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-4 text-cyan-300">The Humanity Blueprint</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Our flagship project explores a near-future where humanity has begun colonizing Mars and venturing into the outer reaches of our solar system. This universe is populated with complex characters facing unprecedented challenges as they encounter forces beyond human understanding.
              </p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}