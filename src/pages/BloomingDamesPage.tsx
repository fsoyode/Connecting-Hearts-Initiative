import React, { useState } from 'react';
import { PageId } from '../types';
import {
  BRAND_ASSETS,
  CORE_VALUES,
  TRANSFORMATION_STORY,
  BANK_ACCOUNTS,
  CONTACT_INFO,
  URGENT_NEEDS
} from '../data/organizationData';
import {
  Heart,
  Sparkles,
  Eye,
  Target,
  Copy,
  Check,
  Quote,
  ShieldAlert,
  Users,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Gift,
  Zap,
  Building2,
  Calendar
} from 'lucide-react';

interface BloomingDamesPageProps {
  onNavigate: (page: PageId) => void;
  showToast: (msg: string, type?: 'success' | 'info') => void;
}

export const BloomingDamesPage: React.FC<BloomingDamesPageProps> = ({ onNavigate, showToast }) => {
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  const handleCopy = (accountNumber: string, bankName: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(accountNumber).then(() => {
        setCopiedAccount(accountNumber);
        showToast(`Account number copied: ${accountNumber} (${bankName})`, 'success');
        setTimeout(() => setCopiedAccount(null), 3000);
      }).catch(() => {
        showToast(`Account: ${accountNumber}`, 'info');
      });
    } else {
      showToast(`Account: ${accountNumber}`, 'info');
    }
  };

  return (
    <div className="w-full pt-20">
      {/* =========================================================================
          HERO BANNER
          Full width H2.png banner with overlay and title
         ========================================================================= */}
      <section id="blooming-hero-banner" className="relative h-72 sm:h-96 w-full flex items-center justify-center overflow-hidden">
        <img
          src={BRAND_ASSETS.bloomingDamesBanner}
          alt="Blooming Dames Centre Banner"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-purple-950/60 to-black/50" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/20 backdrop-blur-md border border-pink-300/40 text-pink-200 text-xs font-semibold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 text-pink-300" />
            <span>Rehabilitation & Sustainable Reintegration</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            Blooming Dames Centre
          </h1>
          <p className="font-serif-elegant italic text-lg sm:text-2xl text-pink-200 tracking-wide">
            ...nurturing lives
          </p>
        </div>
      </section>

      {/* =========================================================================
          VISION & MISSION SECTION
         ========================================================================= */}
      <section id="vision-mission-section" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fcfaff] via-[#f5ebfc] to-[#f9f2fe] relative overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-pink-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 -right-20 w-80 h-80 bg-purple-300/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 z-10">
          {/* Vision */}
          <div
            id="blooming-vision-card"
            className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-purple-100/90 shadow-xl shadow-purple-900/5 hover:shadow-2xl hover:border-purple-300 transition-all flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-600 to-indigo-600" />
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white mb-6 shadow-md shadow-purple-600/30">
                <Eye className="w-7 h-7" />
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mb-4">
                Vision
              </h2>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-light">
                A world where every woman escaping harmful and exploitative circumstances is empowered to reclaim her dignity and thrive in a dignified, sustainable livelihood.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-purple-100 text-xs text-purple-700 font-bold uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Sanctuary • Healing • Independent Future</span>
            </div>
          </div>

          {/* Mission */}
          <div
            id="blooming-mission-card"
            className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-pink-100/90 shadow-xl shadow-pink-900/5 hover:shadow-2xl hover:border-pink-300 transition-all flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500" />
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-white mb-6 shadow-md shadow-pink-500/30">
                <Target className="w-7 h-7" />
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mb-4">
                Mission
              </h2>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-light">
                Our mission is to provide a transformative and structured environment that supports women in overcoming exploitative circumstances and transitioning into safe and dignified career paths through faith-based discipleship, trauma-informed care, mentorship, vocational training, and access to entrepreneurial resources and tools for launching sustainable livelihoods.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-pink-100 text-xs text-pink-700 font-bold uppercase tracking-wider flex items-center gap-2">
              <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500" />
              <span>Faith-based • Trauma-Informed • Enterprise-Driven</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          CORE VALUES — THE HEART FRAMEWORK
         ========================================================================= */}
      <section id="values-section" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f9f2fe] via-[#f4e8fa] to-[#fcfaff] border-y border-purple-100">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200 text-purple-900 text-xs font-semibold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Our Guiding Principles</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Core Values — The HEART Framework
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-light">
              Every counseling session, training module, and community outreach is rooted in our foundational HEART values.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={idx}
                id={`val-card-${idx}`}
                className="p-6 rounded-3xl bg-white border border-purple-200/80 shadow-md hover:border-purple-400 hover:shadow-xl transition-all hover:scale-[1.02] flex flex-col justify-between group"
              >
                <div>
                  <div className={`w-13 h-13 rounded-2xl bg-gradient-to-tr ${val.gradient || 'from-purple-600 via-pink-600 to-amber-500'} flex items-center justify-center font-display font-black text-2xl text-white mb-4 shadow-md shadow-purple-600/30 group-hover:scale-105 transition-transform`}>
                    {val.letter}
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-purple-900 transition-colors">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed font-light">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          TRANSFORMATION STORY — BOLA OBI
          Dignified editorial testimonial feature
         ========================================================================= */}
      <section id="transformation-story-section" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fcfaff] via-[#faf2fe] to-[#fcfaff] relative overflow-hidden">
        <div className="max-w-4xl mx-auto rounded-3xl p-8 sm:p-12 lg:p-14 bg-white/95 backdrop-blur-sm border-2 border-pink-200/90 shadow-2xl shadow-pink-900/10 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-400" />
          <Quote className="absolute -top-4 -right-4 w-32 h-32 text-pink-500/10 pointer-events-none" />

          <div className="space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 border border-pink-200 text-pink-900 text-xs font-semibold uppercase tracking-wider shadow-sm">
              <Heart className="w-3.5 h-3.5 text-pink-600 fill-pink-500/30" />
              <span>Real Lives Changed</span>
            </div>

            <h2 className="font-serif-elegant text-3xl sm:text-4xl text-slate-900 font-normal">
              A Story of Transformation
            </h2>

            <div className="space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed font-light border-l-4 border-pink-500 pl-4 sm:pl-6 my-6 bg-pink-50/40 rounded-r-2xl py-3">
              {TRANSFORMATION_STORY.story.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  {TRANSFORMATION_STORY.name}
                </h3>
                <p className="text-xs sm:text-sm text-purple-700 font-medium">
                  {TRANSFORMATION_STORY.title}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs text-purple-900 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-full border border-purple-200 font-semibold shadow-sm">
                <span>Blooming Dames Alumna & Beneficiary</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PROJECT 100/10 — LADIES OF HONOUR AND VIRTUE
         ========================================================================= */}
      <section id="project-100-section" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-purple-50">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200 text-purple-800 text-xs font-semibold uppercase tracking-wider">
              <Users className="w-3.5 h-3.5 text-amber-600" />
              <span>Flagship Rehabilitation Initiative</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Project 100/10 — Ladies of Honour and Virtue
            </h2>
            <p className="text-slate-600 text-base max-w-2xl mx-auto">
              Our target focus is to nurture and graduate <span className="text-pink-600 font-bold">100 ladies</span> from vulnerability into self-sustaining independence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="p-6 rounded-2xl bg-[#fbf9fe] border border-purple-100 shadow-sm">
                <h3 className="font-display font-bold text-lg text-slate-900 mb-2 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-pink-600" />
                  <span>Target Beneficiaries</span>
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-pink-500 shrink-0" />
                    <span>Survivors of human trafficking in persons</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-pink-500 shrink-0" />
                    <span>Survivors of Sexual & Gender-Based Violence (SGBV)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-pink-500 shrink-0" />
                    <span>Women transitioning from commercial sex work (CSW)</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-[#fbf9fe] border border-purple-100 shadow-sm">
                <h3 className="font-display font-bold text-lg text-slate-900 mb-2 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-purple-700" />
                  <span>Institutional Collaboration</span>
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong>CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE</strong> and <strong>Pan African Purpose-Driven Women Initiative (PAPDWI)</strong> operate together under the unified umbrella of <strong>Blooming Dames Centre</strong> to provide seamless care.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50/50 border border-purple-100 shadow-sm space-y-3">
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Holistic 4-Pillar Support System
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-white border border-pink-100 shadow-sm">
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-pink-700 mb-1">Spiritual</h4>
                    <p className="text-xs text-slate-600">Faith discipleship, scripture meditation, and moral renewal.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-purple-100 shadow-sm">
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-purple-700 mb-1">Psychological</h4>
                    <p className="text-xs text-slate-600">Trauma counseling, self-worth therapy, and sisterhood support.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-amber-100 shadow-sm">
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-amber-700 mb-1">Educational</h4>
                    <p className="text-xs text-slate-600">Literacy, numeracy, digital literacy, and business numeracy.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-emerald-100 shadow-sm">
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-emerald-700 mb-1">Vocational</h4>
                    <p className="text-xs text-slate-600">Catering, fashion, cosmetology, and event styling mastery.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          HOW YOU CAN HELP US TODAY — MONTHLY COST & ITEM LIST
         ========================================================================= */}
      <section id="help-section" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fcfbfe] via-[#faf5fe] to-[#fcfbfe]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider">
              <Gift className="w-3.5 h-3.5 text-amber-600" />
              <span>Partnership & Sponsorship</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              How You Can Help Us Today
            </h2>
            <div className="p-6 rounded-2xl bg-white border border-purple-200 max-w-3xl mx-auto text-center shadow-md">
              <p className="text-lg sm:text-xl text-slate-800 font-medium">
                We need an average of <span className="text-purple-700 font-bold text-2xl sm:text-3xl">₦150,000</span> per month to cater for a lady’s feeding, shelter, medicals, vocational training, and transportation.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-semibold text-xl text-slate-900 text-center">
              Essential Items & Equipment Needed at Blooming Dames Centre
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {URGENT_NEEDS.map((item, idx) => (
                <div
                  key={idx}
                  id={`need-item-${idx}`}
                  className="p-4 rounded-2xl bg-white border border-purple-100 shadow-sm hover:shadow-md hover:border-purple-300 transition-all flex flex-col justify-between"
                >
                  <div className="w-9 h-9 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-700 mb-3">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm leading-snug">
                      {item.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          DONATIONS SECTION — INTERACTIVE COPY-TO-CLIPBOARD ACCOUNTS
         ========================================================================= */}
      <section id="donate" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f9f2fe] via-[#f5eafb] to-[#fcfaff] border-t border-purple-100">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 border border-pink-200 text-pink-900 text-xs font-semibold uppercase tracking-wider shadow-sm">
              <Heart className="w-3.5 h-3.5 text-pink-600 fill-pink-500/30" />
              <span>Direct Bank Transfer</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Donations & Banking Details
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto font-light">
              Your financial contributions directly fund food, vocational equipment, counseling, and medical supplies for the ladies in our care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BANK_ACCOUNTS.map((acc, idx) => (
              <div
                key={idx}
                id={`bank-account-card-${idx}`}
                className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-purple-200/90 shadow-xl shadow-purple-900/5 relative overflow-hidden flex flex-col justify-between hover:shadow-2xl transition-all"
              >
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500" />
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-900 bg-purple-100/80 px-3.5 py-1 rounded-full border border-purple-200 shadow-sm">
                      {acc.bank}
                    </span>
                    <span className="text-xs text-slate-500 font-mono font-semibold">NGN</span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-lg text-slate-900 leading-snug">
                      {acc.name}
                    </h3>
                  </div>

                  <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-50/80 to-pink-50/60 border border-purple-200 flex items-center justify-between shadow-sm">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-600 block font-bold">Account Number</span>
                      <span className="font-mono font-black text-xl sm:text-2xl text-purple-950 tracking-wider">
                        {acc.accountNumber}
                      </span>
                    </div>

                    <button
                      id={`copy-account-${idx}`}
                      onClick={() => handleCopy(acc.accountNumber, acc.bank)}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer"
                      aria-label={`Copy ${acc.bank} account number`}
                    >
                      {copiedAccount === acc.accountNumber ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-300" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 mt-4 text-center">
                  Click 'Copy' to paste directly into your banking app.
                </p>
              </div>
            ))}
          </div>

          {/* Contact Details Info Box */}
          <div className="p-8 rounded-3xl bg-white border border-purple-200/90 shadow-lg space-y-6">
            <h3 className="font-display font-bold text-xl text-slate-900 text-center sm:text-left">
              Blooming Dames Centre Contact & Location
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-md">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-slate-900 block font-semibold">{CONTACT_INFO.centreName}</strong>
                  <p className="font-light">{CONTACT_INFO.address}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-white shrink-0 shadow-md">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {CONTACT_INFO.phones.map((phone, pIdx) => (
                      <a
                        key={pIdx}
                        href={`tel:${phone}`}
                        className="hover:text-purple-900 underline font-mono text-xs sm:text-sm text-slate-800"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white shrink-0 shadow-md">
                    <Mail className="w-5 h-5" />
                  </div>
                  <a href={`mailto:${CONTACT_INFO.bloomingDamesEmail || 'bloomingdamescentre@gmail.com'}`} className="hover:text-purple-900 underline text-xs sm:text-sm text-slate-800 font-semibold">
                    {CONTACT_INFO.bloomingDamesEmail || 'bloomingdamescentre@gmail.com'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
