/**
 * DATA RESMI ALUMNI LOLOS SNBP LINTAS TAHUN
 * =========================================
 * Sumber awal: DATA_ALUMNI_2023 (DAFTAR NAMA SISWA LOLOS SNBP 2023)
 * Untuk menambah data tahun berikutnya (misal 2024, 2025, 2026), cukup tambahkan
 * baris baru ke array `snbpRecords` di bawah dengan field `tahun` yang sesuai.
 * Pilihan tahun pada dropdown website akan otomatis menyesuaikan data yang tersedia.
 */

export interface SnbpAlumniRecord {
  tahun: string;
  no: number;
  nama: string;
  universitas: string;
  programStudi: string;
}

export const snbpMetadata = {
  title: 'DAFTAR NAMA SISWA LOLOS SNBP',
  subtitle:
    'Rekapitulasi data resmi peserta didik SMAN 1 Kota Tangerang Selatan yang lolos Seleksi Nasional Berdasarkan Prestasi (SNBP).',
};

export const snbpRecords: SnbpAlumniRecord[] = [
  { tahun: '2023', no: 1, nama: 'SAFINA KHAIRUNNISA', universitas: 'UNIVERSITAS INDONESIA', programStudi: 'ARKEOLOGI' },
  { tahun: '2023', no: 2, nama: 'MUHAMMAD FAJRIYAN MAULIDI', universitas: 'UNIVERSITAS INDONESIA', programStudi: 'SASTRA JAWA' },
  { tahun: '2023', no: 3, nama: 'KAYLA ZAHWA SANIPAN', universitas: 'INSTITUT TEKNOLOGI BANDUNG', programStudi: 'SITH' },
  { tahun: '2023', no: 4, nama: 'MUHAMMAD ULIL ALBAB', universitas: 'INSTITUT TEKNOLOGI BANDUNG', programStudi: 'FTSL' },
  { tahun: '2023', no: 5, nama: 'KHANSA MUTHIA ABRAR', universitas: 'INSTITUT TEKNOLOGI BANDUNG', programStudi: 'FMIPA' },
  { tahun: '2023', no: 6, nama: 'MUHAMMAD HAICKEL KEMALSYAH', universitas: 'UNIVERSITAS BRAWIJAYA', programStudi: 'TEKNIK MESIN' },
  { tahun: '2023', no: 7, nama: 'ALSYAIRA REFANNY FARADILLA', universitas: 'UNIVERSITAS BRAWIJAYA', programStudi: 'BIOLOGI' },
  { tahun: '2023', no: 8, nama: 'ANNISA RISKI INDRIANI', universitas: 'UNIVERSITAS BRAWIJAYA', programStudi: 'ADMINISTRASI PUBLIK' },
  { tahun: '2023', no: 9, nama: 'ADELIA RACHMA KUSUMAWARDANI', universitas: 'INSTITUT PERTANIAN BOGOR', programStudi: 'EKONOMI SYARIAH' },
  { tahun: '2023', no: 10, nama: 'AHMANIA', universitas: 'INSTITUT PERTANIAN BOGOR', programStudi: 'EKONOMI PEMBANGUNAN' },
  { tahun: '2023', no: 11, nama: 'CALVIN JONATHAN SIANTURI', universitas: 'INSTITUT PERTANIAN BOGOR', programStudi: 'BIOLOGI' },
  { tahun: '2023', no: 12, nama: 'ADINDA HANIFAH', universitas: 'INSTITUT PERTANIAN BOGOR', programStudi: 'TEKNOLOGI INDUSTRI PERTANIAN' },
  { tahun: '2023', no: 13, nama: 'FADYA NURHANIFA', universitas: 'INSTITUT PERTANIAN BOGOR', programStudi: 'BISNIS' },
  { tahun: '2023', no: 14, nama: 'UMAIMATUL WAFA', universitas: 'INSTITUT PERTANIAN BOGOR', programStudi: 'MANAJEMEN' },
  { tahun: '2023', no: 15, nama: 'CALYSTA DHINDA OKTARASYA', universitas: 'INSTITUT PERTANIAN BOGOR', programStudi: 'SILVIKULTUR' },
  { tahun: '2023', no: 16, nama: 'ALIFAH AZ ZAHRA', universitas: 'UNIVERSITAS PADJAJARAN', programStudi: 'ILMU KEPERAWATAN' },
  { tahun: '2023', no: 17, nama: 'ADITYA MAHENDRA', universitas: 'UIN JAKARTA', programStudi: 'PENDIDIKAN MATEMATIKA' },
  { tahun: '2023', no: 18, nama: 'NABILLAH KHOIRUNNISA', universitas: 'UIN JAKARTA', programStudi: 'TEKNIK PERTAMBANGAN' },
  { tahun: '2023', no: 19, nama: 'NUR ZALFA NISRINA', universitas: 'UIN JAKARTA', programStudi: 'ILMU PERPUSTAKAAN' },
  { tahun: '2023', no: 20, nama: 'SILMI KAFFAH', universitas: 'UIN JAKARTA', programStudi: 'JURNALISTIK' },
  { tahun: '2023', no: 21, nama: 'ESTER CHINDY CLAUDY', universitas: 'INSTITUT TEKNOLOGI KALIMANTAN', programStudi: 'BISNIS DIGITAL' },
  { tahun: '2023', no: 22, nama: 'MUHAMMAD IKHSAN RAIS', universitas: 'UPN VETERAN JAKARTA', programStudi: 'TEKNIK PERKAPALAN' },
  { tahun: '2023', no: 23, nama: 'NINDYA PUSPITANINGRUM', universitas: 'UPN VETERAN JAKARTA', programStudi: 'TEKNIK MESIN' },
  { tahun: '2023', no: 24, nama: 'SILVIA NURAENI', universitas: 'UPN VETERAN JAKARTA', programStudi: 'ILMU POLITIK' },
];

/** Daftar tahun SNBP yang benar-benar memiliki data, diambil secara dinamis */
export const availableSnbpYears: string[] = Array.from(
  new Set(snbpRecords.map((row) => row.tahun))
).sort((a, b) => a.localeCompare(b));

export function summarizeSnbpByUniversity(
  records: SnbpAlumniRecord[]
): Array<{ universitas: string; count: number }> {
  return Array.from(
    records.reduce((acc, row) => {
      acc.set(row.universitas, (acc.get(row.universitas) ?? 0) + 1);
      return acc;
    }, new Map<string, number>())
  )
    .map(([universitas, count]) => ({ universitas, count }))
    .sort((a, b) => b.count - a.count || a.universitas.localeCompare(b.universitas));
}

/* Alias kompatibilitas untuk komponen lain yang mengimpor data SNBP */
export const snbp2023Records = snbpRecords;
export const snbp2023Metadata = {
  ...snbpMetadata,
  totalStudents: snbpRecords.length,
};
export const snbp2023UniversitySummary = summarizeSnbpByUniversity(snbpRecords);
