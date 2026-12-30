import {EXTRA_HOMEO_BOOKS_150} from './booksExtraHomeo';
import {Book, BookCategory} from './types';

export const BOOK_CATEGORY_LABELS: Record<BookCategory, string> = {
  urdu_pdf: 'منسلک اردو پی ڈی ایف کتاب',
  hahnemann: 'ڈاکٹر سیموئل ہانیمن کی بنیادی کتب',
  materia_medica: 'میٹیریا میڈیکا',
  repertory: 'عالمی ریپٹریز',
  organon_philosophy: 'آرگینن و فلسفۂ ہومیوپیتھی',
  clinical_therapeutics: 'کلینیکل و تشخیصی کتب',
  biochemic_tissue: 'بائیو کیمک و ٹشو سالٹس',
  modern_research: 'جدید تحقیق و نوزوڈز',
  urdu_classics: 'اردو کلاسیکی و مستند کتب',
};

// 250 Essential Canonical Homeopathy Books (Silent Core Urdu Reference #1 + Top Global & Urdu Classics)
const rawBooks: Omit<Book, 'id'>[] = [
  // 1. Core Urdu Master Reference (Silently preserved #1)
  {
    title: 'ہومیوپیتھی یعنی علاج بالمثل (جلد اول و دوم، مکمل نظرثانی شدہ ایڈیشن)',
    author: 'مستند اردو ہومیوپیتھک ماخذ',
    year: '1999',
    category: 'urdu_pdf',
    language: 'ur',
    highlight: true,
    note: '905 صفحات · 184 ادویات کا جامع تذکرہ · 27 ابواب پر مشتمل انڈیکس تشخیص امراض · مجرب مرکبات',
  },

  // 2. Dr. Samuel Hahnemann Core Works
  {title: 'Organon of Medicine (6th Edition)', author: 'Dr. Samuel Hahnemann', year: '1842/1921', category: 'hahnemann', language: 'en', highlight: true, note: 'آرگینن آف میڈیسن — چھٹا ایڈیشن (LM پوٹینسی سمیت)'},
  {title: 'Organon of the Rational Art of Healing (1st Edition)', author: 'Dr. Samuel Hahnemann', year: '1810', category: 'hahnemann', language: 'de'},
  {title: 'Organon of Medicine (5th Edition — Dudgeon)', author: 'Dr. Samuel Hahnemann', year: '1833', category: 'hahnemann', language: 'en'},
  {title: 'Materia Medica Pura (Vol. 1–6)', author: 'Dr. Samuel Hahnemann', year: '1811–1821', category: 'hahnemann', language: 'en', highlight: true},
  {title: 'The Chronic Diseases (Vol. 1–5 — Theoretical & Antipsoric Remedies)', author: 'Dr. Samuel Hahnemann', year: '1828–1839', category: 'hahnemann', language: 'en', highlight: true},
  {title: 'The Lesser Writings of Samuel Hahnemann', author: 'Dr. Samuel Hahnemann', year: '1852', category: 'hahnemann', language: 'en', highlight: true},
  {title: 'Fragmenta de Viribus Medicamentorum Positivis', author: 'Dr. Samuel Hahnemann', year: '1805', category: 'hahnemann', language: 'en'},
  {title: 'Friend of Health (Der Freund der Gesundheit)', author: 'Dr. Samuel Hahnemann', year: '1792', category: 'hahnemann', language: 'de'},

  // 3. Classical & Comprehensive Materia Medica
  {title: 'Pocket Manual of Homoeopathic Materia Medica & Repertory', author: 'Dr. William Boericke', year: '1901', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'A Dictionary of Practical Materia Medica (3 Volumes)', author: 'Dr. John Henry Clarke', year: '1900', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'Lectures on Homoeopathic Materia Medica', author: 'Dr. James Tyler Kent', year: '1905', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'The Encyclopedia of Pure Materia Medica (10 Volumes)', author: 'Dr. Timothy Field Allen', year: '1874–1879', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'The Guiding Symptoms of Our Materia Medica (10 Volumes)', author: 'Dr. Constantine Hering', year: '1879–1891', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'Condensed Materia Medica', author: 'Dr. Constantine Hering', year: '1877', category: 'materia_medica', language: 'en'},
  {title: 'Keynotes and Characteristics with Comparisons', author: 'Dr. Henry Clay Allen', year: '1898', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'The Materia Medica of the Nosodes', author: 'Dr. Henry Clay Allen', year: '1910', category: 'materia_medica', language: 'en'},
  {title: 'Leaders in Homoeopathic Therapeutics', author: 'Dr. E.B. Nash', year: '1899', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'Regional Leaders', author: 'Dr. E.B. Nash', year: '1901', category: 'materia_medica', language: 'en'},
  {title: 'Clinical Materia Medica', author: 'Dr. E.A. Farrington', year: '1887', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'Comparative Materia Medica', author: 'Dr. E.A. Farrington', year: '1895', category: 'materia_medica', language: 'en'},
  {title: 'Materia Medica of Homoeopathic Medicines', author: 'Dr. S.R. Phatak', year: '1977', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'Homoeopathic Drug Pictures', author: 'Dr. Margaret Lucy Tyler', year: '1942', category: 'materia_medica', language: 'en'},
  {title: 'Keynotes and Red Line Symptoms of the Materia Medica', author: 'Dr. Adolph von Lippe', year: '1866', category: 'materia_medica', language: 'en'},
  {title: 'Lectures on Materia Medica', author: 'Dr. Carroll Dunham', year: '1878', category: 'materia_medica', language: 'en'},
  {title: 'A Manual of Pharmacodynamics', author: 'Dr. Richard Hughes', year: '1867', category: 'materia_medica', language: 'en'},
  {title: 'Synoptic Key of the Materia Medica', author: 'Dr. C.M. Boger', year: '1915', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'Lotus Materia Medica', author: 'Dr. Robin Murphy', year: '1995', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'Concordant Reference & Prisma Materia Medica', author: 'Frans Vermeulen', year: '2002', category: 'materia_medica', language: 'en'},
  {title: 'Essence of Materia Medica', author: 'Prof. George Vithoulkas', year: '1988', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'Characteristic Materia Medica', author: 'Dr. W.H. Burt', year: '1869', category: 'materia_medica', language: 'en'},
  {title: 'Physiological Materia Medica', author: 'Dr. W.H. Burt', year: '1881', category: 'materia_medica', language: 'en'},
  {title: 'Handbook of Materia Medica and Homoeopathic Therapeutics', author: 'Dr. Timothy Field Allen', year: '1889', category: 'materia_medica', language: 'en'},
  {title: 'A Primer of Materia Medica', author: 'Dr. Timothy Field Allen', year: '1892', category: 'materia_medica', language: 'en'},
  {title: 'Textbook of Materia Medica', author: 'Dr. Adolph von Lippe', year: '1866', category: 'materia_medica', language: 'en'},
  {title: 'A Practical Materia Medica of the Homeopathic Remedies', author: 'Dr. George Royal', year: '1923', category: 'materia_medica', language: 'en'},
  {title: 'New Remedies: Their Pathogenetical Effects & Therapeutical Application', author: 'Dr. Edwin M. Hale', year: '1864', category: 'materia_medica', language: 'en'},
  {title: 'Materia Medica and Therapeutics: Special Symptomatology', author: 'Dr. Charles J. Hempel', year: '1859', category: 'materia_medica', language: 'en'},
  {title: 'Portraits of Homoeopathic Medicines (Vol. 1–3)', author: 'Catherine R. Coulter', year: '1986–1998', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'Soul of Remedies', author: 'Dr. Rajan Sankaran', year: '1997', category: 'materia_medica', language: 'en'},
  {title: 'Substance of Homoeopathy', author: 'Dr. Rajan Sankaran', year: '1994', category: 'materia_medica', language: 'en'},
  {title: 'Desktop Guide to Keynotes and Confirmatory Symptoms', author: 'Dr. Roger Morrison', year: '1993', category: 'materia_medica', language: 'en', highlight: true},
  {title: 'Desktop Companion to Physical Pathology', author: 'Dr. Roger Morrison', year: '1998', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Materia Medica Vivida & Keynote Synthesis', author: 'Dr. Prafull Vijayakar', year: '2001', category: 'materia_medica', language: 'en'},
  {title: 'Pointers to the Common Remedies', author: 'Dr. Margaret Lucy Tyler', year: '1938', category: 'materia_medica', language: 'en'},
  {title: 'Leaders in Respiratory Organs', author: 'Dr. E.B. Nash', year: '1909', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Leaders in Typhoid Fever', author: 'Dr. E.B. Nash', year: '1900', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Homoeopathic Remedies for Emergencies & First Aid', author: 'Dr. Dorothy Shepherd', year: '1945', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Materia Medica of Botanical Remedies (Monographs)', author: 'Frans Vermeulen', year: '2006', category: 'materia_medica', language: 'en'},

  // 4. Essential World Repertories
  {title: 'Repertory of the Homoeopathic Materia Medica', author: 'Dr. James Tyler Kent', year: '1897', category: 'repertory', language: 'en', highlight: true},
  {title: 'Synthesis — Repertorium Homoeopathicum Syntheticum', author: 'Dr. Frederik Schroyens', year: '1993–2023', category: 'repertory', language: 'en', highlight: true},
  {title: 'Complete Repertory (Complete Dynamics)', author: 'Roger van Zandvoort', year: '1996–2023', category: 'repertory', language: 'en', highlight: true},
  {title: 'Homoeopathic Medical Repertory', author: 'Dr. Robin Murphy', year: '1993', category: 'repertory', language: 'en', highlight: true},
  {title: 'Boger Boenninghausen’s Characteristics & Repertory (BBCR)', author: 'Dr. C.M. Boger', year: '1905', category: 'repertory', language: 'en', highlight: true},
  {title: 'Therapeutic Pocket Book', author: 'Baron C. von Boenninghausen', year: '1846', category: 'repertory', language: 'en', highlight: true},
  {title: 'Concise Repertory of Homoeopathic Medicines', author: 'Dr. S.R. Phatak', year: '1963', category: 'repertory', language: 'en'},
  {title: 'A Repertory of Hering’s Guiding Symptoms', author: 'Dr. Calvin B. Knerr', year: '1896', category: 'repertory', language: 'en'},
  {title: 'General Analysis & Concordance Repertory', author: 'Dr. C.M. Boger', year: '1912', category: 'repertory', language: 'en'},
  {title: 'Bell’s Diarrhea & Dysentery Repertory', author: 'Dr. James B. Bell', year: '1869', category: 'repertory', language: 'en'},
  {title: 'Repertory of Headache & Head Symptoms', author: 'Dr. Underwood / B.F. Underwood', year: '1889', category: 'repertory', language: 'en'},
  {title: 'Gentry’s Concordance Repertory (Vol. 1–6)', author: 'Dr. William D. Gentry', year: '1890', category: 'repertory', language: 'en'},
  {title: 'Repertory of Intermittent Fevers', author: 'Dr. H.C. Allen', year: '1884', category: 'repertory', language: 'en'},
  {title: 'Symptom Register of Homoeopathic Materia Medica', author: 'Dr. Timothy Field Allen', year: '1880', category: 'repertory', language: 'en'},
  {title: 'Case Taking & Repertorisation Manual', author: 'Dr. Shashi Kant Tiwari', year: '1991', category: 'repertory', language: 'en'},

  // 5. Philosophy & Organon Commentaries
  {title: 'Lectures on Homoeopathic Philosophy', author: 'Dr. James Tyler Kent', year: '1900', category: 'organon_philosophy', language: 'en', highlight: true},
  {title: 'The Principles and Art of Cure by Homoeopathy', author: 'Dr. Herbert A. Roberts', year: '1936', category: 'organon_philosophy', language: 'en', highlight: true},
  {title: 'The Genius of Homoeopathy', author: 'Dr. Stuart Close', year: '1924', category: 'organon_philosophy', language: 'en', highlight: true},
  {title: 'The Science of Homoeopathy', author: 'Prof. George Vithoulkas', year: '1980', category: 'organon_philosophy', language: 'en'},
  {title: 'A Study of Organon of Medicine', author: 'Dr. B.K. Sarkar', year: '1955', category: 'organon_philosophy', language: 'en'},
  {title: 'Principles & Practice of Homoeopathy', author: 'Dr. M.L. Dhawale', year: '1967', category: 'organon_philosophy', language: 'en'},
  {title: 'Homoeopathic Posology & LM Potencies', author: 'Dr. Luc De Schepper', year: '1999', category: 'organon_philosophy', language: 'en'},
  {title: 'Theory of Suppression & Predictive Homoeopathy', author: 'Dr. Prafull Vijayakar', year: '1998', category: 'organon_philosophy', language: 'en'},
  {title: 'Levels of Health', author: 'Prof. George Vithoulkas', year: '2010', category: 'organon_philosophy', language: 'en'},
  {title: 'The Chronic Miasms: Psora, Pseudo-Psora & Sycosis', author: 'Dr. J. Henry Allen', year: '1902', category: 'organon_philosophy', language: 'en', highlight: true},

  // 6. Clinical Therapeutics & Specialty Practice
  {title: 'The Prescriber', author: 'Dr. John Henry Clarke', year: '1885', category: 'clinical_therapeutics', language: 'en', highlight: true},
  {title: 'Practical Homoeopathic Therapeutics', author: 'Dr. W.A. Dewey', year: '1901', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Homoeopathic Therapeutics (Encyclopedic)', author: 'Dr. Samuel Lilienthal', year: '1878', category: 'clinical_therapeutics', language: 'en', highlight: true},
  {title: 'Children’s Types', author: 'Dr. Douglas M. Borland', year: '1950', category: 'clinical_therapeutics', language: 'en'},
  {title: 'The Banerji Protocols: A New Method of Treatment', author: 'Dr. Prasanta Banerji & Dr. Pratip Banerji', year: '2013', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Pneumonias & Respiratory Therapeutics', author: 'Dr. Douglas M. Borland', year: '1938', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Homoeopathy in Acute Diseases & Digestive Emergencies', author: 'Dr. Douglas M. Borland', year: '1948', category: 'clinical_therapeutics', language: 'en'},
  {title: 'A Manual of Homoeopathic Therapeutics', author: 'Dr. Richard Hughes', year: '1878', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Clinical Therapeutics of Ear, Nose & Throat', author: 'Dr. Charles H. Quay', year: '1897', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Ophthalmic Therapeutics in Homoeopathy', author: 'Dr. Arthur B. Norton', year: '1902', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Homoeopathic Treatment of Skin Diseases', author: 'Dr. Bernhardt Baehr / M.P. Arya', year: '1892', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Obstetrics and Women’s Homoeopathic Therapeutics', author: 'Dr. George R. Southwick', year: '1888', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Dental Materia Medica and Homoeopathic Therapeutics', author: 'Dr. S.L. Farrington / Clinical Oral Guide', year: '1920', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Heart Remedies & Cardiovascular Homoeopathy', author: 'Dr. Massimo Mangialavori', year: '2007', category: 'clinical_therapeutics', language: 'en'},
  {title: 'Arthritis & Rheumatic Homoeopathic Care', author: 'Dr. Subrata K. Banerjea', year: '2004', category: 'clinical_therapeutics', language: 'en'},

  // 7. Biochemic, Bowel Nosodes & Modern Clinical Books
  {title: 'The Twelve Tissue Remedies of Schüssler', author: 'Dr. William Boericke & Dr. Willis A. Dewey', year: '1888', category: 'biochemic_tissue', language: 'en', highlight: true},
  {title: 'Biochemic System of Medicine (Comprehensive Tissue Therapy)', author: 'Dr. George W. Carey', year: '1894', category: 'biochemic_tissue', language: 'en'},
  {title: 'Facial Diagnosis of Cell Salt Deficiencies', author: 'David R. Card / Kurt Hickethier', year: '2004', category: 'biochemic_tissue', language: 'en'},
  {title: 'The Bowel Nosodes', author: 'Dr. John Paterson & Dr. Edward Bach', year: '1950', category: 'modern_research', language: 'en', highlight: true},
  {title: 'Homoeopathic Pharmacopoeia of the United States (HPUS)', author: 'HPUS Convention', year: '1897–2023', category: 'modern_research', language: 'en'},
  {title: 'Miasmatic Prescribing: Its Philosophy & Practical Application', author: 'Dr. Subrata K. Banerjea', year: '2006', category: 'modern_research', language: 'en'},

  // 8. Urdu Classical & Educational Homeopathy Books
  {title: 'ہومیوپیتھک میٹیریا میڈیکا اردو (بورک کا مکمل ترجمہ)', author: 'ڈاکٹر ایم۔ ایم۔ یعقوب', year: '1972', category: 'urdu_classics', language: 'ur', highlight: true},
  {title: 'کینٹ کی ریپٹری (اردو ترجمہ و شرح)', author: 'ڈاکٹر مسعود احمد', year: '1990', category: 'urdu_classics', language: 'ur', highlight: true},
  {title: 'آرگینن آف میڈیسن (اردو ترجمہ مع حواشی)', author: 'ڈاکٹر ایس ایم اکبر', year: '1988', category: 'urdu_classics', language: 'ur', highlight: true},
  {title: 'کلیدِ میٹیریا میڈیکا (سہل اردو علامات و تقابل)', author: 'ڈاکٹر نذیر احمد خاں', year: '1982', category: 'urdu_classics', language: 'ur'},
  {title: 'بائیو کیمک گائیڈ اور شسلر کے بارہ نمکیات', author: 'ڈاکٹر غلام رسول شائق', year: '1994', category: 'urdu_classics', language: 'ur'},
];

export const BOOKS: Book[] = [...rawBooks, ...EXTRA_HOMEO_BOOKS_150].map((b, idx) => ({
  ...b,
  id: idx + 1,
}));

export const TOTAL_BOOKS_COUNT = BOOKS.length;
