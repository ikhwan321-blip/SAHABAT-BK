export type PageId =
  | 'beranda'
  | 'profil'
  | 'layanan'
  | 'konsultasi'
  | 'informasi'
  | 'prestasi'
  | 'galeri'
  | 'tentang';

export interface NavItem {
  id: PageId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'profil', label: 'Profil BK' },
  { id: 'layanan', label: 'Layanan' },
  { id: 'konsultasi', label: 'Konsultasi' },
  { id: 'informasi', label: 'Informasi' },
  { id: 'prestasi', label: 'Prestasi' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'tentang', label: 'Tentang Kami' },
];
