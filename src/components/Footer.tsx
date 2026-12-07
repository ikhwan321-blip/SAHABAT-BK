import React, { useEffect, useState } from 'react';
import { MapPin, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { schoolIdentity } from '../data/school';
import { SchoolCrest } from './Visuals';

export function Footer() {
  const [showDeveloperModal, setShowDeveloperModal] = useState(false);

  useEffect(() => {
    if (!showDeveloperModal) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowDeveloperModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showDeveloperModal]);

  const developerWaHref = `https://wa.me/${schoolIdentity.developerWhatsApp}?text=${encodeURIComponent(
    'Halo Ikhwan Suhardi, saya tertarik untuk konsultasi pembuatan website profesional.'
  )}`;

  return (
    <>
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
          {/* Struktur Atas Footer: 2 Kolom Sejajar di Desktop, Vertikal di Mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Kolom Kiri: Logo, Nama Portal, Subjudul & Deskripsi Singkat */}
            <div className="lg:col-span-7 space-y-5">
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

              <p className="text-sm sm:text-[15px] text-slate-200/90 leading-[1.7] max-w-xl">
                {schoolIdentity.heroText} {schoolIdentity.tagline}
              </p>
            </div>

            {/* Kolom Kanan: Blok Alamat Lengkap & Tautan Google Maps */}
            <div className="lg:col-span-5 lg:justify-self-end w-full max-w-md pt-0.5">
              <div className="flex items-start gap-3 text-sm leading-[1.7]">
                <MapPin className="w-4 h-4 text-[#D9AD50] shrink-0 mt-1" />
                <div className="space-y-3">
                  <p className="text-slate-200/90">
                    <span className="block font-semibold text-[#E8C574] mb-1">
                      Ruang Layanan BK {schoolIdentity.schoolName}:
                    </span>
                    {schoolIdentity.address} ({schoolIdentity.roomLocation}).
                  </p>
                  <div>
                    <a
                      href={schoolIdentity.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E8C574] hover:text-[#F5D68B] transition-colors"
                    >
                      <span>Google Maps</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Garis Pemisah Tipis & Baris Hak Cipta */}
          <div className="mt-8 pt-6 border-t border-[#D9AD50]/25 space-y-1.5 text-sm text-slate-300/85">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>
                © {new Date().getFullYear()} {schoolIdentity.portalName}
              </span>
              <span className="text-white/30" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={() => setShowDeveloperModal(true)}
                className="text-slate-100 hover:text-[#E8C574] underline decoration-white/30 underline-offset-4 hover:decoration-[#E8C574] transition-colors font-medium cursor-pointer"
              >
                {schoolIdentity.developerName}
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-300/75">
              {schoolIdentity.portalFullName} · {schoolIdentity.schoolShortName}
            </p>
          </div>
        </div>
      </footer>

      {/* Modal Kartu Profil Developer IkhwanS */}
      <AnimatePresence>
        {showDeveloperModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={`Profil Pengembang ${schoolIdentity.developerFullName}`}
            onClick={() => setShowDeveloperModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl rounded-2xl bg-[#EEF1F4] shadow-2xl border border-white/40 overflow-hidden"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowDeveloperModal(false)}
                aria-label="Tutup jendela profil pengembang"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-950 shadow-md border border-slate-200/80 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <a
                href={developerWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
                aria-label={`Chat WhatsApp dengan ${schoolIdentity.developerFullName}`}
              >
                <img
                  src={schoolIdentity.developerCardImageUrl}
                  alt={`${schoolIdentity.developerFullName} - Website Developer`}
                  className="w-full h-auto block select-none"
                />
              </a>

              <div className="px-4 sm:px-6 py-3.5 bg-white border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="text-xs sm:text-sm text-slate-600">
                  <span className="font-semibold text-slate-900">
                    {schoolIdentity.developerFullName}
                  </span>{' '}
                  · WhatsApp{' '}
                  <span className="font-medium text-slate-800">
                    {schoolIdentity.developerWhatsAppDisplay}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    onClick={() => setShowDeveloperModal(false)}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Tutup
                  </button>
                  <a
                    href={developerWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors inline-flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Hubungi Sekarang (Chat WA)</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
