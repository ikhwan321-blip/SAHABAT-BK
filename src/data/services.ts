/**
 * DATA STATIS LAYANAN BIMBINGAN DAN KONSELING
 * ===========================================
 * Mencakup 7 kartu layanan cepat di Beranda serta 4 Bidang Layanan BK terstruktur.
 */

export type BidangId = 'pribadi' | 'sosial' | 'belajar' | 'karier';

export interface HomeServiceCard {
  id: string;
  title: string;
  shortDesc: string;
  targetBidang?: BidangId;
  targetPage: 'layanan' | 'konsultasi' | 'informasi';
  iconKey:
    | 'user'
    | 'users'
    | 'book'
    | 'briefcase'
    | 'message'
    | 'messages'
    | 'graduation';
  accentBg: string;
  accentColor: string;
}

export interface ServiceDomain {
  id: BidangId;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  objectives: string[];
  examples: string[];
  recommendedFor: string;
  illustrationType: 'pribadi' | 'sosial' | 'belajar' | 'karier';
}

export const homeServiceCards: HomeServiceCard[] = [
  {
    id: 'srv-pribadi',
    title: 'Bimbingan Pribadi',
    shortDesc: 'Pemahaman diri, regulasi emosi, dan karakter positif.',
    targetBidang: 'pribadi',
    targetPage: 'layanan',
    iconKey: 'user',
    accentBg: '#D1FAE5',
    accentColor: '#064E3B',
  },
  {
    id: 'srv-sosial',
    title: 'Bimbingan Sosial',
    shortDesc: 'Komunikasi sehat, empati, dan adaptasi pergaulan sekolah.',
    targetBidang: 'sosial',
    targetPage: 'layanan',
    iconKey: 'users',
    accentBg: '#E0F2FE',
    accentColor: '#142D4E',
  },
  {
    id: 'srv-belajar',
    title: 'Bimbingan Belajar',
    shortDesc: 'Strategi belajar efektif, manajemen waktu, dan fokus ujian.',
    targetBidang: 'belajar',
    targetPage: 'layanan',
    iconKey: 'book',
    accentBg: '#FEF3C7',
    accentColor: '#92400E',
  },
  {
    id: 'srv-karier',
    title: 'Bimbingan Karier',
    shortDesc: 'Eksplorasi minat, jurusan kuliah, dan rencana masa depan.',
    targetBidang: 'karier',
    targetPage: 'layanan',
    iconKey: 'briefcase',
    accentBg: '#DCFCE7',
    accentColor: '#075E4B',
  },
  {
    id: 'srv-individu',
    title: 'Konseling Individu',
    shortDesc: 'Pendampingan tatap muka bersifat rahasia bersama guru BK.',
    targetPage: 'konsultasi',
    iconKey: 'message',
    accentBg: '#E0F2FE',
    accentColor: '#0369A1',
  },
  {
    id: 'srv-kelompok',
    title: 'Konseling Kelompok',
    shortDesc: 'Diskusi terarah dalam kelompok kecil untuk saling menguatkan.',
    targetPage: 'konsultasi',
    iconKey: 'messages',
    accentBg: '#D1FAE5',
    accentColor: '#047857',
  },
  {
    id: 'srv-pt',
    title: 'Konsultasi Perguruan Tinggi',
    shortDesc: 'Rasionalisasi SNBP, SNBT, kedinasan, beasiswa, dan PTS.',
    targetPage: 'informasi',
    iconKey: 'graduation',
    accentBg: '#FEF3C7',
    accentColor: '#142D4E',
  },
];

export const fourServiceDomains: ServiceDomain[] = [
  {
    id: 'pribadi',
    number: '01',
    title: 'Bidang Bimbingan Pribadi',
    subtitle: 'Mengenal Diri, Kesehatan Mental & Penguatan Karakter',
    description:
      'Layanan yang membantu peserta didik memahami potensi diri, menerima keunikan pribadi, mengelola emosi secara sehat, serta menumbuhkan ketahanan mental dalam menghadapi dinamika masa remaja.',
    objectives: [
      'Mengidentifikasi kekuatan, nilai hidup, dan kepercayaan diri peserta didik secara realistis.',
      'Mengembangkan keterampilan mengelola stres, kecemasan, dan tekanan akademik sehari-hari.',
      'Menumbuhkan kemandirian moral, tanggung jawab pribadi, dan kebiasaan hidup seimbang.',
    ],
    examples: [
      'Konseling individu terkait pengelolaan emosi & rasa percaya diri',
      'Asesmen kepribadian & pemetaan potensi diri kelas X',
      'Pendampingan kesehatan psikologis dan regulasi stres belajar',
      'Penguatan karakter disiplin dan ketangguhan mental remaja',
    ],
    recommendedFor: 'Seluruh siswa kelas X, XI, dan XII yang ingin lebih mengenal diri atau membutuhkan ruang aman untuk berbagi.',
    illustrationType: 'pribadi',
  },
  {
    id: 'sosial',
    number: '02',
    title: 'Bidang Bimbingan Sosial',
    subtitle: 'Komunikasi Asertif, Empati & Harmoni Lingkungan Sekolah',
    description:
      'Layanan untuk membekali siswa dengan kecakapan berinteraksi secara sehat, membangun relasi pertemanan positif, menyelesaikan konflik secara konstruktif, serta menjaga budaya sekolah yang aman dan inklusif.',
    objectives: [
      'Melatih kemampuan komunikasi efektif, mendengarkan aktif, dan menyampaikan pendapat secara santun.',
      'Mencegah perilaku perundungan (bullying) serta membangun kepekaan sosial di lingkungan kelas.',
      'Membantu penyesuaian diri siswa baru maupun dinamika kerja sama dalam organisasi/ekstrakurikuler.',
    ],
    examples: [
      'Bimbingan kelompok bertema komunikasi asertif & empati sebaya',
      'Mediasi konflik antar-teman secara konstruktif dan netral',
      'Sosialisasi etika digital dan literasi media sosial yang sehat',
      'Pendampingan adaptasi sosial siswa kelas X di awal tahun ajaran',
    ],
    recommendedFor: 'Siswa yang ingin meningkatkan kepercayaan diri dalam pergaulan, organisasi, atau membutuhkan mediasi sosial.',
    illustrationType: 'sosial',
  },
  {
    id: 'belajar',
    number: '03',
    title: 'Bidang Bimbingan Belajar',
    subtitle: 'Strategi Efektif, Gaya Belajar & Kemandirian Akademik',
    description:
      'Pendampingan sistematis agar siswa menemukan metode belajar yang sesuai dengan profil kognitifnya, mampu menyusun jadwal belajar realistis, serta mengatasi hambatan konsentrasi maupun prokrastinasi.',
    objectives: [
      'Mengenali gaya belajar dominan (visual, auditori, kinestetik) dan teknik mencatat efektif.',
      'Menyusun manajemen waktu antara tugas sekolah, ekstrakurikuler, dan waktu istirahat.',
      'Mengatasi kesulitan belajar pada mata pelajaran tertentu melalui strategi bertahap.',
    ],
    examples: [
      'Klinik manajemen waktu dan teknik belajar aktif (Pomodoro & active recall)',
      'Pemetaan gaya belajar dan evaluasi kebiasaan belajar tiap semester',
      'Pendampingan persiapan mental menghadapi asesmen sumatif dan UTBK',
      'Konsultasi pemilihan mata pelajaran pilihan Fase F (Kurikulum Merdeka)',
    ],
    recommendedFor: 'Siswa yang ingin meningkatkan konsistensi belajar, mengatur prioritas tugas, atau mempersiapkan evaluasi akademik.',
    illustrationType: 'belajar',
  },
  {
    id: 'karier',
    number: '04',
    title: 'Bidang Bimbingan Karier',
    subtitle: 'Pemetaan Jurusan, Perguruan Tinggi & Wawasan Dunia Kerja',
    description:
      'Layanan terarah untuk membantu siswa merancang peta jalan studi lanjut dan karier masa depan melalui pemetaan minat-bakat, rasionalisasi seleksi masuk perguruan tinggi, serta informasi beasiswa dan dunia kerja.',
    objectives: [
      'Menyelaraskan minat, nilai akademik, dan peluang program studi di PTN, PTS, maupun Sekolah Kedinasan.',
      'Memahami mekanisme seleksi nasional (SNBP, SNBT), Jalur Mandiri, serta peluang beasiswa pendidikan.',
      'Memperluas wawasan mengenai tren profesi dan kompetensi abad ke-21.',
    ],
    examples: [
      'Klinik rasionalisasi nilai rapor untuk persiapan jalur SNBP',
      'Simulasi dan strategi pemilihan program studi UTBK-SNBT',
      'Informasi terpadu Sekolah Kedinasan, Beasiswa KIP-Kuliah & Beasiswa Mitra',
      'Campus Expo & talkshow alumni SMAN 1 Kota Tangerang Selatan',
    ],
    recommendedFor: 'Siswa kelas X–XI dalam menentukan peminatan serta kelas XII yang menyiapkan pendaftaran perguruan tinggi.',
    illustrationType: 'karier',
  },
];
