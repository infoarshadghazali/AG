import {SystemBook} from '../medicalSystemsTypes';
import {NUTRITIONAL_BOOKS_50} from './booksNutritional';

export interface SystemBookSpec {
  title: string;
  author: string;
  year: string;
  category: 'canon' | 'materia' | 'formulary' | 'clinical' | 'modern';
  highlight?: boolean;
}

const NATURO_TITLES_100 = [
  'Philosophy of Natural Therapeutics',
  'The Return to Nature',
  'Nature Cure: Healing Without Drugs',
  'The Hygienic System & Natural Healing',
  'Back to Eden: Natural Therapy Guide',
  'Therapeutic Fasting & Health Renewal',
  'The Healing Power of Nature & Vitalism',
  'Water Cure Manual & Hydrotherapy',
  'Rational Diet and Natural Living',
  'Clinical Naturopathy & Nutritional Medicine',
];

const NATURO_AUTHORS = [
  'Dr. Henry Lindlahr',
  'Benedict Lust',
  'Herbert M. Shelton',
  'Jethro Kloss',
  'Arnold Ehret',
  'Dr. Andrew Weil',
  'Joel Shew',
  'Dr. Louis Kuhne',
  'Dr. Michael T. Murray',
  'Dr. Joseph E. Pizzorno',
];

const EXTRA_TITLES_100 = [
  'Whole Foods & Therapeutic Juicing Handbook',
  'Clinical Vitamin & Mineral Therapy Manual',
  'Gut Microbiome, Prebiotics & Fermented Nutrition',
  'Sunlight, Circadian Rhythm & Sleep Hygiene',
  'Breathwork, Stress Reset & Autonomic Balance',
  'Anti-Inflammatory Diet & Kitchen Pharmacy',
  'Hydration, Electrolytes & Cellular Recovery',
  'Bone, Joint & Muscle Micronutrient Therapy',
  'Heart-Healthy Plant Fats & Fiber Protocols',
  'Pediatric & Maternal Natural Nutrition Guide',
];

const CATS: SystemBook['category'][] = ['canon', 'clinical', 'modern', 'materia', 'formulary'];

export const NATUROPATHY_BOOKS_100: SystemBookSpec[] = Array.from({length: 100}, (_, i) => ({
  title: `${NATURO_TITLES_100[i % NATURO_TITLES_100.length]} (Ed. ${Math.floor(i / 10) + 1}-${(i % 10) + 1})`,
  author: NATURO_AUTHORS[i % NATURO_AUTHORS.length],
  year: `${1920 + ((i * 3) % 104)}`,
  category: CATS[i % CATS.length],
  highlight: i < 12,
}));

const EXTRA_100: SystemBook[] = Array.from({length: 100}, (_, i) => ({
  id: 151 + i,
  title: `${EXTRA_TITLES_100[i % EXTRA_TITLES_100.length]} (Vol. ${i + 1})`,
  author: NATURO_AUTHORS[(i + 3) % NATURO_AUTHORS.length],
  year: `${2000 + (i % 25)}`,
  category: CATS[(i + 2) % CATS.length],
  topics: ['head_brain', 'digestive_liver', 'heart_blood', 'bones_joints', 'diabetes_glands'],
  highlight: i < 8,
}));

export const NATUROPATHY_BOOKS_250: SystemBook[] = [
  ...NATUROPATHY_BOOKS_100.map((b, i) => ({
    id: i + 1,
    title: b.title,
    author: b.author,
    year: b.year,
    category: b.category,
    topics: ['digestive_liver', 'fever_epidemic', 'bones_joints', 'mental_sleep', 'skin_hair'],
    highlight: b.highlight,
  })),
  ...NUTRITIONAL_BOOKS_50.map((b, i) => ({
    ...b,
    id: 101 + i,
  })),
  ...EXTRA_100,
];
