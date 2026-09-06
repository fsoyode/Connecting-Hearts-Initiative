import React from 'react';
import { PageId } from '../types';
import { BRAND_ASSETS, TRUSTEES, ADVISORY_BOARD, REGISTRATION_INFO } from '../data/organizationData';
import { Heart, Compass, Target, Users, Sparkles, Instagram, Linkedin, Facebook, Mail, Phone, ExternalLink, ShieldCheck } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full pt-20">
      {/* =========================================================================
          HERO BANNER
          Full width H3.png with clean gradient overlay and title
         ========================================================================= */}
      <section id="about-hero-banner" className="relative h-72 sm:h-96 w-full flex items-center justify-center overflow-hidden">
        <img
          src={BRAND_ASSETS.aboutBanner}
          alt="CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE Banner"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-purple-950/60 to-black/50" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 text-pink-300" />
            <span>Our Foundation & Leadership</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            About Us
          </h1>
          <p className="text-sm sm:text-base text-purple-100 font-light max-w-2xl mx-auto">
            15 years of transforming hearts, cultivating dignity, and pioneering sustainable empowerment for women and youth.
          </p>
        </div>
      </section>

      {/* =========================================================================
          SECTION 1: OUR HISTORY, MISSION & CORE ACTIVITIES
         ========================================================================= */}
      <section id="history-section" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fcfaff] via-[#f5ebfc] to-[#f9f2fe] relative overflow-hidden">
        {/* Decorative ambient color spots */}
        <div className="absolute top-10 -left-20 w-80 h-80 bg-purple-300/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 -right-20 w-80 h-80 bg-pink-300/25 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto space-y-16 z-10">
          {/* History Editorial Block */}
          <div className="p-8 sm:p-12 rounded-3xl bg-white/95 backdrop-blur-sm border-2 border-purple-100/90 shadow-2xl shadow-purple-900/10 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-purple-600/30">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Our History
                </h2>
                <p className="text-xs text-purple-700 font-semibold tracking-wider uppercase">15 Years of Transformative Impact</p>
              </div>
            </div>
            <div className="space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed font-light">
              <p>
                <strong className="text-purple-950 font-semibold">CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE</strong> started informally about 15 years ago, when the visioner had a burden to see women excel in life and fulfill their God-given potential irrespective of the challenges they were facing.
              </p>
              <p>
                She invited her friends to join in praying, and this gave birth to the first Connecting Hearts women's conference in 2010. The organization was formally registered with the Corporate Affairs Commission (CAC) of the Federal Republic of Nigeria on <strong>December 8, 2011</strong> under Registration Number <strong>RC 48906</strong>.
              </p>
              <p>
                Since then, the organization has evolved into a vital beacon of faith, rehabilitation, environmental stewardship, and sustainable enterprise across Nigeria, directly impacting hundreds of vulnerable women, survivors, and secondary school pupils.
              </p>
            </div>

            {/* Official CAC Registration Credentials Badge */}
            <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-purple-50 via-pink-50/50 to-white border-2 border-purple-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-700 text-white flex items-center justify-center shrink-0 shadow-md">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Corporate Affairs Commission (CAC) Registered
                  </h4>
                  <p className="text-xs text-slate-600">
                    Official Registered Non-Governmental Organization • Federal Republic of Nigeria
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="font-mono bg-white px-3 py-1.5 rounded-lg border border-purple-200 text-purple-900 font-bold tracking-wide shadow-sm">
                  {REGISTRATION_INFO.registrationNumber}
                </span>
                <span className="text-slate-700 font-medium bg-purple-100/70 px-3 py-1.5 rounded-lg border border-purple-200">
                  Registered: {REGISTRATION_INFO.cacRegistrationDate}
                </span>
              </div>
            </div>
          </div>

          {/* Mission & Core Activities Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div
              id="mission-card"
              className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-pink-100/90 shadow-xl shadow-pink-900/5 hover:shadow-2xl hover:border-pink-300 transition-all flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-pink-500 to-rose-500" />
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-white mb-6 shadow-md shadow-pink-500/30">
                  <Target className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-900 mb-3">
                  Mission
                </h3>
                <p className="text-slate-700 text-base leading-relaxed">
                  To promote sustainable human development by connecting women to knowledge, experiences, and resources that empower them to improve their quality of life and create positive change in their families and communities.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-pink-100 flex items-center gap-2 text-xs text-pink-700 font-bold uppercase tracking-wider">
                <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500" />
                <span>Dignity • Faith • Sustainability • Community</span>
              </div>
            </div>

            {/* Core Activities */}
            <div
              id="activities-card"
              className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-amber-100/90 shadow-xl shadow-amber-900/5 hover:shadow-2xl hover:border-amber-300 transition-all flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-500 to-orange-500" />
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white mb-6 shadow-md shadow-amber-500/30">
                  <Sparkles className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-900 mb-3">
                  Core Activities
                </h3>
                <p className="text-slate-700 text-base leading-relaxed">
                  The core activities of the organization are <strong className="text-amber-950 font-semibold">youth and women's economic empowerment</strong> and <strong className="text-amber-950 font-semibold">environmental management</strong>.
                </p>
              </div>
              <ul className="mt-8 pt-4 border-t border-amber-100 space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                <li className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 shadow-sm" />
                  <span>Vocational mastery & micro-enterprise launch</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 shadow-sm" />
                  <span>Climate change adaptation & tree propagation</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Advisory Board Section */}
          <div id="advisory-board-section" className="space-y-8 pt-4">
            <div className="text-center space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200 text-purple-900 text-xs font-semibold uppercase tracking-wider shadow-sm">
                <Users className="w-3.5 h-3.5 text-purple-700" />
                <span>Governance & Wisdom</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                Advisory Board
              </h2>
              <p className="text-sm text-slate-600 max-w-xl mx-auto">
                Distinguished spiritual leaders, entrepreneurs, and advocates providing seasoned guidance and moral counsel to CHI.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ADVISORY_BOARD.map((advisor, idx) => (
                <div
                  key={idx}
                  id={`advisor-card-${idx}`}
                  className="p-5 rounded-2xl bg-white border border-purple-200/80 shadow-md hover:shadow-xl hover:border-purple-400 hover:scale-[1.02] transition-all flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-600 to-amber-500 flex items-center justify-center font-bold text-white text-base shrink-0 shadow-md group-hover:scale-105 transition-transform">
                    {advisor.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-snug group-hover:text-purple-900 transition-colors">
                      {advisor.name}
                    </h4>
                    <p className="text-xs text-purple-700 font-medium mt-0.5">{advisor.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: BOARD OF TRUSTEES
          Individual full profile cards with uniform image heights & alignment
         ========================================================================= */}
      <section id="trustees-section" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f9f2fe] via-[#f4e8fa] to-[#fcfaff] border-t border-purple-100">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200 text-purple-900 text-xs font-semibold uppercase tracking-wider shadow-sm">
              <Users className="w-3.5 h-3.5 text-pink-600" />
              <span>Fiduciary Leadership</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Board of Trustees
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-light">
              Meet the visionary trustees providing executive leadership, strategic direction, and enduring commitment to women’s rehabilitation and economic empowerment.
            </p>
          </div>

          <div className="space-y-10">
            {TRUSTEES.map((trustee) => (
              <div
                key={trustee.id}
                id={`trustee-card-${trustee.id}`}
                className="rounded-3xl p-6 sm:p-8 lg:p-10 bg-white/95 backdrop-blur-sm border border-purple-200/90 shadow-xl shadow-purple-900/5 hover:shadow-2xl hover:border-purple-300 transition-all"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  {/* Trustee Image & Identity Column */}
                  <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
                    <div className="relative w-48 h-56 sm:w-52 sm:h-60 rounded-2xl overflow-hidden border-2 border-purple-200 shadow-md bg-slate-100 shrink-0">
                      <img
                        src={trustee.image}
                        alt={trustee.name}
                        className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-slate-900 tracking-tight">
                        {trustee.name}
                      </h3>
                      {trustee.role && (
                        <p className="text-xs sm:text-sm text-purple-700 font-semibold mt-0.5">
                          {trustee.role}
                        </p>
                      )}
                    </div>

                    {/* Social links for trustees if available (e.g. Dr. Tinu Smith) */}
                    {trustee.socialLinks && (
                      <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
                        {trustee.socialLinks.instagram && (
                          <a
                            href={trustee.socialLinks.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-purple-50 hover:bg-pink-600 text-purple-700 hover:text-white border border-purple-200 transition-colors"
                            aria-label={`${trustee.name} Instagram`}
                          >
                            <Instagram className="w-4 h-4" />
                          </a>
                        )}
                        {trustee.socialLinks.linkedin && (
                          <a
                            href={trustee.socialLinks.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-purple-50 hover:bg-blue-600 text-purple-700 hover:text-white border border-purple-200 transition-colors"
                            aria-label={`${trustee.name} LinkedIn`}
                          >
                            <Linkedin className="w-4 h-4" />
                          </a>
                        )}
                        {trustee.socialLinks.facebook && (
                          <a
                            href={trustee.socialLinks.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-purple-50 hover:bg-blue-700 text-purple-700 hover:text-white border border-purple-200 transition-colors"
                            aria-label={`${trustee.name} Facebook`}
                          >
                            <Facebook className="w-4 h-4" />
                          </a>
                        )}
                        {trustee.socialLinks.email && (
                          <a
                            href={`mailto:${trustee.socialLinks.email}`}
                            className="p-2 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white border border-purple-200 transition-colors"
                            aria-label={`${trustee.name} Email`}
                          >
                            <Mail className="w-4 h-4" />
                          </a>
                        )}
                        {trustee.socialLinks.phone && (
                          <a
                            href={`tel:${trustee.socialLinks.phone}`}
                            className="p-2 rounded-xl bg-purple-50 hover:bg-emerald-600 text-purple-700 hover:text-white border border-purple-200 transition-colors"
                            aria-label={`${trustee.name} Phone`}
                          >
                            <Phone className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Trustee Profile Biography Column */}
                  <div className="lg:col-span-8 space-y-3.5 text-slate-700 text-sm sm:text-base leading-relaxed">
                    {trustee.placeholder ? (
                      <div className="p-8 rounded-2xl bg-purple-50 border border-dashed border-purple-200 text-center text-slate-600">
                        <p className="italic font-light">{trustee.bio[0]}</p>
                      </div>
                    ) : (
                      trustee.bio.map((paragraph, pIdx) => (
                        <p key={pIdx} className="font-light text-slate-700">
                          {paragraph}
                        </p>
                      ))
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA to Projects */}
          <div className="pt-8 text-center">
            <button
              id="about-cta-projects"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 shadow-md transition-all hover:scale-105 cursor-pointer"
            >
              <span>Explore Our Impact Projects</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
