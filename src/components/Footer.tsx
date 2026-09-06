import React from 'react';
import { PageId } from '../types';
import { BRAND_ASSETS, CONTACT_INFO, REGISTRATION_INFO } from '../data/organizationData';
import { Heart, MapPin, Phone, Mail, Globe, ExternalLink, ArrowRight, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear() || 2026;

  const handleLinkClick = (e: React.MouseEvent, pageId: PageId) => {
    e.preventDefault();
    onNavigate(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="relative bg-[#1a142e] border-t border-purple-900/40 text-slate-300 pt-16 pb-12 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-purple-600/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Col 1: Brand Info & CAC Registration */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_ASSETS.logo}
                alt="CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE Logo"
                className="w-12 h-12 rounded-full object-cover p-0.5 bg-white shadow-md shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-white tracking-tight uppercase">
                  Connecting Hearts of Women
                </h3>
                <p className="text-[11px] sm:text-xs uppercase tracking-wider text-amber-300 font-semibold">
                  For Positive Change Initiative
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Empowering women and girls to overcome difficult and exploitative circumstances, rebuild their lives with dignity, strengthen faith in God, and launch sustainable livelihoods.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <span className="inline-flex items-center gap-2 text-xs text-purple-200 bg-purple-900/70 px-3 py-1.5 rounded-xl border border-purple-700/50 w-fit">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>CAC Reg Date: <strong>{REGISTRATION_INFO.cacRegistrationDate}</strong></span>
              </span>
              <span className="inline-flex items-center gap-2 text-xs text-purple-200 bg-purple-900/70 px-3 py-1.5 rounded-xl border border-purple-700/50 w-fit">
                <span>Registration Number: <strong className="text-amber-300 font-mono font-bold">{REGISTRATION_INFO.registrationNumber}</strong></span>
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="font-display font-semibold text-white text-base mb-4 tracking-wide border-l-2 border-pink-500 pl-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  id="footer-nav-home"
                  href="index.html"
                  onClick={(e) => handleLinkClick(e, 'home')}
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a
                  id="footer-nav-about"
                  href="about.html"
                  onClick={(e) => handleLinkClick(e, 'about')}
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
                  <span>About Us & Trustees</span>
                </a>
              </li>
              <li>
                <a
                  id="footer-nav-blooming-dames"
                  href="blooming-dames.html"
                  onClick={(e) => handleLinkClick(e, 'blooming-dames')}
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
                  <span>Blooming Dames Centre</span>
                </a>
              </li>
              <li>
                <a
                  id="footer-nav-projects"
                  href="projects.html"
                  onClick={(e) => handleLinkClick(e, 'projects')}
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
                  <span>Projects & Outreach</span>
                </a>
              </li>
              <li>
                <a
                  id="footer-nav-privacy"
                  href="privacy.html"
                  onClick={(e) => handleLinkClick(e, 'privacy')}
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
                  <span>Privacy Policy</span>
                </a>
              </li>
              <li>
                <a
                  id="footer-nav-contact"
                  href="contact.html"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
                  <span>Contact Us</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Centre Info */}
          <div>
            <h4 className="font-display font-semibold text-white text-base mb-4 tracking-wide border-l-2 border-amber-500 pl-2">
              Centre & Contact
            </h4>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-white block">{CONTACT_INFO.centreName}</strong>
                  {CONTACT_INFO.address}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-pink-400 shrink-0" />
                <a href={`tel:${CONTACT_INFO.primaryPhone}`} className="hover:text-amber-300 transition-colors">
                  {CONTACT_INFO.primaryPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-pink-400 shrink-0" />
                <a
                  id="footer-email-link"
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-amber-300 hover:text-amber-200 font-bold underline underline-offset-2 transition-colors text-xs sm:text-sm bg-gradient-to-r from-purple-900/90 to-pink-900/60 px-2.5 py-1 rounded-lg border border-amber-400/60 shadow-md inline-flex items-center gap-1.5"
                >
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-pink-400 shrink-0" />
                <span className="text-slate-200">{CONTACT_INFO.website}</span>
              </div>
            </div>
          </div>

          {/* Col 4: Partner & Urgent Cause */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-white text-base mb-4 tracking-wide border-l-2 border-emerald-500 pl-2">
              Project 100/10 Focus
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              We require an average of <span className="text-amber-300 font-semibold">₦150,000/month</span> to sponsor a lady’s feeding, shelter, healthcare, psychological healing, and vocational education.
            </p>
            <div className="p-3.5 rounded-xl bg-purple-900/40 border border-purple-700/40">
              <p className="text-xs text-purple-200 font-medium mb-1">Partner Organization:</p>
              <p className="text-xs text-white font-semibold">{CONTACT_INFO.papdwi.name}</p>
              <a
                href={`mailto:${CONTACT_INFO.papdwi.email}`}
                className="text-xs text-slate-300 hover:text-white underline inline-flex items-center gap-1 mt-1 transition-colors"
              >
                <span>{CONTACT_INFO.papdwi.email}</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-purple-900/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p id="copyright-text">
            © {currentYear} <span className="text-slate-200">CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE</span> (CAC Reg No: {REGISTRATION_INFO.registrationNumber} • Registered: {REGISTRATION_INFO.cacRegistrationDate}). All rights reserved.
          </p>
          <p id="credit-text" className="flex items-center gap-1">
            <span>Website designed and created by</span>
            <a
              id="designer-portfolio-link"
              href="https://www.folarinsoyode.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300 hover:text-amber-200 font-medium underline underline-offset-2 transition-colors inline-flex items-center gap-0.5"
            >
              <span>Visionpreneur</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
