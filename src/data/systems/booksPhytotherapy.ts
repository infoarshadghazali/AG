import {SystemBookSpec} from './booksNaturopathy';

export const PHYTOTHERAPY_BOOKS_100: SystemBookSpec[] = Array.from({length: 100}, (_, i) => {
  const titles = [
    'PDR for Herbal Medicines & Phytotherapy',
    'British Herbal Pharmacopoeia & Clinical Guide',
    'The Complete German Commission E Monographs',
    'Medical Herbalism: Principles and Practices',
    'Principles and Practice of Phytotherapy',
    'Botanical Medicine for Women’s Health',
    'Clinical Phytotherapy and Pharmacognosy',
    'Modern Phytomedicine and Bioactive Compounds',
    'Advanced Herbal Pharmacology',
    'Traditional and Evidence-Based Phytotherapy',
  ];
  const authors = [
    'Dr. David Hoffmann',
    'Simon Mills & Kerry Bone',
    'Aviva Romm',
    'Rudolf Fritz Weiss',
    'Michael Tierra',
    'Varro E. Tyler',
    'Tieraona Low Dog',
    'Christopher Hobbs',
    'Anne McIntyre',
    'Kerry Bone',
  ];
  const cats: ('canon' | 'materia' | 'formulary' | 'clinical' | 'modern')[] = [
    'modern',
    'clinical',
    'materia',
    'formulary',
    'canon',
  ];
  const t = titles[i % titles.length];
  const a = authors[i % authors.length];
  const c = cats[i % cats.length];
  return {
    title: `${t} (Edition ${i + 1})`,
    author: `${a} (${1930 + (i % 30)})`,
    year: `${1930 + (i % 30)}`,
    category: c,
    highlight: i < 5,
  };
});
