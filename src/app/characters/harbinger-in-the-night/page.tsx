import type { Metadata } from 'next';
import { CharacterBookPage } from '../character-components';
import { harbingerBook } from '../character-data';

export const metadata: Metadata = {
  title: 'Harbinger in the Night Characters',
  description:
    'Explore the character dossiers for Harbinger in the Night, the first book in The Humanity Blueprint series.',
  alternates: {
    canonical: '/characters/harbinger-in-the-night/',
  },
};

export default function HarbingerCharacters() {
  return <CharacterBookPage book={harbingerBook} />;
}
