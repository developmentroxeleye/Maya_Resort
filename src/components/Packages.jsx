import { useState } from 'react';
import { 
  Users, 
  Heart, 
  Sparkles, 
  Check, 
  PhoneCall, 
  MessageCircle, 
  ShieldCheck, 
  Clock, 
  Utensils, 
  Wind,
  Flame
} from 'lucide-react';

export default function Packages() {
  const [selectedPlan, setSelectedPlan] = useState('ac'); // 'ac' or 'non-ac'

  return (
    <section id="packages" className="py-24 px-4 sm:px-8 bg-gradient-to-b from-[#ffffff] via-green-50/30 to-[#ffffff] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-amber-100/80 text-amber-900 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-3 border border-amber-300">
            <Sparkles size={13} className="text-resort-gold" />
            Curated Experiences
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 font-serif-luxury leading-tight">
            Family & Couple Special Packages
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-3 leading-relaxed">
            Tailor-made vacation bundles offering uncompromised comfort, great value, and total peace of mind in Anuradhapura.
          </p>

          {/* AC / Non-AC Switcher */}
          <div className="inline-flex items-center p-1.5 bg-gray-100 rounded-full border border-gray-200 mt-6">
            <button
              onClick={() => setSelectedPlan('ac')}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold transition-all ${
                selectedPlan === 'ac'
                  ? 'bg-resort-green text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Wind size={14} />
              <span>Air Conditioned (AC) Packages</span>
            </button>
            <button
              onClick={() => setSelectedPlan('non-ac')}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold transition-all ${
                selectedPlan === 'non-ac'
                  ? 'bg-resort-darkyellow text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>🌿 Non-AC Budget Eco Packages</span>
            </button>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* PACKAGE 1: FAMILY GETAWAY */}
          <div className="card-3d bg-white rounded-3xl overflow-hidden border-2 border-emerald-500/30 shadow-2xl flex flex-col justify-between relative group">
            <div className="absolute top-4 right-4 z-20 bg-gradient-to-l from-resort-green to-emerald-600 text-white text-[11px] font-bold px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider">
              Most Popular For Families
            </div>

            {/* Visual Photo Header */}
            <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-900">
              <img
                src="/Images/Outdoor/1.jpeg"
                alt="Family Holiday Villa"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute bottom-4 left-6 flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shadow-md">
                  <Users size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white font-serif-luxury drop-shadow-md">
                    Family Holiday Package
                  </h3>
                  <p className="text-emerald-300 text-xs font-semibold">
                    Spacious Living · Kitchen Freedom · Safe Garden
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                A warm, wholesome family getaway designed with extra space, kid-friendly safety, and the convenience of a full self-cooking kitchen.
              </p>

              <div className="my-5 p-4 rounded-2xl bg-green-50/70 border border-green-200">
                <span className="text-[11px] text-gray-500 uppercase font-bold tracking-wider block">
                  Configuration Mode:
                </span>
                <span className="text-sm font-bold text-resort-green">
                  {selectedPlan === 'ac' ? '❄️ Full Air Conditioned Family Suite' : '🌿 Breezy Natural Non-AC Family Suite'}
                </span>
              </div>

              {/* Inclusions */}
              <div className="space-y-3 mb-6">
                {[
                  'Master Suite + Normal Bedroom Configuration',
                  'Full Private Kitchen Access (Gas cooker, fridge & utensils)',
                  'Solid Teak Dining Table & Living Hall Space',
                  'Spacious Outdoor Garden Lawn & Safe Children Play Space',
                  'Flexible Early Check-In / Late Check-Out (on request)',
                  'Complimentary High-Speed Wi-Fi & Large Gated Parking'
                ].map((inc, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700">
                    <div className="w-4 h-4 rounded-full bg-green-100 text-resort-green flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-7 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-gray-500 block">Best Family Rates:</span>
                <span className="text-lg font-bold text-gray-900">Direct Booking Guarantee</span>
              </div>
              <a
                href={`https://wa.me/94743283066?text=Hi%20Maya%20Holiday%20Resort,%20I%20am%20inquiring%20about%20the%20Family%20Holiday%20Package%20(${selectedPlan.toUpperCase()})`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-resort-green hover:bg-green-700 text-white font-bold text-xs py-3 px-6 rounded-full transition-all shadow-lg hover:scale-105 flex items-center justify-center gap-2"
              >
                <MessageCircle size={15} />
                <span>Reserve Family Package</span>
              </a>
            </div>
          </div>

          {/* PACKAGE 2: ROMANTIC COUPLE ESCAPE */}
          <div className="card-3d bg-white rounded-3xl overflow-hidden border-2 border-amber-500/30 shadow-2xl flex flex-col justify-between relative group">
            <div className="absolute top-4 right-4 z-20 bg-gradient-to-l from-resort-gold to-amber-600 text-slate-900 text-[11px] font-bold px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider">
              Romantic Special
            </div>

            {/* Visual Photo Header */}
            <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-900">
              <img
                src="/Images/Inside/master%20bedroom.jpeg"
                alt="Romantic Couple Suite"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute bottom-4 left-6 flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-amber-300 border border-white/30 shadow-md">
                  <Heart size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white font-serif-luxury drop-shadow-md">
                    Couple Retreat Package
                  </h3>
                  <p className="text-amber-300 text-xs font-semibold">
                    Secluded Privacy · Garden Verandah · Hot Water
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-gray-600 text-xs sm:text-sm mt-2 leading-relaxed">
                An intimate sanctuary surrounded by ancient greenery, offering undisturbed couple privacy, cozy room setup, and peaceful evenings.
              </p>

              <div className="my-5 p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
                <span className="text-[11px] text-gray-500 uppercase font-bold tracking-wider block">
                  Configuration Mode:
                </span>
                <span className="text-sm font-bold text-resort-darkyellow">
                  {selectedPlan === 'ac' ? '❄️ Air Conditioned Couple Master Suite' : '🌿 Non-AC Quiet Garden Sanctuary'}
                </span>
              </div>

              {/* Inclusions */}
              <div className="space-y-3 mb-6">
                {[
                  'Private Attached Master Suite with En-suite Bathroom',
                  'Modern Rainfall Shower & Continuous Hot Water',
                  'Covered Verandah Seating with Garden View',
                  'Quiet Tropical Village Atmosphere Away from City Noise',
                  'Free High-Speed Wi-Fi & Secure Gated Parking',
                  'Minutes from Sacred Ruwanwelisaya & Sri Maha Bodhi'
                ].map((inc, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700">
                    <div className="w-4 h-4 rounded-full bg-amber-100 text-resort-darkyellow flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-7 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-gray-500 block">Couples Rate:</span>
                <span className="text-lg font-bold text-gray-900">Exclusive Direct Offer</span>
              </div>
              <a
                href={`https://wa.me/94743283066?text=Hi%20Maya%20Holiday%20Resort,%20I%20am%20inquiring%20about%20the%20Romantic%20Couple%20Package%20(${selectedPlan.toUpperCase()})`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-resort-gold hover:bg-amber-400 text-slate-900 font-bold text-xs py-3 px-6 rounded-full transition-all shadow-lg hover:scale-105 flex items-center justify-center gap-2"
              >
                <MessageCircle size={15} />
                <span>Reserve Couple Package</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
