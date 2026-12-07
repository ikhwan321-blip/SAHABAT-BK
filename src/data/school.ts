/**
 * DATA STATIS IDENTITAS SEKOLAH & PROFIL SAHABAT BK
 * =================================================
 * File ini berisi informasi statis sekolah, visi, misi, sejarah,
 * struktur organisasi, program kerja, dan tata cara konsultasi.
 * Silakan ubah nilai di bawah ini sesuai data resmi sekolah.
 */

export interface OrgNode {
  role: string;
  name: string;
  unit: string;
  tier: 'pimpinan' | 'koordinator' | 'pelaksana';
}

export interface WorkProgram {
  id: string;
  bidang: 'Pribadi' | 'Sosial' | 'Belajar' | 'Karier';
  program: string;
  sasaran: string;
  waktu: string;
  tujuan: string;
}

export interface ConsultationStep {
  step: string;
  title: string;
  description: string;
}

export const schoolIdentity = {
  portalName: 'SAHABAT BK',
  portalFullName: 'Sarana Harapan dan Bantuan Terpadu',
  schoolName: 'SMAN 1 Kota Tangerang Selatan',
  schoolShortName: 'SMAN 1 Tangsel',
  heroText: 'Layanan Bimbingan dan Konseling SMAN 1 Kota Tangerang Selatan.',
  tagline: 'Mengenal Diri, Meraih Prestasi, Menuju Masa Depan yang Gemilang.',
  schoolMotto: 'Berprestasi, Berkarakter, Berwawasan Global',
  address: 'Jl. Pendidikan No. 49, Ciputat, Kota Tangerang Selatan, Banten 15411',
  roomLocation: 'Gedung Layanan Siswa Lantai 1 (Ruang BK Terpadu)',
  operatingHours: 'Senin – Jumat, 07.00 – 15.30 WIB',
  email: 'bk@sman1tangsel-contoh.sch.id',
  phone: '(021) 7400-0000',
  npsnPlaceholder: '2060XXXX (Sesuaikan NPSN resmi sekolah)',
  accreditation: 'Terakreditasi A (Unggul)',
  emblemLogoUrl: '/assets/sahabat-bk-emblem.png',
  logoUrl: '/assets/aistudio/file_00000000e058821186ff1ae135066f63_a229727a.png',
  heroPhotoUrl: '/assets/aistudio/IMG_7003.JPG_257a6967.jpeg',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=SMAN+1+Kota+Tangerang+Selatan',
  developerName: 'IkhwanS',
  developerFullName: 'Ikhwan Suhardi',
  developerWhatsApp: '6289629714895',
  developerWhatsAppDisplay: '+62 896-2971-4895',
  developerCardImageUrl: '/assets/aistudio/Gemini_Generated_Image_t9o78ut9o78ut9o7_dbf8cde7.jpg',
  developerUrl: 'https://wa.me/6289629714895',
  dataNotice:
    'Catatan: Sebaran alumni SNBP 2023 bersumber langsung dari data resmi terlampir, sedangkan beberapa rincian jadwal/statistik tahun lainnya merupakan templat yang dapat diperbarui melalui folder src/data/.',
};

export const bkHistory = {
  title: 'Sejarah & Transformasi Layanan BK',
  lead: 'Dari ruang bimbingan konvensional menuju ekosistem pendampingan siswa yang hangat, terstruktur, dan berorientasi masa depan.',
  paragraphs: [
    'Unit Bimbingan dan Konseling SMAN 1 Kota Tangerang Selatan hadir sejak berdirinya sekolah sebagai mitra strategis peserta didik dalam menavigasi masa transisi remaja, pengenalan potensi diri, serta kesiapan menghadapi dunia pasca-SMA.',
    'Melalui inisiatif SAHABAT BK (Sarana Harapan dan Bantuan Terpadu), layanan BK dikembangkan agar lebih mudah diakses, informatif, dan kolaboratif—menghubungkan siswa, orang tua, wali kelas, dan perguruan tinggi dalam satu portal informasi terpadu.',
    'Seluruh kegiatan berlandaskan kode etik profesi Bimbingan dan Konseling Indonesia dengan menjunjung tinggi asas kerahasiaan, kesukarelaan, keterbukaan, dan kemandirian peserta didik.',
  ],
};

export const bkVisionMission = {
  vision:
    'Menjadi pusat layanan Bimbingan dan Konseling yang humanis, profesional, dan inspiratif dalam memfasilitasi peserta didik SMAN 1 Kota Tangerang Selatan untuk mengenal diri, mengembangkan karakter mulia, dan meraih masa depan gemilang.',
  missions: [
    'Menyelenggarakan layanan konseling individu dan kelompok yang aman, empatik, dan menjaga kerahasiaan peserta didik.',
    'Memfasilitasi pemetaan minat, bakat, dan gaya belajar siswa secara berkelanjutan sejak kelas X hingga kelas XII.',
    'Menyediakan pendampingan karier dan informasi seleksi perguruan tinggi negeri, swasta, kedinasan, maupun beasiswa secara akurat.',
    'Membangun iklim sekolah yang sehat secara psikologis melalui edukasi manajemen stres, regulasi emosi, dan pencegahan perundungan.',
    'Menjalin sinergi aktif bersama orang tua, wali kelas, alumni, dan perguruan tinggi mitra.',
  ],
};

export const bkObjectives: string[] = [
  'Membantu siswa memahami kekuatan, keunikan karakter, dan nilai-nilai pribadi secara objektif.',
  'Mengembangkan keterampilan sosial, empati, komunikasi sehat, dan kepekaan terhadap lingkungan sekitar.',
  'Mengoptimalkan strategi belajar efektif dan kemandirian akademik sesuai profil kecerdasan masing-masing siswa.',
  'Menyiapkan perencanaan studi lanjut dan karier secara matang berdasarkan minat, kemampuan, dan peluang nyata.',
  'Memberikan ruang pendampingan psikologis awal yang aman saat siswa menghadapi tantangan pribadi maupun akademik.',
];

export const orgStructure: OrgNode[] = [
  {
    role: 'Penanggung Jawab',
    name: 'Kepala SMAN 1 Kota Tangerang Selatan',
    unit: 'Pimpinan Sekolah',
    tier: 'pimpinan',
  },
  {
    role: 'Wakil Kepala Bidang Kesiswaan',
    name: 'Bidang Kesiswaan & Pembinaan Karakter',
    unit: 'Koordinasi Kesiswaan',
    tier: 'pimpinan',
  },
  {
    role: 'Guru Bimbingan dan Konseling',
    name: 'Serdo Mayendi, S.Psi., Gr.',
    unit: 'Tim SAHABAT BK · Pendampingan Karier & Siswa',
    tier: 'koordinator',
  },
  {
    role: 'Guru Bimbingan dan Konseling',
    name: 'Vidya Bella Stefanny, S.Pd., Gr.',
    unit: 'Tim SAHABAT BK · Akademik & Konseling',
    tier: 'pelaksana',
  },
  {
    role: 'Guru Bimbingan dan Konseling',
    name: 'Intan Meliana, S.Pd., Gr.',
    unit: 'Tim SAHABAT BK · Psikososial & Pengembangan Diri',
    tier: 'pelaksana',
  },
];

export const workPrograms: WorkProgram[] = [
  {
    id: 'pk-1',
    bidang: 'Pribadi',
    program: 'Asesmen Psikologis & Pemetaan Gaya Belajar Kelas X',
    sasaran: 'Seluruh Siswa Kelas X',
    waktu: 'Juli – Agustus (Awal Tahun Ajaran)',
    tujuan: 'Mengidentifikasi kekuatan diri, gaya belajar, dan kebutuhan penyesuaian awal SMA.',
  },
  {
    id: 'pk-2',
    bidang: 'Sosial',
    program: 'Sosialisasi Sekolah Ramah Anak & Anti-Perundungan',
    sasaran: 'Kelas X, XI, dan XII',
    waktu: 'September & Februari',
    tujuan: 'Membangun budaya saling menghargai, komunikasi asertif, dan lingkungan aman.',
  },
  {
    id: 'pk-3',
    bidang: 'Belajar',
    program: 'Klinik Strategi Belajar Efektif & Manajemen Waktu',
    sasaran: 'Siswa Kelas X – XII',
    waktu: 'Oktober & Maret (Menjelang Evaluasi Semester)',
    tujuan: 'Meningkatkan fokus belajar, teknik mencatat aktif, serta mengatasi kecemasan ujian.',
  },
  {
    id: 'pk-4',
    bidang: 'Karier',
    program: 'EduFair Kampus & Klinik Rasionalisasi SNBP–SNBT',
    sasaran: 'Siswa Kelas XI & XII',
    waktu: 'November – April',
    tujuan: 'Membantu pemilihan jurusan dan strategi pendaftaran PTN, PTS, Beasiswa, dan Kedinasan.',
  },
];

export const consultationProcedures: ConsultationStep[] = [
  {
    step: '01',
    title: 'Pilih Guru BK & Jadwal',
    description:
      'Tentukan guru BK sesuai tingkat kelas atau topik konsultasi (pribadi, belajar, atau perencanaan perguruan tinggi), lalu periksa jam layanan yang tersedia.',
  },
  {
    step: '02',
    title: 'Ajukan Janji Temu via WhatsApp / Ruang BK',
    description:
      'Hubungi guru BK melalui tombol WhatsApp resmi atau datang langsung ke Ruang BK Terpadu pada jam istirahat maupun setelah jam pelajaran.',
  },
  {
    step: '03',
    title: 'Sesi Pendampingan Aman & Rahasia',
    description:
      'Ceritakan kebutuhan atau rencana Anda dengan nyaman. Seluruh percakapan konseling dijaga kerahasiaannya sesuai kode etik profesi BK.',
  },
  {
    step: '04',
    title: 'Rencana Tindak Lanjut',
    description:
      'Bersama guru BK, susun langkah konkret—baik strategi belajar, pilihan program studi, maupun jadwal sesi lanjutan jika diperlukan.',
  },
];

export const counselingPrinciples = [
  {
    title: 'Asas Kerahasiaan',
    description:
      'Data pribadi, topik curahan hati, dan catatan sesi konseling siswa tidak pernah dipublikasikan di website maupun kepada pihak yang tidak berwenang.',
  },
  {
    title: 'Asas Kesukarelaan',
    description:
      'Siswa datang berkonsultasi atas kesadaran dan kenyamanan sendiri tanpa paksaan untuk mencari solusi bersama.',
  },
  {
    title: 'Asas Keterbukaan',
    description:
      'Membangun dialog dua arah yang jujur, hangat, dan bebas penghakiman antara siswa dan guru BK.',
  },
  {
    title: 'Asas Kemandirian',
    description:
      'Layanan BK bertujuan memberdayakan siswa agar mampu mengambil keputusan bijak dan bertanggung jawab atas masa depannya.',
  },
];
