import type { Metadata } from 'next';
import { CharacterBookPage } from '../character-components';
import { sojournerBook } from '../character-data';

export const metadata: Metadata = {
  title: 'Sojourner in the Sky Characters',
  description:
    'Meet the characters in Sojourner in the Sky, the second book in The Humanity Blueprint series.',
  alternates: {
    canonical: '/characters/sojourner-in-the-sky/',
  },
};

export default function SojournerCharacters() {
  return <CharacterBookPage book={sojournerBook} />;
}
