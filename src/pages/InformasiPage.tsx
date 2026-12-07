import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Search,
} from 'lucide-react';
import {
  CareerCategory,
  careerCategories,
  careerInfoItems,
} from '../data/careerInfo';

export function InformasiPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    CareerCategory | 'Semua'
  >('Semua');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return careerInfoItems.filter((item) => {
      const matchCat =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.highlights.some((h) => h.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Banner */}
      <section className="emerald-glass-panel p-6 sm:p-9 text-white">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#D1FAE5] uppercase tracking-wider">
          <GraduationCap className="w-4 h-4 text-[#D9AD50]" />
          <span>Pusat Informasi Karier &amp; Perguruan Tinggi</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mt-2">
          Informasi Studi Lanjut &amp; Masa Depan
        </h1>
        <p className="text-sm sm:text-base text-emerald-50/90 mt-3 max-w-2xl leading-relaxed">
          Panduan lengkap jalur masuk Perguruan Tinggi Negeri, Perguruan Tinggi Swasta, Sekolah Kedinasan, Beasiswa, hingga kesiapan dunia kerja beserta tautan resmi terpercaya.
        </p>
      </section>

      {/* Search & Category Filter */}
      <div className="glass-panel p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari informasi SNBP, UTBK, STAN, KIP-Kuliah, PTS, atau Dunia Kerja..."
            aria-label="Cari informasi karier dan perguruan tinggi"
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-[#F8FAFC] text-sm text-[#142D4E] focus:bg-white focus:border-[#10B981] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('Semua')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap ${
              selectedCategory === 'Semua'
                ? 'bg-[#064E3B] text-white'
                : 'bg-[#F8FAFC] text-slate-600 hover:bg-slate-100'
            }`}
          >
            Semua Kategori
          </button>
          {careerCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#064E3B] text-white'
                  : 'bg-[#F8FAFC] text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="portal-card p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-bold text-[#064E3B]">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>{item.timeline}</span>
                  </span>
                </div>

                <h2 className="text-xl font-bold text-[#142D4E] leading-snug">
                  {item.title}
                </h2>
                <p className="text-sm font-medium text-slate-700">
                  {item.summary}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.details}
                </p>

                <ul className="space-y-2 pt-2 border-t border-slate-100">
                  {item.highlights.map((hl, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-600"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500 truncate">
                  Sumber: {item.officialSourceName}
                </span>
                <a
                  href={item.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#D1FAE5] hover:bg-[#064E3B] text-[#064E3B] hover:text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>Kunjungi Portal Resmi</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="portal-card p-10 text-center space-y-2">
          <p className="text-base font-bold text-[#142D4E]">
            Informasi tidak ditemukan
          </p>
          <p className="text-sm text-slate-500">
            Ubah kata kunci pencarian atau pilih kategori “Semua Kategori”.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('Semua');
            }}
            className="mt-2 px-4 py-2 rounded-xl bg-[#064E3B] text-white text-xs font-semibold"
          >
            Reset Filter
          </button>
        </div>
      )}
    </div>
  );
}
