import { useState } from 'react';
import { Sparkles, ZoomIn, X, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';

const galleryPhotos = [
  {
    url: '/Images/Outdoor/1.jpeg',
    title: 'Resort Gateway & Villa Front',
    category: 'outdoor',
    desc: 'Private timber gateway with terracotta paved driveway and resort villa facade'
  },
  {
    url: '/Images/Inside/master%20bedroom.jpeg',
    title: 'Master Bedroom Suite',
    category: 'rooms',
    desc: 'Spacious teak beds, garden-view windows, and calm natural ambience'
  },
  {
    url: '/Images/Outdoor/3.jpeg',
    title: 'Lush Tropical Garden Lawn',
    category: 'outdoor',
    desc: 'Spacious lawn with manicured grass, ornamental palms, and flowering pots'
  },
  {
    url: '/Images/Inside/normal%20bedroom.jpeg',
    title: 'Normal Bedroom Suite',
    category: 'rooms',
    desc: 'Twin wooden beds with crisp linen, white lace curtains, and clothes rack'
  },
  {
    url: '/Images/Inside/Kitchen.jpeg',
    title: 'Family Kitchen & Prep Counter',
    category: 'kitchen',
    desc: 'Tile countertop with stainless steel dual sink and meal preparation space'
  },
  {
    url: '/Images/Inside/Kitchen-2.jpeg',
    title: 'Cooking Station & Refrigerator',
    category: 'kitchen',
    desc: 'Gas burner stove with LP cylinder, electric kettle, and double-door refrigerator'
  },
  {
    url: '/Images/Inside/hall.jpeg',
    title: 'Dining & Living Hall',
    category: 'kitchen',
    desc: 'Solid teak dining table with wooden chairs and decorative wall clock'
  },
  {
    url: '/Images/Inside/attached%20bathroom-2.jpeg',
    title: 'Luxury Rain Shower Bathroom',
    category: 'bathrooms',
    desc: 'Stone-finish designer bathroom with overhead chrome rain shower and basin'
  },
  {
    url: '/Images/Inside/attached%20bathroom.jpeg',
    title: 'Attached Bathroom & Hot Shower',
    category: 'bathrooms',
    desc: 'Modern sanitary ware with instant electric hot water shower system'
  },
  {
    url: '/Images/Outdoor/2.jpeg',
    title: 'Verandah Porch & Driveway',
    category: 'outdoor',
    desc: 'Scenic view looking out from the shaded verandah through the paved drive'
  },
  {
    url: '/Images/Outdoor/4.jpeg',
    title: 'Exotic Crimson Garden Blooms',
    category: 'outdoor',
    desc: 'Tropical Ixora flowers blooming under the warm Anuradhapura sunshine'
  },
  {
    url: '/Images/Outdoor/5.jpeg',
    title: 'Shaded Verandah & Garden Canopy',
    category: 'outdoor',
    desc: 'Traditional pillars and cool walkway shaded by mature tropical trees'
  },
  {
    url: '/Images/Outdoor/6.jpeg',
    title: 'Courtyard & Private Car Parking',
    category: 'outdoor',
    desc: 'Gated on-site vehicle parking courtyard surrounded by lush greenery'
  },
  {
    url: '/Images/Outdoor/7.jpeg',
    title: 'Garden Pathways & Tropical Foliage',
    category: 'outdoor',
    desc: 'Peaceful village ambience surrounded by tranquil natural foliage'
  }
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState('all');
  const [activePhotoIdx, setActivePhotoIdx] = useState(null);

  const filtered = activeTab === 'all' 
    ? galleryPhotos 
    : galleryPhotos.filter(p => p.category === activeTab);

  const openLightbox = (photo) => {
    const idx = galleryPhotos.findIndex(p => p.url === photo.url);
    setActivePhotoIdx(idx >= 0 ? idx : 0);
  };

  const closeLightbox = () => {
    setActivePhotoIdx(null);
  };

  const nextPhoto = (e) => {
    e.stopPropagation();
    if (activePhotoIdx !== null) {
      setActivePhotoIdx((activePhotoIdx + 1) % galleryPhotos.length);
    }
  };

  const prevPhoto = (e) => {
    e.stopPropagation();
    if (activePhotoIdx !== null) {
      setActivePhotoIdx((activePhotoIdx - 1 + galleryPhotos.length) % galleryPhotos.length);
    }
  };

  const currentPhoto = activePhotoIdx !== null ? galleryPhotos[activePhotoIdx] : null;

  return (
    <section id="gallery" className="py-24 px-4 sm:px-8 bg-[#fbfbf9] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-amber-100/80 text-amber-900 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-3 border border-amber-300">
            <Sparkles size={13} className="text-resort-gold" />
            Visual Tour
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 font-serif-luxury leading-tight">
            Moments At Maya Holiday Resort
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-3 leading-relaxed">
            Take a visual tour through authentic photographs of our master bedroom, normal bedroom, peaceful gardens, full kitchen amenities, and modern bathrooms.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {[
              { id: 'all', label: `All Photos (${galleryPhotos.length})` },
              { id: 'rooms', label: '🛏️ Rooms & Suites' },
              { id: 'outdoor', label: '🌴 Resort & Gardens' },
              { id: 'kitchen', label: '🍳 Kitchen & Dining' },
              { id: 'bathrooms', label: '🚿 Bathrooms' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-resort-green text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((photo, index) => (
            <div
              key={index}
              onClick={() => openLightbox(photo)}
              className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 border border-white bg-slate-900"
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-95"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Hover Zoom Icon */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity scale-75 group-hover:scale-100">
                <ZoomIn size={16} />
              </div>

              {/* Caption */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h4 className="font-bold text-lg font-serif-luxury leading-tight">
                  {photo.title}
                </h4>
                <p className="text-white/80 text-xs mt-0.5 line-clamp-1">
                  {photo.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal with Next/Prev & direct booking */}
      {currentPhoto && (
        <div 
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in"
        >
          <div 
            className="relative max-w-5xl w-full bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 text-white">
              <span className="text-xs font-semibold text-gray-400">
                Photo {activePhotoIdx + 1} of {galleryPhotos.length}
              </span>
              <button
                onClick={closeLightbox}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Image Preview with Arrows */}
            <div className="relative flex items-center justify-center bg-black/50 min-h-[50vh] max-h-[75vh]">
              <img
                src={currentPhoto.url}
                alt={currentPhoto.title}
                className="max-h-[70vh] w-auto max-w-full object-contain mx-auto"
              />

              {/* Prev Button */}
              <button
                onClick={prevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition-all border border-white/20 backdrop-blur-sm"
                aria-label="Previous photo"
              >
                <ChevronLeft size={22} />
              </button>

              {/* Next Button */}
              <button
                onClick={nextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition-all border border-white/20 backdrop-blur-sm"
                aria-label="Next photo"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* Bottom Info & Action */}
            <div className="p-4 sm:p-5 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <h3 className="font-bold text-lg font-serif-luxury text-amber-200">
                  {currentPhoto.title}
                </h3>
                <p className="text-xs text-white/70 mt-0.5">
                  {currentPhoto.desc}
                </p>
              </div>
              <a
                href={`https://wa.me/94743283066?text=Hi%20Maya%20Holiday%20Resort,%20I%20saw%20this%20photo%20on%20your%20website%20(${encodeURIComponent(currentPhoto.title)})%20and%20would%20like%20to%20inquire%20about%20booking.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-resort-green hover:bg-green-600 text-white text-xs font-bold px-5 py-2.5 rounded-full transition-all flex items-center justify-center gap-2 shadow-lg flex-shrink-0"
              >
                <MessageCircle size={15} />
                <span>Inquire About This On WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
