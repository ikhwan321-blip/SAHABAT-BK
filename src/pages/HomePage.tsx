import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  GraduationCap,
  Lightbulb,
  MapPin,
  Medal,
  MessageCircle,
  MessagesSquare,
  Search,
  Trophy,
  User,
  Users,
} from 'lucide-react';
import { PageId } from '../types/navigation';
import { schoolIdentity } from '../data/school';
import {
  availableYears,
  defaultStatsYear,
  graduationStatistics,
} from '../data/statistics';
import { achievements } from '../data/achievements';
import { getUniversitiesForYear } from '../data/universities';
import { counselors } from '../data/teachers';
import { BidangId, homeServiceCards } from '../data/services';
import {
  articles,
  latestAnnouncements,
  motivationalQuotes,
} from '../data/articles';
import { careerInfoItems } from '../data/careerInfo';
import { snbp2023Records } from '../data/snbp2023';
import {
  AksaraOrnamentDivider,
  GraduationBannerVisual,
  PortraitAvatar,
  TeamMemberPhoto,
  UniversityEmblem,
} from '../components/Visuals';
import { GraduationDonutDashboard } from '../components/StatisticsCharts';

interface HomePageProps {
  onNavigate: (
    page: PageId,
    options?: { bidang?: BidangId; articleId?: string }
  ) => void;
}

function getServiceIcon(iconKey: string) {
  switch (iconKey) {
    case 'user':
      return <User className="w-4 h-4" />;
    case 'users':
      return <Users className="w-4 h-4" />;
    case 'book':
      return <BookOpen className="w-4 h-4" />;
    case 'briefcase':
      return <Briefcase className="w-4 h-4" />;
    case 'message':
      return <MessageCircle className="w-4 h-4" />;
    case 'messages':
      return <MessagesSquare className="w-4 h-4" />;
    case 'graduation':
      return <GraduationCap className="w-4 h-4" />;
    default:
      return <BookOpen className="w-4 h-4" />;
  }
}

function getRankMedalColor(rank: 1 | 2 | 3) {
  if (rank === 1) return 'text-[#B45309] bg-[#FEF3C7]';
  if (rank === 2) return 'text-slate-700 bg-slate-200/80';
  return 'text-[#9A3412] bg-orange-100';
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedYear, setSelectedYear] = useState<string>(defaultStatsYear);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const currentStats = useMemo(
    () =>
      graduationStatistics.find((s) => s.year === selectedYear) ??
      graduationStatistics[0],
    [selectedYear]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{
      id: string;
      title: string;
      category: string;
      page: PageId;
      bidang?: BidangId;
      articleId?: string;
    }> = [];

    homeServiceCards.forEach((s) => {
      if (
        s.title.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q)
      ) {
        results.push({
          id: s.id,
          title: s.title,
          category: 'Layanan BK',
          page: s.targetPage,
          bidang: s.targetBidang,
        });
      }
    });

    careerInfoItems.forEach((c) => {
      if (
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q)
      ) {
        results.push({
          id: c.id,
          title: c.title,
          category: `Informasi · ${c.category}`,
          page: 'informasi',
        });
      }
    });

    articles.forEach((a) => {
      if (
        a.title.toLowerCase().includes(q) ||
        a.topic.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q)
      ) {
        results.push({
          id: a.id,
          title: a.title,
          category: `Artikel · ${a.topic}`,
          page: 'galeri',
          articleId: a.id,
        });
      }
    });

    achievements.forEach((ach) => {
      if (
        ach.studentName.toLowerCase().includes(q) ||
        ach.competitionName.toLowerCase().includes(q)
      ) {
        results.push({
          id: ach.id,
          title: `${ach.studentName} — ${ach.competitionName}`,
          category: `Prestasi ${ach.year}`,
          page: 'prestasi',
        });
      }
    });

    snbp2023Records.forEach((row) => {
      if (
        row.nama.toLowerCase().includes(q) ||
        row.universitas.toLowerCase().includes(q) ||
        row.programStudi.toLowerCase().includes(q)
      ) {
        results.push({
          id: `snbp-2023-${row.no}`,
          title: `${row.nama} — ${row.universitas}`,
          category: `Lolos SNBP 2023 · ${row.programStudi}`,
          page: 'prestasi',
        });
      }
    });

    return results.slice(0, 6);
  }, [searchQuery]);

  const currentQuote = motivationalQuotes[quoteIndex];
  const featuredUniversities = useMemo(
    () => getUniversitiesForYear(selectedYear).slice(0, 7),
    [selectedYear]
  );
  const maxUniCount = Math.max(
    ...featuredUniversities.map((u) => u.acceptedByYear[selectedYear] ?? 1),
    1
  );
  const featuredAchievements = achievements.slice(0, 3);

  return (
    <div className="space-y-7 sm:space-y-9">
      {/* A. HERO SECTION — Foto bersama 3 anggota tim sebagai background full-width */}
      <section
        aria-label="Sambutan Portal SAHABAT BK"
        className="relative rounded-3xl overflow-hidden border border-white/40 shadow-2xl min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] flex flex-col justify-end"
      >
        {/* Background foto bersama dengan posisi proporsional agar ketiga anggota terlihat utuh */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-no-repeat bg-[position:center_54%] sm:bg-[position:center_60%] lg:bg-[position:center_65%]"
          style={{
            backgroundImage: `url('${schoolIdentity.heroPhotoUrl}')`,
          }}
        />

        {/* Overlay transparan lembut di bagian bawah agar wajah & sosok tim di atas tetap cerah, sementara teks terbaca jelas */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6, 78, 59, 0.06) 0%, rgba(6, 78, 59, 0.14) 44%, rgba(6, 78, 59, 0.78) 76%, rgba(12, 35, 60, 0.92) 100%)',
          }}
        />

        {/* Konten Identitas SAHABAT BK & Pencarian Cepat di bagian bawah Hero */}
        <div className="relative z-10 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 text-white">
            <div className="flex items-stretch gap-3.5 sm:gap-4">
              <span
                className="w-1 sm:w-1.5 rounded-full bg-gradient-to-b from-[#D9AD50] to-[#10B981] shrink-0"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#D1FAE5] drop-shadow-sm">
                  SMAN 1 KOTA TANGERANG SELATAN
                </p>
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.08] mt-1 drop-shadow-md">
                  {schoolIdentity.portalName}
                </h1>
                <p className="text-sm sm:text-lg font-semibold text-[#D9AD50] mt-1.5 drop-shadow-sm">
                  {schoolIdentity.portalFullName}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-emerald-50/95 mt-3 max-w-2xl leading-relaxed">
              {schoolIdentity.heroText}
            </p>

            <p className="font-serif italic text-base sm:text-xl text-white/95 mt-2 leading-relaxed max-w-2xl drop-shadow-sm">
              “Mengenal Diri, Meraih Prestasi,
              <br className="hidden sm:inline" /> Menuju Masa Depan yang Gemilang.”
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('layanan')}
                className="px-5 py-2.5 sm:py-3 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs sm:text-sm font-bold shadow-md transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>Jelajahi Layanan BK</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('profil')}
                className="px-5 py-2.5 sm:py-3 rounded-xl bg-[#FAF9F4]/20 hover:bg-[#FAF9F4]/30 text-white border border-white/45 text-xs sm:text-sm font-semibold backdrop-blur-md transition-colors whitespace-nowrap shrink-0"
              >
                Kenali Tim BK
              </button>
            </div>
          </div>

          {/* Search Bar Glassmorphism di kanan bawah Hero */}
          <div className="lg:col-span-4 relative">
            <label
              htmlFor="portal-quick-search"
              className="block text-[11px] font-semibold text-[#D1FAE5] mb-1.5 drop-shadow-xs"
            >
              Pencarian Cepat Portal
            </label>
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#064E3B] absolute left-3.5 pointer-events-none" />
              <input
                id="portal-quick-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari SNBP 2023, konsultasi, artikel..."
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#FAF9F4]/85 backdrop-blur-md border border-white/70 text-sm text-[#142D4E] placeholder:text-slate-600 shadow-lg focus:bg-white focus:border-[#10B981] focus:outline-none"
              />
            </div>

            {searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-[#FAF9F4]/95 backdrop-blur-lg rounded-2xl border border-[#064E3B]/15 shadow-2xl z-30 overflow-hidden">
                {searchResults.length > 0 ? (
                  <ul className="divide-y divide-slate-200/70">
                    {searchResults.map((res) => (
                      <li key={res.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            onNavigate(res.page, {
                              bidang: res.bidang,
                              articleId: res.articleId,
                            });
                          }}
                          className="w-full px-4 py-3 text-left hover:bg-[#D1FAE5]/45 transition-colors flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#142D4E] truncate">
                              {res.title}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {res.category}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#064E3B] shrink-0" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-4 py-4 text-sm text-slate-500 text-center">
                    Tidak ada hasil untuk “{searchQuery}”.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* B. TIM SAHABAT BK — 3 Profil Anggota dengan Foto Asli & Nama Lengkap + Gelar */}
      <section className="glass-panel p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#142D4E]">
              TIM SAHABAT BK
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 mt-1">
              Kenali tim Sahabat BK yang siap mendampingi dan mendukung perkembangan peserta didik.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('profil')}
            className="px-4 py-2 rounded-xl bg-[#064E3B] text-white text-xs font-semibold hover:bg-[#075E4B] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Profil Lengkap BK</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {counselors.map((teacher) => (
            <article
              key={teacher.id}
              className="group minimal-stat-card p-4 sm:p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-4">
                <TeamMemberPhoto
                  photoUrl={teacher.photoUrl}
                  photoPosition={teacher.photoPosition}
                  fullNameWithDegree={teacher.fullNameWithDegree}
                  avatarPalette={teacher.avatarPalette}
                  variant="card"
                />

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#142D4E] leading-snug">
                    {teacher.fullNameWithDegree}
                  </h3>
                  <div className="text-xs font-semibold text-[#064E3B] mt-0.5">
                    {teacher.role}
                  </div>
                  <div className="text-[11px] text-slate-600 mt-1">
                    {teacher.assignedClasses}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {teacher.bio}
                </p>
              </div>

              <div className="pt-3 border-t border-[#064E3B]/10 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>{teacher.schedule}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#064E3B]" />
                    <span>{teacher.room}</span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('konsultasi')}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#D1FAE5]/80 hover:bg-[#064E3B] text-[#064E3B] hover:text-white text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Jadwalkan Konsultasi</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* C. STATISTIK PTN/PTS (Ringkas, Proporsional, Mobile-First) */}
      <section className="glass-panel p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#D1FAE5] text-[#064E3B] flex items-center justify-center shrink-0">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#142D4E]">
                Statistik Kelulusan PTN &amp; PTS
              </h2>
              <p className="text-xs text-slate-600">
                Data sebaran kelulusan siswa per jalur masuk
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="home-year-select"
              className="text-xs font-semibold text-slate-600"
            >
              Tahun:
            </label>
            <select
              id="home-year-select"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="h-9 px-3 rounded-xl border border-[#064E3B]/15 bg-white/85 text-xs sm:text-sm font-bold text-[#064E3B] focus:border-[#10B981] focus:outline-none"
            >
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  Angkatan {yr}
                </option>
              ))}
            </select>
          </div>
        </div>

        <GraduationDonutDashboard stats={currentStats} />

        <div className="mt-4 pt-3 border-t border-[#064E3B]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-700">
          <div className="min-w-0">
            {currentStats.totalGraduates !== undefined ? (
              <span>
                Total lulusan:{' '}
                <strong className="text-[#142D4E] tabular-nums">
                  {currentStats.totalGraduates} siswa
                </strong>{' '}
                · Diterima studi lanjut:{' '}
                <strong className="text-[#064E3B] tabular-nums">
                  {currentStats.acceptedHigherEdTotal} siswa
                </strong>
              </span>
            ) : (
              <span>
                Tercatat jalur SNBP {currentStats.year}:{' '}
                <strong className="text-[#064E3B] tabular-nums">
                  {currentStats.snbpCount} siswa
                </strong>
                {currentStats.recordedUniversitiesCount ? (
                  <>
                    {' '}
                    ·{' '}
                    <strong className="text-[#142D4E] tabular-nums">
                      {currentStats.recordedUniversitiesCount} PTN tujuan
                    </strong>
                  </>
                ) : null}{' '}
                <span className="text-slate-500">
                  (data jalur lainnya belum tersedia)
                </span>
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('prestasi')}
            className="self-end sm:self-auto shrink-0 font-semibold text-[#064E3B] hover:text-[#075E4B] hover:underline whitespace-nowrap"
          >
            Lihat Data Alumni SNBP →
          </button>
        </div>
      </section>

      {/* D. PRESTASI SISWA & E. TARGET UNIVERSITAS PTN/PTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* D. Prestasi Siswa — Translucent Ivory Glass Panel */}
        <section className="lg:col-span-5 ivory-panel p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
                  <Trophy className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[#142D4E]">
                    Prestasi Siswa
                  </h2>
                  <p className="text-xs text-slate-600">
                    Capaian akademik &amp; nonakademik
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('prestasi')}
                className="px-3 py-1.5 rounded-xl bg-[#064E3B] text-white text-xs font-semibold hover:bg-[#075E4B] transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <span>Semua</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-[#064E3B]/10">
              {featuredAchievements.map((item) => (
                <div
                  key={item.id}
                  className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <PortraitAvatar
                      palette={item.avatarStyle}
                      size={52}
                      label={`Foto ${item.studentName}`}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h3 className="text-sm font-bold text-[#142D4E]">
                          {item.studentName}
                        </h3>
                        <span className="text-xs text-slate-600">
                          · {item.className}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#064E3B] mt-0.5">
                        {item.award}
                      </p>
                      <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-1">
                        {item.competitionName} · {item.level} ({item.year})
                      </p>
                    </div>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${getRankMedalColor(
                      item.rank
                    )}`}
                    title={item.award}
                  >
                    <Medal className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* E. Target Universitas PTN/PTS — Translucent Glass Panel + Visual Card */}
        <section className="lg:col-span-7 glass-panel p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#D1FAE5] text-[#064E3B] flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#142D4E]">
                  Target Universitas PTN &amp; PTS
                </h2>
                <p className="text-xs text-slate-600">
                  Distribusi penerimaan angkatan {selectedYear} &amp; daftar alumni SNBP 2023
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('prestasi')}
              className="text-xs font-bold text-[#064E3B] hover:underline whitespace-nowrap"
            >
              Data Lengkap →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
            <div className="md:col-span-7 space-y-2.5">
              {featuredUniversities.map((uni) => {
                const count = uni.acceptedByYear[selectedYear] ?? 0;
                const barWidth = Math.max(12, Math.round((count / maxUniCount) * 100));
                return (
                  <div
                    key={uni.id}
                    className="minimal-stat-card px-3 py-2 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <UniversityEmblem
                        shortName={uni.shortName}
                        name={uni.name}
                        logoUrl={uni.logoUrl}
                        brandColor={uni.brandColor}
                        accentColor={uni.accentColor}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs sm:text-sm font-semibold text-[#142D4E] truncate">
                          {uni.name}
                        </div>
                        <div className="mt-1 w-full h-1 rounded-full bg-slate-200/70 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#10B981]"
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-sm font-extrabold text-[#064E3B] tabular-nums">
                        {count}
                      </span>
                      <span className="text-[11px] text-slate-600 ml-1">
                        siswa
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="md:col-span-5 rounded-2xl overflow-hidden border border-white/60 relative min-h-[190px] flex flex-col justify-between">
              <div className="absolute inset-0">
                <GraduationBannerVisual />
              </div>
              <div className="relative z-10 p-4">
                <p className="font-serif italic text-base font-semibold text-[#142D4E] leading-snug">
                  “Raih cita-citamu dengan persiapan terbaik.”
                </p>
                <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
                  Tersedia daftar resmi 24 siswa lolos SNBP 2023 ke 8 PTN tujuan beserta prodi.
                </p>
              </div>
              <div className="relative z-10 p-4 pt-0 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('prestasi')}
                  className="px-3.5 py-2 rounded-xl bg-[#064E3B] text-white text-xs font-semibold hover:bg-[#075E4B] transition-colors whitespace-nowrap"
                >
                  Data SNBP 2023
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('informasi')}
                  className="px-3.5 py-2 rounded-xl bg-white/85 text-[#142D4E] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap"
                >
                  Info Kampus
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* F. LAYANAN BK, G. TIPS & MOTIVASI, H. INFORMASI TERBARU */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* F. Layanan BK */}
        <section className="lg:col-span-5 glass-panel p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#142D4E]">
                Layanan BK
              </h2>
              <p className="text-xs text-slate-600">
                7 layanan pendampingan siswa
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('layanan')}
              className="text-xs font-bold text-[#064E3B] hover:underline whitespace-nowrap"
            >
              4 Bidang Layanan →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {homeServiceCards.map((srv) => (
              <button
                key={srv.id}
                type="button"
                onClick={() =>
                  onNavigate(srv.targetPage, { bidang: srv.targetBidang })
                }
                className="group minimal-stat-card p-3 text-left hover:border-[#10B981] hover:bg-white/85 transition-all flex items-start gap-2.5"
              >
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105"
                  style={{
                    backgroundColor: srv.accentBg,
                    color: srv.accentColor,
                  }}
                >
                  {getServiceIcon(srv.iconKey)}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#142D4E] leading-snug">
                    {srv.title}
                  </div>
                  <div className="text-[11px] text-slate-600 line-clamp-2 mt-0.5 leading-tight">
                    {srv.shortDesc}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* G. Tips & Motivasi — Deep Emerald Glass Panel */}
        <section className="lg:col-span-3 emerald-glass-panel p-5 sm:p-6 text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-[#D9AD50]" />
                <h2 className="font-serif text-lg font-bold text-white">
                  Tips &amp; Motivasi
                </h2>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setQuoteIndex((i) =>
                      i === 0 ? motivationalQuotes.length - 1 : i - 1
                    )
                  }
                  className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                  aria-label="Kutipan sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setQuoteIndex((i) => (i + 1) % motivationalQuotes.length)
                  }
                  className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                  aria-label="Kutipan berikutnya"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <blockquote className="font-serif italic text-base text-emerald-50 leading-relaxed mt-3">
              “{currentQuote.quote}”
            </blockquote>
            <p className="text-xs font-semibold text-[#D9AD50] mt-3">
              — {currentQuote.author}
            </p>
            <p className="text-[11px] text-emerald-100/85 mt-0.5">
              {currentQuote.context}
            </p>
          </div>

          <div className="mt-5 pt-3 border-t border-white/15">
            <div className="text-[11px] font-semibold text-[#D1FAE5] mb-1">
              Artikel Pengembangan Diri
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigate('galeri', { articleId: articles[0].id })
              }
              className="text-xs font-bold text-white hover:text-[#D9AD50] text-left leading-snug inline-flex items-start gap-1.5 transition-colors"
            >
              <span>{articles[0].title}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            </button>
          </div>
        </section>

        {/* H. Informasi Terbaru — Ivory Glass Panel */}
        <section className="lg:col-span-4 ivory-panel p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#064E3B]" />
                <h2 className="font-serif text-lg font-bold text-[#142D4E]">
                  Informasi Terbaru
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('galeri')}
                className="text-xs font-bold text-[#064E3B] hover:underline whitespace-nowrap"
              >
                Artikel &amp; Galeri →
              </button>
            </div>

            <div className="divide-y divide-[#064E3B]/10">
              {latestAnnouncements.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.targetPage)}
                  className="w-full py-2.5 text-left group flex items-start justify-between gap-3 hover:bg-[#D1FAE5]/30 rounded-lg px-2 -mx-2 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-600">
                      <span className="font-bold text-[#064E3B]">
                        {item.type}
                      </span>{' '}
                      · {item.dateLabel}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#142D4E] group-hover:text-[#064E3B] mt-0.5 line-clamp-1">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-600 line-clamp-1 mt-0.5">
                      {item.summary}
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#064E3B] shrink-0 mt-1" />
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      <AksaraOrnamentDivider />
    </div>
  );
}
