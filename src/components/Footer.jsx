import { Phone, MessageCircle, MapPin, ArrowUp, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white pt-14 pb-8 border-t border-white/10 relative overflow-hidden">
      {/* Subtle background ambient glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-resort-green/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12">
          
          {/* Brand Info (Cols 5) */}
          <div className="md:col-span-5 flex flex-col items-start">
            <a href="#home" className="inline-block mb-4 group">
              <img
                src="/Images/logo.jpg"
                alt="Maya Holiday Resort"
                className="h-12 sm:h-14 w-auto object-contain rounded-xl bg-white p-1.5 shadow-xl border border-white/30 group-hover:scale-105 transition-all duration-300"
              />
            </a>
            
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm mb-5">
              A serene tropical retreat in the sacred city of Anuradhapura. Tailored comfort for families and couples with AC and Non-AC suites, kitchen facilities, and peaceful gardens.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="tel:0743283066"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-resort-green text-white text-xs font-semibold px-4 py-2 rounded-full transition-all duration-300 border border-white/10 hover:border-resort-green shadow-xs"
              >
                <Phone size={13} />
                <span>0743 283 066</span>
              </a>

              <a
                href="https://wa.me/94743283066"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-950/80 hover:bg-emerald-800 text-emerald-300 hover:text-white text-xs font-semibold px-4 py-2 rounded-full transition-all duration-300 border border-emerald-800/50"
              >
                <MessageCircle size={13} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links (Cols 3) */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-resort-gold mb-4 font-serif-luxury">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <a href="#home" className="hover:text-amber-300 transition-colors">Video Tour</a>
              </li>
              <li>
                <a href="#rooms" className="hover:text-amber-300 transition-colors">Rooms & Suites</a>
              </li>
              <li>
                <a href="#packages" className="hover:text-amber-300 transition-colors">Family & Couple Packages</a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-amber-300 transition-colors">Kitchen & Amenities</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-amber-300 transition-colors">Resort Gallery</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-300 transition-colors">Online Reservation</a>
              </li>
            </ul>
          </div>

          {/* Location & Directions (Cols 4) */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-resort-gold mb-4 font-serif-luxury">
              Resort Location
            </h4>
            
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-resort-gold flex-shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <span className="font-semibold text-white block mb-0.5">Maya Holiday Resort</span>
                  <span className="text-gray-300 block">
                    650/259 D Bandaranayaka Mawatha, Wanniyamkulama, Anuradhapura
                  </span>
                  
                  <a
                    href="https://maps.google.com/?q=650/259+D+Bandaranayaka+Mawatha+Wanniyamkulama+Anuradhapura"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-semibold mt-2.5 text-[11px] transition-colors"
                  >
                    <span>Get Directions on Google Maps</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Roxeleye Solutions Attribution */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          
          {/* Main Copyright */}
          <p className="text-center md:text-left">
            © {currentYear} <span className="text-white font-medium">Maya Holiday Resort</span>. All rights reserved.
          </p>

          {/* Developer Attribution & Scroll to top */}
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
            <div className="text-center md:text-right text-[11px] sm:text-xs text-gray-400">
              <span>Developed by </span>
              <a
                href="https://www.roxeleye.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:text-amber-300 font-semibold transition-colors underline underline-offset-4 decoration-amber-400/40 hover:decoration-amber-300"
              >
                Roxeleye Solutions (PVT) LTD
              </a>
              <span className="hidden sm:inline text-gray-600 mx-2">·</span>
              <a
                href="https://www.roxeleye.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                www.roxeleye.com
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-resort-green text-white flex items-center justify-center transition-all duration-300 shadow-md hover:scale-105 flex-shrink-0"
              aria-label="Scroll to top"
              title="Back to Top"
            >
              <ArrowUp size={15} />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
