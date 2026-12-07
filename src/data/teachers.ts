/**
 * DATA STATIS TIM GURU BIMBINGAN DAN KONSELING (SAHABAT BK)
 * ============================================================
 * Nama, gelar, dan foto profil resmi tim Sahabat BK SMAN 1 Kota Tangerang Selatan.
 */

export interface Counselor {
  id: string;
  name: string;
  degree: string;
  fullNameWithDegree: string;
  role: string;
  assignedClasses: string;
  focusAreas: string[];
  bio: string;
  schedule: string;
  room: string;
  email: string;
  whatsappNumber: string; // Format internasional tanpa tanda +, misal: 6281200000001
  whatsappDisplay: string;
  photoUrl: string;
  photoPosition: string;
  avatarPalette: {
    bg: string;
    coat: string;
    accent: string;
    hair: string;
    skin: string;
    hijab?: boolean;
  };
}

export const counselors: Counselor[] = [
  {
    id: 'serdo',
    name: 'Serdo Mayendi',
    degree: 'S.Psi., Gr.',
    fullNameWithDegree: 'Serdo Mayendi, S.Psi., Gr.',
    role: 'Guru Bimbingan dan Konseling',
    assignedClasses: 'Pendampingan Karier, Kedinasan & Siswa Kelas XI–XII',
    focusAreas: ['Bimbingan Karier', 'Sekolah Kedinasan & PTN', 'Konseling Kelompok'],
    bio: 'Mendampingi peserta didik dalam pemetaan potensi psikologis, penguatan karakter, eksplorasi karier modern, serta strategi persiapan seleksi perguruan tinggi dan sekolah kedinasan.',
    schedule: 'Senin – Jumat · 07.30 – 15.30 WIB',
    room: 'Ruang Layanan BK Terpadu',
    email: 'serdo.bk@sman1tangsel-contoh.sch.id',
    whatsappNumber: '6281200000102',
    whatsappDisplay: '+62 812-0000-0102',
    photoUrl: '/assets/team/serdo-mayendi.jpg',
    photoPosition: 'center 38%',
    avatarPalette: {
      bg: '#E0F2FE',
      coat: '#142D4E',
      accent: '#0EA5E9',
      hair: '#0F172A',
      skin: '#E8BE9E',
      hijab: false,
    },
  },
  {
    id: 'vidya',
    name: 'Vidya Bella Stefanny',
    degree: 'S.Pd., Gr.',
    fullNameWithDegree: 'Vidya Bella Stefanny, S.Pd., Gr.',
    role: 'Guru Bimbingan dan Konseling',
    assignedClasses: 'Pendampingan Akademik, SNBP/SNBT & Konseling Individu',
    focusAreas: ['Konseling Individu', 'Strategi PTN & Beasiswa', 'Pengembangan Diri'],
    bio: 'Berfokus pada pendampingan belajar, pengenalan minat dan bakat, kesiapan mental menghadapi evaluasi akademik, serta rasionalisasi pilihan program studi perguruan tinggi.',
    schedule: 'Senin – Jumat · 07.30 – 15.00 WIB',
    room: 'Ruang Layanan BK Terpadu',
    email: 'vidya.bk@sman1tangsel-contoh.sch.id',
    whatsappNumber: '6281200000101',
    whatsappDisplay: '+62 812-0000-0101',
    photoUrl: '/assets/team/vidya-bella-stefanny.jpg',
    photoPosition: 'center 52%',
    avatarPalette: {
      bg: '#D1FAE5',
      coat: '#064E3B',
      accent: '#10B981',
      hair: '#1E293B',
      skin: '#F3D2B8',
      hijab: true,
    },
  },
  {
    id: 'intan',
    name: 'Intan Meliana',
    degree: 'S.Pd., Gr.',
    fullNameWithDegree: 'Intan Meliana, S.Pd., Gr.',
    role: 'Guru Bimbingan dan Konseling',
    assignedClasses: 'Adaptasi Siswa, Kesehatan Psikologis & Bimbingan Sosial',
    focusAreas: ['Kesehatan Psikologis', 'Adaptasi Belajar', 'Bimbingan Pribadi & Sosial'],
    bio: 'Siap mendampingi peserta didik dalam proses adaptasi lingkungan SMA, pengelolaan stres akademik, manajemen waktu, serta membangun relasi sosial yang sehat dan suportif.',
    schedule: 'Senin – Jumat · 07.30 – 15.00 WIB',
    room: 'Ruang Layanan BK Terpadu',
    email: 'intan.bk@sman1tangsel-contoh.sch.id',
    whatsappNumber: '6281200000103',
    whatsappDisplay: '+62 812-0000-0103',
    photoUrl: '/assets/team/intan-meliana.jpg',
    photoPosition: 'center 35%',
    avatarPalette: {
      bg: '#FEF3C7',
      coat: '#075E4B',
      accent: '#F5B942',
      hair: '#1E293B',
      skin: '#F5D5BC',
      hijab: true,
    },
  },
];
