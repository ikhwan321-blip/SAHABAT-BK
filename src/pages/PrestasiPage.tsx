import React, { useMemo, useState } from 'react';
import { Award, Medal, Search, Trophy, Users } from 'lucide-react';
import {
  AchievementCategory,
  AchievementLevel,
  achievements,
  alumniSpotlights,
} from '../data/achievements';
import { availableYears } from '../data/statistics';
import { universityTargets } from '../data/universities';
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
  const [statsYear, setStatsYear] = useState<string>(availableYears[0]);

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
          Apresiasi capaian akademik maupun nonakademik siswa SMAN 1 Kota Tangerang Selatan dari tingkat kota hingga internasional, disertai sebaran alumni di perguruan tinggi tujuan.
        </p>
      </section>

      {/* Filter Bar */}
      <section className="glass-panel p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Cari nama siswa, kompetisi, atau bidang..."
              aria-label="Cari prestasi siswa"
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 bg-[#F8FAFC] text-sm text-[#142D4E] focus:bg-white focus:border-[#10B981] focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter tahun prestasi"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-[#142D4E]"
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
              className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-[#142D4E]"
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
              className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-[#142D4E]"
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
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-5 flex flex-col justify-between space-y-4"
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
                      <p className="text-xs text-slate-500">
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

                <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs text-slate-500">
                  <span>{item.field}</span>
                  <span className="font-semibold text-[#142D4E] tabular-nums">
                    {item.level} · {item.year}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center text-sm text-slate-500">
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
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Jumlah siswa diterima pada PTN, PTS unggulan, dan Sekolah Kedinasan (data contoh)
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
                    : 'bg-[#F8FAFC] text-slate-600 hover:bg-slate-100'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>
        </div>

        <UniversityBarChart universities={universityTargets} year={statsYear} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
          {universityTargets.map((uni) => (
            <div
              key={uni.id}
              className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-3 flex items-center justify-between gap-2"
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
                  <div className="text-[11px] text-slate-500 truncate">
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
                <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                  Angkatan {alu.graduationYear} · {alu.pathway}
                </span>
              </div>
              <blockquote className="font-serif italic text-sm text-slate-600 leading-relaxed">
                “{alu.quote}”
              </blockquote>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 pt-2 border-t border-slate-100">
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
