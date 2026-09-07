import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { BRAND_ASSETS } from '../data/organizationData';
import { Menu, X, HeartHandshake, ArrowRight } from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: PageId; label: string; href: string }[] = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'about', label: 'About Us', href: 'about.html' },
    { id: 'blooming-dames', label: 'Blooming Dames', href: 'blooming-dames.html' },
    { id: 'projects', label: 'Projects', href: 'projects.html' },
    { id: 'privacy', label: 'Privacy Policy', href: 'privacy.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' },
  ];

  const handleLinkClick = (e: React.MouseEvent, pageId: PageId) => {
    e.preventDefault();
    onNavigate(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isHome = currentPage === 'home';
  const isDarkHeader = isHome && !isScrolled;

  const headerBgClass = isHome
    ? isScrolled
      ? 'bg-white/95 backdrop-blur-md border-b border-purple-100/90 shadow-md'
      : 'bg-transparent border-b border-transparent shadow-none'
    : 'bg-white/95 backdrop-blur-md border-b border-purple-100/90 shadow-sm';

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBgClass}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Only (No text name as requested) */}
          <div className="flex-shrink-0 flex items-center">
            <a
              id="brand-logo-link"
              href="index.html"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="flex items-center group focus:outline-none focus:ring-2 focus:ring-purple-400 rounded-full p-1 transition-transform"
              aria-label="CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE Home"
            >
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden p-0.5 bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 shadow-md group-hover:scale-105 transition-transform duration-300 shrink-0">
                <img
                  src={BRAND_ASSETS.logo}
                  alt="CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE Logo"
                  className="w-full h-full object-cover rounded-full bg-white"
                  referrerPolicy="no-referrer"
                />
              </div>
            </a>
          </div>

          {/* Desktop Navigation Links Menu - Visible on tablet (md) and desktop (lg/xl) */}
          <nav id="desktop-navigation" className="hidden md:flex items-center space-x-1" aria-label="Main Navigation">
            <div
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-full border transition-all duration-300 ${
                isDarkHeader
                  ? 'bg-black/55 backdrop-blur-md border-white/25 shadow-lg shadow-black/30'
                  : 'bg-purple-50/90 backdrop-blur-md border-purple-100 shadow-sm'
              }`}
            >
              {navLinks.map((link) => {
                const isActive = currentPage === link.id;
                return (
                  <a
                    key={link.id}
                    id={`nav-link-${link.id}`}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`px-3 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ease-out ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                        : isDarkHeader
                          ? 'text-white/95 hover:text-amber-300 hover:bg-white/20 hover:scale-105 active:scale-95'
                          : 'text-slate-700 hover:text-purple-700 hover:bg-purple-100/80 hover:scale-105 active:scale-95'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </nav>

          {/* Right Action CTA */}
          <div className="hidden xl:flex items-center space-x-3">
            <a
              id="header-support-btn"
              href="blooming-dames.html#donate"
              onClick={(e) => handleLinkClick(e, 'blooming-dames')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 shadow-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Support Our Mission</span>
            </a>
          </div>

          {/* Mobile Menu Button - Shown when screen width is below md */}
          <div className="flex md:hidden">
            <button
              id="mobile-menu-toggle-btn"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-purple-400 transition-colors ${
                isDarkHeader
                  ? 'bg-black/50 hover:bg-black/70 text-white border-white/25'
                  : 'bg-purple-50 hover:bg-purple-100 text-slate-800 border-purple-200'
              }`}
              aria-controls="mobile-menu"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-white/98 border-b border-purple-100 shadow-xl backdrop-blur-xl px-4 pt-3 pb-6 animate-fadeIn"
        >
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <a
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-sm'
                      : 'text-slate-800 hover:bg-purple-100/70 hover:text-purple-700'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{link.label}</span>
                  <ArrowRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                </a>
              );
            })}
            <div className="pt-3">
              <a
                id="mobile-donate-btn"
                href="blooming-dames.html#donate"
                onClick={(e) => handleLinkClick(e, 'blooming-dames')}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-semibold bg-gradient-to-r from-purple-600 to-pink-600 shadow-md"
              >
                <HeartHandshake className="w-5 h-5" />
                <span>Support Our Mission / Donate</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
