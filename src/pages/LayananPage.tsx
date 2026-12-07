import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { PageId } from '../types/navigation';
import { BidangId, fourServiceDomains } from '../data/services';
import { DomainIllustration } from '../components/Visuals';

interface LayananPageProps {
  initialBidang?: BidangId;
  onNavigate: (page: PageId) => void;
}

export function LayananPage({ initialBidang, onNavigate }: LayananPageProps) {
  const [selectedBidang, setSelectedBidang] = useState<BidangId | 'semua'>(
    initialBidang ?? 'semua'
  );

  useEffect(() => {
    if (initialBidang) {
      setSelectedBidang(initialBidang);
    }
  }, [initialBidang]);

  const visibleDomains =
    selectedBidang === 'semua'
      ? fourServiceDomains
      : fourServiceDomains.filter((d) => d.id === selectedBidang);

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="emerald-glass-panel p-6 sm:p-9 text-white">
        <p className="text-xs font-semibold text-[#D1FAE5] uppercase tracking-wider">
          Empat Bidang Layanan Utama · SAHABAT BK
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mt-2">
          Layanan Bimbingan dan Konseling
        </h1>
        <p className="text-sm sm:text-base text-emerald-50/90 mt-3 max-w-2xl leading-relaxed">
          Pendampingan holistik yang dirancang untuk mendukung pertumbuhan pribadi, kecakapan sosial, strategi belajar, serta perencanaan karier siswa SMAN 1 Kota Tangerang Selatan.
        </p>
      </section>

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter Bidang Layanan BK"
        className="flex flex-wrap items-center gap-2 p-1.5 glass-panel w-fit"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedBidang === 'semua'}
          onClick={() => setSelectedBidang('semua')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            selectedBidang === 'semua'
              ? 'bg-[#064E3B] text-white'
              : 'text-[#142D4E] hover:bg-white/70'
          }`}
        >
          Semua Bidang (4)
        </button>
        {fourServiceDomains.map((dom) => (
          <button
            key={dom.id}
            type="button"
            role="tab"
            aria-selected={selectedBidang === dom.id}
            onClick={() => setSelectedBidang(dom.id)}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
              selectedBidang === dom.id
                ? 'bg-[#064E3B] text-white'
                : 'text-[#142D4E] hover:bg-white/70'
            }`}
          >
            {dom.number}. {dom.title.replace('Bidang Bimbingan ', '')}
          </button>
        ))}
      </div>

      {/* 4 Structured Service Domains */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visibleDomains.map((domain) => (
          <article
            key={domain.id}
            className="portal-card p-6 sm:p-7 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-5">
              <DomainIllustration type={domain.illustrationType} />

              <div>
                <div className="text-xs font-bold text-[#064E3B] tracking-wide">
                  {domain.number} · {domain.subtitle}
                </div>
                <h2 className="text-2xl font-bold text-[#142D4E] mt-1">
                  {domain.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mt-2">
                  {domain.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <h3 className="text-xs font-bold text-[#142D4E] uppercase tracking-wide mb-2.5">
                    Tujuan Layanan
                  </h3>
                  <ul className="space-y-2">
                    {domain.objectives.map((obj, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-[#142D4E] uppercase tracking-wide mb-2.5">
                    Contoh Layanan
                  </h3>
                  <ul className="space-y-2">
                    {domain.examples.map((ex, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#F5B942] shrink-0 mt-0.5" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-500 max-w-sm">
                <strong className="text-[#142D4E]">Sasaran:</strong>{' '}
                {domain.recommendedFor}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('konsultasi')}
                className="px-4 py-2 rounded-xl bg-[#D1FAE5] text-[#064E3B] hover:bg-[#10B981] hover:text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>Konsultasikan Topik Ini</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
