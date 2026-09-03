import React, { useState, useEffect, useRef } from 'react';
import { PageId } from '../types';
import { BRAND_ASSETS, STATS } from '../data/organizationData';
import { Play, Pause, Download, Heart, ArrowRight, Award, GraduationCap, Sparkles, BookOpen, CheckCircle, ShieldCheck } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  showToast: (msg: string, type?: 'success' | 'info') => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, showToast }) => {
  // Video player state for the Welcome section
  const [isPlayingWelcomeVideo, setIsPlayingWelcomeVideo] = useState(false);
  const welcomeVideoRef = useRef<HTMLVideoElement | null>(null);

  // Animated counters
  const [counts, setCounts] = useState({ 0: 0, 1: 0, 2: 0 });
  const [hasAnimatedStats, setHasAnimatedStats] = useState(false);
  const statsRef = useRef<HTMLDivElement | null>(null);

  // Ebook form state (only email address)
  const [ebookEmail, setEbookEmail] = useState('');
  const [ebookError, setEbookError] = useState('');
  const [isSubmittingEbook, setIsSubmittingEbook] = useState(false);
  const [ebookSubmitted, setEbookSubmitted] = useState(false);

  // Toggle Welcome Video
  const handleToggleWelcomeVideo = () => {
    if (!welcomeVideoRef.current) return;
    if (welcomeVideoRef.current.paused) {
      welcomeVideoRef.current.play().then(() => setIsPlayingWelcomeVideo(true)).catch(() => {});
    } else {
      welcomeVideoRef.current.pause();
      setIsPlayingWelcomeVideo(false);
    }
  };

  // Trigger statistics counter when in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimatedStats) {
          setHasAnimatedStats(true);
          const duration = 2000;
          const steps = 60;
          const intervalTime = duration / steps;
          let step = 0;

          const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            setCounts({
              0: Math.min(STATS[0].value, Math.floor(STATS[0].value * progress)),
              1: Math.min(STATS[1].value, Math.floor(STATS[1].value * progress)),
              2: Math.min(STATS[2].value, Math.floor(STATS[2].value * progress)),
            });

            if (step >= steps) {
              clearInterval(timer);
              setCounts({
                0: STATS[0].value,
                1: STATS[1].value,
                2: STATS[2].value,
              });
            }
          }, intervalTime);
        }
      },
      { threshold: 0.25 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimatedStats]);

  // Ebook Form Submission (Only Email)
  const handleEbookSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!ebookEmail.trim()) {
      setEbookError('Please enter your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ebookEmail.trim())) {
      setEbookError('Please enter a valid email address.');
      return;
    }

    setEbookError('');
    setIsSubmittingEbook(true);

    // Simulate quick resource delivery
    setTimeout(() => {
      setIsSubmittingEbook(false);
      setEbookSubmitted(true);
      showToast('Thank you! Your free copy of The Intentional Comeback has been prepared.', 'success');
    }, 800);
  };

  return (
    <div className="w-full">
      {/* =========================================================================
          SECTION 1: HERO SECTION
          Seamlessly blended with the second section at the bottom
         ========================================================================= */}
      <section id="hero-section" className="relative min-h-[85vh] sm:min-h-screen flex flex-col justify-end pt-24 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Full-width clear background video */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover object-center"
            aria-hidden="true"
          >
            <source src={BRAND_ASSETS.heroVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Directional gradient scrim for clear video visibility and high text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
        </div>

        {/* Seamless Blend Transition to Section 2 */}
        <div
          className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#fcfaff] via-[#f7eefc]/80 to-transparent pointer-events-none z-10"
          aria-hidden="true"
        />

        {/* Lower Left Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto w-full">
          <div className="max-w-xl text-left space-y-2.5">
            {/* Organization Mini Badge & Title - Direct over video with no background card */}
            <div id="hero-title-content" className="space-y-2">
              {/* Organization Mini Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 shadow-md">
                <img
                  src={BRAND_ASSETS.logo}
                  alt="Connecting Hearts Initiative Logo"
                  className="w-3.5 h-3.5 rounded-full object-cover bg-white p-0.5"
                  referrerPolicy="no-referrer"
                />
                <span className="text-[10px] font-bold tracking-wider text-purple-200 uppercase drop-shadow-sm">
                  Women’s Empowerment
                </span>
              </div>

              {/* Title */}
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-snug drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                Connecting Hearts Initiative
              </h1>
            </div>

            {/* ...discover the real you! Tagline - Fully transparent so video is clearly visible underneath */}
            <div
              id="hero-tagline-transparent"
              className="flex items-center gap-2.5 w-fit"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-pink-500 to-amber-400 flex items-center justify-center text-white shrink-0 shadow-md shadow-pink-900/40">
                <Heart className="w-3.5 h-3.5 fill-white" />
              </div>
              <p className="font-serif-elegant italic text-base sm:text-lg md:text-xl text-pink-100 font-semibold tracking-wide drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                ...discover the real you!
              </p>
            </div>

            {/* Hero Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {/* Discover Our Mission Button - Bolder, vibrant gradient with distinct hover color transition */}
              <button
                id="hero-discover-mission-btn"
                onClick={() => onNavigate('about')}
                className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-pink-500 hover:via-purple-600 hover:to-amber-500 shadow-xl shadow-purple-950/60 hover:shadow-pink-500/40 border border-white/20 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 group cursor-pointer"
              >
                <span>Discover Our Mission</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* See Our Projects Button - Bolder, brighter sunny amber/gold gradient with distinct hover color shift */}
              <button
                id="hero-see-projects-btn"
                onClick={() => onNavigate('projects')}
                className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-extrabold text-slate-950 bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 hover:from-purple-600 hover:via-pink-600 hover:to-indigo-600 hover:text-white shadow-xl shadow-amber-950/50 hover:shadow-purple-500/40 border-2 border-amber-200 hover:border-purple-300 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 group cursor-pointer"
              >
                <span>See Our Projects</span>
                <Sparkles className="w-4 h-4 text-amber-900 group-hover:text-amber-200 transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: WELCOME SECTION
          Divided into two equal halves (50% Welcome Message, 50% Video with Woman Thumbnail)
         ========================================================================= */}
      <section id="welcome-section" className="relative pt-12 pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fcfaff] via-[#f5ebfc] to-[#f9f2fe] overflow-hidden">
        {/* Subtle decorative color ambient glows */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-gradient-to-tr from-purple-400/30 to-pink-400/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 -right-20 w-96 h-96 bg-gradient-to-bl from-pink-400/30 via-indigo-300/25 to-amber-300/25 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Half: Welcome Message */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200/80 text-purple-900 text-xs font-semibold uppercase tracking-wider shadow-sm">
                <Heart className="w-3.5 h-3.5 text-pink-600 fill-pink-500/30" />
                <span>Our Heart & Calling</span>
              </div>

              <h2 className="font-serif-elegant text-4xl sm:text-5xl lg:text-6xl font-normal text-slate-900 tracking-tight leading-tight">
                Welcome to <br />
                <span className="italic font-light bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-700 bg-clip-text text-transparent">Connecting Hearts</span>
              </h2>

              <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-normal">
                Welcome to <strong className="text-purple-950 font-semibold">Connecting Hearts of Women for Positive Change Initiative (Connecting Hearts Initiative / CHI)</strong>. We are a faith-anchored humanitarian organization devoted to breaking cycles of trauma, exploitation, and vulnerability among women and girls.
              </p>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                From our first prayers and gathering in 2010 to our formal registration in 2011, our mandate has remained steadfast: to promote sustainable human development by connecting women to knowledge, mentorship, trauma-informed care, and vocational resources necessary to reclaim their divine dignity and future.
              </p>

              <div className="pt-3 flex flex-wrap gap-4 items-center">
                <button
                  id="welcome-learn-more-btn"
                  onClick={() => onNavigate('about')}
                  className="px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-purple-600 via-purple-700 to-pink-600 hover:from-purple-500 hover:to-pink-500 shadow-md shadow-purple-900/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 group cursor-pointer"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  id="welcome-blooming-btn"
                  onClick={() => onNavigate('blooming-dames')}
                  className="px-6 py-3.5 rounded-full text-sm font-semibold text-purple-900 bg-purple-50 hover:bg-purple-100 border border-purple-200 transition-all duration-300 hover:scale-[1.02] cursor-pointer shadow-sm"
                >
                  Explore Blooming Dames Centre
                </button>
              </div>
            </div>

            {/* Right Half: User-Controlled Video Card with Woman Thumbnail */}
            <div>
              <div
                id="welcome-video-card"
                className="relative rounded-3xl overflow-hidden bg-white border border-purple-200/80 shadow-2xl shadow-purple-900/10 group transform transition-all duration-300 hover:shadow-purple-900/15"
              >
                <div className="relative aspect-video w-full bg-slate-950 overflow-hidden">
                  <video
                    ref={welcomeVideoRef}
                    poster={BRAND_ASSETS.videoThumbnail}
                    preload="none"
                    className="w-full h-full object-cover"
                    playsInline
                    controls={isPlayingWelcomeVideo}
                    onPlay={() => setIsPlayingWelcomeVideo(true)}
                    onPause={() => setIsPlayingWelcomeVideo(false)}
                    aria-label="Connecting Hearts Initiative Overview Video"
                  >
                    <source src={BRAND_ASSETS.welcomeVideo} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>

                  {/* Explicit Woman Thumbnail & Play Overlay visible on ALL devices before playing */}
                  {!isPlayingWelcomeVideo && (
                    <div
                      onClick={handleToggleWelcomeVideo}
                      className="absolute inset-0 z-10 cursor-pointer overflow-hidden group/thumb"
                    >
                      {/* Explicit thumbnail image ensuring full visibility on all mobile and desktop devices */}
                      <img
                        src={BRAND_ASSETS.videoThumbnail}
                        alt="Connecting Hearts Initiative Video Overview Thumbnail"
                        className="w-full h-full object-cover transform group-hover/thumb:scale-105 transition-transform duration-700 ease-out"
                        loading="eager"
                      />

                      {/* Translucent gradient backdrop with play trigger */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 flex flex-col items-center justify-center transition-all duration-300 group-hover/thumb:bg-black/35">
                        <button
                          id="welcome-video-play-btn"
                          type="button"
                          className="w-20 h-20 rounded-full bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 text-white flex items-center justify-center shadow-2xl shadow-purple-950/70 transform group-hover/thumb:scale-110 active:scale-95 transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-purple-400/50 cursor-pointer"
                          aria-label="Play Overview Video"
                        >
                          <Play className="w-8 h-8 ml-1 fill-white" />
                        </button>
                        <div className="mt-4 px-4 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-semibold tracking-wide shadow-lg">
                          Click to watch our mission in action
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 bg-gradient-to-r from-purple-50/70 via-white to-pink-50/50 border-t border-purple-100 flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-base sm:text-lg">
                      Transforming Lives, Rebuilding Hope
                    </h3>
                    <p className="text-xs text-purple-700 font-medium">Connecting Hearts Initiative Documentary & Overview</p>
                  </div>
                  <button
                    id="welcome-video-control-btn"
                    onClick={handleToggleWelcomeVideo}
                    className="p-3 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-md transition-all duration-200 hover:scale-105 cursor-pointer"
                    aria-label={isPlayingWelcomeVideo ? 'Pause Video' : 'Play Video'}
                  >
                    {isPlayingWelcomeVideo ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: IMPACT STATISTICS
          Animated number counters triggered on viewport entry
         ========================================================================= */}
      <section
        ref={statsRef}
        id="stats-section"
        className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fbf9fe] via-[#f5eefc] to-[#fcfbfe] border-y border-purple-100 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider shadow-sm">
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>Proven Social Impact</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Our Measurable Footprint of Transformation
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Real lives empowered, sustainable communities built, and systemic cycles of vulnerability broken across Nigeria.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Projects */}
          <div
            id="stat-card-projects"
            className="group relative p-8 rounded-3xl bg-white border border-purple-200/80 shadow-md hover:shadow-xl hover:border-purple-400 hover:scale-[1.02] transition-all duration-300 flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md shadow-purple-600/30">
              <Award className="w-8 h-8" />
            </div>
            <div className="font-display font-black text-5xl sm:text-6xl bg-gradient-to-r from-purple-700 to-indigo-600 bg-clip-text text-transparent tracking-tight">
              {counts[0]}
              <span className="text-purple-600">+</span>
            </div>
            <h3 className="mt-3 text-lg font-bold text-slate-900">Projects Executed</h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
              Targeted humanitarian initiatives spanning climate resilience, economic empowerment, and community health.
            </p>
          </div>

          {/* Card 2: Ladies of Honor */}
          <div
            id="stat-card-ladies"
            className="group relative p-8 rounded-3xl bg-white border border-pink-200/80 shadow-md hover:shadow-xl hover:border-pink-400 hover:scale-[1.02] transition-all duration-300 flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 text-white flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md shadow-pink-600/30">
              <Heart className="w-8 h-8 fill-white/20" />
            </div>
            <div className="font-display font-black text-5xl sm:text-6xl bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent tracking-tight">
              {counts[1]}
              <span className="text-pink-500">+</span>
            </div>
            <h3 className="mt-3 text-lg font-bold text-slate-900">Ladies of Honor Rebuilt</h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
              Survivors of human trafficking, SGBV, and exploitation graduated into dignified, independent livelihoods.
            </p>
          </div>

          {/* Card 3: Schools Visited */}
          <div
            id="stat-card-schools"
            className="group relative p-8 rounded-3xl bg-white border border-amber-200/80 shadow-md hover:shadow-xl hover:border-amber-400 hover:scale-[1.02] transition-all duration-300 flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md shadow-amber-600/30">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div className="font-display font-black text-5xl sm:text-6xl bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent tracking-tight">
              {counts[2]}
              <span className="text-amber-600">+</span>
            </div>
            <h3 className="mt-3 text-lg font-bold text-slate-900">Schools Visited</h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
              Empowering youth through life skills workshops, climate clubs, water access, and moral mentorship.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: EBOOK LEAD CAPTURE
          Divided into two equal halves:
          Left Half = Text (Headline, Subheadline, Body Copy)
          Right Half = Ebook Cover Image, and UNDER IT the Email Form + CTA Button
         ========================================================================= */}
      <section id="ebook-section" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fcfbfe] via-[#f7f1fc] to-[#fcfbfe] overflow-hidden">
        {/* Subtle decorative background gradients */}
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-10 w-80 h-80 bg-pink-200/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto rounded-3xl p-8 sm:p-12 lg:p-14 bg-white/90 backdrop-blur-xl border border-purple-200 shadow-2xl shadow-purple-900/10 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left Half: Headline, Subheadline & Body Copy */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200 text-purple-900 text-xs font-semibold uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Free Inspirational Resource</span>
              </div>
              
              {/* Headline */}
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight leading-tight">
                Your Comeback Starts Today
              </h3>
              
              {/* Subheadline */}
              <p className="text-base sm:text-lg text-purple-950 font-medium leading-snug border-l-4 border-purple-600 pl-4 py-1.5 bg-purple-50/70 rounded-r-xl">
                The true story of a woman who traded a life of excess for faith, healing, and financial restoration.
              </p>

              {/* Body Copy */}
              <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed pt-2">
                <p className="font-bold text-slate-900 text-base sm:text-lg">
                  You are not disqualified by your past.
                </p>
                <p>
                  The Intentional Comeback shows you the real, step-by-step journey from brokenness to restoration — spiritually and financially. Get your free copy and start writing your own comeback story.
                </p>
              </div>

              {/* Trust Badge Callout */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-50 via-pink-50/50 to-indigo-50 border border-purple-100 flex items-center gap-3.5 text-xs sm:text-sm text-slate-700">
                <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-semibold text-purple-950 block">100% Free Digital Download</span>
                  <span>Instant PDF access delivered directly to your email inbox.</span>
                </div>
              </div>
            </div>

            {/* Right Half: Ebook Cover Image + UNDER IT the Email Form & CTA Button */}
            <div className="space-y-6">
              {/* Ebook Cover Image Display */}
              <div
                id="ebook-cover-container"
                className="relative group max-w-[280px] sm:max-w-[320px] mx-auto w-full"
              >
                {/* Vibrant ambient glow */}
                <div className="absolute -inset-3 bg-gradient-to-tr from-purple-500/30 via-pink-500/25 to-amber-400/25 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                
                {/* Ebook image frame */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-purple-200 bg-white transform transition-transform duration-300 group-hover:scale-[1.02]">
                  <img
                    src={BRAND_ASSETS.ebookCover}
                    alt="The Intentional Comeback - Free Ebook Cover"
                    className="w-full h-auto object-cover block"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="mt-3 flex items-center justify-center gap-2 text-xs text-purple-900 font-semibold text-center">
                  <BookOpen className="w-4 h-4 text-pink-600" />
                  <span>The Intentional Comeback (PDF)</span>
                </div>
              </div>

              {/* Form UNDER the Ebook Image (Only Email Address) */}
              <div className="pt-2">
                {ebookSubmitted ? (
                  <div
                    id="ebook-success-message"
                    className="p-6 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 space-y-2 animate-fadeIn shadow-sm"
                  >
                    <div className="flex items-center gap-2 font-bold text-base text-emerald-800">
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                      <span>Your Free Copy is on Its Way!</span>
                    </div>
                    <p className="text-sm">
                      We've registered your request for <strong className="text-emerald-950">{ebookEmail}</strong>. In production, this instantly sends the complete ebook PDF directly to your inbox.
                    </p>
                    <button
                      onClick={() => {
                        setEbookSubmitted(false);
                        setEbookEmail('');
                      }}
                      className="mt-2 text-xs underline text-emerald-700 hover:text-emerald-900 font-semibold cursor-pointer"
                    >
                      Request for another email address
                    </button>
                  </div>
                ) : (
                  <form id="ebook-lead-form" onSubmit={handleEbookSubmit} className="space-y-4" noValidate>
                    <div>
                      <label htmlFor="ebook-email" className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                        Email Address <span className="text-pink-600">*</span>
                      </label>
                      <input
                        id="ebook-email"
                        type="email"
                        placeholder="Enter your email address (e.g. name@example.com)"
                        value={ebookEmail}
                        onChange={(e) => {
                          setEbookEmail(e.target.value);
                          if (ebookError) setEbookError('');
                        }}
                        className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 border text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                          ebookError ? 'border-pink-500 ring-1 ring-pink-500' : 'border-purple-200'
                        }`}
                      />
                      {ebookError && (
                        <p className="mt-1.5 text-xs text-pink-600 font-medium">{ebookError}</p>
                      )}
                    </div>

                    {/* Call to Action Button under Form */}
                    <button
                      id="ebook-submit-btn"
                      type="submit"
                      disabled={isSubmittingEbook}
                      className="w-full py-4 px-6 rounded-xl font-bold text-white text-base bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 shadow-lg shadow-purple-900/20 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                    >
                      <Download className="w-5 h-5" />
                      <span>{isSubmittingEbook ? 'Preparing Your Copy...' : 'Get Your Free Copy'}</span>
                    </button>

                    <p className="text-xs text-slate-500 leading-relaxed text-center pt-1">
                      By submitting this form, you agree to receive communications from Connecting Hearts Initiative. View our{' '}
                      <a
                        href="privacy.html"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('privacy');
                        }}
                        className="text-purple-700 underline hover:text-purple-900 font-medium"
                      >
                        Privacy Policy
                      </a>
                      .
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
