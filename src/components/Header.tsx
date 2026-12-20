import React, { useState } from 'react';
import { Menu, X, Download, Moon, Sun } from 'lucide-react';
import type { Locale } from '../data/types';
import { portfolioData } from '../utils/portfolio';
import { bstring, uiCopy } from '../data/translations';

interface HeaderProps {
  locale: Locale;
  theme: 'light' | 'dark';
  activeSection: string;
  isHome: boolean;
  isContact?: boolean;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
  onNavigateHome: (anchor?: string) => void;
  onNavigateContact?: () => void;
}

export function Header({
  locale,
  theme,
  activeSection,
  isHome,
  isContact = false,
  onToggleLocale,
  onToggleTheme,
  onNavigateHome,
  onNavigateContact,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (id === 'contact' && onNavigateContact) {
      onNavigateContact();
      return;
    }
    onNavigateHome(id);
  };

  const isDark = theme === 'dark';
  const toggleThemeLabel = isDark
    ? locale === 'ar'
      ? 'التبديل إلى الوضع الفاتح'
      : 'Switch to light mode'
    : locale === 'ar'
      ? 'التبديل إلى الوضع الداكن'
      : 'Switch to dark mode';

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/85 dark:bg-[#0B0B0D]/85 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-300">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href={locale === 'ar' ? '/ar' : '/'}
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateHome();
          }}
          className="font-editorial text-lg font-medium tracking-tight text-[#0D0D0F] dark:text-[#F4F4F5] whitespace-nowrap shrink-0 py-2 transition-colors duration-300"
        >
          {bstring(portfolioData.person.shortName, locale)}
        </a>

        {/* Zone 2: Concise single-line navigation anchors */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-8">
          {portfolioData.nav.items.map((item) => {
            const isActive =
              item.id === 'contact'
                ? isContact || (isHome && activeSection === 'contact')
                : isHome && activeSection === item.id;
            const href =
              item.id === 'contact'
                ? locale === 'ar'
                  ? '/ar/contact'
                  : '/contact'
                : `#${item.id}`;
            return (
              <a
                key={item.id}
                href={href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-2 text-sm whitespace-nowrap shrink-0 transition-colors duration-150 min-h-[44px] inline-flex items-center ${
                  isActive
                    ? 'text-[#0D0D0F] dark:text-[#F4F4F5] font-medium'
                    : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0D0D0F] dark:hover:text-[#F4F4F5]'
                }`}
              >
                {item[locale]}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-2 inset-x-0 h-[1.5px] bg-[#0D0D0F] dark:bg-[#F4F4F5] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + Language switch + Primary CV Action */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            data-testid="theme-toggle-btn"
            aria-label={toggleThemeLabel}
            aria-pressed={isDark}
            title={toggleThemeLabel}
            className="relative w-9 h-9 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] text-[#0D0D0F] dark:text-[#F4F4F5] hover:border-[#0D0D0F] dark:hover:border-[#F4F4F5] flex items-center justify-center transition-colors duration-200 cursor-pointer shrink-0"
          >
            <Moon
              className={`w-4 h-4 absolute transition-all duration-300 ease-out ${
                isDark ? 'opacity-0 -rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
              }`}
              aria-hidden="true"
            />
            <Sun
              className={`w-4 h-4 absolute transition-all duration-300 ease-out ${
                isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'
              }`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={uiCopy.langSwitchLabel[locale]}
            className="inline-flex items-center border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#0D0D0F] dark:hover:border-[#F4F4F5] bg-[#F7F7F7] dark:bg-[#121215] px-3.5 py-2 text-xs font-mono-label text-[#0D0D0F] dark:text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer min-h-[44px]"
          >
            <span
              className={
                locale === 'en'
                  ? 'font-semibold underline underline-offset-4'
                  : 'text-[#52525B] dark:text-[#A1A1AA]'
              }
            >
              EN
            </span>
            <span className="mx-2 text-[#71717A]" aria-hidden="true">
              |
            </span>
            <span
              className={
                locale === 'ar'
                  ? 'font-semibold underline underline-offset-4'
                  : 'text-[#52525B] dark:text-[#A1A1AA]'
              }
            >
              العربية
            </span>
          </button>

          <a
            href={portfolioData.person.cv}
            download="Dena_Elmasry_CV.pdf"
            className="inline-flex items-center gap-2 bg-[#0D0D0F] dark:bg-[#F4F4F5] text-white dark:text-[#0B0B0D] border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5] hover:bg-white hover:text-[#0D0D0F] dark:hover:bg-[#0B0B0D] dark:hover:text-[#F4F4F5] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 min-h-[44px]"
          >
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{bstring(portfolioData.nav.cvButton, locale)}</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            data-testid="theme-toggle-btn-mobile"
            aria-label={toggleThemeLabel}
            aria-pressed={isDark}
            className="relative w-9 h-9 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] text-[#0D0D0F] dark:text-[#F4F4F5] flex items-center justify-center transition-colors duration-200 cursor-pointer shrink-0"
          >
            <Moon
              className={`w-4 h-4 absolute transition-all duration-300 ease-out ${
                isDark ? 'opacity-0 -rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
              }`}
              aria-hidden="true"
            />
            <Sun
              className={`w-4 h-4 absolute transition-all duration-300 ease-out ${
                isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'
              }`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={uiCopy.langSwitchLabel[locale]}
            className="inline-flex items-center border border-[#E4E4E7] dark:border-[#27272A] bg-[#F7F7F7] dark:bg-[#121215] px-2.5 py-2 text-xs font-mono-label text-[#0D0D0F] dark:text-[#F4F4F5] whitespace-nowrap min-h-[44px] transition-colors"
          >
            {locale === 'en' ? 'العربية' : 'EN'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? uiCopy.menuClose[locale] : uiCopy.menuOpen[locale]}
            className="inline-flex items-center justify-center w-11 h-11 border border-[#E4E4E7] dark:border-[#27272A] text-[#0D0D0F] dark:text-[#F4F4F5] bg-white dark:bg-[#121215] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] px-5 py-5 space-y-3 transition-colors duration-300">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {portfolioData.nav.items.map((item) => {
              const href =
                item.id === 'contact'
                  ? locale === 'ar'
                    ? '/ar/contact'
                    : '/contact'
                  : `#${item.id}`;
              return (
                <a
                  key={item.id}
                  href={href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="py-3 text-base font-medium text-[#0D0D0F] dark:text-[#F4F4F5] border-b border-[#E4E4E7]/60 dark:border-[#27272A] min-h-[44px] flex items-center"
                >
                  {item[locale]}
                </a>
              );
            })}
          </nav>
          <div className="pt-2">
            <a
              href={portfolioData.person.cv}
              download="Dena_Elmasry_CV.pdf"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0D0D0F] dark:bg-[#F4F4F5] text-white dark:text-[#0B0B0D] border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5] px-4 py-3 text-sm font-medium min-h-[44px]"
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
