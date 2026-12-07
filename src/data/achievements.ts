/**
 * DATA STATIS PRESTASI SISWA & ALUMNI
 * ===================================
 * Silakan ganti dengan catatan prestasi resmi dan profil alumni SMAN 1 Tangsel.
 */

export type AchievementCategory = 'Akademik' | 'Nonakademik';
export type AchievementLevel = 'Kota' | 'Provinsi' | 'Nasional' | 'Internasional';

export interface Achievement {
  id: string;
  studentName: string;
  className: string;
  category: AchievementCategory;
  field: string;
  competitionName: string;
  level: AchievementLevel;
  year: string;
  award: string;
  rank: 1 | 2 | 3;
  avatarStyle: {
    bg: string;
    accent: string;
    hair: string;
    skin: string;
    hijab?: boolean;
  };
}

export interface AlumniSpotlight {
  id: string;
  name: string;
  graduationYear: string;
  university: string;
  major: string;
  pathway: 'SNBP' | 'SNBT' | 'Mandiri' | 'Kedinasan' | 'Beasiswa';
  quote: string;
}

export const achievements: Achievement[] = [
  {
    id: 'ach-1',
    studentName: 'Nazwa Azzahra',
    className: 'XII IPA 1',
    category: 'Akademik',
    field: 'Sains & Biologi',
    competitionName: 'Olimpiade Sains Nasional (OSN) Bidang Biologi',
    level: 'Provinsi',
    year: '2026',
    award: 'Juara 1 Tingkat Provinsi Banten',
    rank: 1,
    avatarStyle: { bg: '#D1FAE5', accent: '#064E3B', hair: '#1E293B', skin: '#F3D2B8', hijab: true },
  },
  {
    id: 'ach-2',
    studentName: 'Rafi Pratama',
    className: 'XII IPS 2',
    category: 'Nonakademik',
    field: 'Seni & Desain Poster',
    competitionName: 'Festival dan Lomba Seni Siswa Nasional (FLS2N)',
    level: 'Nasional',
    year: '2026',
    award: 'Finalis Nasional & Medali Perak',
    rank: 2,
    avatarStyle: { bg: '#E0F2FE', accent: '#142D4E', hair: '#0F172A', skin: '#E8BE9E', hijab: false },
  },
  {
    id: 'ach-3',
    studentName: 'Salsabila Putri',
    className: 'XI IPA 3',
    category: 'Akademik',
    field: 'Literasi & Debat',
    competitionName: 'Lomba Debat Bahasa Indonesia (LDBI)',
    level: 'Nasional',
    year: '2026',
    award: 'Juara 2 Nasional & Pembicara Terbaik',
    rank: 3,
    avatarStyle: { bg: '#FEF3C7', accent: '#075E4B', hair: '#1E293B', skin: '#F5D5BC', hijab: true },
  },
  {
    id: 'ach-4',
    studentName: 'Dimas Aditya Nugraha',
    className: 'XII IPA 2',
    category: 'Akademik',
    field: 'Riset & Robotika',
    competitionName: 'ASEAN Youth Innovation & Robotics Challenge',
    level: 'Internasional',
    year: '2025',
    award: 'Medali Emas Inovasi Lingkungan',
    rank: 1,
    avatarStyle: { bg: '#D1FAE5', accent: '#142D4E', hair: '#1E293B', skin: '#E7BC99', hijab: false },
  },
  {
    id: 'ach-5',
    studentName: 'Nadia Khairunnisa',
    className: 'XI IPS 1',
    category: 'Nonakademik',
    field: 'Olahraga Taekwondo',
    competitionName: 'Pekan Olahraga Pelajar Daerah (POPDA) Banten',
    level: 'Provinsi',
    year: '2025',
    award: 'Juara 1 Poomsae Putri',
    rank: 1,
    avatarStyle: { bg: '#E0F2FE', accent: '#064E3B', hair: '#0F172A', skin: '#F3D2B8', hijab: true },
  },
  {
    id: 'ach-6',
    studentName: 'Bagas Wiratama',
    className: 'X-4',
    category: 'Akademik',
    field: 'Matematika Terapan',
    competitionName: 'Kompetisi Matematika Kota Tangerang Selatan',
    level: 'Kota',
    year: '2025',
    award: 'Juara 1 Tingkat Kota Tangerang Selatan',
    rank: 1,
    avatarStyle: { bg: '#FEF3C7', accent: '#142D4E', hair: '#1E293B', skin: '#E6BA96', hijab: false },
  },
  {
    id: 'ach-7',
    studentName: 'Alya Rahmawati',
    className: 'XII IPA 4',
    category: 'Akademik',
    field: 'Karya Tulis Ilmiah',
    competitionName: 'Olimpiade Penelitian Siswa Indonesia (OPSI)',
    level: 'Nasional',
    year: '2024',
    award: 'Medali Perunggu Bidang Ekologi',
    rank: 3,
    avatarStyle: { bg: '#D1FAE5', accent: '#075E4B', hair: '#1E293B', skin: '#F3D2B8', hijab: true },
  },
  {
    id: 'ach-8',
    studentName: 'Fajar Mahendra',
    className: 'XI IPA 2',
    category: 'Nonakademik',
    field: 'Paduan Suara & Musik',
    competitionName: 'Festival Paduan Suara Pelajar Jabodetabek',
    level: 'Kota',
    year: '2024',
    award: 'Juara 2 Kategori Vokal Grup SMA',
    rank: 2,
    avatarStyle: { bg: '#E0F2FE', accent: '#064E3B', hair: '#0F172A', skin: '#E5B895', hijab: false },
  },
];

export const alumniSpotlights: AlumniSpotlight[] = [
  {
    id: 'alu-1',
    name: 'Kayla Shafira (Contoh Alumni)',
    graduationYear: '2025',
    university: 'Universitas Indonesia',
    major: 'Ilmu Komputer',
    pathway: 'SNBP',
    quote:
      'Sesi rasionalisasi rapor dan diskusi minat bersama tim SAHABAT BK sejak kelas XI membuat saya lebih percaya diri menata portofolio sejak dini.',
  },
  {
    id: 'alu-2',
    name: 'Muhammad Farhan (Contoh Alumni)',
    graduationYear: '2025',
    university: 'Institut Teknologi Bandung',
    major: 'Sekolah Teknik Elektro dan Informatika',
    pathway: 'SNBT',
    quote:
      'Saat sempat ragu memilih jurusan antara minat teknik dan peluang lolos, konseling karier di Ruang BK membantu saya menyusun strategi belajar yang realistis.',
  },
  {
    id: 'alu-3',
    name: 'Tania Maharani (Contoh Alumni)',
    graduationYear: '2024',
    university: 'Politeknik Keuangan Negara STAN',
    major: 'Akuntansi Sektor Publik',
    pathway: 'Kedinasan',
    quote:
      'Informasi terpusat mengenai sekolah kedinasan dan dukungan mental menjelang tes SKD sangat membantu menjaga fokus saya hingga tahap akhir.',
  },
  {
    id: 'alu-4',
    name: 'Reza Alamsyah (Contoh Alumni)',
    graduationYear: '2024',
    university: 'Universitas Gadjah Mada',
    major: 'Psikologi',
    pathway: 'Beasiswa',
    quote:
      'SAHABAT BK bukan hanya membantu soal kampus, tetapi juga mengajarkan manajemen stres dan mengenali diri sendiri.',
  },
];
