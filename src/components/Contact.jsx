import { useState } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Calendar, 
  Users, 
  Send, 
  CheckCircle, 
  Sparkles,
  ExternalLink 
} from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    packageType: 'Family Package',
    roomType: 'Master Bedroom Suite',
    coolingType: 'Air Conditioned (AC)',
    checkInDate: '',
    guests: '2 Guests',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Build direct WhatsApp message
    const msg = `Hello Maya Holiday Resort Anuradhapura!\n\nI would like to inquire about a booking:\n• Name: ${form.name}\n• Phone: ${form.phone}\n• Package: ${form.packageType}\n• Room: ${form.roomType}\n• AC Preference: ${form.coolingType}\n• Check-in Date: ${form.checkInDate || 'Flexible'}\n• Guests: ${form.guests}\n• Notes: ${form.notes || 'None'}\n\nPlease let me know the rates and availability. Thank you!`;
    
    const whatsappUrl = `https://wa.me/94743283066?text=${encodeURIComponent(msg)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-8 bg-gradient-to-b from-[#ffffff] via-amber-50/20 to-[#fbfbf9] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100/80 text-resort-green-dark px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-3 border border-green-200">
            <Sparkles size={13} className="text-resort-gold" />
            Direct Booking & Inquiries
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 font-serif-luxury leading-tight">
            Reserve Your Stay At Maya Holiday Resort
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-3 leading-relaxed">
            Contact us directly for the best guaranteed rate, personalized package customizations, or instant reservation assistance.
          </p>
        </div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Call & Info Cards (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Primary Hotline Banner */}
            <div className="bg-gradient-to-br from-resort-green to-emerald-800 text-white rounded-3xl p-7 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <span className="text-[11px] uppercase font-bold tracking-widest text-emerald-200 block mb-1">
                24/7 Official Direct Hotline
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif-luxury mb-4">
                Call Us Directly
              </h3>
              <a
                href="tel:0743283066"
                className="inline-flex items-center gap-3 text-2xl sm:text-3xl font-extrabold text-white hover:text-amber-300 transition-colors tracking-wider"
              >
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center animate-bounce">
                  <Phone size={22} />
                </div>
                <span>0743 283 066</span>
              </a>
              <p className="text-xs text-white/80 mt-4 leading-relaxed">
                Speak directly with the resort management for room availability, pilgrimage directions, or family kitchen arrangements.
              </p>
            </div>

            {/* WhatsApp Quick Chat */}
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-3xl p-6 shadow-xl flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase font-bold tracking-wider text-green-100 block">
                  Instant Response
                </span>
                <h4 className="text-xl font-bold font-serif-luxury">
                  WhatsApp Concierge
                </h4>
                <p className="text-xs text-white/85 mt-1">
                  Send a text message or voice note directly to 0743283066
                </p>
              </div>
              <a
                href="https://wa.me/94743283066?text=Hi%20Maya%20Holiday%20Resort,%20I%20would%20like%20to%20inquire%20about%20a%20booking"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white text-green-600 flex items-center justify-center shadow-md hover:scale-110 transition-transform flex-shrink-0"
                aria-label="WhatsApp"
              >
                <MessageCircle size={24} />
              </a>
            </div>

            {/* Quick Facts List */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-lg space-y-4 text-xs text-gray-700">
              <div className="flex items-start gap-3">
                <MapPin className="text-resort-gold flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <span className="font-bold text-gray-900 block text-sm">Resort Address</span>
                  <span className="text-gray-700 leading-relaxed block font-medium">
                    650/259 D Bandaranayaka Mawatha, Wanniyamkulama, Anuradhapura
                  </span>
                  <a
                    href="https://maps.google.com/?q=650/259+D+Bandaranayaka+Mawatha+Wanniyamkulama+Anuradhapura"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-resort-green hover:text-emerald-700 font-bold mt-1 text-[11px] underline underline-offset-2 transition-colors"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="text-resort-green flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <span className="font-bold text-gray-900 block">Check-in / Check-out</span>
                  <span>Check-in: 2:00 PM · Check-out: 12:00 PM (Flexible upon request)</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="text-resort-green flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <span className="font-bold text-gray-900 block">Direct Booking Guarantee</span>
                  <span>Zero commission, best price guarantee, free date modifications</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Booking Form (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-gray-100 shadow-2xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-resort-green animate-pulse" />
              <h3 className="text-2xl font-bold text-gray-900 font-serif-luxury">
                Online Reservation & Quote Builder
              </h3>
            </div>
            <p className="text-gray-500 text-xs sm:text-sm mb-6 leading-relaxed">
              Fill in your preferred travel dates and room requirements. Submitting opens a direct WhatsApp chat with all details pre-filled!
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kasun Silva"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#fbfbf9] border border-gray-200 rounded-2xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-resort-green focus:ring-2 focus:ring-green-100 transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                    Contact Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 07X XXX XXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-[#fbfbf9] border border-gray-200 rounded-2xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-resort-green focus:ring-2 focus:ring-green-100 transition-all"
                  />
                </div>
              </div>

              {/* Package & Room Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                    Experience Package
                  </label>
                  <select
                    value={form.packageType}
                    onChange={(e) => setForm({ ...form, packageType: e.target.value })}
                    className="w-full bg-[#fbfbf9] border border-gray-200 rounded-2xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-resort-green focus:ring-2 focus:ring-green-100 transition-all"
                  >
                    <option>Family Package</option>
                    <option>Couple Romantic Package</option>
                    <option>Pilgrimage Group Package</option>
                    <option>Standard Room Only</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                    Room Type
                  </label>
                  <select
                    value={form.roomType}
                    onChange={(e) => setForm({ ...form, roomType: e.target.value })}
                    className="w-full bg-[#fbfbf9] border border-gray-200 rounded-2xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-resort-green focus:ring-2 focus:ring-green-100 transition-all"
                  >
                    <option>Master Bedroom Suite</option>
                    <option>Normal Bedroom</option>
                    <option>Family Kitchen Suite</option>
                    <option>Attached Bedroom Villa</option>
                  </select>
                </div>
              </div>

              {/* Cooling & Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                    AC / Climate
                  </label>
                  <select
                    value={form.coolingType}
                    onChange={(e) => setForm({ ...form, coolingType: e.target.value })}
                    className="w-full bg-[#fbfbf9] border border-gray-200 rounded-2xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-resort-green focus:ring-2 focus:ring-green-100 transition-all"
                  >
                    <option>Air Conditioned (AC)</option>
                    <option>Non-AC (Natural Breeze)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    value={form.checkInDate}
                    onChange={(e) => setForm({ ...form, checkInDate: e.target.value })}
                    className="w-full bg-[#fbfbf9] border border-gray-200 rounded-2xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-resort-green focus:ring-2 focus:ring-green-100 transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                    Guests
                  </label>
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full bg-[#fbfbf9] border border-gray-200 rounded-2xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-resort-green focus:ring-2 focus:ring-green-100 transition-all"
                  >
                    <option>2 Guests (Couple)</option>
                    <option>3 - 4 Guests (Family)</option>
                    <option>5 - 8 Guests (Large Family)</option>
                    <option>8+ Group</option>
                  </select>
                </div>
              </div>

              {/* Message / Special Requests */}
              <div>
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                  Special Requests / Questions (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Need kitchen use, early morning check-in for temple visits, extra bed..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full bg-[#fbfbf9] border border-gray-200 rounded-2xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-resort-green focus:ring-2 focus:ring-green-100 transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-resort-green to-emerald-600 hover:from-emerald-600 hover:to-resort-green text-white font-bold text-sm py-4 rounded-2xl shadow-xl hover:shadow-green-500/30 transition-all flex items-center justify-center gap-2 hover:scale-[1.01]"
              >
                <Send size={16} />
                <span>Send WhatsApp Inquiry (0743 283 066)</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
