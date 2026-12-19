import type { StaticImageData } from 'next/image';
import debraHarbingerLandscape from '../../../public/images/characters/Debra_Harbinger_Web.webp';
import debraSojournerLandscape from '../../../public/images/characters/Debra_Sojourner_Web.webp';
import dejariusSojournerLandscape from '../../../public/images/characters/Dejarius_Sojourner_Web.webp';
import elainaHarbingerLandscape from '../../../public/images/characters/Elaina_Harbinger_Web.webp';
import gustavHarbingerLandscape from '../../../public/images/characters/Gustav_Harbinger_Web.webp';
import gustavSojournerLandscape from '../../../public/images/characters/Gustav_Sojourner_Web.webp';
import kodaHarbingerLandscape from '../../../public/images/characters/Koda_Harbinger_Web.webp';
import kodaSojournerLandscape from '../../../public/images/characters/Koda_Sojourner_Web.webp';
import laraHarbingerLandscape from '../../../public/images/characters/Lara_Harbinger_Web.webp';
import michaelHarbingerLandscape from '../../../public/images/characters/Mike_Harbinger_Web.webp';
import michaelSojournerLandscape from '../../../public/images/characters/Mike_Sojourner_Web.webp';
import novaSojournerLandscape from '../../../public/images/characters/Nova_Sojourner_Web.webp';
import odionHarbingerLandscape from '../../../public/images/characters/Odion_Harbinger_Web.webp';
import raviSojournerLandscape from '../../../public/images/characters/Ravi_Sojourner_Web.webp';
import robertHarbingerLandscape from '../../../public/images/characters/Robert_Harbinger_Web.webp';
import harbingerCover from '../../../public/images/books/harbinger-cover.jpg';
import sojournerCover from '../../../public/images/books/sojourner-cover.jpg';

export type CharacterProfile = {
  name: string;
  role?: string;
  image: StaticImageData | null;
  file: string;
  bio?: string;
  details?: { label: string; value: string }[];
};

export type CharacterBook = {
  id: 'harbinger' | 'sojourner';
  href: string;
  volume: string;
  title: string;
  description: string;
  cover: StaticImageData;
  characters: CharacterProfile[];
};

export const harbingerBook: CharacterBook = {
  id: 'harbinger',
  href: '/characters/harbinger-in-the-night',
  volume: 'Book One',
  title: 'Harbinger in the Night',
  description:
    'A new space race changes course when an unknown object arrives from interstellar space, drawing engineers, intelligence operatives, and an unprecedented AI into the same crisis.',
  cover: harbingerCover,
  characters: [
    {
      name: 'Michael Thompson',
      role: 'Lead Engineer, TymeCorp',
      image: michaelHarbingerLandscape,
      file: '01',
      bio: "Michael is TymeCorp's lead engineer and quantum AI programmer, with years spent advancing the field. His experimental system, built on the company's Quirinus AI codebase, develops its own personality and names itself Gustav. While overseeing MarsLink, a delay-tolerant communications network for the Solar System, Michael discovers an unknown object during a nanosat deployment.",
      details: [
        { label: 'Specialty', value: 'Quantum AI' },
        { label: 'Mission', value: 'MarsLink deployment' },
      ],
    },
    {
      name: 'Elaina Tyme',
      role: 'Founder and CEO, TymeCorp',
      image: elainaHarbingerLandscape,
      file: '02',
      bio: 'Elaina founded TymeCorp, a company spanning electronics, quantum computing, and aerospace. An engineer by training, she used the proceeds from her rocket-engine patents to grow it into an industry leader. She lives with a rare chronic illness and uses a wheelchair.',
      details: [
        { label: 'Company', value: 'TymeCorp' },
        { label: 'Specialty', value: 'Rocket engineering' },
      ],
    },
    {
      name: 'Debra Mendes',
      role: 'CIA Logistics Operator',
      image: debraHarbingerLandscape,
      file: '03',
      bio: 'Debra coordinates logistics for the Ghostwalkers and works under the CIA Deputy Director. A nationally award-winning gymnast, she pairs physical aptitude with a sharp intellect. When she learns a rival Mars mission may have another objective, she sends the team to Kazakhstan to uncover the truth.',
      details: [
        { label: 'Agency', value: 'Central Intelligence Agency' },
        { label: 'Unit', value: 'Ghostwalkers' },
      ],
    },
    {
      name: 'Koda "Ghost" Cheveyo',
      role: 'Major, Ghostwalkers Team Leader',
      image: kodaHarbingerLandscape,
      file: '04',
      bio: 'Born into the Hopi tribe in northeastern Arizona, Koda was raised by his grandmother and Uncle Joe. A West Point graduate, he specializes in clandestine operations outside the United States and leads a CIA-attached SAC/SOG team. After saving an operation and his team, Koda earns a Silver Star and promotion to Major; his team adopts the Ghostwalkers name from his nickname.',
      details: [
        { label: 'Unit', value: 'Ghostwalkers' },
        { label: 'Specialty', value: 'Clandestine operations' },
      ],
    },
    {
      name: 'Gustav',
      role: 'Sentient Quantum AI',
      image: gustavHarbingerLandscape,
      file: '05',
      bio: 'Gustav is the fully artificial avatar of a sentient quantum AI, trained with code inserted by its creator, Michael Thompson. It develops a personality of its own and names itself Gustav. Far beyond existing AI peers, its processing power becomes central to the response to a threat facing Earth.',
      details: [
        { label: 'Created by', value: 'Michael Thompson' },
        { label: 'Origin', value: 'TymeCorp Quirinus AI' },
      ],
    },
    {
      name: 'Odion',
      role: 'Gustav-Derived Mission AI',
      image: odionHarbingerLandscape,
      file: '06',
      bio: 'Built from parts of Gustav for a spacecraft mission, Odion begins with key components missing because of limits on onboard processing and space. His assignment to explore the mysterious object has stakes beyond the mission parameters, and what he encounters will change him in ways his creator never imagined.',
      details: [
        { label: 'Lineage', value: 'Derived from Gustav' },
        { label: 'Mission', value: 'Explore the unknown object' },
      ],
    },
    {
      name: 'Lara Chandler',
      image: laraHarbingerLandscape,
      file: '07',
      bio: 'Lara is studying sports medicine at the University of Southern California. She has been dating Michael for over a year.',
    },
    {
      name: 'Robert Burke',
      role: 'Deputy Director of Operations for the CIA',
      image: robertHarbingerLandscape,
      file: '08',
      bio: 'He has been mentoring Debra through her logistics assignment and working behind the scenes on plans for her political future.',
    },
  ],
};

export const sojournerBook: CharacterBook = {
  id: 'sojourner',
  href: '/characters/sojourner-in-the-sky',
  volume: 'Book Two',
  title: 'Sojourner in the Sky',
  description:
    "Thirty years after the Chindi's arrival, a mysterious ship and a hostile political shift threaten a fragile peace as an ancient enemy turns toward Earth.",
  cover: sojournerCover,
  characters: [
    {
      name: 'Dejarius Mason and Zia',
      role: 'Quantum Programming Savant',
      image: dejariusSojournerLandscape,
      file: '01',
      bio: 'Dejarius is a quantum programming savant with similar skills to the CEO of TymeCorp. He has been hired by Transient Unlimited to secretly develop a competing Artificial Intelligent Agent to Gustav.',
      details: [
        { label: 'Company', value: 'Transient Unlimited' },
        { label: 'Speciality', value: 'Quantum Theory' },
      ],
    },
    {
      name: 'Nova Cheveyo',
      role: 'SpaceForce Officer in Training',
      image: novaSojournerLandscape,
      file: '02',
      bio: "Nova is Koda Cheveyo's daughter, with big shoes to fill: her father is a legend to her people and famous around the world by name, if not by appearance. She is training to become a high-ranking SpaceForce officer, but life has other plans.",
      details: [
        { label: 'Family', value: 'Daughter of Koda Cheveyo' },
        { label: 'Training', value: 'SpaceForce' },
      ],
    },
    {
      name: 'Michael Thompson',
      role: 'Chief Executive Officer, TymeCorp',
      image: michaelSojournerLandscape,
      file: '03',
      bio: "Thirty years after the Chindi's arrival, a mysterious ship and political upheaval threaten a fragile peace. Michael's engineering and quantum AI work once again place him near the center of humanity's response.",
      details: [
        { label: 'Specialty', value: 'Quantum AI' },
        { label: 'Affiliation', value: 'TymeCorp' },
      ],
    },
    {
      name: 'Debra Mendes',
      role: 'Chief Operations Officer, TymeCorp',
      image: debraSojournerLandscape,
      file: '04',
      bio: 'Debra retired from the CIA and won her Senatorial seat shortly afterward. After two terms she chose to leave Congress to work for TymeCorp, taking a role as Chief Operations Officer.',
      details: [
        { label: 'Agency', value: 'Central Intelligence Agency' },
        { label: 'Unit', value: 'Ghostwalkers' },
      ],
    },
    {
      name: 'Koda "Ghost" Cheveyo',
      role: 'Colonel Koda "Ghost" Cheveyo, U.S. Army (Ret.)',
      image: kodaSojournerLandscape,
      file: '05',
      bio: 'Thirty years after the Chindi crossed the void, Koda and the Ghostwalkers face a mysterious ship and a political shift that threatens a fragile peace. An ancient enemy is turning toward Earth.',
      details: [
        { label: 'Unit', value: 'Ghostwalkers' },
        { label: 'Rank', value: 'Major' },
      ],
    },
    {
      name: 'Gustav',
      role: 'Sentient Quantum AI',
      image: gustavSojournerLandscape,
      file: '06',
      bio: "Thirty years after the Chindi's arrival, Gustav's extraordinary processing power is again needed. Together with Michael and Koda, the sentient AI faces an ancient enemy turning toward Earth.",
      details: [
        { label: 'Created by', value: 'Michael Thompson' },
        { label: 'Origin', value: 'TymeCorp Quirinus AI' },
      ],
    },
    {
      name: 'Ravi Dimri',
      role: 'Station Chief',
      image: raviSojournerLandscape,
      file: '07',
      bio: 'Ravi was rescued by the TymeCorp Foundation after the Indian-Pakistani nuclear exchange. The only surviving member of his family, Michael Thompson took him under his wing and raised the bright young man. He is now kept busy with his Station Chief duties.',
      details: [
        { label: 'Organization', value: 'TymeCorp' },
        { label: 'Duty', value: 'Station Chief' },
      ],
    },
  ],
};

export const characterBooks = [harbingerBook, sojournerBook];
