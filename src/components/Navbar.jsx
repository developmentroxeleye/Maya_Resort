import { useState, useEffect, useRef } from 'react';
import { Menu, X, CalendarCheck, BedDouble, Sparkles, PackageCheck, Image, MapPin, Home } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'Rooms', href: '#rooms', icon: BedDouble },
  { label: 'Packages', href: '#packages', icon: PackageCheck },
  { label: 'Amenities', href: '#amenities', icon: Sparkles },
  { label: 'Gallery', href: '#gallery', icon: Image },
  { label: 'Contact', href: '#contact', icon: MapPin },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      // Scroll direction detection:
      // If scrolling UP, always reveal navbar
      // If scrolling DOWN deeply inside video tour, gently tuck away
      const heroTrack = document.getElementById('home');
      if (heroTrack) {
        const rect = heroTrack.getBoundingClientRect();
        const inVideoTour = rect.top <= -80 && rect.bottom > (window.innerHeight * 0.7);

        if (currentY < lastScrollY.current) {
          // Scrolling UP -> Always show
          setNavVisible(true);
        } else if (inVideoTour && currentY > 100) {
          // Scrolling DOWN inside video tour -> Tuck away
          setNavVisible(false);
        } else {
          setNavVisible(true);
        }
      } else {
        setNavVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // When mobile menu is open, navbar must remain visible
  const shouldShowNav = navVisible || mobileMenuOpen;

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 py-2.5 sm:py-3.5 px-3 sm:px-6 md:px-8 transition-all duration-400 ease-out ${
        shouldShowNav 
          ? 'translate-y-0 opacity-100 pointer-events-auto' 
          : '-translate-y-24 opacity-0 pointer-events-none'
      }`}
    >
      <div 
        className={`max-w-7xl mx-auto rounded-full transition-all duration-500 flex items-center justify-between px-4 sm:px-6 py-2 sm:py-2.5 ${
          scrolled 
            ? 'glass-luxury border border-white/80 shadow-[0_15px_35px_rgba(0,0,0,0.12)]' 
            : 'bg-black/45 backdrop-blur-md border border-white/20 shadow-lg'
        }`}
      >
        {/* Brand Logo Image Only (No Business Name Text) */}
        <a 
          href="#home" 
          onClick={handleLinkClick}
          className="flex items-center group flex-shrink-0"
          aria-label="Maya Holiday Resort"
        >
          <img
            src="/Images/logo.jpg"
            alt="Maya Holiday Resort"
            className="h-9 sm:h-11 md:h-12 w-auto object-contain rounded-xl bg-white p-1 shadow-sm border border-white/40 group-hover:scale-105 transition-all duration-300"
          />
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-xs font-semibold uppercase tracking-wider transition-all hover:text-resort-green hover:-translate-y-0.5 ${
                scrolled ? 'text-gray-700' : 'text-white/90'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA - Strictly NO mobile number as requested */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#contact"
            className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-resort-green to-emerald-600 hover:from-emerald-600 hover:to-resort-green text-white text-xs sm:text-sm font-bold px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-full shadow-md hover:shadow-green-500/30 transition-all hover:scale-105"
          >
            <CalendarCheck size={14} />
            <span>Book Now</span>
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-1.5 sm:p-2 rounded-full transition-colors flex items-center justify-center ${
              scrolled ? 'text-gray-800 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Clean, responsive, NO phone number) */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden mt-2 max-w-sm mx-auto glass-luxury rounded-3xl p-4 sm:p-5 border border-white/80 shadow-2xl animate-fade-in pointer-events-auto"
        >
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex items-center gap-3 text-sm font-semibold text-gray-800 hover:text-resort-green p-2.5 rounded-2xl hover:bg-green-50/70 transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-white shadow-xs border border-gray-100 flex items-center justify-center text-resort-green">
                    <Icon size={16} />
                  </div>
                  <span>{link.label}</span>
                </a>
              );
            })}

            <div className="border-t border-gray-100 pt-3 mt-1">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="w-full bg-gradient-to-r from-resort-green to-emerald-600 text-white font-bold text-xs py-3 rounded-2xl shadow-md text-center flex items-center justify-center gap-2 hover:opacity-95 transition-all"
              >
                <CalendarCheck size={15} />
                <span>Reserve Your Stay</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
