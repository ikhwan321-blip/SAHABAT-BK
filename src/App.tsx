import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_ITEMS, PageId } from './types/navigation';
import { BidangId } from './data/services';
import { schoolIdentity } from './data/school';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProfilBKPage } from './pages/ProfilBKPage';
import { LayananPage } from './pages/LayananPage';
import { KonsultasiPage } from './pages/KonsultasiPage';
import { InformasiPage } from './pages/InformasiPage';
import { PrestasiPage } from './pages/PrestasiPage';
import { GaleriPage } from './pages/GaleriPage';
import { TentangPage } from './pages/TentangPage';

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').trim() as PageId;
  return NAV_ITEMS.some((n) => n.id === hash) ? hash : 'beranda';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [selectedBidang, setSelectedBidang] = useState<BidangId | undefined>(
    undefined
  );
  const [selectedArticleId, setSelectedArticleId] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (
      page: PageId,
      options?: { bidang?: BidangId; articleId?: string }
    ) => {
      setSelectedBidang(options?.bidang);
      setSelectedArticleId(options?.articleId);
      setActivePage(page);
      if (window.location.hash !== `#${page}`) {
        window.history.pushState(null, '', `#${page}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const renderPage = () => {
    switch (activePage) {
      case 'beranda':
        return <HomePage onNavigate={handleNavigate} />;
      case 'profil':
        return <ProfilBKPage onNavigate={handleNavigate} />;
      case 'layanan':
        return (
          <LayananPage
            initialBidang={selectedBidang}
            onNavigate={handleNavigate}
          />
        );
      case 'konsultasi':
        return <KonsultasiPage />;
      case 'informasi':
        return <InformasiPage />;
      case 'prestasi':
        return <PrestasiPage />;
      case 'galeri':
        return <GaleriPage initialArticleId={selectedArticleId} />;
      case 'tentang':
        return <TentangPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col text-[#142D4E] overflow-x-hidden">
      {/* Full-Screen Authentic School Photography Background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
      >
        <div
          className="w-full h-full md:bg-fixed"
          style={{
            backgroundImage: `url('${schoolIdentity.heroPhotoUrl}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 60%',
            backgroundRepeat: 'no-repeat',
          }}
        />
        {/* Subtle translucent emerald-navy wash keeping the background team & courtyard legible behind glass panels */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6, 78, 59, 0.34) 0%, rgba(7, 94, 75, 0.24) 40%, rgba(6, 78, 59, 0.32) 74%, rgba(20, 45, 78, 0.48) 100%)',
          }}
        />
        {/* Soft vignette for atmospheric edge depth without obscuring center */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 46%, rgba(6, 78, 59, 0.3) 100%)',
          }}
        />
      </div>

      {/* Foreground Portal Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        <Header activePage={activePage} onNavigate={handleNavigate} />

        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </div>
  );
}
