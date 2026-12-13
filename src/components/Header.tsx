import { useState } from 'react';
import { SafeImage } from './SafeImage';
import {
  DEFAULT_WHATSAPP_URL,
  Language,
  PageRoute,
  STITCH_IMAGES,
  UI_COPY,
} from '../data/content';

interface HeaderProps {
  currentPage: PageRoute;
  language: Language;
  onToggleLanguage: () => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  signedInPhone: string | null;
}

export function Header({
  currentPage,
  language,
  onToggleLanguage,
  onNavigate,
  signedInPhone,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = UI_COPY[language];

  const handleNavClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-obsidian/95 backdrop-blur border-b border-celestial-gold/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-between gap-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home', 'top');
          }}
          className="flex items-center gap-3 shrink-0"
        >
          <SafeImage
            src={STITCH_IMAGES.logo}
            alt="Vashikaran emblem"
            className="w-10 h-10 rounded-full object-cover border border-celestial-gold"
          />
          <div>
            <span className="font-playfair text-xl font-bold text-celestial-gold block leading-none">
              {copy.brandName}
            </span>
            <span className="text-xs text-ivory-muted block mt-0.5">
              {copy.brandSubtitle}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-ivory-muted"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'top');
            }}
            className={
              currentPage === 'home'
                ? 'text-celestial-gold border-b-2 border-celestial-gold pb-1 whitespace-nowrap shrink-0'
                : 'hover:text-ivory transition-colors whitespace-nowrap shrink-0'
            }
          >
            {copy.nav.home}
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('services');
            }}
            className={
              currentPage === 'services'
                ? 'text-celestial-gold border-b-2 border-celestial-gold pb-1 whitespace-nowrap shrink-0'
                : 'hover:text-ivory transition-colors whitespace-nowrap shrink-0'
            }
          >
            {copy.nav.services}
          </a>
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'pricing');
            }}
            className="hover:text-ivory transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.pricing}
          </a>
          <a
            href="#testimonials"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'testimonials');
            }}
            className="hover:text-ivory transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.clients}
          </a>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'faq');
            }}
            className="hover:text-ivory transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.faq}
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'contact');
            }}
            className="hover:text-ivory transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label="Switch language between English and Hindi"
            className="hidden sm:inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full border border-celestial-gold/40 text-celestial-gold hover:bg-celestial-gold/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className={language === 'en' ? 'font-bold underline underline-offset-2' : 'opacity-75'}>
              EN
            </span>
            <span aria-hidden="true">/</span>
            <span className={language === 'hi' ? 'font-bold underline underline-offset-2' : 'opacity-75'}>
              हिन्दी
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('signin')}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full border border-celestial-gold/40 text-ivory text-xs sm:text-sm font-medium hover:border-celestial-gold hover:text-celestial-gold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              account_circle
            </span>
            <span>{signedInPhone ? copy.nav.signedIn : copy.nav.signIn}</span>
          </button>

          <a
            href={DEFAULT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-celestial-gold text-obsidian text-sm font-bold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              chat
            </span>
            <span>{copy.nav.whatsappEnquiry}</span>
          </a>

          <button
            id="web-menu-btn"
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-midnight text-ivory border border-celestial-gold/30 cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="web-mobile-nav"
          aria-label="Mobile navigation"
          className="lg:hidden px-6 sm:px-8 pb-4 pt-2 border-t border-celestial-gold/20 bg-obsidian flex flex-col gap-2"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'top');
            }}
            className={`text-sm font-medium py-1.5 ${
              currentPage === 'home' ? 'text-celestial-gold' : 'text-ivory-muted'
            }`}
          >
            {copy.nav.home}
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('services');
            }}
            className={`text-sm font-medium py-1.5 ${
              currentPage === 'services' ? 'text-celestial-gold' : 'text-ivory-muted'
            }`}
          >
            {copy.nav.services}
          </a>
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'pricing');
            }}
            className="text-sm font-medium text-ivory-muted py-1.5"
          >
            {copy.nav.pricing}
          </a>
          <a
            href="#testimonials"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'testimonials');
            }}
            className="text-sm font-medium text-ivory-muted py-1.5"
          >
            {copy.nav.clients}
          </a>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'faq');
            }}
            className="text-sm font-medium text-ivory-muted py-1.5"
          >
            {copy.nav.faq}
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'contact');
            }}
            className="text-sm font-medium text-ivory-muted py-1.5"
          >
            {copy.nav.contact}
          </a>
          <button
            type="button"
            onClick={() => handleNavClick('signin')}
            className="text-left text-sm font-medium text-ivory-muted py-1.5 cursor-pointer"
          >
            {signedInPhone ? copy.nav.signedIn : copy.nav.signIn}
          </button>
          <div className="pt-2 flex items-center justify-between border-t border-celestial-gold/15">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="text-xs font-medium px-3 py-1.5 rounded-full border border-celestial-gold/40 text-celestial-gold cursor-pointer"
            >
              {language === 'en' ? 'Switch to हिन्दी' : 'Switch to English'}
            </button>
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-celestial-gold text-obsidian text-xs font-bold"
            >
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                chat
              </span>
              <span>{copy.nav.whatsappEnquiry}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
