/**
 * DATA STATIS TIM GURU BIMBINGAN DAN KONSELING
 * ============================================
 * Perbarui profil, jadwal layanan, dan nomor WhatsApp resmi (format 628xxx)
 * pada file ini sesuai data tim BK SMAN 1 Kota Tangerang Selatan.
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
    id: 'vidya',
    name: 'Vidya Kusumawardhani',
    degree: 'S.Pd., M.Pd.',
    fullNameWithDegree: 'Dra. Vidya Kusumawardhani, M.Pd.',
    role: 'Ketua / Koordinator BK',
    assignedClasses: 'Kelas XII IPA & IPS (Koordinator SNBP/SNBT)',
    focusAreas: ['Konseling Individu', 'Strategi PTN & Beasiswa', 'Pengembangan Diri'],
    bio: 'Berpengalaman lebih dari 14 tahun mendampingi siswa SMA dalam pemetaan potensi akademik, kesiapan mental menghadapi ujian, dan rasionalisasi pemilihan jurusan perguruan tinggi.',
    schedule: 'Senin – Jumat · 07.30 – 15.00 WIB',
    room: 'Ruang BK 1 (Meja Koordinator)',
    email: 'vidya.bk@sman1tangsel-contoh.sch.id',
    whatsappNumber: '6281200000101',
    whatsappDisplay: '+62 812-0000-0101 (Contoh)',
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
    id: 'serdo',
    name: 'Serdo Pratama',
    degree: 'S.Pd., Kons.',
    fullNameWithDegree: 'Serdo Pratama, S.Pd., Kons.',
    role: 'Guru BK & Pembina Karier',
    assignedClasses: 'Kelas XI & Kelas XII (Lintas Minat & Kedinasan)',
    focusAreas: ['Bimbingan Karier', 'Sekolah Kedinasan & PTS', 'Konseling Kelompok'],
    bio: 'Fokus pada eksplorasi karier modern, persiapan seleksi sekolah kedinasan, jalur mandiri universitas, serta pendampingan dinamika pergaulan dan kepemimpinan siswa.',
    schedule: 'Senin – Jumat · 08.00 – 15.30 WIB',
    room: 'Ruang BK 2 (Konsultasi Karier)',
    email: 'serdo.bk@sman1tangsel-contoh.sch.id',
    whatsappNumber: '6281200000102',
    whatsappDisplay: '+62 812-0000-0102 (Contoh)',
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
    id: 'intan',
    name: 'Intan Permatasari',
    degree: 'S.Pd., M.Psi.',
    fullNameWithDegree: 'Intan Permatasari, S.Pd., M.Psi.',
    role: 'Guru BK & Psikologi Pendidikan',
    assignedClasses: 'Kelas X & Pendampingan Psikososial',
    focusAreas: ['Kesehatan Psikologis', 'Adaptasi Kelas X', 'Bimbingan Belajar'],
    bio: 'Mendampingi siswa baru dalam proses adaptasi belajar di SMA, pengelolaan stres akademik, manajemen waktu, serta pengembangan kecerdasan emosional remaja.',
    schedule: 'Senin – Jumat · 07.30 – 15.00 WIB',
    room: 'Ruang BK 3 (Konseling Individu)',
    email: 'intan.bk@sman1tangsel-contoh.sch.id',
    whatsappNumber: '6281200000103',
    whatsappDisplay: '+62 812-0000-0103 (Contoh)',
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
