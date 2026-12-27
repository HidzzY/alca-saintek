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
    accentHex: '#F97316',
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

export interface SubjectStyle {
  text: string;
  textDark: string;
  bgSoft: string;
  bgTint: string;
  bgSolid: string;
  bgSolidHover: string;
  border: string;
  borderStrong: string;
  bar: string;
  activeTab: string;
  doneCircle: string;
  lipClass: string;
  hexMain: string;
  hexLip: string;
  hexPale: string;
  hexPaleLip: string;
  hexPaleDark: string;
  hexPaleDarkLip: string;
  nodePale: string;
  nodeDone: string;
  bannerBg: string;
}

export const SUBJECT_STYLES: Record<SubjectId, SubjectStyle> = {
  matematika: {
    text: 'text-blue-700 dark:text-blue-300',
    textDark: 'text-blue-950 dark:text-blue-100',
    bgSoft: 'bg-blue-100 dark:bg-blue-500/20',
    bgTint: 'bg-blue-50 dark:bg-blue-950/45',
    bgSolid: 'bg-[#2563EB]',
    bgSolidHover: 'hover:bg-[#1D4ED8]',
    border: 'border-blue-300 dark:border-blue-500/50',
    borderStrong: 'border-blue-600 dark:border-blue-400',
    bar: 'bg-[#2563EB] dark:bg-blue-400',
    activeTab: 'bg-[#2563EB] text-white chunky-btn lip-blue border-2 border-[#1D4ED8]',
    doneCircle: 'bg-[#2563EB] text-white',
    lipClass: 'lip-blue',
    hexMain: '#2563EB',
    hexLip: '#1D4ED8',
    hexPale: '#DBEAFE',
    hexPaleLip: '#93C5FD',
    hexPaleDark: '#1E3A5F',
    hexPaleDarkLip: '#10253F',
    nodePale: 'bg-blue-100 dark:bg-[#1E3A5F] text-blue-700 dark:text-blue-200 border-2 border-blue-300 dark:border-blue-500/50',
    nodeDone: 'bg-[#2563EB] text-white border-2 border-blue-400/50',
    bannerBg: 'bg-[#2563EB] text-white',
  },
  fisika: {
    text: 'text-orange-700 dark:text-orange-300',
    textDark: 'text-orange-950 dark:text-orange-100',
    bgSoft: 'bg-orange-100 dark:bg-orange-500/20',
    bgTint: 'bg-orange-50 dark:bg-orange-950/40',
    bgSolid: 'bg-[#EA580C]',
    bgSolidHover: 'hover:bg-[#C2410C]',
    border: 'border-orange-300 dark:border-orange-500/50',
    borderStrong: 'border-orange-600 dark:border-orange-400',
    bar: 'bg-[#F97316] dark:bg-orange-400',
    activeTab: 'bg-[#EA580C] text-white chunky-btn lip-orange border-2 border-[#C2410C]',
    doneCircle: 'bg-[#EA580C] text-white',
    lipClass: 'lip-orange',
    hexMain: '#EA580C',
    hexLip: '#C2410C',
    hexPale: '#FFEDD5',
    hexPaleLip: '#FDBA74',
    hexPaleDark: '#4A2511',
    hexPaleDarkLip: '#2E1508',
    nodePale: 'bg-orange-100 dark:bg-[#4A2511] text-orange-700 dark:text-orange-200 border-2 border-orange-300 dark:border-orange-500/50',
    nodeDone: 'bg-[#EA580C] text-white border-2 border-orange-400/50',
    bannerBg: 'bg-[#EA580C] text-white',
  },
  kimia: {
    text: 'text-green-700 dark:text-green-300',
    textDark: 'text-green-950 dark:text-green-100',
    bgSoft: 'bg-green-100 dark:bg-green-500/20',
    bgTint: 'bg-green-50 dark:bg-green-950/40',
    bgSolid: 'bg-[#16A34A]',
    bgSolidHover: 'hover:bg-[#15803D]',
    border: 'border-green-300 dark:border-green-500/50',
    borderStrong: 'border-green-600 dark:border-green-400',
    bar: 'bg-[#22C55E] dark:bg-green-400',
    activeTab: 'bg-[#16A34A] text-white chunky-btn lip-green border-2 border-[#15803D]',
    doneCircle: 'bg-[#16A34A] text-white',
    lipClass: 'lip-green',
    hexMain: '#16A34A',
    hexLip: '#15803D',
    hexPale: '#DCFCE7',
    hexPaleLip: '#86EFAC',
    hexPaleDark: '#143D28',
    hexPaleDarkLip: '#0B2417',
    nodePale: 'bg-green-100 dark:bg-[#143D28] text-green-700 dark:text-green-200 border-2 border-green-300 dark:border-green-500/50',
    nodeDone: 'bg-[#16A34A] text-white border-2 border-green-400/50',
    bannerBg: 'bg-[#16A34A] text-white',
  },
};
