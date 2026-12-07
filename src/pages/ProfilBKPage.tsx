import React from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Mail,
  MapPin,
  Target,
} from 'lucide-react';
import { PageId } from '../types/navigation';
import {
  bkHistory,
  bkObjectives,
  bkVisionMission,
  orgStructure,
  schoolIdentity,
  workPrograms,
} from '../data/school';
import { counselors } from '../data/teachers';
import { AksaraOrnamentDivider, TeamMemberPhoto } from '../components/Visuals';

export function ProfilBKPage({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  return (
    <div className="space-y-8">
      {/* Editorial Header */}
      <section className="emerald-glass-panel p-6 sm:p-9 text-white">
        <p className="text-xs font-semibold tracking-wider text-[#D1FAE5] uppercase">
          Profil Unit Layanan · {schoolIdentity.schoolName}
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mt-2">
          Mengenal {schoolIdentity.portalName}
        </h1>
        <p className="text-base sm:text-lg text-[#D9AD50] font-semibold mt-1">
          {schoolIdentity.portalFullName}
        </p>
        <p className="text-sm sm:text-base text-emerald-50/90 mt-3 max-w-3xl leading-relaxed">
          {bkHistory.lead}
        </p>
      </section>

      {/* Sejarah BK & Visi Misi (Editorial Asymmetric Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sejarah BK */}
        <article className="lg:col-span-6 portal-card p-6 sm:p-8 space-y-5">
          <div className="pb-4 border-b border-slate-200/70">
            <span className="text-xs font-semibold text-[#064E3B]">
              01 · Sejarah &amp; Latar Belakang
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#142D4E] mt-1">
              {bkHistory.title}
            </h2>
          </div>
          <div className="space-y-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
            {bkHistory.paragraphs.map((para, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:text-[#064E3B] first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                    : ''
                }
              >
                {para}
              </p>
            ))}
          </div>
        </article>

        {/* Visi & Misi */}
        <section className="lg:col-span-6 portal-paper-card p-6 sm:p-8 space-y-6">
          <div className="pb-4 border-b border-slate-200/70">
            <span className="text-xs font-semibold text-[#064E3B]">
              02 · Arah &amp; Komitmen Layanan
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#142D4E] mt-1">
              Visi &amp; Misi SAHABAT BK
            </h2>
          </div>

          <div className="rounded-2xl bg-white/65 backdrop-blur-xs border border-white/70 p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#064E3B] uppercase tracking-wider mb-2">
              <Compass className="w-4 h-4" />
              <span>Visi Layanan BK</span>
            </div>
            <p className="font-serif italic text-base sm:text-lg text-[#142D4E] leading-relaxed">
              “{bkVisionMission.vision}”
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#142D4E] uppercase tracking-wider mb-3">
              <Target className="w-4 h-4 text-[#10B981]" />
              <span>Misi Strategis</span>
            </div>
            <ul className="space-y-2.5">
              {bkVisionMission.missions.map((mission, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-800 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                  <span>{mission}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Tujuan Layanan */}
      <section className="portal-card p-6 sm:p-8">
        <div className="mb-6">
          <span className="text-xs font-semibold text-[#064E3B]">
            03 · Capaian Pendampingan
          </span>
          <h2 className="text-2xl font-bold text-[#142D4E] mt-1">
            Tujuan Layanan Bimbingan dan Konseling
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bkObjectives.map((obj, idx) => (
            <div
              key={idx}
              className="minimal-stat-card p-5"
            >
              <div className="text-xs font-extrabold text-[#10B981] tabular-nums mb-2">
                0{idx + 1}
              </div>
              <p className="text-sm text-[#142D4E] leading-relaxed">{obj}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Struktur Organisasi */}
      <section className="portal-card p-6 sm:p-8">
        <div className="mb-6">
          <span className="text-xs font-semibold text-[#064E3B]">
            04 · Tata Kelola Unit BK
          </span>
          <h2 className="text-2xl font-bold text-[#142D4E] mt-1">
            Struktur Organisasi Layanan BK
          </h2>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {orgStructure
              .filter((n) => n.tier === 'pimpinan')
              .map((node) => (
                <div
                  key={node.role}
                  className="rounded-2xl bg-[#142D4E]/90 backdrop-blur-md border border-white/20 text-white p-5"
                >
                  <div className="text-xs font-semibold text-[#F5B942]">
                    {node.role}
                  </div>
                  <div className="text-base font-bold mt-1">{node.name}</div>
                  <div className="text-xs text-slate-300 mt-1">{node.unit}</div>
                </div>
              ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {orgStructure
              .filter((n) => n.tier !== 'pimpinan')
              .map((node) => (
                <div
                  key={node.name}
                  className={`rounded-2xl p-5 border backdrop-blur-xs ${
                    node.tier === 'koordinator'
                      ? 'bg-[#D1FAE5]/65 border-[#10B981]/50 text-[#064E3B]'
                      : 'bg-white/65 border-white/65 text-[#142D4E]'
                  }`}
                >
                  <div className="text-xs font-bold uppercase tracking-wide opacity-80">
                    {node.role}
                  </div>
                  <div className="text-base font-bold mt-1">{node.name}</div>
                  <div className="text-xs opacity-75 mt-1">{node.unit}</div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* TIM SAHABAT BK */}
      <section className="glass-panel p-5 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-[#064E3B]">
              05 · Konselor Sekolah
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#142D4E] mt-1">
              TIM SAHABAT BK
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 mt-1">
              Kenali tim Sahabat BK yang siap mendampingi dan mendukung perkembangan peserta didik.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('konsultasi')}
            className="px-4 py-2.5 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#075E4B] transition-colors inline-flex items-center gap-2"
          >
            <span>Buat Jadwal Konsultasi</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {counselors.map((teacher) => (
            <div
              key={teacher.id}
              className="group minimal-stat-card p-5 flex flex-col justify-between space-y-4"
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
                  <h3 className="text-base font-bold text-[#142D4E] leading-snug">
                    {teacher.fullNameWithDegree}
                  </h3>
                  <p className="text-xs font-semibold text-[#064E3B] mt-0.5">
                    {teacher.role}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    {teacher.assignedClasses}
                  </p>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  {teacher.bio}
                </p>

                <div className="pt-3 border-t border-slate-200/70 text-xs text-slate-700">
                  <span className="font-semibold text-[#142D4E]">Fokus Layanan: </span>
                  {teacher.focusAreas.join(' · ')}
                </div>
              </div>

              <div className="rounded-xl bg-white/65 border border-white/70 p-3.5 space-y-1.5 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                  <span>{teacher.schedule}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#064E3B] shrink-0" />
                  <span>{teacher.room}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#142D4E] shrink-0" />
                  <span className="truncate">{teacher.email}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Program Kerja BK & Jadwal Layanan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-8 portal-card p-6 sm:p-8">
          <div className="mb-5">
            <span className="text-xs font-semibold text-[#064E3B]">
              06 · Agenda Tahunan
            </span>
            <h2 className="text-2xl font-bold text-[#142D4E] mt-1">
              Program Kerja Bimbingan &amp; Konseling
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold text-slate-500">
                  <th className="py-3 pr-4">Bidang</th>
                  <th className="py-3 pr-4">Nama Program</th>
                  <th className="py-3 pr-4">Sasaran</th>
                  <th className="py-3">Waktu Pelaksanaan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {workPrograms.map((wp) => (
                  <tr key={wp.id}>
                    <td className="py-3.5 pr-4 font-bold text-[#064E3B] whitespace-nowrap">
                      {wp.bidang}
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="font-semibold text-[#142D4E]">{wp.program}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{wp.tujuan}</div>
                    </td>
                    <td className="py-3.5 pr-4 text-slate-600 whitespace-nowrap">
                      {wp.sasaran}
                    </td>
                    <td className="py-3.5 text-slate-600">{wp.waktu}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="lg:col-span-4 portal-paper-card p-6 sm:p-8">
          <div className="mb-4">
            <span className="text-xs font-semibold text-[#064E3B]">
              07 · Operasional
            </span>
            <h2 className="text-xl font-bold text-[#142D4E] mt-1">
              Jadwal Layanan Ruang BK
            </h2>
          </div>
          <div className="space-y-4 text-sm text-slate-800">
            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
              <div>
                <div className="font-bold text-[#142D4E]">Hari Layanan</div>
                <div>{schoolIdentity.operatingHours}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
              <div>
                <div className="font-bold text-[#142D4E]">Lokasi</div>
                <div>{schoolIdentity.roomLocation}</div>
              </div>
            </div>
            <div className="rounded-xl bg-white/65 border border-white/70 p-4 text-xs text-slate-700 leading-relaxed">
              Siswa dapat berkonsultasi pada jam istirahat, jam pelajaran kosong dengan izin guru mata pelajaran, atau setelah pulang sekolah melalui perjanjian terlebih dahulu.
            </div>
          </div>
        </section>
      </div>

      <AksaraOrnamentDivider />
    </div>
  );
}
