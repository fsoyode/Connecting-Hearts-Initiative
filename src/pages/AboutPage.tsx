import React from 'react';
import { PageId } from '../types';
import { BRAND_ASSETS, TRUSTEES, ADVISORY_BOARD } from '../data/organizationData';
import { Heart, Compass, Target, Users, Sparkles, Instagram, Linkedin, Facebook, Mail, Phone, ExternalLink } from 'lucide-react';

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
          alt="Connecting Hearts Initiative Banner"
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
      <section id="history-section" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fcfbfe] via-[#f7f3fc] to-[#fcfbfe]">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* History Editorial Block */}
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-900/5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-100 border border-purple-200 flex items-center justify-center text-purple-700">
                <Compass className="w-5 h-5" />
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                Our History
              </h2>
            </div>
            <div className="space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed font-light">
              <p>
                <strong>Connecting Hearts of Women for Positive Change Initiative</strong> (aka <strong>Connecting Hearts Initiative / CHI</strong>) started informally about 15 years ago, when the visioner had a burden to see women excel in life and fulfill their God-given potential irrespective of the challenges they were facing.
              </p>
              <p>
                She invited her friends to join in praying, and this gave birth to the first Connecting Hearts women's conference in 2010. The organization was formally registered in 2011 with the Corporate Affairs Commission of Nigeria.
              </p>
              <p>
                Since then, CHI has evolved into a vital beacon of faith, rehabilitation, environmental stewardship, and sustainable enterprise across Nigeria, directly impacting hundreds of vulnerable women, survivors, and secondary school pupils.
              </p>
            </div>
          </div>

          {/* Mission & Core Activities Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div
              id="mission-card"
              className="p-8 rounded-3xl bg-white border border-purple-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-pink-50 border border-pink-200 flex items-center justify-center text-pink-700 mb-6 shadow-sm">
                  <Target className="w-6 h-6 text-pink-600" />
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-900 mb-3">
                  Mission
                </h3>
                <p className="text-slate-700 text-base leading-relaxed">
                  To promote sustainable human development of youth and women, by connecting them to knowledge, experience, and resources necessary to improve their quality of life and environment.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-purple-50 text-xs text-purple-700 font-semibold uppercase tracking-wider">
                Dignity • Faith • Sustainability • Community
              </div>
            </div>

            {/* Core Activities */}
            <div
              id="activities-card"
              className="p-8 rounded-3xl bg-white border border-purple-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 mb-6 shadow-sm">
                  <Sparkles className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-900 mb-3">
                  Core Activities
                </h3>
                <p className="text-slate-700 text-base leading-relaxed">
                  The core activities of the organization are <strong>youth and women's economic empowerment</strong> and <strong>environmental management</strong>.
                </p>
              </div>
              <ul className="mt-6 pt-4 border-t border-purple-50 space-y-2 text-xs sm:text-sm text-slate-600 font-medium">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-pink-500" />
                  <span>Vocational mastery & micro-enterprise launch</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span>Climate change adaptation & tree propagation</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Advisory Board Section */}
          <div id="advisory-board-section" className="space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 border border-purple-200 text-purple-800 text-xs font-semibold uppercase tracking-wider">
                <Users className="w-3.5 h-3.5 text-purple-700" />
                <span>Governance & Wisdom</span>
              </div>
              <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight">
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
                  className="p-5 rounded-2xl bg-white border border-purple-100 shadow-sm hover:shadow-md hover:border-purple-300 transition-all flex items-center gap-4"
                >
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center font-bold text-white text-base shrink-0 shadow-sm">
                    {advisor.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm sm:text-base leading-snug">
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
      <section id="trustees-section" className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-purple-50">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200 text-purple-800 text-xs font-semibold uppercase tracking-wider">
              <Users className="w-3.5 h-3.5 text-pink-600" />
              <span>Fiduciary Leadership</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Board of Trustees
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
              Meet the visionary trustees providing executive leadership, strategic direction, and enduring commitment to women’s rehabilitation and economic empowerment.
            </p>
          </div>

          <div className="space-y-10">
            {TRUSTEES.map((trustee) => (
              <div
                key={trustee.id}
                id={`trustee-card-${trustee.id}`}
                className="rounded-3xl p-6 sm:p-8 lg:p-10 bg-[#fbf9fe] border border-purple-100 shadow-sm hover:shadow-md transition-all"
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
