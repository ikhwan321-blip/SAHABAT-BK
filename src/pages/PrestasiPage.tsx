import React, { useMemo, useState } from 'react';
import { Award, GraduationCap, Medal, Search, Trophy, Users } from 'lucide-react';
import {
  AchievementCategory,
  AchievementLevel,
  achievements,
  alumniSpotlights,
} from '../data/achievements';
import { availableYears, defaultStatsYear } from '../data/statistics';
import { getUniversitiesForYear } from '../data/universities';
import {
  availableSnbpYears,
  snbpMetadata,
  snbpRecords,
  summarizeSnbpByUniversity,
} from '../data/snbp2023';
import { PortraitAvatar, UniversityEmblem } from '../components/Visuals';
import { UniversityBarChart } from '../components/StatisticsCharts';

export function PrestasiPage() {
  const [selectedYear, setSelectedYear] = useState<string>('Semua');
  const [selectedCategory, setSelectedCategory] = useState<
    AchievementCategory | 'Semua'
  >('Semua');
  const [selectedLevel, setSelectedLevel] = useState<
    AchievementLevel | 'Semua'
  >('Semua');
  const [searchText, setSearchText] = useState('');
  const [statsYear, setStatsYear] = useState<string>(defaultStatsYear);

  const [snbpQuery, setSnbpQuery] = useState('');
  const [selectedSnbpYear, setSelectedSnbpYear] = useState<string>('Semua');
  const [selectedSnbpUniv, setSelectedSnbpUniv] = useState<string>('Semua');

  const achievementYears = useMemo(
    () => Array.from(new Set(achievements.map((a) => a.year))).sort().reverse(),
    []
  );

  const filteredAchievements = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return achievements.filter((item) => {
      const matchYear = selectedYear === 'Semua' || item.year === selectedYear;
      const matchCat =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchLevel =
        selectedLevel === 'Semua' || item.level === selectedLevel;
      const matchQuery =
        !q ||
        item.studentName.toLowerCase().includes(q) ||
        item.competitionName.toLowerCase().includes(q) ||
        item.field.toLowerCase().includes(q) ||
        item.award.toLowerCase().includes(q);
      return matchYear && matchCat && matchLevel && matchQuery;
    });
  }, [selectedYear, selectedCategory, selectedLevel, searchText]);

  const snbpRecordsByYear = useMemo(() => {
    if (selectedSnbpYear === 'Semua') return snbpRecords;
    return snbpRecords.filter((row) => row.tahun === selectedSnbpYear);
  }, [selectedSnbpYear]);

  const snbpUniversitySummary = useMemo(
    () => summarizeSnbpByUniversity(snbpRecordsByYear),
    [snbpRecordsByYear]
  );

  const filteredSnbpRecords = useMemo(() => {
    const q = snbpQuery.trim().toLowerCase();
    return snbpRecordsByYear.filter((row) => {
      const matchUniv =
        selectedSnbpUniv === 'Semua' || row.universitas === selectedSnbpUniv;
      const matchQuery =
        !q ||
        row.nama.toLowerCase().includes(q) ||
        row.universitas.toLowerCase().includes(q) ||
        row.programStudi.toLowerCase().includes(q) ||
        row.tahun.toLowerCase().includes(q) ||
        String(row.no) === q;
      return matchUniv && matchQuery;
    });
  }, [snbpRecordsByYear, snbpQuery, selectedSnbpUniv]);

  const filteredUniversityCount = useMemo(
    () => new Set(filteredSnbpRecords.map((row) => row.universitas)).size,
    [filteredSnbpRecords]
  );

  const formatUniversityLabel = (name: string) =>
    name
      .split(' ')
      .map((word) => {
        if (word === 'UIN' || word === 'UPN') return word;
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      })
      .join(' ');

  const universitiesForStatsYear = useMemo(
    () => getUniversitiesForYear(statsYear),
    [statsYear]
  );

  const handleSnbpYearChange = (nextYear: string) => {
    setSelectedSnbpYear(nextYear);
    const nextRecords =
      nextYear === 'Semua'
        ? snbpRecords
        : snbpRecords.filter((row) => row.tahun === nextYear);
    if (
      selectedSnbpUniv !== 'Semua' &&
      !nextRecords.some((row) => row.universitas === selectedSnbpUniv)
    ) {
      setSelectedSnbpUniv('Semua');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="emerald-glass-panel p-6 sm:p-9 text-white">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#D9AD50] uppercase tracking-wider">
          <Trophy className="w-4 h-4" />
          <span>Rekam Jejak Keunggulan Siswa &amp; Alumni</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mt-2">
          Prestasi Siswa &amp; Sebaran Alumni
        </h1>
        <p className="text-sm sm:text-base text-emerald-50/90 mt-3 max-w-2xl leading-relaxed">
          Apresiasi capaian akademik maupun nonakademik siswa SMAN 1 Kota Tangerang Selatan dari tingkat kota hingga internasional, disertai data resmi siswa lolos SNBP dan sebaran perguruan tinggi tujuan.
        </p>
      </section>

      {/* PANEL DATA ALUMNI SNBP LINTAS TAHUN */}
      <section className="glass-panel p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-[#064E3B] uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" />
              <span>Data Alumni SNBP · SMAN 1 Kota Tangerang Selatan</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-[26px] font-bold text-[#142D4E]">
              {snbpMetadata.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {snbpMetadata.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="minimal-stat-card px-4 py-3 text-center">
              <div className="text-xl sm:text-2xl font-extrabold text-[#064E3B] tabular-nums">
                {filteredSnbpRecords.length}
              </div>
              <div className="text-[11px] font-semibold text-slate-600">
                Siswa Lolos
              </div>
            </div>
            <div className="minimal-stat-card px-4 py-3 text-center">
              <div className="text-xl sm:text-2xl font-extrabold text-[#142D4E] tabular-nums">
                {filteredUniversityCount}
              </div>
              <div className="text-[11px] font-semibold text-slate-600">
                PTN Tujuan
              </div>
            </div>
          </div>
        </div>

        {/* Tiga Kontrol Satu Baris: Pencarian (Kiri) · Tahun SNBP (Tengah) · Universitas (Kanan) */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={snbpQuery}
              onChange={(e) => setSnbpQuery(e.target.value)}
              placeholder="Cari nama siswa, universitas, atau program studi..."
              aria-label="Cari nama siswa, universitas, atau program studi"
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-white/75 bg-white/75 text-sm text-[#142D4E] placeholder:text-slate-500 focus:bg-white focus:border-[#10B981] focus:outline-none"
            />
          </div>

          <div className="w-full md:w-[162px] shrink-0">
            <select
              aria-label="Pilih Tahun SNBP"
              value={selectedSnbpYear}
              onChange={(e) => handleSnbpYearChange(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-white/75 bg-white/75 text-sm font-semibold text-[#142D4E] focus:bg-white focus:border-[#10B981] focus:outline-none"
            >
              <option value="Semua">Semua Tahun</option>
              {availableSnbpYears.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          <div className="w-full md:w-[248px] shrink-0">
            <select
              aria-label="Pilih Universitas"
              value={selectedSnbpUniv}
              onChange={(e) => setSelectedSnbpUniv(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-white/75 bg-white/75 text-sm font-semibold text-[#142D4E] focus:bg-white focus:border-[#10B981] focus:outline-none truncate"
            >
              <option value="Semua">
                Semua Universitas ({snbpRecordsByYear.length})
              </option>
              {snbpUniversitySummary.map((item) => (
                <option key={item.universitas} value={item.universitas}>
                  {formatUniversityLabel(item.universitas)} ({item.count})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tabel Terstruktur Desktop & Tablet */}
        {filteredSnbpRecords.length > 0 ? (
          <>
            <div className="hidden md:block overflow-x-auto rounded-2xl border border-white/70 bg-white/60 backdrop-blur-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#064E3B]/15 bg-[#064E3B]/6 text-xs font-bold uppercase tracking-wider text-[#064E3B]">
                    <th className="py-3.5 pl-4 pr-3 w-14">NO</th>
                    <th className="py-3.5 px-3">NAMA</th>
                    <th className="py-3.5 px-3">UNIVERSITAS</th>
                    <th className="py-3.5 px-3">PROGRAM STUDI</th>
                    <th className="py-3.5 pl-3 pr-4 w-24 text-right">TAHUN</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#064E3B]/10 text-sm">
                  {filteredSnbpRecords.map((row) => (
                    <tr
                      key={`${row.tahun}-${row.no}-${row.nama}`}
                      className="hover:bg-white/65 transition-colors"
                    >
                      <td className="py-3 pl-4 pr-3 font-bold text-[#064E3B] tabular-nums">
                        {row.no}
                      </td>
                      <td className="py-3 px-3 font-semibold text-[#142D4E]">
                        {row.nama}
                      </td>
                      <td className="py-3 px-3 font-medium text-slate-800">
                        {row.universitas}
                      </td>
                      <td className="py-3 px-3 text-slate-700">
                        {row.programStudi}
                      </td>
                      <td className="py-3 pl-3 pr-4 text-right font-semibold text-[#064E3B] tabular-nums">
                        {row.tahun}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Tampilan Mobile Card Responsif */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden">
              {filteredSnbpRecords.map((row) => (
                <div
                  key={`${row.tahun}-${row.no}-${row.nama}`}
                  className="minimal-stat-card p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#064E3B] font-bold tabular-nums">
                    <span>NO. {row.no}</span>
                    <span>SNBP {row.tahun}</span>
                  </div>
                  <div className="text-sm font-bold text-[#142D4E]">
                    {row.nama}
                  </div>
                  <div className="text-xs font-semibold text-[#064E3B]">
                    {row.universitas}
                  </div>
                  <div className="text-xs text-slate-700">
                    Program Studi: {row.programStudi}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="minimal-stat-card p-8 text-center space-y-2">
            <p className="text-sm font-bold text-[#142D4E]">
              Data tidak ditemukan untuk filter saat ini.
            </p>
            <button
              type="button"
              onClick={() => {
                setSnbpQuery('');
                setSelectedSnbpYear('Semua');
                setSelectedSnbpUniv('Semua');
              }}
              className="px-4 py-2 rounded-xl bg-[#064E3B] text-white text-xs font-semibold"
            >
              Reset Filter ({snbpRecords.length} Siswa)
            </button>
          </div>
        )}
      </section>

      {/* Filter Bar Prestasi Siswa */}
      <section className="glass-panel p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Cari nama siswa, kompetisi, atau bidang..."
              aria-label="Cari prestasi siswa"
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-white/70 bg-white/75 text-sm text-[#142D4E] focus:bg-white focus:border-[#10B981] focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter tahun prestasi"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full h-10 px-3 rounded-xl border border-white/70 bg-white/80 text-sm font-semibold text-[#142D4E]"
            >
              <option value="Semua">Semua Tahun</option>
              {achievementYears.map((yr) => (
                <option key={yr} value={yr}>
                  Tahun {yr}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter kategori prestasi"
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(
                  e.target.value as AchievementCategory | 'Semua'
                )
              }
              className="w-full h-10 px-3 rounded-xl border border-white/70 bg-white/80 text-sm font-semibold text-[#142D4E]"
            >
              <option value="Semua">Semua Kategori</option>
              <option value="Akademik">Akademik</option>
              <option value="Nonakademik">Nonakademik</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter tingkat kompetisi"
              value={selectedLevel}
              onChange={(e) =>
                setSelectedLevel(e.target.value as AchievementLevel | 'Semua')
              }
              className="w-full h-10 px-3 rounded-xl border border-white/70 bg-white/80 text-sm font-semibold text-[#142D4E]"
            >
              <option value="Semua">Semua Tingkat</option>
              <option value="Kota">Tingkat Kota</option>
              <option value="Provinsi">Tingkat Provinsi</option>
              <option value="Nasional">Tingkat Nasional</option>
              <option value="Internasional">Tingkat Internasional</option>
            </select>
          </div>
        </div>

        {/* Achievement Gallery Cards */}
        {filteredAchievements.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {filteredAchievements.map((item) => (
              <article
                key={item.id}
                className="minimal-stat-card p-5 flex flex-col justify-between space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <PortraitAvatar
                      palette={item.avatarStyle}
                      size={54}
                      label={`Foto ${item.studentName}`}
                    />
                    <div className="min-w-0">
                      <h2 className="text-base font-bold text-[#142D4E] truncate">
                        {item.studentName}
                      </h2>
                      <p className="text-xs text-slate-600">
                        {item.className} · {item.category}
                      </p>
                    </div>
                  </div>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                      item.rank === 1
                        ? 'bg-[#FEF3C7] text-[#B45309]'
                        : item.rank === 2
                        ? 'bg-slate-200 text-slate-700'
                        : 'bg-orange-100 text-[#9A3412]'
                    }`}
                  >
                    <Medal className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold text-[#064E3B]">
                    {item.award}
                  </div>
                  <h3 className="text-sm font-semibold text-[#142D4E] mt-1 leading-snug">
                    {item.competitionName}
                  </h3>
                </div>

                <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs text-slate-600">
                  <span>{item.field}</span>
                  <span className="font-semibold text-[#142D4E] tabular-nums">
                    {item.level} · {item.year}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center text-sm text-slate-600">
            Tidak ada data prestasi yang sesuai filter saat ini.
          </div>
        )}
      </section>

      {/* Statistik Perguruan Tinggi Tujuan */}
      <section className="portal-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#142D4E]">
              Statistik Perguruan Tinggi Tujuan
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Jumlah siswa diterima pada PTN, PTS unggulan, dan Sekolah Kedinasan
            </p>
          </div>
          <div className="flex items-center gap-2">
            {availableYears.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setStatsYear(yr)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors tabular-nums ${
                  statsYear === yr
                    ? 'bg-[#064E3B] text-white'
                    : 'bg-white/70 text-slate-700 hover:bg-white'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>
        </div>

        <UniversityBarChart
          universities={universitiesForStatsYear}
          year={statsYear}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
          {universitiesForStatsYear.map((uni) => (
            <div
              key={uni.id}
              className="minimal-stat-card p-3 flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <UniversityEmblem
                  shortName={uni.shortName}
                  name={uni.name}
                  logoUrl={uni.logoUrl}
                  brandColor={uni.brandColor}
                  accentColor={uni.accentColor}
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#142D4E] truncate">
                    {uni.shortName}
                  </div>
                  <div className="text-[11px] text-slate-600 truncate">
                    {uni.category}
                  </div>
                </div>
              </div>
              <span className="text-sm font-extrabold text-[#064E3B] tabular-nums">
                {uni.acceptedByYear[statsYear] ?? 0}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Informasi Alumni */}
      <section className="ivory-panel p-5 sm:p-7 space-y-5">
        <div className="flex items-center gap-2.5">
          <Users className="w-5 h-5 text-[#064E3B]" />
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#142D4E]">
            Jejak &amp; Inspirasi Alumni
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {alumniSpotlights.map((alu) => (
            <div
              key={alu.id}
              className="minimal-stat-card p-5 flex flex-col justify-between space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#142D4E]">
                    {alu.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#064E3B] mt-0.5">
                    {alu.major} — {alu.university}
                  </p>
                </div>
                <span className="text-xs font-bold text-slate-600 tabular-nums shrink-0">
                  Angkatan {alu.graduationYear} · {alu.pathway}
                </span>
              </div>
              <blockquote className="font-serif italic text-sm text-slate-700 leading-relaxed">
                “{alu.quote}”
              </blockquote>
              <div className="flex items-center gap-1.5 text-xs text-slate-600 pt-2 border-t border-slate-200/60">
                <Award className="w-3.5 h-3.5 text-[#F5B942]" />
                <span>Alumni SMAN 1 Kota Tangerang Selatan</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
