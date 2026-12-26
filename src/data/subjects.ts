import { SubjectId, SubjectInfo } from '../types';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'matematika',
    name: 'Matematika',
    shortName: 'Mat',
    tagline: 'Logika, aljabar, bangun datar, dan peluang',
    description: 'Dari hitung bilangan pecahan sampai trigonometri segitiga siku-siku dan peluang kejadian.',
    accentHex: '#2563EB',
  },
  {
    id: 'fisika',
    name: 'Fisika',
    shortName: 'Fis',
    tagline: 'Satuan, gerak, gaya, energi, listrik, dan gelombang',
    description: 'Pahami cara kerja benda di sekitarmu lewat rumus yang ringkas dan contoh nyata sehari-hari.',
    accentHex: '#EA580C',
  },
  {
    id: 'kimia',
    name: 'Kimia',
    shortName: 'Kim',
    tagline: 'Materi, atom, asam-basa, reaksi, dan larutan',
    description: 'Kenali struktur atom, perubahan zat, penyetaraan reaksi, dan hitungan konsentrasi larutan.',
    accentHex: '#16A34A',
  },
];

export const SUBJECT_MAP: Record<SubjectId, SubjectInfo> = {
  matematika: SUBJECTS[0],
  fisika: SUBJECTS[1],
  kimia: SUBJECTS[2],
};

export const SUBJECT_STYLES: Record<
  SubjectId,
  {
    text: string;
    bgSoft: string;
    bgSolid: string;
    bgSolidHover: string;
    border: string;
    ring: string;
    bar: string;
    activeTab: string;
  }
> = {
  matematika: {
    text: 'text-blue-700 dark:text-blue-400',
    bgSoft: 'bg-blue-50 dark:bg-blue-950/60',
    bgSolid: 'bg-blue-600 dark:bg-blue-500',
    bgSolidHover: 'hover:bg-blue-700 dark:hover:bg-blue-400',
    border: 'border-blue-200 dark:border-blue-800/70',
    ring: 'focus-visible:ring-blue-500',
    bar: 'bg-blue-600 dark:bg-blue-400',
    activeTab: 'bg-blue-600 text-white dark:bg-blue-500 dark:text-white',
  },
  fisika: {
    text: 'text-orange-700 dark:text-orange-400',
    bgSoft: 'bg-orange-50 dark:bg-orange-950/60',
    bgSolid: 'bg-orange-600 dark:bg-orange-500',
    bgSolidHover: 'hover:bg-orange-700 dark:hover:bg-orange-400',
    border: 'border-orange-200 dark:border-orange-800/70',
    ring: 'focus-visible:ring-orange-500',
    bar: 'bg-orange-600 dark:bg-orange-400',
    activeTab: 'bg-orange-600 text-white dark:bg-orange-500 dark:text-white',
  },
  kimia: {
    text: 'text-green-700 dark:text-green-400',
    bgSoft: 'bg-green-50 dark:bg-green-950/60',
    bgSolid: 'bg-green-600 dark:bg-green-500',
    bgSolidHover: 'hover:bg-green-700 dark:hover:bg-green-400',
    border: 'border-green-200 dark:border-green-800/70',
    ring: 'focus-visible:ring-green-500',
    bar: 'bg-green-600 dark:bg-green-400',
    activeTab: 'bg-green-600 text-white dark:bg-green-500 dark:text-white',
  },
};
