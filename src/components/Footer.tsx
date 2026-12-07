import React from 'react';
import { MapPin } from 'lucide-react';
import { schoolIdentity } from '../data/school';
import { SchoolCrest } from './Visuals';

export function Footer() {
  const isExternalDevLink =
    schoolIdentity.developerUrl.startsWith('http://') ||
    schoolIdentity.developerUrl.startsWith('https://');

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-[#D9AD50]/45 bg-[#0F233C] text-white">
      {/* Subtle atmospheric gradient blending Navy & Deep Emerald */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 80% at 50% 0%, rgba(16, 185, 129, 0.14) 0%, rgba(6, 78, 59, 0.18) 45%, rgba(12, 27, 48, 0.92) 100%)',
        }}
      />

      {/* Faint editorial open-book watermark on bottom-right matching template */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 160"
        fill="none"
        className="pointer-events-none select-none absolute right-2 sm:right-8 bottom-0 w-48 sm:w-64 h-auto text-[#FAF9F4]/[0.06]"
      >
        <path
          d="M16 140C52 126 92 128 130 144C168 128 208 126 244 140V32C208 18 168 20 130 38C92 20 52 18 16 32V140Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M130 38V144" stroke="currentColor" strokeWidth="2" />
        <path d="M38 56C64 48 92 50 114 60" stroke="currentColor" strokeWidth="1.5" />
        <path d="M38 78C64 70 92 72 114 82" stroke="currentColor" strokeWidth="1.5" />
        <path d="M38 100C64 92 92 94 114 104" stroke="currentColor" strokeWidth="1.5" />
        <path d="M222 56C196 48 168 50 146 60" stroke="currentColor" strokeWidth="1.5" />
        <path d="M222 78C196 70 168 72 146 82" stroke="currentColor" strokeWidth="1.5" />
        <path d="M222 100C196 92 168 94 146 104" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
        {/* Identitas Brand Circular Lockup */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FAF9F4]/95 border border-[#D9AD50]/65 p-2 shadow-sm shrink-0 flex items-center justify-center">
            <SchoolCrest className="w-full h-full" />
          </div>
          <div className="leading-tight">
            <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white">
              {schoolIdentity.portalName}
            </h2>
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#D9AD50] mt-1">
              {schoolIdentity.portalFullName} · {schoolIdentity.schoolShortName}
            </p>
          </div>
        </div>

        {/* Deskripsi Singkat Portal */}
        <p className="mt-5 text-sm sm:text-[15px] text-slate-200/90 leading-relaxed max-w-3xl">
          {schoolIdentity.heroText} {schoolIdentity.tagline}
        </p>

        {/* Alamat & Tautan Google Maps */}
        <div className="mt-5 flex items-start gap-2.5 text-sm leading-relaxed max-w-4xl">
          <MapPin className="w-4 h-4 text-[#D9AD50] shrink-0 mt-1" />
          <div>
            <p>
              <span className="font-semibold text-[#E8C574]">
                Ruang Layanan BK {schoolIdentity.schoolName}:
              </span>{' '}
              <span className="text-slate-200/90">
                {schoolIdentity.address} ({schoolIdentity.roomLocation}).
              </span>
            </p>
            <a
              href={schoolIdentity.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#E8C574] hover:text-[#F5D68B] transition-colors"
            >
              <span>Google Maps</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Garis Pemisah Tipis & Baris Hak Cipta */}
        <div className="mt-7 pt-6 border-t border-[#D9AD50]/25 space-y-1.5 text-sm text-slate-300/85">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>
              © {new Date().getFullYear()} {schoolIdentity.portalName}
            </span>
            <span className="text-white/30" aria-hidden="true">
              |
            </span>
            <a
              href={schoolIdentity.developerUrl}
              {...(isExternalDevLink
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="text-slate-100 hover:text-[#E8C574] underline decoration-white/30 underline-offset-4 hover:decoration-[#E8C574] transition-colors font-medium"
            >
              {schoolIdentity.developerName}
            </a>
          </div>
          <p className="text-xs sm:text-sm text-slate-300/75">
            {schoolIdentity.portalFullName} · {schoolIdentity.schoolShortName}
          </p>
        </div>
      </div>
    </footer>
  );
}
