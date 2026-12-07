import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Camera,
  CheckCircle2,
  MapPin,
  Search,
  Users,
  X,
} from 'lucide-react';
import {
  Article,
  ArticleTopic,
  articleTopics,
  articles,
} from '../data/articles';
import {
  GalleryCategory,
  GalleryItem,
  galleryCategories,
  galleryItems,
} from '../data/gallery';
import { GallerySceneVisual } from '../components/Visuals';

interface GaleriPageProps {
  initialArticleId?: string;
}

export function GaleriPage({ initialArticleId }: GaleriPageProps) {
  const [activeTab, setActiveTab] = useState<'galeri' | 'artikel'>(
    initialArticleId ? 'artikel' : 'galeri'
  );
  const [selectedTopic, setSelectedTopic] = useState<ArticleTopic | 'Semua'>(
    'Semua'
  );
  const [articleQuery, setArticleQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const [selectedGalleryCat, setSelectedGalleryCat] = useState<
    GalleryCategory | 'Semua'
  >('Semua');
  const [selectedGalleryYear, setSelectedGalleryYear] = useState<string>('Semua');
  const [selectedGalleryItem, setSelectedGalleryItem] =
    useState<GalleryItem | null>(null);

  useEffect(() => {
    if (initialArticleId) {
      const found = articles.find((a) => a.id === initialArticleId);
      if (found) {
        setActiveTab('artikel');
        setSelectedArticle(found);
      }
    }
  }, [initialArticleId]);

  const galleryYears = useMemo(
    () =>
      Array.from(new Set(galleryItems.map((g) => g.year)))
        .sort()
        .reverse(),
    []
  );

  const filteredArticles = useMemo(() => {
    const q = articleQuery.trim().toLowerCase();
    return articles.filter((a) => {
      const matchTopic = selectedTopic === 'Semua' || a.topic === selectedTopic;
      const matchQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.topic.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q);
      return matchTopic && matchQ;
    });
  }, [selectedTopic, articleQuery]);

  const filteredGallery = useMemo(() => {
    return galleryItems.filter((g) => {
      const matchCat =
        selectedGalleryCat === 'Semua' || g.category === selectedGalleryCat;
      const matchYr =
        selectedGalleryYear === 'Semua' || g.year === selectedGalleryYear;
      return matchCat && matchYr;
    });
  }, [selectedGalleryCat, selectedGalleryYear]);

  return (
    <div className="space-y-8">
      {/* Banner */}
      <section className="emerald-glass-panel p-6 sm:p-9 text-white">
        <p className="text-xs font-semibold text-[#D1FAE5] uppercase tracking-wider">
          Dokumentasi &amp; Literasi Siswa · SAHABAT BK
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mt-2">
          Galeri Kegiatan &amp; Artikel Pengembangan Diri
        </h1>
        <p className="text-sm sm:text-base text-emerald-50/90 mt-3 max-w-2xl leading-relaxed">
          Kumpulan dokumentasi seminar, sosialisasi perguruan tinggi, konseling kelompok, serta artikel praktis mengenai belajar, karakter, kesehatan psikologis, dan persiapan kuliah.
        </p>

        <div className="mt-6 inline-flex items-center gap-1.5 p-1 rounded-xl bg-white/15 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setActiveTab('galeri')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors inline-flex items-center gap-2 ${
              activeTab === 'galeri'
                ? 'bg-white text-[#064E3B]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>Galeri Dokumentasi</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('artikel')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors inline-flex items-center gap-2 ${
              activeTab === 'artikel'
                ? 'bg-white text-[#064E3B]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Artikel BK (7 Topik)</span>
          </button>
        </div>
      </section>

      {activeTab === 'galeri' ? (
        <section className="space-y-6">
          <div className="glass-panel p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedGalleryCat('Semua')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors ${
                  selectedGalleryCat === 'Semua'
                    ? 'bg-[#064E3B] text-white'
                    : 'bg-[#F8FAFC] text-slate-600 hover:bg-slate-100'
                }`}
              >
                Semua Kegiatan
              </button>
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedGalleryCat(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors ${
                    selectedGalleryCat === cat
                      ? 'bg-[#064E3B] text-white'
                      : 'bg-[#F8FAFC] text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <select
              aria-label="Filter tahun dokumentasi"
              value={selectedGalleryYear}
              onChange={(e) => setSelectedGalleryYear(e.target.value)}
              className="h-9 px-3 rounded-xl border border-slate-200 bg-white text-xs font-bold text-[#142D4E]"
            >
              <option value="Semua">Semua Tahun</option>
              {galleryYears.map((yr) => (
                <option key={yr} value={yr}>
                  Tahun {yr}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedGalleryItem(item)}
                className="portal-card overflow-hidden text-left group flex flex-col justify-between hover:border-[#10B981] transition-colors"
              >
                <div>
                  <div className="aspect-[5/3] overflow-hidden bg-slate-100">
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
                      <GallerySceneVisual
                        sceneType={item.sceneType}
                        palette={item.palette}
                      />
                    </div>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-xs text-slate-500">
                      <span className="font-bold text-[#064E3B]">
                        {item.category}
                      </span>{' '}
                      · {item.dateLabel}
                    </div>
                    <h2 className="text-base font-bold text-[#142D4E] group-hover:text-[#064E3B] leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-2 border-t border-slate-100 text-xs font-semibold text-[#064E3B] inline-flex items-center gap-1">
                  <span>Lihat Detail Dokumentasi</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section className="space-y-6">
          <div className="glass-panel p-4 sm:p-5 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={articleQuery}
                onChange={(e) => setArticleQuery(e.target.value)}
                placeholder="Cari artikel motivasi, manajemen waktu, stres akademik, atau karier..."
                aria-label="Cari artikel pengembangan diri"
                className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 bg-[#F8FAFC] text-sm text-[#142D4E] focus:bg-white focus:border-[#10B981] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedTopic('Semua')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors ${
                  selectedTopic === 'Semua'
                    ? 'bg-[#064E3B] text-white'
                    : 'bg-[#F8FAFC] text-slate-600 hover:bg-slate-100'
                }`}
              >
                Semua Topik
              </button>
              {articleTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors ${
                    selectedTopic === topic
                      ? 'bg-[#064E3B] text-white'
                      : 'bg-[#F8FAFC] text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((art) => (
              <article
                key={art.id}
                className="portal-card p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="text-xs text-slate-500">
                    <span className="font-bold text-[#064E3B]">{art.topic}</span>{' '}
                    · {art.readTime}
                  </div>
                  <h2 className="text-lg font-bold text-[#142D4E] leading-snug">
                    {art.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="text-xs text-slate-500 truncate">
                    {art.author}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(art)}
                    className="px-3.5 py-2 rounded-xl bg-[#D1FAE5] hover:bg-[#064E3B] text-[#064E3B] hover:text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    Baca Artikel
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Modal Reader Artikel */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-semibold text-[#064E3B]">
                  {selectedArticle.topic} · {selectedArticle.publishedAt} ·{' '}
                  {selectedArticle.readTime}
                </div>
                <h2
                  id="article-modal-title"
                  className="text-2xl font-extrabold text-[#142D4E] mt-1 leading-snug"
                >
                  {selectedArticle.title}
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Ditulis oleh {selectedArticle.author}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 shrink-0"
                aria-label="Tutup artikel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-prose">
              {selectedArticle.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="rounded-2xl bg-[#F1FCF6] border border-[#10B981]/30 p-5 space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#064E3B]">
                Poin Kunci untuk Diterapkan
              </h3>
              <ul className="space-y-2">
                {selectedArticle.keyTakeaways.map((kt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#142D4E]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{kt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Modal Lightbox Galeri */}
      {selectedGalleryItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedGalleryItem(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9]">
              <GallerySceneVisual
                sceneType={selectedGalleryItem.sceneType}
                palette={selectedGalleryItem.palette}
              />
              <button
                type="button"
                onClick={() => setSelectedGalleryItem(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[#142D4E] shadow"
                aria-label="Tutup dokumentasi"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div className="text-xs font-semibold text-[#064E3B]">
                {selectedGalleryItem.category} · {selectedGalleryItem.dateLabel}
              </div>
              <h2
                id="gallery-modal-title"
                className="text-xl font-bold text-[#142D4E]"
              >
                {selectedGalleryItem.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedGalleryItem.description}
              </p>
              <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                  <span>{selectedGalleryItem.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-[#064E3B] shrink-0" />
                  <span>{selectedGalleryItem.participants}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#142D4E] shrink-0" />
                  <span>Tahun Kegiatan {selectedGalleryItem.year}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
