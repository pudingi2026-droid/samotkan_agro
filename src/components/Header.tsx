import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Lang, TranslationContent } from '../data/translations';

interface HeaderProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  t: TranslationContent;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onLangChange,
  t,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#directions', label: t.nav.directions },
    { href: '#advantages', label: t.nav.advantages },
    { href: '#process', label: t.nav.process },
    { href: '#contacts', label: t.nav.contacts },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-[#DEE2E6] shadow-xs'
          : 'bg-white border-[#E9ECEF]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 xl:h-20 flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#top"
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332] rounded-md"
        >
          <img
            src="/assets/aistudio/image_2754441c.png"
            alt={t.brand.name}
            className="h-12 sm:h-14 xl:h-16 w-auto object-contain mix-blend-multiply"
          />
          <span className="sr-only">{t.brand.name}</span>
        </a>

        {/* Zone 2: Center Navigation (Single-line on xl desktop) */}
        <nav
          aria-label="Primary"
          className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#212529]"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-[#343A40] hover:text-[#1B4332] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#1B4332] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332] rounded-xs"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher, Phone & Primary CTA */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Segmented UA / RU switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center bg-[#F1F3F5] p-0.5 rounded-lg border border-[#DEE2E6] shrink-0"
          >
            <button
              type="button"
              onClick={() => onLangChange('ua')}
              aria-pressed={lang === 'ua'}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B4332] ${
                lang === 'ua'
                  ? 'bg-[#1B4332] text-white shadow-2xs'
                  : 'text-[#495057] hover:text-[#1B4332]'
              }`}
            >
              UA
            </button>
            <button
              type="button"
              onClick={() => onLangChange('ru')}
              aria-pressed={lang === 'ru'}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B4332] ${
                lang === 'ru'
                  ? 'bg-[#1B4332] text-white shadow-2xs'
                  : 'text-[#495057] hover:text-[#1B4332]'
              }`}
            >
              RU
            </button>
          </div>

          {/* Phone Number (visible on md+) */}
          <a
            href={t.header.phoneHref}
            className="hidden md:flex items-center gap-1.5 text-sm font-semibold font-mono tabular-nums text-[#1B4332] hover:text-[#122E22] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332] rounded-xs"
          >
            <Phone className="w-4 h-4 text-[#D4A373] shrink-0" aria-hidden="true" />
            <span>{t.header.phoneDisplay}</span>
          </a>

          {/* Primary Header CTA (direct phone call, visible on sm+) */}
          <a
            href={t.header.phoneHref}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#122E22] bg-[#E9C46A] hover:bg-[#D4A373] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-2xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            {t.header.orderCall}
          </a>

          {/* Mobile/Tablet Menu Toggle (< xl) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.header.closeMenu : t.header.openMenu}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DEE2E6] text-[#1B4332] hover:bg-[#F1F3F5] transition-colors shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-[#E9ECEF] px-4 sm:px-6 py-5 shadow-lg">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-3 px-3 text-base font-medium text-[#212529] hover:text-[#1B4332] hover:bg-[#F8F9FA] rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#E9ECEF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <a
              href={t.header.phoneHref}
              className="inline-flex items-center gap-2 py-2 text-base font-semibold font-mono tabular-nums text-[#1B4332]"
            >
              <Phone className="w-4 h-4 text-[#D4A373]" aria-hidden="true" />
              <span>{t.header.phoneDisplay}</span>
            </a>
            <a
              href={t.header.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#122E22] bg-[#E9C46A] hover:bg-[#D4A373] rounded-lg transition-colors"
            >
              {t.header.orderCall}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
