/**
 * DATA STATIS TARGET UNIVERSITAS PTN / PTS / KEDINASAN
 * ====================================================
 * Tahun 2023 diturunkan langsung dari data resmi SNBP 2023 (snbpRecords).
 * Tahun 2024–2026 menggunakan daftar universitas tujuan yang tersedia.
 */

import { snbpRecords, summarizeSnbpByUniversity } from './snbp2023';

export interface UniversityTarget {
  id: string;
  name: string;
  shortName: string;
  category: 'PTN' | 'PTS' | 'Kedinasan';
  city: string;
  logoUrl?: string;
  brandColor: string;
  accentColor: string;
  acceptedByYear: Record<string, number>;
  officialUrl: string;
}

export const universityTargets: UniversityTarget[] = [
  {
    id: 'ui',
    name: 'Universitas Indonesia (UI)',
    shortName: 'UI',
    category: 'PTN',
    city: 'Depok',
    logoUrl: '/assets/universities/ui.svg',
    brandColor: '#D9AD50',
    accentColor: '#142D4E',
    acceptedByYear: { '2026': 29, '2025': 26, '2024': 24 },
    officialUrl: 'https://penerimaan.ui.ac.id',
  },
  {
    id: 'itb',
    name: 'Institut Teknologi Bandung (ITB)',
    shortName: 'ITB',
    category: 'PTN',
    city: 'Bandung',
    logoUrl: '/assets/universities/itb.png',
    brandColor: '#0369A1',
    accentColor: '#142D4E',
    acceptedByYear: { '2026': 28, '2025': 25, '2024': 21 },
    officialUrl: 'https://admission.itb.ac.id',
  },
  {
    id: 'ugm',
    name: 'Universitas Gadjah Mada (UGM)',
    shortName: 'UGM',
    category: 'PTN',
    city: 'Yogyakarta',
    logoUrl: '/assets/universities/ugm.png',
    brandColor: '#064E3B',
    accentColor: '#D9AD50',
    acceptedByYear: { '2026': 28, '2025': 24, '2024': 22 },
    officialUrl: 'https://um.ugm.ac.id',
  },
  {
    id: 'ipb',
    name: 'IPB University',
    shortName: 'IPB',
    category: 'PTN',
    city: 'Bogor',
    logoUrl: '/assets/universities/ipb.png',
    brandColor: '#047857',
    accentColor: '#10B981',
    acceptedByYear: { '2026': 25, '2025': 23, '2024': 20 },
    officialUrl: 'https://admisi.ipb.ac.id',
  },
  {
    id: 'unpad',
    name: 'Universitas Padjadjaran (UNPAD)',
    shortName: 'UNPAD',
    category: 'PTN',
    city: 'Sumedang',
    logoUrl: '/assets/universities/unpad.svg',
    brandColor: '#0284C7',
    accentColor: '#D9AD50',
    acceptedByYear: { '2026': 25, '2025': 22, '2024': 19 },
    officialUrl: 'https://smup.unpad.ac.id',
  },
  {
    id: 'unj',
    name: 'Universitas Negeri Jakarta (UNJ)',
    shortName: 'UNJ',
    category: 'PTN',
    city: 'Jakarta',
    logoUrl: '/assets/universities/unj.png',
    brandColor: '#075E4B',
    accentColor: '#D9AD50',
    acceptedByYear: { '2026': 29, '2025': 27, '2024': 25 },
    officialUrl: 'https://penmaba.unj.ac.id',
  },
  {
    id: 'uinjkt',
    name: 'UIN Syarif Hidayatullah Jakarta',
    shortName: 'UIN',
    category: 'PTN',
    city: 'Tangerang Selatan',
    logoUrl: '/assets/universities/uinjkt.png',
    brandColor: '#10B981',
    accentColor: '#064E3B',
    acceptedByYear: { '2026': 26, '2025': 24, '2024': 23 },
    officialUrl: 'https://admisi.uinjkt.ac.id',
  },
  {
    id: 'ub',
    name: 'Universitas Brawijaya & PTN Lainnya',
    shortName: 'UB',
    category: 'PTN',
    city: 'Malang & Nasional',
    logoUrl: '/assets/universities/ub.png',
    brandColor: '#142D4E',
    accentColor: '#D9AD50',
    acceptedByYear: { '2026': 44, '2025': 40, '2024': 38 },
    officialUrl: 'https://selma.ub.ac.id',
  },
  {
    id: 'pts-mitra',
    name: 'PTS Unggulan (BINUS, Telkom, UMN, Trisakti)',
    shortName: 'BINUS+',
    category: 'PTS',
    city: 'Jabodetabek & Bandung',
    logoUrl: '/assets/universities/binus.png',
    brandColor: '#0F766E',
    accentColor: '#D1FAE5',
    acceptedByYear: { '2026': 96, '2025': 105, '2024': 112 },
    officialUrl: 'https://pddikti.kemdikbud.go.id',
  },
  {
    id: 'kedinasan',
    name: 'Sekolah Kedinasan (PKN STAN, STIS, IPDN)',
    shortName: 'STAN',
    category: 'Kedinasan',
    city: 'Nasional',
    logoUrl: '/assets/universities/stan.png',
    brandColor: '#B45309',
    accentColor: '#D9AD50',
    acceptedByYear: { '2026': 12, '2025': 10, '2024': 9 },
    officialUrl: 'https://dikdin.bkn.go.id',
  },
];

const snbpUniversityMeta: Record<
  string,
  {
    id: string;
    shortName: string;
    city: string;
    logoUrl?: string;
    brandColor: string;
    accentColor: string;
    officialUrl: string;
  }
> = {
  'INSTITUT PERTANIAN BOGOR': {
    id: 'snbp-ipb',
    shortName: 'IPB',
    city: 'Bogor',
    logoUrl: '/assets/universities/ipb.png',
    brandColor: '#047857',
    accentColor: '#10B981',
    officialUrl: 'https://admisi.ipb.ac.id',
  },
  'UIN JAKARTA': {
    id: 'snbp-uinjkt',
    shortName: 'UIN',
    city: 'Tangerang Selatan',
    logoUrl: '/assets/universities/uinjkt.png',
    brandColor: '#10B981',
    accentColor: '#064E3B',
    officialUrl: 'https://admisi.uinjkt.ac.id',
  },
  'INSTITUT TEKNOLOGI BANDUNG': {
    id: 'snbp-itb',
    shortName: 'ITB',
    city: 'Bandung',
    logoUrl: '/assets/universities/itb.png',
    brandColor: '#0369A1',
    accentColor: '#142D4E',
    officialUrl: 'https://admission.itb.ac.id',
  },
  'UNIVERSITAS BRAWIJAYA': {
    id: 'snbp-ub',
    shortName: 'UB',
    city: 'Malang',
    logoUrl: '/assets/universities/ub.png',
    brandColor: '#142D4E',
    accentColor: '#D9AD50',
    officialUrl: 'https://selma.ub.ac.id',
  },
  'UPN VETERAN JAKARTA': {
    id: 'snbp-upnvj',
    shortName: 'UPNVJ',
    city: 'Jakarta',
    brandColor: '#064E3B',
    accentColor: '#10B981',
    officialUrl: 'https://penmaru.upnvj.ac.id',
  },
  'UNIVERSITAS INDONESIA': {
    id: 'snbp-ui',
    shortName: 'UI',
    city: 'Depok',
    logoUrl: '/assets/universities/ui.svg',
    brandColor: '#D9AD50',
    accentColor: '#142D4E',
    officialUrl: 'https://penerimaan.ui.ac.id',
  },
  'INSTITUT TEKNOLOGI KALIMANTAN': {
    id: 'snbp-itk',
    shortName: 'ITK',
    city: 'Balikpapan',
    brandColor: '#0369A1',
    accentColor: '#D9AD50',
    officialUrl: 'https://pmb.itk.ac.id',
  },
  'UNIVERSITAS PADJAJARAN': {
    id: 'snbp-unpad',
    shortName: 'UNPAD',
    city: 'Sumedang',
    logoUrl: '/assets/universities/unpad.svg',
    brandColor: '#0284C7',
    accentColor: '#D9AD50',
    officialUrl: 'https://smup.unpad.ac.id',
  },
};

function formatSnbpUniversityName(raw: string): string {
  return raw
    .split(' ')
    .map((word) => {
      if (word === 'UIN' || word === 'UPN') return word;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
}

/**
 * Mengambil daftar perguruan tinggi untuk tahun tertentu.
 * Untuk tahun 2023, seluruh data dihitung langsung dari data resmi SNBP 2023.
 */
export function getUniversitiesForYear(year: string): UniversityTarget[] {
  if (year === '2023') {
    const records2023 = snbpRecords.filter((row) => row.tahun === '2023');
    const summary2023 = summarizeSnbpByUniversity(records2023);
    return summary2023.map((item) => {
      const meta = snbpUniversityMeta[item.universitas];
      const fallbackShort = item.universitas
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 5);
      return {
        id: meta?.id ?? `snbp-${item.universitas.toLowerCase().replace(/\s+/g, '-')}`,
        name: formatSnbpUniversityName(item.universitas),
        shortName: meta?.shortName ?? fallbackShort,
        category: 'PTN',
        city: meta?.city ?? 'Indonesia',
        logoUrl: meta?.logoUrl,
        brandColor: meta?.brandColor ?? '#064E3B',
        accentColor: meta?.accentColor ?? '#10B981',
        acceptedByYear: { '2023': item.count },
        officialUrl: meta?.officialUrl ?? 'https://snpmb.bppp.kemdikbud.go.id',
      };
    });
  }

  return universityTargets;
}
