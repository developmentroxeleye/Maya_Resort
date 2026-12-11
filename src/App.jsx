import WelcomeLoader from './components/WelcomeLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Packages from './components/Packages';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Phone, MessageCircle } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#fbfbf9] text-slate-800 selection:bg-resort-green selection:text-white">
      {/* Luxury Welcome Loading Animation with Logo */}
      <WelcomeLoader />

      {/* Floating Top Glass Navbar */}
      <Navbar />

      {/* Main Content Flow */}
      <main>
        {/* 
          Hero Section with 50vh Sticky/Fixed Video Scrubber 
          Driven by scroll progress until video completes 
        */}
        <Hero />

        {/* Full View Sections Unlocked */}
        <Rooms />
        <Packages />
        <Amenities />
        <Gallery />
        <Contact />
      </main>

      {/* Luxury Footer */}
      <Footer />

      {/* Floating Action Buttons (Mobile & Desktop) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* WhatsApp Floating Button */}
        <a
          href="https://wa.me/94743283066?text=Hi%20Maya%20Holiday%20Resort,%20I%20would%20like%20to%20make%20a%20booking%20inquiry"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-13 h-13 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-[0_10px_25px_rgba(5,150,105,0.45)] hover:scale-110 transition-all duration-300 group relative"
          style={{ width: '52px', height: '52px' }}
        >
          <span className="absolute right-14 bg-slate-900/90 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md pointer-events-none">
            Chat on WhatsApp
          </span>
          <MessageCircle size={24} />
        </a>

        {/* Direct Call Floating Button */}
        <a
          href="tel:0743283066"
          aria-label="Call Maya Holiday Resort"
          className="w-13 h-13 rounded-full bg-resort-green hover:bg-green-700 text-white flex items-center justify-center shadow-[0_10px_25px_rgba(22,163,74,0.45)] hover:scale-110 transition-all duration-300 group relative"
          style={{ width: '52px', height: '52px' }}
        >
          <span className="absolute right-14 bg-slate-900/90 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md pointer-events-none">
            Call: 0743 283 066
          </span>
          <Phone size={22} className="animate-pulse" />
        </a>
      </div>
    </div>
  );
}
