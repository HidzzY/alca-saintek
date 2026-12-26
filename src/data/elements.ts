import { ElementCategory, PeriodicElement } from '../types';

export const CATEGORY_LABELS: Record<ElementCategory, string> = {
  nonlogam: 'Nonlogam reaktif',
  'gas-mulia': 'Gas mulia',
  alkali: 'Logam alkali',
  'alkali-tanah': 'Alkali tanah',
  metaloid: 'Metaloid',
  halogen: 'Halogen',
  'logam-transisi': 'Logam transisi',
  'logam-pascatransisi': 'Logam pascatransisi',
};

export const CATEGORY_STYLES: Record<ElementCategory, string> = {
  nonlogam: 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200',
  'gas-mulia': 'bg-sky-50 border-sky-200 text-sky-900 dark:bg-sky-950/50 dark:border-sky-800 dark:text-sky-200',
  alkali: 'bg-rose-50 border-rose-200 text-rose-900 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-200',
  'alkali-tanah': 'bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950/50 dark:border-amber-800 dark:text-amber-200',
  metaloid: 'bg-teal-50 border-teal-200 text-teal-900 dark:bg-teal-950/50 dark:border-teal-800 dark:text-teal-200',
  halogen: 'bg-cyan-50 border-cyan-200 text-cyan-900 dark:bg-cyan-950/50 dark:border-cyan-800 dark:text-cyan-200',
  'logam-transisi': 'bg-orange-50 border-orange-200 text-orange-900 dark:bg-orange-950/50 dark:border-orange-800 dark:text-orange-200',
  'logam-pascatransisi': 'bg-slate-100 border-slate-300 text-slate-900 dark:bg-slate-800/80 dark:border-slate-700 dark:text-slate-200',
};

export const ELEMENTS: PeriodicElement[] = [
  // Periode 1
  { number: 1, symbol: 'H', nameId: 'Hidrogen', nameEn: 'Hydrogen', mass: '1,008', group: 'IA', period: 1, gridCol: 1, gridRow: 1, category: 'nonlogam', phase: 'Gas', shells: '1', uses: 'Bahan bakar roket, pembuatan amonia, dan komponen utama air.' },
  { number: 2, symbol: 'He', nameId: 'Helium', nameEn: 'Helium', mass: '4,003', group: 'VIIIA', period: 1, gridCol: 18, gridRow: 1, category: 'gas-mulia', phase: 'Gas', shells: '2', uses: 'Gas pengisi balon udara aman dan pendingin mesin MRI.' },

  // Periode 2
  { number: 3, symbol: 'Li', nameId: 'Litium', nameEn: 'Lithium', mass: '6,941', group: 'IA', period: 2, gridCol: 1, gridRow: 2, category: 'alkali', phase: 'Padat', shells: '2, 1', uses: 'Baterai isi ulang HP, laptop, dan mobil listrik.' },
  { number: 4, symbol: 'Be', nameId: 'Berilium', nameEn: 'Beryllium', mass: '9,012', group: 'IIA', period: 2, gridCol: 2, gridRow: 2, category: 'alkali-tanah', phase: 'Padat', shells: '2, 2', uses: 'Campuran logam ringan untuk pesawat dan satelit.' },
  { number: 5, symbol: 'B', nameId: 'Boron', nameEn: 'Boron', mass: '10,81', group: 'IIIA', period: 2, gridCol: 13, gridRow: 2, category: 'metaloid', phase: 'Padat', shells: '2, 3', uses: 'Kaca tahan panas (borosilikat) dan bahan semikonduktor.' },
  { number: 6, symbol: 'C', nameId: 'Karbon', nameEn: 'Carbon', mass: '12,01', group: 'IVA', period: 2, gridCol: 14, gridRow: 2, category: 'nonlogam', phase: 'Padat', shells: '2, 4', uses: 'Intan, grafit pensil, bahan bakar, dan dasar senyawa organik.' },
  { number: 7, symbol: 'N', nameId: 'Nitrogen', nameEn: 'Nitrogen', mass: '14,01', group: 'VA', period: 2, gridCol: 15, gridRow: 2, category: 'nonlogam', phase: 'Gas', shells: '2, 5', uses: 'Membentuk 78% udara, bahan baku pupuk urea dan pengawet kemasan.' },
  { number: 8, symbol: 'O', nameId: 'Oksigen', nameEn: 'Oxygen', mass: '16,00', group: 'VIA', period: 2, gridCol: 16, gridRow: 2, category: 'nonlogam', phase: 'Gas', shells: '2, 6', uses: 'Dibutuhkan untuk pernapasan dan proses pembakaran.' },
  { number: 9, symbol: 'F', nameId: 'Fluorin', nameEn: 'Fluorine', mass: '19,00', group: 'VIIA', period: 2, gridCol: 17, gridRow: 2, category: 'halogen', phase: 'Gas', shells: '2, 7', uses: 'Senyawa fluorida pada pasta gigi dan lapisan anti lengket.' },
  { number: 10, symbol: 'Ne', nameId: 'Neon', nameEn: 'Neon', mass: '20,18', group: 'VIIIA', period: 2, gridCol: 18, gridRow: 2, category: 'gas-mulia', phase: 'Gas', shells: '2, 8', uses: 'Lampu reklame neon berwarna merah-oranye terang.' },

  // Periode 3
  { number: 11, symbol: 'Na', nameId: 'Natrium', nameEn: 'Sodium', mass: '22,99', group: 'IA', period: 3, gridCol: 1, gridRow: 3, category: 'alkali', phase: 'Padat', shells: '2, 8, 1', uses: 'Salah satu pembentuk garam dapur (NaCl) dan lampu jalan.' },
  { number: 12, symbol: 'Mg', nameId: 'Magnesium', nameEn: 'Magnesium', mass: '24,31', group: 'IIA', period: 3, gridCol: 2, gridRow: 3, category: 'alkali-tanah', phase: 'Padat', shells: '2, 8, 2', uses: 'Logam ringan untuk bodi kamera dan inti klorofil tumbuhan.' },
  { number: 13, symbol: 'Al', nameId: 'Aluminium', nameEn: 'Aluminium', mass: '26,98', group: 'IIIA', period: 3, gridCol: 13, gridRow: 3, category: 'logam-pascatransisi', phase: 'Padat', shells: '2, 8, 3', uses: 'Kaleng minuman, rangka pesawat, peralatan dapur, dan kabel.' },
  { number: 14, symbol: 'Si', nameId: 'Silikon', nameEn: 'Silicon', mass: '28,09', group: 'IVA', period: 3, gridCol: 14, gridRow: 3, category: 'metaloid', phase: 'Padat', shells: '2, 8, 4', uses: 'Chip prosesor komputer, panel surya, dan bahan kaca.' },
  { number: 15, symbol: 'P', nameId: 'Fosfor', nameEn: 'Phosphorus', mass: '30,97', group: 'VA', period: 3, gridCol: 15, gridRow: 3, category: 'nonlogam', phase: 'Padat', shells: '2, 8, 5', uses: 'Pupuk tanaman, kepala korek api, serta penyusun DNA & tulang.' },
  { number: 16, symbol: 'S', nameId: 'Belerang', nameEn: 'Sulfur', mass: '32,06', group: 'VIA', period: 3, gridCol: 16, gridRow: 3, category: 'nonlogam', phase: 'Padat', shells: '2, 8, 6', uses: 'Pembuatan asam sulfat (aki), vulkanisasi karet, dan salep kulit.' },
  { number: 17, symbol: 'Cl', nameId: 'Klorin', nameEn: 'Chlorine', mass: '35,45', group: 'VIIA', period: 3, gridCol: 17, gridRow: 3, category: 'halogen', phase: 'Gas', shells: '2, 8, 7', uses: 'Disinfektan kolam renang, pemutih, dan garam dapur (NaCl).' },
  { number: 18, symbol: 'Ar', nameId: 'Argon', nameEn: 'Argon', mass: '39,95', group: 'VIIIA', period: 3, gridCol: 18, gridRow: 3, category: 'gas-mulia', phase: 'Gas', shells: '2, 8, 8', uses: 'Gas pelindung saat pengelasan dan pengisi bohlam lampu.' },

  // Periode 4 (umum di sekolah)
  { number: 19, symbol: 'K', nameId: 'Kalium', nameEn: 'Potassium', mass: '39,10', group: 'IA', period: 4, gridCol: 1, gridRow: 4, category: 'alkali', phase: 'Padat', shells: '2, 8, 8, 1', uses: 'Pupuk NPK dan penting untuk fungsi saraf serta otot tubuh.' },
  { number: 20, symbol: 'Ca', nameId: 'Kalsium', nameEn: 'Calcium', mass: '40,08', group: 'IIA', period: 4, gridCol: 2, gridRow: 4, category: 'alkali-tanah', phase: 'Padat', shells: '2, 8, 8, 2', uses: 'Pembentuk tulang & gigi, kapur tulis, dan bahan semen.' },
  { number: 26, symbol: 'Fe', nameId: 'Besi', nameEn: 'Iron', mass: '55,85', group: 'VIIIB', period: 4, gridCol: 8, gridRow: 4, category: 'logam-transisi', phase: 'Padat', shells: '2, 8, 14, 2', uses: 'Konstruksi baja, jembatan, kendaraan, dan hemoglobin darah.' },
  { number: 28, symbol: 'Ni', nameId: 'Nikel', nameEn: 'Nickel', mass: '58,69', group: 'VIIIB', period: 4, gridCol: 10, gridRow: 4, category: 'logam-transisi', phase: 'Padat', shells: '2, 8, 16, 2', uses: 'Baja tahan karat (stainless steel), koin, dan baterai EV.' },
  { number: 29, symbol: 'Cu', nameId: 'Tembaga', nameEn: 'Copper', mass: '63,55', group: 'IB', period: 4, gridCol: 11, gridRow: 4, category: 'logam-transisi', phase: 'Padat', shells: '2, 8, 18, 1', uses: 'Kabel listrik karena daya hantarnya sangat baik.' },
  { number: 30, symbol: 'Zn', nameId: 'Seng', nameEn: 'Zinc', mass: '65,38', group: 'IIB', period: 4, gridCol: 12, gridRow: 4, category: 'logam-transisi', phase: 'Padat', shells: '2, 8, 18, 2', uses: 'Pelapis atap anti karat (galvanis) dan campuran kuningan.' },
  { number: 35, symbol: 'Br', nameId: 'Bromin', nameEn: 'Bromine', mass: '79,90', group: 'VIIA', period: 4, gridCol: 17, gridRow: 4, category: 'halogen', phase: 'Cair', shells: '2, 8, 18, 7', uses: 'Satu-satunya nonlogam cair di suhu ruang; bahan tahan api.' },

  // Periode 5 & 6 (unsur populer)
  { number: 47, symbol: 'Ag', nameId: 'Perak', nameEn: 'Silver', mass: '107,9', group: 'IB', period: 5, gridCol: 11, gridRow: 5, category: 'logam-transisi', phase: 'Padat', shells: '2, 8, 18, 18, 1', uses: 'Perhiasan, cermin, dan konduktor listrik terbaik.' },
  { number: 50, symbol: 'Sn', nameId: 'Timah', nameEn: 'Tin', mass: '118,7', group: 'IVA', period: 5, gridCol: 14, gridRow: 5, category: 'logam-pascatransisi', phase: 'Padat', shells: '2, 8, 18, 18, 4', uses: 'Bahan solder elektronik dan pelapis kaleng makanan.' },
  { number: 53, symbol: 'I', nameId: 'Iodin', nameEn: 'Iodine', mass: '126,9', group: 'VIIA', period: 5, gridCol: 17, gridRow: 5, category: 'halogen', phase: 'Padat', shells: '2, 8, 18, 18, 7', uses: 'Antiseptik luka, garam beryodium, dan uji amilum.' },
  { number: 56, symbol: 'Ba', nameId: 'Barium', nameEn: 'Barium', mass: '137,3', group: 'IIA', period: 6, gridCol: 2, gridRow: 6, category: 'alkali-tanah', phase: 'Padat', shells: '2, 8, 18, 18, 8, 2', uses: 'Pemberi warna hijau kembang api dan pencitraan medis.' },
  { number: 79, symbol: 'Au', nameId: 'Emas', nameEn: 'Gold', mass: '197,0', group: 'IB', period: 6, gridCol: 11, gridRow: 6, category: 'logam-transisi', phase: 'Padat', shells: '2, 8, 18, 32, 18, 1', uses: 'Perhiasan, konektor elektronik anti korosi, dan investasi.' },
  { number: 80, symbol: 'Hg', nameId: 'Raksa', nameEn: 'Mercury', mass: '200,6', group: 'IIB', period: 6, gridCol: 12, gridRow: 6, category: 'logam-transisi', phase: 'Cair', shells: '2, 8, 18, 32, 18, 2', uses: 'Satu-satunya logam cair di suhu ruang; dulu di termometer lama.' },
  { number: 82, symbol: 'Pb', nameId: 'Timbal', nameEn: 'Lead', mass: '207,2', group: 'IVA', period: 6, gridCol: 14, gridRow: 6, category: 'logam-pascatransisi', phase: 'Padat', shells: '2, 8, 18, 32, 18, 4', uses: 'Pelat aki kendaraan dan pelindung radiasi sinar-X.' },
];
