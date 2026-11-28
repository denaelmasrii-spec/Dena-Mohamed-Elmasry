import React, { useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import type { Locale } from '../data/types';
import { portfolioData } from '../utils/portfolio';
import { bstring, uiCopy } from '../data/translations';

interface HeaderProps {
  locale: Locale;
  activeSection: string;
  isHome: boolean;
  onToggleLocale: () => void;
  onNavigateHome: (anchor?: string) => void;
}

export function Header({
  locale,
  activeSection,
  isHome,
  onToggleLocale,
  onNavigateHome,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateHome(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/85 border-b border-[#E4E4E7]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href={locale === 'ar' ? '/ar' : '/'}
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateHome();
          }}
          className="font-editorial text-lg font-medium tracking-tight text-[#0D0D0F] whitespace-nowrap shrink-0 py-2"
        >
          {bstring(portfolioData.person.shortName, locale)}
        </a>

        {/* Zone 2: Concise single-line navigation anchors */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-8">
          {portfolioData.nav.items.map((item) => {
            const isActive = isHome && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-2 text-sm whitespace-nowrap shrink-0 transition-colors duration-150 min-h-[44px] inline-flex items-center ${
                  isActive
                    ? 'text-[#0D0D0F] font-medium'
                    : 'text-[#52525B] hover:text-[#0D0D0F]'
                }`}
              >
                {item[locale]}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-2 inset-x-0 h-[1.5px] bg-[#0D0D0F] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language switch + Primary CV Action */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={uiCopy.langSwitchLabel[locale]}
            className="inline-flex items-center border border-[#E4E4E7] hover:border-[#0D0D0F] bg-[#F7F7F7] px-3.5 py-2 text-xs font-mono-label text-[#0D0D0F] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer min-h-[44px]"
          >
            <span className={locale === 'en' ? 'font-semibold underline underline-offset-4' : 'text-[#52525B]'}>
              EN
            </span>
            <span className="mx-2 text-[#71717A]" aria-hidden="true">
              |
            </span>
            <span className={locale === 'ar' ? 'font-semibold underline underline-offset-4' : 'text-[#52525B]'}>
              العربية
            </span>
          </button>

          <a
            href={portfolioData.person.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0D0D0F] text-white border-[1.5px] border-[#0D0D0F] hover:bg-white hover:text-[#0D0D0F] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 min-h-[44px]"
          >
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{bstring(portfolioData.nav.cvButton, locale)}</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={uiCopy.langSwitchLabel[locale]}
            className="inline-flex items-center border border-[#E4E4E7] bg-[#F7F7F7] px-2.5 py-2 text-xs font-mono-label text-[#0D0D0F] whitespace-nowrap min-h-[44px]"
          >
            {locale === 'en' ? 'العربية' : 'EN'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? uiCopy.menuClose[locale] : uiCopy.menuOpen[locale]}
            className="inline-flex items-center justify-center w-11 h-11 border border-[#E4E4E7] text-[#0D0D0F] bg-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E4E4E7] bg-white px-5 py-5 space-y-3">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {portfolioData.nav.items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="py-3 text-base font-medium text-[#0D0D0F] border-b border-[#E4E4E7]/60 min-h-[44px] flex items-center"
              >
                {item[locale]}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <a
              href={portfolioData.person.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0D0D0F] text-white border-[1.5px] border-[#0D0D0F] px-4 py-3 text-sm font-medium min-h-[44px]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{bstring(portfolioData.nav.cvButton, locale)}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
