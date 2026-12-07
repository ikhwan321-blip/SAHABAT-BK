/**
 * DATA STATIS GALERI DOKUMENTASI KEGIATAN BK
 * ==========================================
 * Dokumentasi seminar, sosialisasi perguruan tinggi, konseling kelompok,
 * dan kegiatan pengembangan karakter siswa SMAN 1 Kota Tangerang Selatan.
 */

export type GalleryCategory =
  | 'Seminar'
  | 'Sosialisasi PTN'
  | 'Konseling Kelompok'
  | 'Kegiatan Siswa';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  year: string;
  dateLabel: string;
  location: string;
  participants: string;
  description: string;
  sceneType: 'seminar' | 'campus-fair' | 'group-counseling' | 'student-workshop';
  palette: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

export const galleryCategories: GalleryCategory[] = [
  'Seminar',
  'Sosialisasi PTN',
  'Konseling Kelompok',
  'Kegiatan Siswa',
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'SMAN 1 Tangsel Campus Expo & Alumni Talkshow 2026',
    category: 'Sosialisasi PTN',
    year: '2026',
    dateLabel: '18 Januari 2026',
    location: 'Aula Serbaguna SMAN 1 Kota Tangerang Selatan',
    participants: '360 Siswa Kelas XII & Alumni PTN/PTS',
    description:
      'Kegiatan tahunan menghadirkan alumni dari berbagai PTN, PTS unggulan, dan Sekolah Kedinasan untuk berbagi pengalaman perkuliahan serta strategi persiapan SNBP–SNBT.',
    sceneType: 'campus-fair',
    palette: { primary: '#064E3B', secondary: '#D1FAE5', accent: '#F5B942' },
  },
  {
    id: 'gal-2',
    title: 'Seminar Kesehatan Mental Remaja: Tangguh di Era Digital',
    category: 'Seminar',
    year: '2026',
    dateLabel: '4 Februari 2026',
    location: 'Ruang Auditorium SMAN 1 Tangsel',
    participants: 'Siswa Kelas X & XI',
    description:
      'Sesi edukasi psikologis bersama psikolog pendidikan mengenai pengelolaan stres akademik, kualitas tidur, dan keseimbangan penggunaan media sosial.',
    sceneType: 'seminar',
    palette: { primary: '#142D4E', secondary: '#E0F2FE', accent: '#10B981' },
  },
  {
    id: 'gal-3',
    title: 'Sesi Konseling Kelompok & Rasionalisasi Pilihan Prodi',
    category: 'Konseling Kelompok',
    year: '2026',
    dateLabel: '14 Februari 2026',
    location: 'Ruang BK Terpadu SMAN 1 Tangsel',
    participants: 'Kelompok Kecil Kelas XII (8–10 Siswa/Sesi)',
    description:
      'Diskusi kelompok kecil terarah untuk meninjau kesesuaian minat, nilai rapor, serta strategi penentuan pilihan pertama dan kedua perguruan tinggi.',
    sceneType: 'group-counseling',
    palette: { primary: '#075E4B', secondary: '#ECFDF5', accent: '#F5B942' },
  },
  {
    id: 'gal-4',
    title: 'Pelatihan Peer Counselor & Duta Sekolah Ramah Anak',
    category: 'Kegiatan Siswa',
    year: '2025',
    dateLabel: '12 November 2025',
    location: 'Selasar Hijau SMAN 1 Tangsel',
    participants: 'Perwakilan Pengurus Kelas X & XI',
    description:
      'Pembekalan keterampilan mendengarkan aktif, empati sebaya, dan kampanye anti-perundungan untuk menciptakan lingkungan sekolah yang aman dan hangat.',
    sceneType: 'student-workshop',
    palette: { primary: '#064E3B', secondary: '#FEF3C7', accent: '#10B981' },
  },
  {
    id: 'gal-5',
    title: 'Sosialisasi Teknis Akun SNPMB & KIP-Kuliah Bersama Orang Tua',
    category: 'Sosialisasi PTN',
    year: '2025',
    dateLabel: '20 Desember 2025',
    location: 'Aula Utama & Siaran Informasi Wali Murid',
    participants: 'Siswa Kelas XII & Orang Tua/Wali',
    description:
      'Pemaparan linimasa resmi SNBP, UTBK-SNBT, serta persyaratan beasiswa KIP-Kuliah agar orang tua dapat mendampingi persiapan putra-putrinya secara optimal.',
    sceneType: 'seminar',
    palette: { primary: '#142D4E', secondary: '#D1FAE5', accent: '#F5B942' },
  },
  {
    id: 'gal-6',
    title: 'Workshop Manajemen Waktu & Teknik Belajar Efektif Kelas X',
    category: 'Kegiatan Siswa',
    year: '2024',
    dateLabel: '22 Agustus 2024',
    location: 'Perpustakaan & Ruang Multimedia',
    participants: 'Seluruh Siswa Baru Kelas X',
    description:
      'Pendampingan masa transisi SMP menuju SMA melalui latihan penyusunan jadwal mingguan dan pemetaan gaya belajar visual, auditori, dan kinestetik.',
    sceneType: 'student-workshop',
    palette: { primary: '#075E4B', secondary: '#E0F2FE', accent: '#10B981' },
  },
];
