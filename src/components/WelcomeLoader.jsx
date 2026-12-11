import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

export default function WelcomeLoader({ onLoaded }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Prevent background scrolling while welcome loader is active
    document.body.style.overflow = 'hidden';

    const startTime = performance.now();
    const duration = 1800; // 1.8 seconds smooth cinematic duration

    const updateProgress = (currentTime) => {
      const elapsed = currentTime - startTime;
      const rawProgress = Math.min(100, Math.round((elapsed / duration) * 100));
      
      // Easing curve for a luxurious, smooth feel
      const eased = Math.min(100, Math.floor(100 * Math.sin((rawProgress / 100) * (Math.PI / 2))));
      setProgress(eased);

      if (elapsed < duration) {
        requestAnimationFrame(updateProgress);
      } else {
        setProgress(100);
        // Start fade out exit
        setTimeout(() => {
          setIsExiting(true);
          // Restore body scrolling
          document.body.style.overflow = '';
          if (onLoaded) onLoaded();
          
          // Completely unmount after exit animation completes
          setTimeout(() => {
            setIsFinished(true);
          }, 700);
        }, 200);
      }
    };

    const animId = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(animId);
      document.body.style.overflow = '';
    };
  }, [onLoaded]);

  if (isFinished) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-b from-[#021815] via-[#03231e] to-[#011412] text-white select-none transition-all duration-700 ease-out ${
        isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background ambient radial lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-600/15 to-amber-500/15 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      
      {/* Subtle gold grid/stars effect */}
      <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:28px_28px] opacity-10 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-md mx-auto">
        
        {/* Sri Lankan Heritage Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-amber-400/30 text-amber-300 text-[11px] font-bold uppercase tracking-[0.25em] mb-7 shadow-lg">
          <Sparkles size={12} className="text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
          <span>Ayubowan · Anuradhapura</span>
          <Sparkles size={12} className="text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
        </div>

        {/* Logo Container with Golden Aura Ring */}
        <div className="relative mb-6 group">
          {/* Animated Glow Halo */}
          <div className="absolute -inset-2 bg-gradient-to-r from-resort-green via-amber-400 to-resort-green rounded-3xl blur-md opacity-40 group-hover:opacity-75 animate-pulse transition-opacity" />
          
          {/* Logo Frame */}
          <div className="relative p-2.5 sm:p-3 bg-white rounded-2xl sm:rounded-3xl shadow-[0_15px_35px_rgba(0,0,0,0.5)] border-2 border-amber-400/40 transform transition-transform duration-500 hover:scale-105">
            <img
              src="/Images/logo.jpg"
              alt="Maya Holiday Resort"
              className="h-20 sm:h-24 md:h-28 w-auto object-contain rounded-xl"
            />
          </div>
        </div>

        {/* Welcome Headline */}
        <h2 className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-wide mb-2 drop-shadow-md">
          Welcome to
          <span className="block text-gradient-gold font-bold mt-1">
            Maya Holiday Resort
          </span>
        </h2>

        {/* Tagline */}
        <p className="text-gray-300 text-xs sm:text-sm font-light tracking-wide max-w-xs sm:max-w-sm mb-7 leading-relaxed">
          Where sacred heritage meets peaceful tranquil comfort.
        </p>

        {/* Sleek Golden Loading Bar */}
        <div className="w-64 sm:w-72 flex flex-col items-center gap-2.5">
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden border border-white/15 p-0.5 backdrop-blur-md">
            <div
              className="h-full bg-gradient-to-r from-resort-green via-amber-400 to-emerald-400 rounded-full transition-all duration-100 ease-out shadow-[0_0_12px_rgba(251,191,36,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between w-full text-[11px] text-gray-400 font-medium px-1">
            <span>
              {progress < 40 && 'Opening your sanctuary...'}
              {progress >= 40 && progress < 85 && 'Preparing tranquil breezes...'}
              {progress >= 85 && 'Welcome · ආයුබෝවන්'}
            </span>
            <span className="text-amber-400 font-bold font-mono">
              {progress}%
            </span>
          </div>
        </div>

      </div>

      {/* Bottom subtle copyright note */}
      <div className="absolute bottom-6 text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
        Maya Holiday Resort · Anuradhapura, Sri Lanka
      </div>
    </div>
  );
}
