import React, { useState } from 'react';
import { PageId } from '../types';
import {
  BRAND_ASSETS,
  TRUSTEES,
  ADVISORY_BOARD,
  REGISTRATION_INFO,
  VISION_STATEMENT,
  MISSION_STATEMENT,
  STRATEGIC_OBJECTIVES,
  CORE_VALUES_HEART,
  CORE_ACTIVITIES_SDGS
} from '../data/organizationData';
import {
  Heart,
  Compass,
  Target,
  Users,
  Sparkles,
  Instagram,
  Linkedin,
  Facebook,
  Mail,
  Phone,
  ExternalLink,
  ShieldCheck,
  Eye,
  BookOpen,
  Briefcase,
  Award,
  Smile,
  Globe,
  Coins,
  Activity,
  TreePine,
  Handshake,
  CheckCircle2,
  Leaf,
  Layers,
  ArrowRight,
  TrendingUp,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [activeSdgFilter, setActiveSdgFilter] = useState<number | 'all'>('all');
  const [expandedTrustees, setExpandedTrustees] = useState<Record<string, boolean>>({});

  const toggleTrusteeExpand = (trusteeId: string) => {
    setExpandedTrustees((prev) => ({
      ...prev,
      [trusteeId]: !prev[trusteeId]
    }));
  };

  // Helper icon selector for strategic objectives
  const getObjectiveIcon = (num: number) => {
    switch (num) {
      case 1:
        return <BookOpen className="w-5 h-5 text-purple-600" />;
      case 2:
        return <Users className="w-5 h-5 text-pink-600" />;
      case 3:
        return <Briefcase className="w-5 h-5 text-amber-600" />;
      case 4:
        return <Award className="w-5 h-5 text-indigo-600" />;
      case 5:
        return <Smile className="w-5 h-5 text-rose-600" />;
      case 6:
        return <Globe className="w-5 h-5 text-emerald-600" />;
      case 7:
        return <Handshake className="w-5 h-5 text-blue-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-purple-600" />;
    }
  };

  // Helper icon selector for SDG activities
  const getSdgIcon = (iconName: string) => {
    switch (iconName) {
      case 'Coins':
        return <Coins className="w-6 h-6" />;
      case 'Activity':
        return <Activity className="w-6 h-6" />;
      case 'Users':
        return <Users className="w-6 h-6" />;
      case 'TreePine':
        return <TreePine className="w-6 h-6" />;
      case 'Handshake':
        return <Handshake className="w-6 h-6" />;
      default:
        return <Globe className="w-6 h-6" />;
    }
  };

  const filteredSdgs =
    activeSdgFilter === 'all'
      ? CORE_ACTIVITIES_SDGS
      : CORE_ACTIVITIES_SDGS.filter((item) => item.sdgNumber === activeSdgFilter);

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
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-purple-950/65 to-black/55" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
            <Heart className="w-3.5 h-3.5 text-pink-300 fill-pink-300" />
            <span>15 Years Transforming Lives</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            About Us
          </h1>
          <p className="text-sm sm:text-base text-purple-100 font-light max-w-2xl mx-auto leading-relaxed">
            15 Years Transforming Lives — empowering women, restoring dignity, and pioneering sustainable community development across Nigeria.
          </p>
        </div>
      </section>

      {/* =========================================================================
          SECTION 1: ORGANISATIONAL HISTORY (15 Years Transforming Lives)
         ========================================================================= */}
      <section id="history-section" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fcfaff] via-[#f7eefc] to-[#fcfaff] relative overflow-hidden">
        {/* Decorative ambient color spots */}
        <div className="absolute top-10 -left-20 w-80 h-80 bg-purple-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 -right-20 w-80 h-80 bg-pink-300/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto space-y-16 z-10">
          {/* History Editorial Block */}
          <div className="p-8 sm:p-12 rounded-3xl bg-white/95 backdrop-blur-sm border-2 border-purple-100/90 shadow-2xl shadow-purple-900/10 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500" />
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-600/30 shrink-0">
                  <Compass className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                    Organisational History & Heritage
                  </h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider">
                      15 Years Transforming Lives
                    </span>
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-900 text-xs font-semibold w-fit">
                <TrendingUp className="w-4 h-4 text-purple-600" />
                <span>2010 — 2025 & Beyond</span>
              </div>
            </div>

            <div className="space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed font-light">
              <p>
                Celebrating <strong className="text-purple-950 font-semibold">15 Years Transforming Lives</strong>, <strong className="text-purple-950 font-semibold">CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE</strong> started informally about 15 years ago, when the visioner had a burden to see women excel in life and fulfill their God-given potential irrespective of the challenges they were facing.
              </p>
              <p>
                She invited her friends to join in praying, and this gave birth to the first Connecting Hearts women's conference in 2010. The organization was formally registered with the Corporate Affairs Commission (CAC) of the Federal Republic of Nigeria on <strong>December 8, 2011</strong> under Registration Number <strong>RC 48906</strong>.
              </p>
              <p>
                Across 15 years of steadfast dedication, the organization has evolved into a vital beacon of faith, rehabilitation, environmental stewardship, and sustainable enterprise across Nigeria, directly impacting hundreds of vulnerable women, survivors of commercial sexual exploitation, and secondary school pupils.
              </p>
            </div>

            {/* Official CAC Registration Credentials Badge */}
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-purple-50 via-pink-50/60 to-amber-50/40 border-2 border-purple-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-purple-700 text-white flex items-center justify-center shrink-0 shadow-md">
                  <ShieldCheck className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">
                    Corporate Affairs Commission (CAC) Registered
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Official Registered Non-Governmental Organization • Federal Republic of Nigeria
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="font-mono bg-white px-3.5 py-2 rounded-xl border border-purple-200 text-purple-900 font-bold tracking-wide shadow-sm">
                  {REGISTRATION_INFO.registrationNumber}
                </span>
                <span className="text-slate-800 font-semibold bg-white/90 px-3.5 py-2 rounded-xl border border-purple-200 shadow-sm">
                  Reg Date: {REGISTRATION_INFO.cacRegistrationDate}
                </span>
              </div>
            </div>
          </div>

          {/* =========================================================================
              SECTION 2: VISION & MISSION
             ========================================================================= */}
          <div id="vision-mission-section" className="space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200 text-purple-900 text-xs font-bold uppercase tracking-wider shadow-sm">
                <Target className="w-3.5 h-3.5 text-purple-700" />
                <span>Our Divine Mandate</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                Vision & Mission
              </h2>
              <p className="text-sm text-slate-600 max-w-xl mx-auto">
                The foundational purpose shaping every intervention, conference, and community outreach.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Vision Card */}
              <div
                id="vision-card"
                className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-purple-100 shadow-xl shadow-purple-900/5 hover:shadow-2xl hover:border-purple-300 transition-all flex flex-col justify-between relative overflow-hidden group"
              >
                <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-purple-600 to-indigo-600" />
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white mb-6 shadow-md shadow-purple-500/30 group-hover:scale-105 transition-transform">
                    <Eye className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mb-4">
                    Vision
                  </h3>
                  <blockquote className="text-slate-700 text-base sm:text-lg leading-relaxed font-normal italic border-l-4 border-purple-400 pl-4 py-1">
                    «{VISION_STATEMENT}»
                  </blockquote>
                </div>
                <div className="mt-8 pt-4 border-t border-purple-100 flex items-center gap-2 text-xs text-purple-700 font-bold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  <span>Empower • Thrive • Lead • Lasting Change</span>
                </div>
              </div>

              {/* Mission Card */}
              <div
                id="mission-card"
                className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-pink-100 shadow-xl shadow-pink-900/5 hover:shadow-2xl hover:border-pink-300 transition-all flex flex-col justify-between relative overflow-hidden group"
              >
                <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500" />
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-white mb-6 shadow-md shadow-pink-500/30 group-hover:scale-105 transition-transform">
                    <Target className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mb-4">
                    Mission
                  </h3>
                  <blockquote className="text-slate-700 text-base sm:text-lg leading-relaxed font-normal italic border-l-4 border-pink-400 pl-4 py-1">
                    «{MISSION_STATEMENT}»
                  </blockquote>
                </div>
                <div className="mt-8 pt-4 border-t border-pink-100 flex items-center gap-2 text-xs text-pink-700 font-bold uppercase tracking-wider">
                  <Heart className="w-4 h-4 fill-pink-500 text-pink-500" />
                  <span>Knowledge • Experiences • Resources • Families</span>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              SECTION 3: STRATEGIC OBJECTIVES (7 Approved Objectives)
             ========================================================================= */}
          <div id="strategic-objectives-section" className="space-y-8 pt-4">
            <div className="text-center space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100 border border-indigo-200 text-indigo-900 text-xs font-bold uppercase tracking-wider shadow-sm">
                <Target className="w-3.5 h-3.5 text-indigo-700" />
                <span>Action Blueprint</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                Strategic Objectives
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
                Seven targeted operational pillars driving our holistic community transformation, education, economic empowerment, and leadership development.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {STRATEGIC_OBJECTIVES.map((obj) => (
                <div
                  key={obj.number}
                  id={`strategic-objective-${obj.number}`}
                  className="p-6 sm:p-7 rounded-3xl bg-white border-2 border-purple-100/90 shadow-md hover:shadow-xl hover:border-purple-300 hover:scale-[1.01] transition-all flex flex-col justify-between group relative overflow-hidden"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
                        {getObjectiveIcon(obj.number)}
                      </div>
                      <span className="font-mono font-black text-2xl text-purple-200 group-hover:text-purple-400 transition-colors">
                        0{obj.number}
                      </span>
                    </div>

                    <h4 className="font-display font-bold text-lg text-slate-900 group-hover:text-purple-950 transition-colors leading-snug pt-1">
                      {obj.title}
                    </h4>

                    <p className="text-sm text-slate-600 leading-relaxed font-light">
                      {obj.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-purple-50 flex items-center gap-1.5 text-[11px] font-bold text-purple-700 uppercase tracking-wider">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                    <span>Objective 0{obj.number}</span>
                  </div>
                </div>
              ))}

              {/* Summary 8th Banner Box to balance grid nicely on desktop */}
              <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-purple-700 via-pink-600 to-amber-600 text-white shadow-lg flex flex-col justify-between md:col-span-2 lg:col-span-2">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>Holistic Framework</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                    Faith-Rooted, Community-Centred Transformation
                  </h3>
                  <p className="text-purple-100 text-sm sm:text-base leading-relaxed font-light">
                    Every strategic objective works synergistically to ensure women transition from vulnerability to enduring leadership, self-sufficiency, and active community stewardship.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/20 flex items-center justify-between text-xs text-amber-200 font-semibold">
                  <span>15 Years Transforming Lives</span>
                  <button
                    onClick={() => onNavigate('projects')}
                    className="inline-flex items-center gap-1 text-white hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    <span>View Projects</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              SECTION 4: CORE VALUES (HEART Framework)
             ========================================================================= */}
          <div id="core-values-section" className="space-y-8 pt-6">
            <div className="text-center space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-pink-900 text-xs font-bold uppercase tracking-wider shadow-sm">
                <Heart className="w-3.5 h-3.5 text-pink-600 fill-pink-600" />
                <span>Our Ethos & Principles</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                Core Values — The HEART Framework
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
                Our organizational values define how we serve, lead, and partner with women, communities, and our environment with moral integrity and compassion.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {CORE_VALUES_HEART.map((val) => (
                <div
                  key={val.letter}
                  id={`core-value-${val.letter.toLowerCase()}`}
                  className="p-6 rounded-3xl bg-white border-2 border-purple-100/80 shadow-md hover:shadow-xl hover:border-purple-300 hover:-translate-y-1 transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Value Letter Badge */}
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${val.gradient || 'from-purple-600 to-indigo-600'} text-white font-display font-black text-2xl flex items-center justify-center mb-5 shadow-md shadow-purple-900/15 group-hover:scale-110 transition-transform`}
                    >
                      {val.letter}
                    </div>

                    <h4 className="font-display font-bold text-xl text-slate-900 mb-2.5 group-hover:text-purple-950 transition-colors">
                      {val.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                      {val.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-purple-50 flex items-center gap-1.5 text-[11px] font-bold text-purple-700 uppercase tracking-wider">
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    <span>Value {val.letter}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* =========================================================================
              SECTION 5: CORE ACTIVITIES & SUSTAINABLE DEVELOPMENT GOALS (SDGs)
             ========================================================================= */}
          <div id="core-activities-sdg-section" className="space-y-8 pt-8">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-bold uppercase tracking-wider shadow-sm">
                <Globe className="w-3.5 h-3.5 text-emerald-700" />
                <span>Global Impact Alignment</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                Core Activities & Sustainable Development Goals
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-3xl mx-auto">
                The core activities of the organization reflect our broad human and environmental development mandate, systematically aligned with the United Nations Sustainable Development Goals (SDGs).
              </p>

              {/* SDG Filter Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  id="sdg-filter-all"
                  onClick={() => setActiveSdgFilter('all')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeSdgFilter === 'all'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  All Focus Areas (5 SDGs)
                </button>
                {CORE_ACTIVITIES_SDGS.map((sdg) => (
                  <button
                    key={sdg.sdgNumber}
                    id={`sdg-filter-${sdg.sdgNumber}`}
                    onClick={() => setActiveSdgFilter(sdg.sdgNumber)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      activeSdgFilter === sdg.sdgNumber
                        ? `${sdg.sdgBadgeColor} shadow-sm scale-105`
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span>SDG {sdg.sdgNumber}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Visual SDG Activities Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredSdgs.map((item) => (
                <div
                  key={item.id}
                  id={`activity-card-${item.id}`}
                  className={`p-7 sm:p-9 rounded-3xl bg-gradient-to-br ${item.sdgBgLight} border-2 ${item.sdgBorder} shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden`}
                >
                  <div className="space-y-4">
                    {/* SDG Header Pill & Number */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className={`px-3.5 py-1.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-sm ${item.sdgBadgeColor}`}>
                          SDG {item.sdgNumber}
                        </span>
                        <span className="font-bold text-slate-900 text-sm sm:text-base">
                          {item.sdgName}
                        </span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white shadow-sm text-slate-800 border border-slate-100">
                        {getSdgIcon(item.iconName)}
                      </div>
                    </div>

                    {/* Activity Title */}
                    <div>
                      <h3 className="font-display font-bold text-2xl text-slate-900 tracking-tight leading-snug">
                        {item.activityTitle}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 font-medium italic">
                        {item.sdgDescription}
                      </p>
                    </div>

                    {/* Activity Summary */}
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-light">
                      {item.activitySummary}
                    </p>

                    {/* Focus Area Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.focusAreas.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg bg-white/90 border border-slate-200 text-slate-800 text-xs font-semibold shadow-2xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Programmatic Footprint */}
                    <div className="pt-4 border-t border-slate-200/80">
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                        <span>Core Programmes & Activities</span>
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                        {item.programmes.map((prog, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-1.5 shrink-0" />
                            <span>{prog}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-600">
                    <span className="font-semibold">Connecting Hearts of Women</span>
                    <span className="font-bold text-purple-700">15 Years Transforming Lives</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* =========================================================================
              SECTION 6: ADVISORY BOARD
             ========================================================================= */}
          <div id="advisory-board-section" className="space-y-8 pt-6">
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
          SECTION 7: BOARD OF TRUSTEES
          Individual full profile cards with uniform image heights & alignment
         ========================================================================= */}
      <section id="trustees-section" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fcfaff] via-[#f4e8fa] to-[#fcfaff] border-t border-purple-100">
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
                    <div className="relative group w-48 h-56 sm:w-56 sm:h-64 rounded-2xl overflow-hidden shadow-lg border-2 border-purple-200 bg-purple-50">
                      <img
                        src={trustee.image}
                        alt={trustee.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-slate-900 tracking-tight">
                        {trustee.name}
                      </h3>
                      {trustee.role && (
                        <p className="text-xs sm:text-sm font-semibold text-purple-700 mt-1">
                          {trustee.role}
                        </p>
                      )}
                    </div>

                    {/* Social links */}
                    {trustee.socialLinks && (
                      <div className="flex items-center gap-2 pt-2">
                        {trustee.socialLinks.linkedin && (
                          <a
                            href={trustee.socialLinks.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white border border-purple-200 transition-colors"
                            aria-label={`${trustee.name} LinkedIn`}
                          >
                            <Linkedin className="w-4 h-4" />
                          </a>
                        )}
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
                        {trustee.socialLinks.facebook && (
                          <a
                            href={trustee.socialLinks.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-purple-50 hover:bg-blue-600 text-purple-700 hover:text-white border border-purple-200 transition-colors"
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
                      <>
                        {/* Visible introductory excerpt of profile */}
                        <p className="font-light text-slate-700">
                          {trustee.bio[0]}
                        </p>

                        {/* Remaining profile paragraphs revealed upon clicking More */}
                        {expandedTrustees[trustee.id] && trustee.bio.length > 1 && (
                          <div
                            id={`trustee-expanded-bio-${trustee.id}`}
                            className="space-y-3.5 pt-1 border-t border-purple-100/60"
                          >
                            {trustee.bio.slice(1).map((paragraph, pIdx) => (
                              <p key={pIdx + 1} className="font-light text-slate-700">
                                {paragraph}
                              </p>
                            ))}
                          </div>
                        )}

                        {/* Clickable "More" / "Less" button */}
                        {trustee.bio.length > 1 && (
                          <div className="pt-2">
                            <button
                              id={`trustee-toggle-btn-${trustee.id}`}
                              type="button"
                              onClick={() => toggleTrusteeExpand(trustee.id)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100/90 border border-purple-200 shadow-2xs hover:shadow-sm transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                              aria-expanded={Boolean(expandedTrustees[trustee.id])}
                              aria-controls={`trustee-expanded-bio-${trustee.id}`}
                            >
                              <span>{expandedTrustees[trustee.id] ? 'Less' : 'More'}</span>
                              {expandedTrustees[trustee.id] ? (
                                <ChevronUp className="w-4 h-4 text-purple-600" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-purple-600" />
                              )}
                            </button>
                          </div>
                        )}
                      </>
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
