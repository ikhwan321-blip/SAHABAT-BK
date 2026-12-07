/**
 * DATA STATIS STATISTIK KELULUSAN PTN / PTS / KEDINASAN
 * =====================================================
 * Tahun 2023 dihitung langsung dari data resmi SNBP 2023 (snbpRecords).
 * Tahun 2024–2026 menggunakan rekapitulasi multi-jalur yang tersedia.
 */

import { snbpRecords, summarizeSnbpByUniversity } from './snbp2023';

export interface GraduationYearStats {
  year: string;
  totalGraduates?: number;
  acceptedHigherEdTotal: number;
  recordedUniversitiesCount?: number;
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

const snbp2023List = snbpRecords.filter((row) => row.tahun === '2023');
const snbp2023UnivSummary = summarizeSnbpByUniversity(snbp2023List);
const snbp2023Count = snbp2023List.length;

export const graduationStatistics: GraduationYearStats[] = [
  {
    year: '2023',
    acceptedHigherEdTotal: snbp2023Count,
    recordedUniversitiesCount: snbp2023UnivSummary.length,
    ptnPercentage: snbp2023Count > 0 ? 100 : 0,
    ptsPercentage: 0,
    ptnCount: snbp2023Count,
    ptsCount: 0,
    snbpCount: snbp2023Count,
    snbtCount: 0,
    mandiriCount: 0,
    kedinasanCount: 0,
    notes: `Data resmi jalur SNBP 2023 (${snbp2023Count} siswa di ${snbp2023UnivSummary.length} PTN). Jalur lainnya belum tercatat di database.`,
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
];

export const availableYears = graduationStatistics.map((item) => item.year);
export const defaultStatsYear = '2026';
