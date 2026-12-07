/**
 * DATA STATIS STATISTIK KELULUSAN PTN / PTS / KEDINASAN
 * =====================================================
 * Angka-angka berikut adalah data contoh yang terstruktur per tahun kelulusan.
 * Silakan ganti angka sesuai rekapitulasi resmi BK SMAN 1 Kota Tangerang Selatan.
 */

export interface GraduationYearStats {
  year: string;
  totalGraduates: number;
  acceptedHigherEdTotal: number;
  ptnPercentage: number;
  ptsPercentage: number;
  ptnCount: number;
  ptsCount: number;
  snbpCount: number;
  snbtCount: number;
  mandiriCount: number;
  kedinasanCount: number;
  notes: string;
}

export const graduationStatistics: GraduationYearStats[] = [
  {
    year: '2026',
    totalGraduates: 360,
    acceptedHigherEdTotal: 342,
    ptnPercentage: 72,
    ptsPercentage: 28,
    ptnCount: 246,
    ptsCount: 96,
    snbpCount: 84,
    snbtCount: 112,
    mandiriCount: 38,
    kedinasanCount: 12,
    notes: 'Proyeksi & rekapitulasi data contoh penerimaan angkatan 2026.',
  },
  {
    year: '2025',
    totalGraduates: 356,
    acceptedHigherEdTotal: 338,
    ptnPercentage: 69,
    ptsPercentage: 31,
    ptnCount: 233,
    ptsCount: 105,
    snbpCount: 79,
    snbtCount: 108,
    mandiriCount: 36,
    kedinasanCount: 10,
    notes: 'Rekapitulasi data contoh penerimaan angkatan 2025.',
  },
  {
    year: '2024',
    totalGraduates: 350,
    acceptedHigherEdTotal: 329,
    ptnPercentage: 66,
    ptsPercentage: 34,
    ptnCount: 217,
    ptsCount: 112,
    snbpCount: 72,
    snbtCount: 101,
    mandiriCount: 35,
    kedinasanCount: 9,
    notes: 'Rekapitulasi data contoh penerimaan angkatan 2024.',
  },
];

export const availableYears = graduationStatistics.map((item) => item.year);
