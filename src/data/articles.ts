/**
 * DATA STATIS ARTIKEL, TIPS MOTIVASI & INFORMASI TERBARU
 * ======================================================
 * Mencakup 7 topik artikel pengembangan diri, kutipan motivasi,
 * serta pengumuman dan jadwal kegiatan BK terbaru.
 */

export type ArticleTopic =
  | 'Motivasi Belajar'
  | 'Pengembangan Karakter'
  | 'Manajemen Waktu'
  | 'Kesehatan Psikologis'
  | 'Mengatasi Stres Akademik'
  | 'Perencanaan Karier'
  | 'Persiapan Perguruan Tinggi';

export interface MotivationalQuote {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export interface Article {
  id: string;
  topic: ArticleTopic;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  readTime: string;
  body: string[];
  keyTakeaways: string[];
  accentTheme: string;
}

export interface LatestAnnouncement {
  id: string;
  type: 'Pengumuman' | 'Jadwal BK' | 'Artikel' | 'Info Sekolah';
  title: string;
  dateLabel: string;
  summary: string;
  targetPage: 'konsultasi' | 'informasi' | 'galeri' | 'layanan';
}

export const articleTopics: ArticleTopic[] = [
  'Motivasi Belajar',
  'Pengembangan Karakter',
  'Manajemen Waktu',
  'Kesehatan Psikologis',
  'Mengatasi Stres Akademik',
  'Perencanaan Karier',
  'Persiapan Perguruan Tinggi',
];

export const motivationalQuotes: MotivationalQuote[] = [
  {
    id: 'q-1',
    quote:
      'Kenali potensi diri, kembangkan kemampuan setiap hari, dan wujudkan impianmu dengan langkah yang konsisten.',
    author: 'Tim Bimbingan & Konseling SAHABAT BK',
    context: 'Pendampingan Pengembangan Diri SMAN 1 Tangsel',
  },
  {
    id: 'q-2',
    quote:
      'Setiap siswa memiliki garis waktu bertumbuh yang berbeda; tugasmu bukan meniru orang lain, melainkan melampaui versi dirimu kemarin.',
    author: 'SAHABAT BK — Ruang Konseling Terpadu',
    context: 'Refleksi Kesehatan Psikologis Remaja',
  },
  {
    id: 'q-3',
    quote:
      'Cita-cita besar dimulai dari keberanian mengenali minat hari ini dan disiplin menyiapkan diri sejak bangku SMA.',
    author: 'Layanan Karier SMAN 1 Kota Tangerang Selatan',
    context: 'Persiapan Studi Lanjut PTN/PTS',
  },
];

export const latestAnnouncements: LatestAnnouncement[] = [
  {
    id: 'ann-1',
    type: 'Jadwal BK',
    title: 'Jadwal Konseling Kelompok & Rasionalisasi SNBP Kelas XII',
    dateLabel: 'Minggu Ini · Senin – Kamis',
    summary:
      'Sesi pendampingan kelompok kecil untuk pemetaan pilihan program studi SNBP berlangsung di Ruang BK pada jam istirahat kedua dan sepulang sekolah.',
    targetPage: 'konsultasi',
  },
  {
    id: 'ann-2',
    type: 'Artikel',
    title: 'Mengelola Stres Akademik Menjelang Asesmen Semester',
    dateLabel: 'Artikel Pengembangan Diri',
    summary:
      'Panduan praktis menjaga ritme tidur, teknik pernapasan 4-4-4, dan menyusun target belajar yang realistis tanpa kelelahan mental.',
    targetPage: 'galeri',
  },
  {
    id: 'ann-3',
    type: 'Info Sekolah',
    title: 'Pusat Informasi Seleksi PTN, Kedinasan & Beasiswa 2026',
    dateLabel: 'Diperbarui Berkala',
    summary:
      'Rangkuman tautan resmi SNPMB, DIKDIN BKN, dan KIP-Kuliah kini dapat diakses langsung melalui halaman Informasi Karier.',
    targetPage: 'informasi',
  },
  {
    id: 'ann-4',
    type: 'Pengumuman',
    title: 'Asesmen Gaya Belajar & Minat Bakat Siswa Kelas X',
    dateLabel: 'Agenda Semester Berjalan',
    summary:
      'Siswa kelas X dapat menjadwalkan diskusi hasil pemetaan gaya belajar bersama Ibu Intan Permatasari, S.Pd., M.Psi.',
    targetPage: 'layanan',
  },
];

export const articles: Article[] = [
  {
    id: 'art-1',
    topic: 'Motivasi Belajar',
    title: 'Menumbuhkan Motivasi Intrinsik Saat Semangat Belajar Menurun',
    excerpt:
      'Mengapa rasa bosan saat belajar itu wajar dan bagaimana membangun kembali konsistensi melalui target mikro.',
    author: 'Dra. Vidya Kusumawardhani, M.Pd.',
    publishedAt: '12 November 2026',
    readTime: '4 menit baca',
    accentTheme: '#064E3B',
    body: [
      'Menurunnya semangat belajar di tengah semester merupakan pengalaman yang sangat wajar dialami oleh siswa SMA. Beban tugas yang menumpuk, kelelahan fisik, atau kebingungan menentukan tujuan sering membuat kita merasa kehilangan arah.',
      'Kunci utama menjaga konsistensi bukanlah menunggu rasa termotivasi muncul, melainkan membangun sistem kebiasaan kecil yang ringan dimulai. Alih-alih menargetkan belajar tiga jam sekaligus, mulailah dengan komitmen 20 menit fokus penuh pada satu materi spesifik.',
      'Hubungkan materi pelajaran hari ini dengan rasa ingin tahu pribadi atau cita-cita jangka panjang Anda. Jika Anda merasa kesulitan memetakan tujuan belajar, ruang SAHABAT BK selalu terbuka untuk diskusi santai bersama guru BK.',
    ],
    keyTakeaways: [
      'Mulai dari blok belajar singkat 20–25 menit agar hambatan memulai berkurang.',
      'Rayakan kemajuan kecil setiap hari sebagai penguat motivasi internal.',
      'Diskusikan hambatan belajar lebih awal sebelum tugas menumpuk.',
    ],
  },
  {
    id: 'art-2',
    topic: 'Pengembangan Karakter',
    title: 'Membangun Integritas & Kepercayaan Diri di Lingkungan Sekolah',
    excerpt:
      'Karakter tangguh tidak lahir secara instan, melainkan dibentuk melalui pilihan jujur dan empati dalam keseharian.',
    author: 'Serdo Pratama, S.Pd., Kons.',
    publishedAt: '5 November 2026',
    readTime: '5 menit baca',
    accentTheme: '#142D4E',
    body: [
      'Prestasi akademik akan jauh lebih bermakna apabila ditopang oleh karakter yang kokoh. Di lingkungan SMAN 1 Kota Tangerang Selatan, pembentukan karakter mencakup kejujuran akademik, tanggung jawab dalam kelompok, serta sikap saling menghormati.',
      'Kepercayaan diri yang sehat lahir ketika siswa mengenal kelebihan sekaligus bersedia memperbaiki kekurangannya. Tidak perlu menjadi sempurna untuk berani tampil, berpendapat di kelas, atau mengikuti kompetisi.',
      'Berlatihlah berkomunikasi secara asertif—menyampaikan gagasan atau penolakan dengan sopan tanpa merendahkan orang lain.',
    ],
    keyTakeaways: [
      'Integritas dimulai dari kebiasaan jujur dalam mengerjakan tugas dan ujian.',
      'Latih komunikasi asertif dalam diskusi kelas dan kegiatan organisasi.',
      'Lingkungan pertemanan yang suportif memperkuat pertumbuhan karakter positif.',
    ],
  },
  {
    id: 'art-3',
    topic: 'Manajemen Waktu',
    title: 'Metode Matriks Prioritas untuk Menyeimbangkan Sekolah & Ekstrakurikuler',
    excerpt:
      'Cara membagi waktu secara adil antara tugas pelajaran, organisasi, persiapan kuliah, dan waktu istirahat.',
    author: 'Intan Permatasari, S.Pd., M.Psi.',
    publishedAt: '28 Oktober 2026',
    readTime: '4 menit baca',
    accentTheme: '#075E4B',
    body: [
      'Banyak siswa aktif di SMAN 1 Kota Tangerang Selatan mengikuti OSIS, MPK, atau ekstrakurikuler sambil tetap menjaga performa akademik. Tantangannya terletak pada pengelolaan energi dan prioritas, bukan sekadar menambah jam belajar.',
      'Gunakan pembagian sederhana: kerjakan terlebih dahulu tugas yang mendesak dan penting, jadwalkan waktu khusus untuk proyek jangka panjang agar tidak menumpuk di akhir pekan, serta sisakan waktu istirahat tanpa gawai.',
      'Tidur cukup 7–8 jam per malam adalah investasi memori yang jauh lebih efektif dibanding begadang menjelang ulangan.',
    ],
    keyTakeaways: [
      'Buat daftar prioritas mingguan setiap Minggu sore untuk memetakan tenggat tugas.',
      'Hindari multitasking saat belajar; fokus pada satu mata pelajaran per sesi.',
      'Jadwalkan waktu istirahat dan hobi agar tidak mengalami burnout.',
    ],
  },
  {
    id: 'art-4',
    topic: 'Kesehatan Psikologis',
    title: 'Mengenali Batas Emosi & Pentingnya Ruang Aman untuk Bercerita',
    excerpt:
      'Kesehatan mental sama pentingnya dengan kesehatan fisik. Kenali sinyal awal kelelahan emosional.',
    author: 'Intan Permatasari, S.Pd., M.Psi.',
    publishedAt: '19 Oktober 2026',
    readTime: '5 menit baca',
    accentTheme: '#0F766E',
    body: [
      'Masa SMA adalah periode transisi penting yang penuh warna—dari kegembiraan meraih prestasi hingga tekanan ekspektasi sosial. Merasa cemas, sedih, atau lelah bukanlah tanda kelemahan, melainkan sinyal alami tubuh agar kita berhenti sejenak dan merawat diri.',
      'Jika kelelahan emosional mulai mengganggu tidur, nafsu makan, atau konsentrasi di kelas selama lebih dari dua minggu, jangan memendamnya sendirian.',
      'Anda dapat berbicara dengan orang tua, sahabat tepercaya, atau menjadwalkan sesi konseling individu bersama tim SAHABAT BK yang menjamin kerahasiaan penuh.',
    ],
    keyTakeaways: [
      'Validasi perasaan diri tanpa menyalahkan keadaan secara berlebihan.',
      'Jaga rutinitas fisik: olahraga ringan, hidrasi, dan batasi paparan media sosial.',
      'Meminta bantuan konselor adalah langkah berani dan bijaksana.',
    ],
  },
  {
    id: 'art-5',
    topic: 'Mengatasi Stres Akademik',
    title: 'Teknik Menurunkan Kecemasan Menjelang Ujian & Tryout UTBK',
    excerpt:
      'Langkah praktis menenangkan sistem saraf sebelum menghadapi ujian penting agar pikiran tetap jernih.',
    author: 'Dra. Vidya Kusumawardhani, M.Pd.',
    publishedAt: '10 Oktober 2026',
    readTime: '4 menit baca',
    accentTheme: '#B45309',
    body: [
      'Kecemasan menjelang ulangan atau tryout UTBK sering membuat materi yang sebenarnya sudah dipelajari terasa mendadak hilang dari ingatan. Kondisi ini terjadi karena tubuh mengaktifkan respons tegang berlebih.',
      'Untuk mengatasinya, gunakan teknik pernapasan kotak (tarik napas 4 detik, tahan 4 detik, embuskan 4 detik, jeda 4 detik) sebelum membuka lembar soal. Selain itu, hindari membandingkan progres skor tryout Anda dengan teman secara berlebihan.',
      'Evaluasilah kesalahan soal secara objektif untuk melihat topik mana yang perlu diperkuat minggu berikutnya.',
    ],
    keyTakeaways: [
      'Latih pernapasan teratur 2 menit sebelum ujian dimulai.',
      'Fokus pada perbandingan progres diri sendiri dari minggu ke minggu.',
      'Siapkan perlengkapan dan review ringan H-1, hindari belajar sistem kebut semalam.',
    ],
  },
  {
    id: 'art-6',
    topic: 'Perencanaan Karier',
    title: 'Memetakan Minat, Bakat, dan Peluang Profesi Masa Depan Sejak Kelas XI',
    excerpt:
      'Memilih jurusan kuliah bukan sekadar mengikuti tren, melainkan menemukan irisan antara minat dan kompetensi.',
    author: 'Serdo Pratama, S.Pd., Kons.',
    publishedAt: '2 Oktober 2026',
    readTime: '5 menit baca',
    accentTheme: '#142D4E',
    body: [
      'Sering kali siswa baru memikirkan jurusan kuliah saat pendaftaran kelas XII sudah di depan mata. Padahal, eksplorasi karier sejak kelas X dan XI memberi ruang lebih luas untuk mencoba mata pelajaran pendukung, lomba, maupun organisasi yang relevan.',
      'Gunakan tiga pertanyaan panduan: aktivitas apa yang membuat Anda betah mempelajarinya, keterampilan apa yang paling cepat Anda kuasai, dan masalah nyata apa yang ingin Anda bantu pecahkan di masyarakat?',
      'Tim SAHABAT BK siap mendampingi proses eksplorasi jurusan dan memberikan gambaran dunia kerja terkini.',
    ],
    keyTakeaways: [
      'Kenali perbedaan antara hobi sesaat dengan minat belajar jangka panjang.',
      'Pelajari kurikulum program studi incaran, bukan hanya nama jurusannya.',
      'Berdiskusilah dengan orang tua, guru BK, dan alumni di bidang terkait.',
    ],
  },
  {
    id: 'art-7',
    topic: 'Persiapan Perguruan Tinggi',
    title: 'Strategi Cerdas Menyusun Pilihan Prodi SNBP, SNBT & Jalur Cadangan',
    excerpt:
      'Panduan menyusun rencana A, B, dan C agar peluang diterima di perguruan tinggi impian tetap optimal.',
    author: 'Dra. Vidya Kusumawardhani, M.Pd.',
    publishedAt: '25 September 2026',
    readTime: '6 menit baca',
    accentTheme: '#064E3B',
    body: [
      'Pendaftaran perguruan tinggi membutuhkan strategi yang matang dan realistis. Pada jalur SNBP, konsistensi nilai rapor dari semester 1 hingga 5 serta kesesuaian mata pelajaran pendukung menjadi faktor krusial.',
      'Sementara pada jalur UTBK-SNBT, latihan pemecahan soal berbasis penalaran dan simulasi manajemen waktu ujian memegang peranan terbesar. Pastikan Anda juga menyiapkan opsi Sekolah Kedinasan, Seleksi Mandiri, atau PTS unggulan dengan beasiswa sebagai rencana cadangan terukur.',
      'Manfaatkan jadwal konsultasi perguruan tinggi di SAHABAT BK untuk melakukan rasionalisasi pilihan secara personal.',
    ],
    keyTakeaways: [
      'Siapkan kombinasi pilihan jurusan yang rasional sesuai data keketatan resmi.',
      'Pantau jadwal pembukaan akun SNPMB, KIP-Kuliah, dan jalur masuk PTS.',
      'Libatkan orang tua sejak awal dalam menyepakati pilihan lokasi dan biaya studi.',
    ],
  },
];
