/**
 * DATA STATIS TARGET UNIVERSITAS PTN / PTS / KEDINASAN
 * ====================================================
 * Daftar universitas tujuan beserta logo resmi lokal dan jumlah siswa diterima per tahun.
 */

export interface UniversityTarget {
  id: string;
  name: string;
  shortName: string;
  category: 'PTN' | 'PTS' | 'Kedinasan';
  city: string;
  logoUrl: string;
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
