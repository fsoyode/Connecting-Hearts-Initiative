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
  const headerBgClass = isHome
    ? isScrolled
      ? 'bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm'
      : 'bg-gradient-to-b from-black/40 via-black/10 to-transparent'
    : 'bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm';

  const isDarkHeader = isHome && !isScrolled;

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBgClass}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <a
              id="brand-logo-link"
              href="index.html"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-purple-400 rounded-lg p-1"
              aria-label="Connecting Hearts Initiative Home"
            >
              <div className="relative w-12 h-12 rounded-full overflow-hidden p-0.5 bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 shadow-md group-hover:scale-105 transition-transform duration-300">
                <img
                  src={BRAND_ASSETS.logo}
                  alt="Connecting Hearts Initiative Logo"
                  className="w-full h-full object-cover rounded-full bg-white"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className={`font-display font-bold text-base sm:text-lg tracking-tight transition-colors ${isDarkHeader ? 'text-white' : 'text-slate-900 group-hover:text-purple-700'}`}>
                  Connecting Hearts
                </span>
                <span className={`text-xs tracking-wider uppercase font-medium ${isDarkHeader ? 'text-purple-200' : 'text-purple-600'}`}>
                  Initiative
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav id="desktop-navigation" className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
            <div className={`flex items-center space-x-1 px-3 py-1.5 rounded-full border transition-colors ${
              isDarkHeader
                ? 'bg-black/30 backdrop-blur-md border-white/20 shadow-inner'
                : 'bg-purple-50/80 backdrop-blur-md border-purple-100 shadow-sm'
            }`}>
              {navLinks.map((link) => {
                const isActive = currentPage === link.id;
                return (
                  <a
                    key={link.id}
                    id={`nav-link-${link.id}`}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-purple-600 text-white shadow-sm font-semibold'
                        : isDarkHeader
                          ? 'text-white/90 hover:text-white hover:bg-white/15'
                          : 'text-slate-700 hover:text-purple-700 hover:bg-purple-100/70'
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
          <div className="hidden lg:flex items-center space-x-4">
            <a
              id="header-support-btn"
              href="blooming-dames.html#donate"
              onClick={(e) => handleLinkClick(e, 'blooming-dames')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 shadow-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Support Our Mission</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              id="mobile-menu-toggle-btn"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-purple-400 transition-colors ${
                isDarkHeader
                  ? 'bg-black/40 hover:bg-black/60 text-white border-white/20'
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
          className="lg:hidden bg-white/98 border-b border-purple-100 shadow-xl backdrop-blur-xl px-4 pt-3 pb-6 animate-fadeIn"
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
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    isActive
                      ? 'bg-purple-600 text-white font-semibold shadow-sm'
                      : 'text-slate-700 hover:bg-purple-50 hover:text-purple-700'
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
