import React from 'react';
import {
  ArrowRight,
  Building2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { PageId } from '../types/navigation';
import { counselingPrinciples, schoolIdentity } from '../data/school';
import { SchoolCrest } from '../components/Visuals';

export function TentangPage({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  return (
    <div className="space-y-8">
      {/* Open Editorial Header over Full-Screen School Photo */}
      <section className="pt-2 pb-2 text-white max-w-3xl space-y-3">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#FAF9F4] p-1.5 shadow-md shrink-0 flex items-center justify-center">
            <SchoolCrest className="w-full h-full" />
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#D1FAE5]">
              {schoolIdentity.schoolName}
            </p>
            <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-white drop-shadow-sm">
              Tentang {schoolIdentity.portalName}
            </h1>
            <p className="text-xs sm:text-base text-[#D9AD50] font-semibold">
              {schoolIdentity.portalFullName}
            </p>
          </div>
        </div>
        <p className="text-sm sm:text-base text-emerald-50/95 leading-relaxed drop-shadow-xs">
          Portal informasi statis resmi unit Bimbingan dan Konseling SMAN 1 Kota Tangerang Selatan yang dirancang agar siswa dan orang tua mudah mengakses layanan pendampingan, info studi lanjut, serta inspirasi pengembangan diri.
        </p>
      </section>

      {/* Identitas Sekolah & Portal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-6 ivory-panel p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <Building2 className="w-5 h-5 text-[#064E3B]" />
            <h2 className="font-serif text-xl font-bold text-[#142D4E]">
              Identitas Sekolah &amp; Portal
            </h2>
          </div>

          <dl className="divide-y divide-slate-100 text-sm">
            <div className="py-3 grid grid-cols-3 gap-3">
              <dt className="font-semibold text-slate-500">Nama Portal</dt>
              <dd className="col-span-2 font-bold text-[#064E3B]">
                {schoolIdentity.portalName} ({schoolIdentity.portalFullName})
              </dd>
            </div>
            <div className="py-3 grid grid-cols-3 gap-3">
              <dt className="font-semibold text-slate-500">Satuan Pendidikan</dt>
              <dd className="col-span-2 font-semibold text-[#142D4E]">
                {schoolIdentity.schoolName}
              </dd>
            </div>
            <div className="py-3 grid grid-cols-3 gap-3">
              <dt className="font-semibold text-slate-500">Akreditasi</dt>
              <dd className="col-span-2 text-slate-700">
                {schoolIdentity.accreditation}
              </dd>
            </div>
            <div className="py-3 grid grid-cols-3 gap-3">
              <dt className="font-semibold text-slate-500">NPSN</dt>
              <dd className="col-span-2 text-slate-700">
                {schoolIdentity.npsnPlaceholder}
              </dd>
            </div>
            <div className="py-3 grid grid-cols-3 gap-3">
              <dt className="font-semibold text-slate-500">Semboyan Sekolah</dt>
              <dd className="col-span-2 text-slate-700">
                “{schoolIdentity.schoolMotto}”
              </dd>
            </div>
          </dl>
        </section>

        {/* Asas Layanan BK */}
        <section className="lg:col-span-6 portal-card p-6 sm:p-8 space-y-5 bg-[#F1FCF6]/60">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#064E3B]" />
            <h2 className="text-xl font-bold text-[#142D4E]">
              Asas &amp; Etika Layanan Konseling
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {counselingPrinciples.map((principle) => (
              <div
                key={principle.title}
                className="rounded-2xl bg-white border border-slate-200/80 p-4 space-y-1.5"
              >
                <h3 className="text-sm font-bold text-[#064E3B]">
                  {principle.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Lokasi & Akses Cepat */}
      <section className="portal-card p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-[#142D4E]">
            Lokasi &amp; Jam Layanan Ruang BK
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-600">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
              <span>{schoolIdentity.address}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
              <span>
                {schoolIdentity.operatingHours} · {schoolIdentity.roomLocation}
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-[#142D4E] shrink-0 mt-1" />
              <span>{schoolIdentity.email}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#142D4E] shrink-0 mt-1" />
              <span>{schoolIdentity.phone}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('konsultasi')}
            className="px-5 py-2.5 rounded-xl bg-[#064E3B] text-white text-sm font-bold hover:bg-[#075E4B] transition-colors inline-flex items-center gap-2"
          >
            <span>Jadwalkan Konsultasi</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('profil')}
            className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-[#142D4E] text-sm font-semibold hover:bg-slate-50 transition-colors"
          >
            Lihat Profil BK
          </button>
        </div>
      </section>
    </div>
  );
}
