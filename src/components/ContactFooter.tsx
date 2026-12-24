import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import type { Locale } from '../data/types';
import { portfolioData } from '../utils/portfolio';
import { bstring, uiCopy } from '../data/translations';
import { Reveal } from './MotionPrimitives';

interface ContactFooterProps {
  locale: Locale;
  onNavigateContact: () => void;
}

export function ContactFooter({ locale, onNavigateContact }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const { contact, person } = portfolioData;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback copy method without window.alert
      const textarea = document.createElement('textarea');
      textarea.value = person.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer
      id="contact"
      className="dark-section bg-[#0D0D0F] dark:bg-[#0B0B0D] text-white dark:text-[#F4F4F5] pt-14 lg:pt-24 pb-4 sm:pb-6 overflow-x-clip transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#27272A]">
          <div className="lg:col-span-7">
            <p className="font-mono-label text-xs tracking-tight text-[#A1A1AA] mb-4">
              {uiCopy.sections.contactEyebrow[locale]}
            </p>
            <h2 className="font-editorial type-h1 font-medium tracking-tight text-white mb-6 max-w-[70ch]">
              {bstring(contact.headline, locale)}
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-[70ch] mb-8">
              {bstring(contact.availability, locale)}
            </p>

            {/* Action buttons: email + Download CV side-by-side, Send a message spanning exact combined width below */}
            <div className="w-full sm:w-fit flex flex-col">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-testid="copy-email-btn"
                  className="inline-flex items-center justify-between sm:justify-start gap-3 bg-white text-[#0D0D0F] border-[1.5px] border-white hover:bg-[#0D0D0F] hover:text-white px-5 py-3 text-sm font-mono-label transition-colors duration-150 cursor-pointer min-h-[44px] whitespace-nowrap"
                >
                  <span className="truncate">{person.email}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-sans font-medium border-s border-current/25 ps-3 shrink-0">
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{uiCopy.contact.copied[locale]}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{uiCopy.contact.copyEmail[locale]}</span>
                      </>
                    )}
                  </span>
                </button>

                <a
                  href={person.cv}
                  download="Dena_Elmasry_CV.pdf"
                  className="inline-flex items-center justify-center gap-2 bg-[#0D0D0F] text-white border-[1.5px] border-white/40 hover:border-white hover:bg-white hover:text-[#0D0D0F] px-6 py-3 text-sm font-medium transition-colors duration-150 whitespace-nowrap min-h-[44px]"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{bstring(portfolioData.nav.cvButton, locale)}</span>
                </a>
              </div>

              <a
                href={locale === 'ar' ? '/ar/contact' : '/contact'}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateContact();
                }}
                data-testid="footer-send-message-btn"
                className="group mt-3 w-full border border-white/80 text-white hover:bg-white hover:text-[#0D0D0F] py-3 px-5 text-[13px] font-medium flex items-center justify-center gap-2 transition-all duration-150 whitespace-nowrap min-h-[44px] cursor-pointer"
              >
                <span>{uiCopy.contact.sendMessage[locale]}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                >
                  →
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end">
            <h3 className="font-mono-label text-xs text-[#A1A1AA] mb-4">
              {uiCopy.contact.linksLabel[locale]}
            </h3>
            <ul className="divide-y divide-[#27272A] border-t border-b border-[#27272A]">
              {[
                { label: 'LinkedIn', href: person.links.linkedin },
                { label: 'Behance', href: person.links.behance },
                { label: 'Upwork', href: person.links.upwork },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-4 text-base text-white hover:text-zinc-300 transition-colors min-h-[44px]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] rtl:rotate-270" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="pt-8 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>{uiCopy.contact.copyright[locale]}</p>
          <p className="font-mono-label">{bstring(person.location, locale)}</p>
        </div>
      </div>

      {/* Oversized interactive monochrome footer wordmark */}
      <div
        dir="ltr"
        aria-hidden="true"
        data-testid="footer-wordmark"
        className="w-full max-w-[1200px] mx-auto px-6 sm:px-8 pt-4 sm:pt-8 pb-3 sm:pb-5 overflow-hidden"
      >
        <p className="font-sans font-bold uppercase leading-[0.88] tracking-[-0.02em] select-none w-full flex justify-between items-baseline whitespace-nowrap text-[clamp(2rem,8.4vw,7.4rem)]">
          {'DENA ELMASRY'.split('').map((char, idx) =>
            char === ' ' ? (
              <span key={`space-${idx}`} className="inline-block w-[0.22em] shrink-0">
                {'\u00A0'}
              </span>
            ) : (
              <span
                key={`${char}-${idx}`}
                className="inline-block text-zinc-800/90 hover:text-white hover:drop-shadow-[0_0_16px_rgba(255,255,255,0.25)] transition-[color,filter] duration-200 ease-out cursor-default"
              >
                {char}
              </span>
            )
          )}
        </p>
      </div>
    </footer>
  );
}
