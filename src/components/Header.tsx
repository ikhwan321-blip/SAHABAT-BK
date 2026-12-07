import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PageId } from '../types/navigation';
import { schoolIdentity } from '../data/school';
import { SchoolCrest } from './Visuals';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F4]/88 backdrop-blur-md border-b border-[#064E3B]/10 shadow-[0_4px_20px_-10px_rgba(6,78,59,0.18)]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Unified Logo Emblem + Wordmark Lockup */}
        <button
          type="button"
          onClick={() => handleSelect('beranda')}
          className="flex items-center gap-2.5 sm:gap-3 text-left shrink-0 group focus-visible:rounded-lg"
          aria-label="Kembali ke Beranda SAHABAT BK"
        >
          <SchoolCrest className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <div className="leading-none">
            <div className="text-base sm:text-lg font-extrabold tracking-tight text-[#064E3B] whitespace-nowrap">
              {schoolIdentity.portalName}
            </div>
            <div className="text-[10px] sm:text-[11px] font-semibold text-[#075E4B]/85 whitespace-nowrap mt-1">
              {schoolIdentity.portalFullName}
            </div>
          </div>
        </button>

        {/* Desktop Navigation (Right) */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-1 xl:gap-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative px-2.5 xl:px-3 py-2 text-[13px] xl:text-sm font-semibold rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#064E3B] bg-[#D1FAE5]/75'
                    : 'text-[#142D4E]/85 hover:text-[#064E3B] hover:bg-[#064E3B]/6'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                <span
                  className={`absolute bottom-1 left-2.5 right-2.5 h-0.5 rounded-full bg-[#10B981] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>

        {/* Mobile Hamburger Trigger */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#064E3B]/15 bg-white/80 text-[#064E3B] hover:bg-[#D1FAE5]/50 transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#064E3B]/10 bg-[#FAF9F4]/98 backdrop-blur-md px-4 py-3 shadow-lg">
          <div className="text-[11px] font-semibold text-[#075E4B] px-2 pb-2 border-b border-[#064E3B]/10 mb-2">
            {schoolIdentity.schoolName}
          </div>
          <nav aria-label="Navigasi Mobile" className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`px-3 py-2.5 text-left text-sm font-semibold rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#064E3B] text-white'
                      : 'text-[#142D4E] hover:bg-[#D1FAE5]/60'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
