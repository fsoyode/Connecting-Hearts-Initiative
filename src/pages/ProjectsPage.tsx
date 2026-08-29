import React from 'react';
import { PageId } from '../types';
import { BRAND_ASSETS, PROJECTS } from '../data/organizationData';
import {
  Sparkles,
  TreePine,
  Heart,
  Calendar,
  GraduationCap,
  Droplets,
  TrendingUp,
  Coins,
  Wind,
  Apple,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

interface ProjectsPageProps {
  onNavigate: (page: PageId) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const climateProject = PROJECTS[0];
  const bloomingProject = PROJECTS[1];
  const conferenceProject = PROJECTS[2];
  const hubProject = PROJECTS[3];

  return (
    <div className="w-full pt-20">
      {/* =========================================================================
          HERO BANNER
          Full width H1.png banner with overlay and title
         ========================================================================= */}
      <section id="projects-hero-banner" className="relative h-72 sm:h-96 w-full flex items-center justify-center overflow-hidden">
        <img
          src={BRAND_ASSETS.projectsBanner}
          alt="Connecting Hearts Projects Banner"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-purple-950/60 to-black/50" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Community Action & Impact</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            Our Projects
          </h1>
          <p className="text-sm sm:text-base text-purple-100 font-light max-w-2xl mx-auto">
            Targeted community solutions promoting environmental stewardship, faith renewal, youth readiness, and women's economic sovereignty.
          </p>
        </div>
      </section>

      {/* =========================================================================
          PROJECT 1: CLIMATE CHANGE ADAPTATION PROJECT
         ========================================================================= */}
      <section id="project-climate" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fcfbfe] via-[#f7fdf9] to-[#fcfbfe]">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-emerald-100 shadow-xl shadow-emerald-900/5 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-emerald-50 pb-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
                  <TreePine className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{climateProject.tag}</span>
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
                  {climateProject.title}
                </h2>
                <p className="text-sm text-emerald-700 font-medium">
                  {climateProject.subtitle}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-right md:text-left self-start md:self-auto">
                <span className="text-[11px] uppercase tracking-wider text-slate-500 block font-semibold">Funded By</span>
                <span className="font-bold text-emerald-900 text-sm sm:text-base">{climateProject.funders}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-display font-semibold text-xl text-slate-900">Project Goal</h3>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-light">
                {climateProject.description}
              </p>
            </div>

            {/* Impact Metric Badges */}
            <div className="space-y-4 pt-2">
              <h3 className="font-display font-semibold text-lg text-slate-900">
                Key Quantifiable Results & Environmental Milestones
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {climateProject.stats?.map((stat, sIdx) => (
                  <div
                    key={sIdx}
                    id={`climate-stat-${sIdx}`}
                    className="p-5 rounded-2xl bg-[#f7fbf8] border border-emerald-100 shadow-sm flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-2">
                      {sIdx === 0 && <Droplets className="w-5 h-5 text-sky-600" />}
                      {sIdx === 1 && <TrendingUp className="w-5 h-5 text-emerald-600" />}
                      {sIdx === 2 && <Coins className="w-5 h-5 text-amber-600" />}
                      {sIdx === 3 && <Wind className="w-5 h-5 text-teal-600" />}
                      {sIdx === 4 && <GraduationCap className="w-5 h-5 text-purple-600" />}
                      {sIdx === 5 && <Apple className="w-5 h-5 text-pink-600" />}
                      <span className="font-display font-bold text-2xl text-emerald-700">{stat.value}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights List */}
            <div className="pt-4 border-t border-emerald-50">
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-700">
                {climateProject.highlights?.map((hl, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PROJECT 2: BLOOMING DAMES CENTRE — PROJECT 100/10
         ========================================================================= */}
      <section id="project-blooming" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-purple-50">
        <div className="max-w-6xl mx-auto">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#fbf9fe] border border-pink-100 shadow-md space-y-6">
            <div className="space-y-2 border-b border-pink-50 pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 border border-pink-200 text-pink-800 text-xs font-semibold uppercase tracking-wider">
                <Heart className="w-3.5 h-3.5 text-pink-600" />
                <span>{bloomingProject.tag}</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
                {bloomingProject.title}
              </h2>
              <p className="text-sm text-purple-700 font-medium">
                {bloomingProject.subtitle}
              </p>
            </div>

            <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-light">
              {bloomingProject.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {bloomingProject.highlights?.map((hl, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white border border-pink-100 shadow-sm flex items-start gap-3">
                  <Heart className="w-4 h-4 text-pink-600 shrink-0 mt-1" />
                  <p className="text-sm text-slate-700">{hl}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center justify-between flex-wrap gap-4 border-t border-pink-50">
              <p className="text-xs text-slate-500">
                Operating under the joint leadership of CHI and Pan African Purpose-Driven Women Initiative.
              </p>
              <button
                onClick={() => onNavigate('blooming-dames')}
                className="px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-pink-600 hover:bg-pink-700 shadow-sm transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Read Full Centre Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PROJECT 3 & 4: CONFERENCES & CONNECT-HUB
         ========================================================================= */}
      <section id="project-conferences-hub" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fcfbfe] via-[#f7f3fc] to-[#fcfbfe]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Project 3: Women's Conference */}
          <div
            id="project-conference-card"
            className="p-8 sm:p-10 rounded-3xl bg-white border border-purple-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 border border-purple-200 text-purple-800 text-xs font-semibold uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5 text-purple-700" />
                <span>{conferenceProject.tag}</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-slate-900">
                {conferenceProject.title}
              </h3>
              <p className="text-xs text-purple-700 font-medium">{conferenceProject.subtitle}</p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-light">
                {conferenceProject.description}
              </p>
              <div className="space-y-2 pt-2">
                {conferenceProject.highlights?.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Project 4: Connect-Hub (C-Hub) */}
          <div
            id="project-hub-card"
            className="p-8 sm:p-10 rounded-3xl bg-white border border-amber-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider">
                <GraduationCap className="w-3.5 h-3.5 text-amber-700" />
                <span>{hubProject.tag}</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-slate-900">
                {hubProject.title}
              </h3>
              <p className="text-xs text-amber-700 font-medium">{hubProject.subtitle}</p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-light">
                {hubProject.description}
              </p>
              <div className="space-y-2 pt-2">
                {hubProject.highlights?.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA to Contact */}
        <div className="pt-16 text-center">
          <button
            id="projects-cta-partner"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 shadow-md transition-all hover:scale-105 cursor-pointer"
          >
            <span>Partner with Us on a Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
