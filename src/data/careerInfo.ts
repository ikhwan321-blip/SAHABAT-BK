/**
 * DATA STATIS PUSAT INFORMASI KARIER & PERGURUAN TINGGI
 * =====================================================
 * Mencakup 8 kategori utama:
 * SNBP, SNBT, Seleksi Mandiri, Sekolah Kedinasan, Beasiswa,
 * Perguruan Tinggi Negeri, Perguruan Tinggi Swasta, dan Dunia Kerja.
 */

export type CareerCategory =
  | 'SNBP'
  | 'SNBT'
  | 'Seleksi Mandiri'
  | 'Sekolah Kedinasan'
  | 'Beasiswa'
  | 'Perguruan Tinggi Negeri'
  | 'Perguruan Tinggi Swasta'
  | 'Dunia Kerja';

export interface CareerInfoItem {
  id: string;
  category: CareerCategory;
  title: string;
  summary: string;
  details: string;
  highlights: string[];
  timeline: string;
  officialSourceName: string;
  officialUrl: string;
}

export const careerCategories: CareerCategory[] = [
  'SNBP',
  'SNBT',
  'Seleksi Mandiri',
  'Sekolah Kedinasan',
  'Beasiswa',
  'Perguruan Tinggi Negeri',
  'Perguruan Tinggi Swasta',
  'Dunia Kerja',
];

export const careerInfoItems: CareerInfoItem[] = [
  {
    id: 'car-snbp',
    category: 'SNBP',
    title: 'Seleksi Nasional Berdasarkan Prestasi (SNBP)',
    summary:
      'Jalur seleksi tanpa tes tulis berbasis nilai rapor semester 1–5 dan prestasi akademik maupun nonakademik.',
    details:
      'SNBP diperuntukkan bagi siswa kelas XII yang masuk dalam kuota sekolah eligible (Akreditasi A: 40% terbaik). Pemilihan program studi mempertimbangkan rekam jejak mata pelajaran pendukung serta indeks alumni.',
    highlights: [
      'Penilaian berbasis nilai rapor seluruh mata pelajaran & 2 mapel pendukung prodi',
      'Maksimal 3 sertifikat prestasi terbaik dapat dilampirkan sebagai nilai tambah',
      'Siswa yang lulus SNBP tidak diperkenankan mendaftar UTBK-SNBT dan Jalur Mandiri PTN',
    ],
    timeline: 'Januari – Maret setiap tahun',
    officialSourceName: 'Portal SNPMB Kemendikbudristek',
    officialUrl: 'https://snpmb.bppp.kemdikbud.go.id',
  },
  {
    id: 'car-snbt',
    category: 'SNBT',
    title: 'Seleksi Nasional Berdasarkan Tes (UTBK-SNBT)',
    summary:
      'Seleksi nasional berbasis Ujian Tulis Berbasis Komputer (UTBK) yang menguji penalaran dan literasi.',
    details:
      'UTBK-SNBT terbuka bagi seluruh lulusan SMA/sederajat tahun berjalan dan dua tahun sebelumnya. Materi ujian berfokus pada Tes Potensi Skolastik (TPS), Literasi Bahasa Indonesia & Inggris, serta Penalaran Matematika.',
    highlights: [
      'Dapat memilih hingga 4 program studi (kombinasi Sarjana dan Vokasi/Diploma)',
      'Penilaian murni berdasarkan skor UTBK dan portofolio (khusus bidang Seni/Olahraga)',
      'Konsultasikan target skor aman tiap PTN bersama Guru BK kelas XII',
    ],
    timeline: 'Pendaftaran Maret – April · Ujian Mei',
    officialSourceName: 'Portal UTBK-SNBT SNPMB',
    officialUrl: 'https://snpmb.bppp.kemdikbud.go.id',
  },
  {
    id: 'car-mandiri',
    category: 'Seleksi Mandiri',
    title: 'Jalur Seleksi Mandiri PTN (SIMAK UI, SMUP, UM UGM, SM ITB)',
    summary:
      'Seleksi penerimaan yang diselenggarakan secara independen oleh masing-masing Perguruan Tinggi Negeri.',
    details:
      'Setiap PTN memiliki skema jalur mandiri berbeda—ada yang menggunakan skor UTBK, ujian tulis mandiri kampus, prestasi unggul, hingga kelas internasional.',
    highlights: [
      'SIMAK UI & PPKB UI (Universitas Indonesia)',
      'Seleksi Mandiri ITB & Ujian Mandiri UGM (UM-UGM CBT)',
      'SMUP UNPAD, SM-IPB, dan PENMABA UNJ berbasis skor UTBK maupun ujian daring',
    ],
    timeline: 'Mei – Juli (mengikuti kalender masing-masing PTN)',
    officialSourceName: 'Direktorat Penerimaan PTN Indonesia',
    officialUrl: 'https://pddikti.kemdikbud.go.id',
  },
  {
    id: 'car-kedinasan',
    category: 'Sekolah Kedinasan',
    title: 'Pendaftaran Terpadu Sekolah Kedinasan (DIKDIN BKN)',
    summary:
      'Perguruan tinggi di bawah naungan kementerian/lembaga pemerintah dengan sistem ikatan dinas dan bebas biaya pendidikan.',
    details:
      'Meliputi PKN STAN (Kemenkeu), Polstat STIS (BPS), IPDN (Kemendagri), STMKG (BMKG), POLTEKIM & POLTEKIP, serta STIN. Seleksi umumnya melalui tes SKD (TWK, TIU, TKP), tes kesehatan, dan kesamaptaan.',
    highlights: [
      'Setiap pendaftar hanya diperbolehkan memilih 1 sekolah kedinasan per periode',
      'Syarat nilai rapor/ijazah dan persyaratan fisik berbeda pada tiap instansi',
      'Wajib memiliki akun SSCASN Sekolah Kedinasan saat masa pendaftaran dibuka',
    ],
    timeline: 'April – Juni setiap tahun',
    officialSourceName: 'Portal DIKDIN BKN Resmi',
    officialUrl: 'https://dikdin.bkn.go.id',
  },
  {
    id: 'car-beasiswa',
    category: 'Beasiswa',
    title: 'Beasiswa Pendidikan Tinggi (KIP-Kuliah, BIM & Mitra Swasta)',
    summary:
      'Program bantuan biaya pendidikan dan biaya hidup bagi siswa berprestasi maupun yang membutuhkan dukungan finansial.',
    details:
      'Siswa SMAN 1 Kota Tangerang Selatan dapat mengakses berbagai program beasiswa sejak kelas XII, baik dari pemerintah maupun yayasan dan universitas swasta mitra.',
    highlights: [
      'KIP-Kuliah Merdeka untuk jalur SNBP, SNBT, dan Mandiri PTN/PTS terakreditasi',
      'Beasiswa Indonesia Maju (BIM) bagi peraih prestasi olimpiade tingkat nasional/internasional',
      'Beasiswa penuh/parsial PTS unggulan (Telkom University, BINUS, UMN, Universitas Pertamina)',
    ],
    timeline: 'Sepanjang tahun (KIP-Kuliah mulai Februari)',
    officialSourceName: 'Portal KIP-Kuliah Kemendikbudristek',
    officialUrl: 'https://kip-kuliah.kemdikbud.go.id',
  },
  {
    id: 'car-ptn',
    category: 'Perguruan Tinggi Negeri',
    title: 'Direktori Perguruan Tinggi Negeri (PTN) & Vokasi Nasional',
    summary:
      'Panduan mengenali daya tampung, keketatan jurusan, dan akreditasi PTN akademik maupun politeknik negeri.',
    details:
      'Pemilihan PTN yang bijak mempertimbangkan keseimbangan antara minat jurusan, daya tampung prodi, rekam jejak alumni sekolah, serta kesiapan lokasi studi.',
    highlights: [
      'Cek daya tampung & peminat tahun sebelumnya secara resmi di portal SNPMB',
      'Pertimbangkan program Sarjana Terapan (D4) dan Vokasi (D3) di Politeknik Negeri',
      'Manfaatkan layanan konsultasi rasionalisasi jurusan di Ruang BK',
    ],
    timeline: 'Persiapan intensif mulai Kelas XI Semester 2',
    officialSourceName: 'Pangkalan Data Pendidikan Tinggi (PDDikti)',
    officialUrl: 'https://pddikti.kemdikbud.go.id',
  },
  {
    id: 'car-pts',
    category: 'Perguruan Tinggi Swasta',
    title: 'Perguruan Tinggi Swasta (PTS) Unggulan & Jalur Rapor',
    summary:
      'Alternatif berkualitas tinggi dengan kurikulum adaptif industri, fasilitas modern, dan banyak skema beasiswa prestasi.',
    details:
      'Banyak PTS terakreditasi Unggul di Jabodetabek dan Bandung membuka jalur masuk bebas tes melalui nilai rapor sejak semester ganjil kelas XII.',
    highlights: [
      'Jalur Undangan / Jalur Rapor dibuka lebih awal (Oktober – Desember)',
      'Potongan uang pangkal hingga beasiswa penuh 100% bagi nilai rapor & prestasi tinggi',
      'Pastikan akreditasi institusi & program studi tercatat resmi di BAN-PT',
    ],
    timeline: 'Gelombang awal dibuka Oktober – Maret',
    officialSourceName: 'Direktori Akreditasi BAN-PT',
    officialUrl: 'https://www.banpt.or.id',
  },
  {
    id: 'car-kerj',
    category: 'Dunia Kerja',
    title: 'Kesiapan Dunia Kerja, Sertifikasi & Portofolio Karier Awal',
    summary:
      'Informasi pengembangan kompetensi praktis, sertifikasi keahlian, magang awal, dan peluang karier bagi lulusan SMA.',
    details:
      'Bagi siswa yang berencana bekerja sambil kuliah, mengambil kursus vokasi terapan, atau merintis usaha mandiri, persiapan portofolio keterampilan dan literasi karier sangat penting dilakukan sejak bangku SMA.',
    highlights: [
      'Pengembangan keterampilan digital, komunikasi profesional, dan penyusunan CV awal',
      'Informasi pelatihan kerja bersertifikat melalui platform pemerintah (SiapKerja)',
      'Eksplorasi jalur kuliah kelas karyawan dan program sertifikasi industri',
    ],
    timeline: 'Tersedia sepanjang tahun',
    officialSourceName: 'Portal SIAPkerja Kemnaker RI',
    officialUrl: 'https://siapkerja.kemnaker.go.id',
  },
];
