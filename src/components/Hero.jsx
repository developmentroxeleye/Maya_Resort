import { useEffect, useRef, useState, useCallback } from 'react';
import { 
  Phone, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  ChevronDown, 
  Sparkles, 
  Wind, 
  Heart, 
  Users, 
  CheckCircle2,
  ArrowRight,
  Compass
} from 'lucide-react';

const storySteps = [
  {
    step: '01',
    badge: 'Ancient Tranquility',
    title: 'Welcome to Maya Holiday Resort',
    subtitle: 'Anuradhapura Sacred Heritage Sanctuary',
    desc: 'Nestled amidst lush tropical flora and tranquil breezes. Minutes away from the ancient stupas, designed for peaceful retreats and complete rest.',
    highlights: ['Lush Tropical Gardens', 'Free Gated Parking', 'Minutes from Ruwanwelisaya', 'Pure Peace & Privacy'],
    icon: Compass,
    accent: 'text-resort-green'
  },
  {
    step: '02',
    badge: 'Tailored Stays',
    title: 'Perfect For Families & Couples',
    subtitle: 'Spacious Family Freedom or Intimate Romance',
    desc: 'Whether traveling with children and elders on a pilgrimage or seeking a secluded romantic hideaway, our suites provide customized comfort.',
    highlights: ['Interconnected Family Units', 'Romantic Couple Ambiance', 'Safe Children Lawn', 'Flexible Check-In'],
    icon: Users,
    accent: 'text-resort-gold'
  },
  {
    step: '03',
    badge: 'Complete Comfort',
    title: 'AC / Non-AC & Kitchen Suites',
    subtitle: 'Master Bedrooms & Self-Cooking Facilities',
    desc: 'Choose between chilled inverter AC luxury or breezy natural ventilation. Enjoy fully-equipped kitchen suites to prepare healthy homemade food.',
    highlights: ['Master King Suites', 'Full Kitchen & Dining', '24/7 Hot Water Showers', 'Affordable Non-AC Options'],
    icon: Wind,
    accent: 'text-resort-green-light'
  }
];

export default function Hero() {
  const videoRef = useRef(null);
  const trackRef = useRef(null);
  const topPaneRef = useRef(null);
  const heroCoverRef = useRef(null);
  const progressBarRef = useRef(null);
  const timeTextRef = useRef(null);
  const percentTextRef = useRef(null);
  const rafId = useRef(null);

  // Discrete UI states (Only changes when steps change, not 120fps!)
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [isLockedAt50, setIsLockedAt50] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [durationFormatted, setDurationFormatted] = useState('00:15');

  // Format mm:ss
  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds <= 0) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Lerp targets & current values
  const targetTopHeight = useRef(100);
  const currentTopHeight = useRef(100);
  const targetVideoProgress = useRef(0);
  const currentVideoProgress = useRef(0);

  // Timestamp tracker for smooth 30fps video seeking
  const lastSeekTime = useRef(0);

  // 60FPS / 120FPS Smooth Animation Loop (Direct DOM updates = Zero React lag, No Deadlocks!)
  const updateLoop = useCallback(() => {
    try {
      // 1. Calculate Video Progress FIRST
      currentVideoProgress.current += (targetVideoProgress.current - currentVideoProgress.current) * 0.16;
      const vp = Math.min(Math.max(currentVideoProgress.current, 0), 1);

      // 2. Lerp Top Height: 100% -> 50%
      currentTopHeight.current += (targetTopHeight.current - currentTopHeight.current) * 0.16;
      const h = currentTopHeight.current;

      // Direct DOM update for top pane height
      if (topPaneRef.current) {
        topPaneRef.current.style.height = `${h}%`;
      }

      // Direct DOM update for 100vh full cover opacity (fades as video starts scrubbing)
      if (heroCoverRef.current) {
        // Fade out initial text over first 20% of video progress so full-screen video is enjoyed
        const coverOpacity = Math.max(0, Math.min(1, 1 - (vp / 0.22)));
        heroCoverRef.current.style.opacity = coverOpacity;
        heroCoverRef.current.style.pointerEvents = coverOpacity > 0.4 ? 'auto' : 'none';
        heroCoverRef.current.style.transform = `scale(${0.94 + (h / 100) * 0.06})`;
      }

      // Toggle locked border when at 50%
      const locked = h <= 51.5;
      setIsLockedAt50(prev => (prev !== locked ? locked : prev));

      // Update Progress bar DOM directly
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.max(vp * 100, 2)}%`;
      }
      if (percentTextRef.current) {
        percentTextRef.current.textContent = `${Math.round(vp * 100)}% TOUR COMPLETE`;
      }

      // 3. Smooth Non-blocking Video Scrubbing (Throttled to 33ms ~ 30fps to prevent decoder buffer choke)
      const video = videoRef.current;
      if (video && video.duration && !isNaN(video.duration) && video.duration > 0.5) {
        // PREVENT EOF FREEZE: Clamp targetTime 0.2s before video.duration so browser decoder never hits EOF lock
        const safeMaxTime = Math.max(0, video.duration - 0.2);
        const targetTime = Math.min(vp * safeMaxTime, safeMaxTime);
        const now = performance.now();

        if (now - lastSeekTime.current >= 33) {
          if (Math.abs(video.currentTime - targetTime) > 0.02) {
            try {
              video.currentTime = targetTime;
              lastSeekTime.current = now;
            } catch (err) {
              // Ignore transient seek errors
            }
          }
        }

        if (timeTextRef.current) {
          timeTextRef.current.textContent = `${formatTime(video.currentTime)} / ${durationFormatted}`;
        }
      }

      // Discrete stage update aligned with the 50vh phase (from 60% to 100% video completion)
      const stepIdx = vp < 0.72 ? 0 : vp < 0.88 ? 1 : 2;
      setActiveStoryIndex(prev => (prev !== stepIdx ? stepIdx : prev));
      setIsCompleted(vp >= 0.95);
    } catch (err) {
      console.error('Animation error:', err);
    }

    rafId.current = requestAnimationFrame(updateLoop);
  }, [durationFormatted]);

  useEffect(() => {
    rafId.current = requestAnimationFrame(updateLoop);
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [updateLoop]);

  // Scroll Engine: Video plays immediately from 0% -> 60% in 100vh, then collapses smoothly to 50vh!
  useEffect(() => {
    const handleScroll = () => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const H = window.innerHeight || 800;
      const totalScrollable = trackRef.current.offsetHeight - H;

      if (totalScrollable <= 0) return;

      const scrolled = -rect.top;

      // MILESTONES:
      // Point 1: First 48% of scroll -> 100vh full-screen, video plays from 0% to 60%!
      // Point 2: 48% to 70% of scroll -> Transitions smoothly from 100vh down to 50vh, video plays 60% -> 80%!
      // Point 3: 70% to 100% of scroll -> Locked at 50vh, video finishes remaining 80% -> 100%!
      const p1 = totalScrollable * 0.48;
      const p2 = totalScrollable * 0.70;

      if (scrolled <= 0) {
        targetTopHeight.current = 100;
        targetVideoProgress.current = 0;
      } else if (scrolled < p1) {
        // STAGE 1: Full 100vh screen, Video starts playing right away from 0% to 60%
        targetTopHeight.current = 100;
        const progressFrac = scrolled / p1;
        targetVideoProgress.current = progressFrac * 0.60; // 0.00 -> 0.60 (60% video duration)
      } else if (scrolled < p2) {
        // STAGE 2: 60% video finished! Now collapse smoothly from 100vh down to 50vh
        const collapseFrac = (scrolled - p1) / (p2 - p1);
        targetTopHeight.current = 100 - (collapseFrac * 50); // 100 -> 50
        targetVideoProgress.current = 0.60 + (collapseFrac * 0.20); // 0.60 -> 0.80
      } else {
        // STAGE 3: Locked at 50vh, Video finishes remaining 80% -> 100%
        targetTopHeight.current = 50;
        const finishFrac = (scrolled - p2) / (totalScrollable - p2);
        const clampedFinish = Math.min(Math.max(finishFrac, 0), 1);
        targetVideoProgress.current = 0.80 + (clampedFinish * 0.20); // 0.80 -> 1.00
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const onLoadedMetadata = () => {
    if (videoRef.current) {
      const dur = videoRef.current.duration;
      setDurationFormatted(formatTime(dur));
      videoRef.current.pause();
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  const skipToRooms = () => {
    const el = document.getElementById('rooms');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const currentStory = storySteps[activeStoryIndex];

  return (
    <>
      {/* 
        Scroll Track: 220vh total height
        Compact, clean, no awkward whitespace gaps!
      */}
      <div 
        ref={trackRef} 
        id="home"
        className="relative w-full"
        style={{ height: '220vh' }}
      >
        {/* ============================================================== */}
        {/* STICKY PRESENTATION VIEWPORT (100dvh pinned)                   */}
        {/* ============================================================== */}
        <div className="sticky top-0 left-0 w-full h-[100dvh] flex flex-col overflow-hidden bg-slate-950">
          
          {/* ============================================================ */}
          {/* PANE 1 (TOP): VIDEO VIEWPORT (Animates from 100% down to 50%)*/}
          {/* ============================================================ */}
          <div 
            ref={topPaneRef}
            className="relative w-full overflow-hidden shadow-2xl flex-shrink-0 transition-[border-color] duration-300"
            style={{ 
              height: '100%',
              willChange: 'height',
              borderBottom: isLockedAt50 ? '3px solid rgba(16, 185, 129, 0.7)' : 'none'
            }}
          >
            {/* Ambient Lighting Background */}
            <div className="absolute -top-24 left-1/4 w-80 h-80 bg-resort-green/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
            <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-resort-gold/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />

            {/* Video Element with fixed 100dvh surface - prevents decoder reflow stalls when top pane collapses */}
            <video
              ref={videoRef}
              onLoadedMetadata={onLoadedMetadata}
              src="/hero.mp4"
              muted={isMuted}
              playsInline
              autoPlay
              preload="auto"
              className="object-cover brightness-95 contrast-105"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100dvh',
                minHeight: '550px',
                transform: 'translate3d(0, 0, 0)',
                backfaceVisibility: 'hidden',
                willChange: 'transform'
              }}
            />

            {/* Dark Cinematic Vignettes */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/55 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-black/70 pointer-events-none" />

            {/* ---------------------------------------------------------- */}
            {/* 100VH FULL COVER: Initial Grand View (Direct DOM fade)     */}
            {/* ---------------------------------------------------------- */}
            <div 
              ref={heroCoverRef}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20"
              style={{ willChange: 'opacity, transform' }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 glass-gold px-4 py-1.5 rounded-full mb-4 shadow-xl border border-resort-gold/40">
                <Sparkles size={13} className="text-resort-gold" />
                <span className="text-[11px] sm:text-xs text-white uppercase tracking-[0.2em] font-bold">
                  Sacred City of Anuradhapura
                </span>
                <Sparkles size={13} className="text-resort-gold" />
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-wide font-serif-luxury drop-shadow-[0_10px_25px_rgba(0,0,0,0.85)] leading-tight">
                Maya Holiday
                <span className="block text-gradient-gold">Resort</span>
              </h1>

              <p className="text-white/90 text-sm sm:text-lg md:text-xl font-light max-w-xl mt-3 leading-relaxed drop-shadow-md">
                Where sacred heritage meets modern tranquil luxury.
              </p>

              <p className="text-white/70 text-xs sm:text-sm mt-1 max-w-md">
                Family Suites · Romantic Couples · AC & Non-AC · Kitchen Access
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center justify-center gap-3.5 mt-7">
                <a
                  href="#rooms"
                  className="bg-gradient-to-r from-resort-green to-emerald-600 hover:from-emerald-600 hover:to-resort-green text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-2xl hover:shadow-green-500/40 hover:scale-105 transition-all"
                >
                  Explore Rooms
                </a>
                <a
                  href="tel:0743283066"
                  className="glass-luxury text-green-800 hover:text-slate-900 hover:bg-white text-xs sm:text-sm font-bold px-6 py-3 rounded-full border border-white/50 shadow-2xl transition-all flex items-center gap-2"
                >
                  <Phone size={14} />
                  <span>0743 283 066</span>
                </a>
              </div>

              {/* Scroll Down Prompt */}
              <div className="mt-8 flex flex-col items-center gap-1.5 text-white/80 animate-bounce">
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-semibold text-resort-gold">
                  Scroll Down To Enter Tour
                </span>
                <ChevronDown size={20} className="text-resort-gold" />
              </div>
            </div>

            {/* ---------------------------------------------------------- */}
            {/* 50VH UNOBSTRUCTED VIDEO CONTROLS HUD (Always visible in 50vh)*/}
            {/* ---------------------------------------------------------- */}
            <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between z-30 pointer-events-auto">
              {/* Brand Status Pill */}
              {/* <div className="flex items-center gap-2 glass-dark-luxury px-3.5 py-1.5 rounded-full border border-white/20 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-resort-green-light animate-ping" />
                <span className="text-white text-xs font-bold tracking-wider font-serif-luxury">
                  Maya Holiday Resort
                </span>
                <span className="text-[10px] text-resort-gold uppercase tracking-widest hidden sm:inline">
                  · 3D Tour
                </span>
              </div> */}

              {/* Video Audio & Quick Skip Buttons */}
          
            </div>

            {/* 50vh Bottom Progress Track */}
            <div className="absolute bottom-2.5 left-4 right-4 z-30 flex flex-col gap-1 pointer-events-auto">
              <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-white/90 font-mono tracking-wider">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-resort-green-light shadow-[0_0_8px_#10b981]" />
                  <span ref={percentTextRef} className="font-bold text-resort-gold">
                    0% TOUR COMPLETE
                  </span>
                  <span className="text-white/60 hidden sm:inline">
                    · {isCompleted ? 'Finished! Scroll for rooms' : 'Scroll down to scrub video'}
                  </span>
                </span>
                <span ref={timeTextRef} className="text-white/80">
                  00:00 / {durationFormatted}
                </span>
              </div>

              {/* Glowing Progress Track */}
              <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden backdrop-blur-md relative border border-white/20">
                <div 
                  ref={progressBarRef}
                  className="h-full bg-gradient-to-r from-resort-green via-resort-gold to-amber-300 rounded-full relative"
                  style={{ width: '2%' }}
                >
                  <div className="absolute right-0 top-0 bottom-0 w-2.5 bg-white rounded-full shadow-[0_0_8px_#fff]" />
                </div>
              </div>
            </div>
          </div>

          {/* ============================================================ */}
          {/* PANE 2 (BOTTOM): IN-PLACE SYNCHRONIZED STORY VIEWPORT        */}
          {/* ============================================================ */}
          <div className="relative w-full flex-1 overflow-hidden bg-gradient-to-b from-slate-950 via-[#fcfbf7] to-[#faf9f5] flex items-center justify-center p-3 sm:p-6">
            <div className="w-full max-w-4xl mx-auto">
              <div className="glass-luxury rounded-2xl sm:rounded-3xl p-4 sm:p-7 border border-white/80 shadow-2xl relative overflow-hidden transition-all duration-300">
                
                {/* Header Row */}
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-50 text-resort-green-dark border border-emerald-200">
                    <Sparkles size={12} className="text-resort-gold" />
                    <span>Stage {currentStory.step} of 03 · {currentStory.badge}</span>
                  </div>

                  {/* Step Progress Indicators */}
                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2].map((idx) => (
                      <div 
                        key={idx}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          activeStoryIndex === idx 
                            ? 'w-6 bg-resort-green' 
                            : 'w-2 bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Title & Description */}
                <div className="mt-1">
                  <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 font-serif-luxury leading-tight">
                    {currentStory.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-resort-green-dark font-medium mt-0.5">
                    {currentStory.subtitle}
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm mt-1.5 sm:mt-2 line-clamp-2 sm:line-clamp-none leading-relaxed">
                    {currentStory.desc}
                  </p>
                </div>

                {/* Highlights Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 sm:mt-4 pt-3 border-t border-gray-100">
                  {currentStory.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-[11px] sm:text-xs text-gray-700">
                      <CheckCircle2 size={13} className="text-resort-green flex-shrink-0" />
                      <span className="font-medium truncate">{h}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom Action Footer */}
                <div className="mt-3.5 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] sm:text-xs text-gray-500 font-medium hidden sm:inline">
                    {isCompleted ? '✨ Tour Finished! Scroll down for Rooms' : 'Scroll down to continue video tour ↓'}
                  </span>

                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    <a
                      href="tel:0743283066"
                      className="bg-emerald-50 hover:bg-emerald-100 text-resort-green-dark font-bold text-xs px-3.5 py-1.5 rounded-full border border-emerald-200 transition-all flex items-center gap-1.5"
                    >
                      <Phone size={13} />
                      <span>0743 283 066</span>
                    </a>

                    <button
                      onClick={skipToRooms}
                      className="bg-resort-green hover:bg-emerald-700 text-white font-bold text-xs px-4 py-1.5 rounded-full transition-all shadow-md flex items-center gap-1"
                    >
                      <span>Explore Rooms</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
