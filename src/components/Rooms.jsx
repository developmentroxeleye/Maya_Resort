import { useState } from 'react';
import { 
  BedDouble, 
  BedSingle, 
  UtensilsCrossed, 
  DoorClosed, 
  Wind, 
  ThermometerSnowflake, 
  Users, 
  Heart, 
  Check, 
  Sparkles, 
  PhoneCall, 
  MessageCircle,
  Eye
} from 'lucide-react';

const roomData = [
  {
    id: 'master',
    name: 'Master Bedroom Suite',
    category: 'ac',
    suitableFor: 'couple-family',
    badge: 'Luxury Flagship',
    badgeColor: 'bg-resort-green text-white',
    image: '/Images/Inside/master%20bedroom.jpeg',
    thumbnails: [
      '/Images/Inside/master%20bedroom.jpeg',
      '/Images/Inside/attached%20bathroom-2.jpeg',
      '/Images/Inside/hall.jpeg',
      '/Images/Outdoor/1.jpeg'
    ],
    price: 'Call for Special Rate',
    acType: 'Full Air Conditioned (AC)',
    description: 'Our flagship master bedroom suite featuring authentic wooden beds, large garden-view windows, an attached modern stone-tiled rain shower bathroom, and direct verandah access.',
    features: [
      'Authentic Teak Wood Master Beds',
      'High-Power Chilled Inverter AC',
      'Private Designer Attached Bathroom with Rain Shower',
      'Direct Garden Verandah Access',
      'High-Speed Wi-Fi & Multiple Power Sockets',
      'Quiet & Peaceful Natural Village Setting'
    ]
  },
  {
    id: 'normal',
    name: 'Normal Bedroom',
    category: 'both',
    suitableFor: 'couple',
    badge: 'Best Value',
    badgeColor: 'bg-resort-darkyellow text-white',
    image: '/Images/Inside/normal%20bedroom.jpeg',
    thumbnails: [
      '/Images/Inside/normal%20bedroom.jpeg',
      '/Images/Inside/attached%20bathroom.jpeg',
      '/Images/Outdoor/3.jpeg'
    ],
    price: 'Affordable Comfort',
    acType: 'Available in AC & Non-AC',
    description: 'A serene bedroom with twin wooden beds, white lace curtains, attached clean modern bathroom, and peaceful garden breezes. Perfect for pilgrimage tours and budget getaways.',
    features: [
      'Twin Wooden Beds with Comfortable Linen',
      'Choice of Chilled AC or Natural Cool Airflow',
      'Attached Clean Bathroom with Hot Water Heater',
      'Garden View Windows with Natural Daylight',
      'Towel Rack & Secure Storage Space',
      'Affordable Rates for Extended Visits'
    ]
  },
  {
    id: 'kitchen',
    name: 'Family Kitchen Suite',
    category: 'ac',
    suitableFor: 'family',
    badge: 'Family Favourite',
    badgeColor: 'bg-amber-800 text-white',
    image: '/Images/Inside/Kitchen.jpeg',
    thumbnails: [
      '/Images/Inside/Kitchen.jpeg',
      '/Images/Inside/Kitchen-2.jpeg',
      '/Images/Inside/hall.jpeg',
      '/Images/Inside/normal%20bedroom.jpeg'
    ],
    price: 'Complete Home Comfort',
    acType: 'AC Bedroom + Full Kitchen',
    description: 'Ideal for extended family stays and pilgrimage groups. Complete self-cooking freedom featuring tiled countertops, double sink, gas cooker, refrigerator, electric kettle, and dining suite.',
    features: [
      'Polished Countertops & Dual Preparation Sink',
      'Double Gas Burner Stove & LP Cylinder',
      'Large Family Refrigerator & Electric Kettle',
      'Rice Cooker & Kitchen Utensils Set',
      'Solid Teak Dining Table & Living Hall Access',
      'Complete Home-Cooking Freedom for Families'
    ]
  },
  {
    id: 'attached',
    name: 'Attached Bathroom Villa Suite',
    category: 'both',
    suitableFor: 'couple-family',
    badge: 'Couple & Family Pick',
    badgeColor: 'bg-emerald-700 text-white',
    image: '/Images/Inside/attached%20bathroom.jpeg',
    thumbnails: [
      '/Images/Inside/attached%20bathroom.jpeg',
      '/Images/Inside/attached%20bathroom-2.jpeg',
      '/Images/Inside/normal%20bedroom.jpeg',
      '/Images/Inside/hall.jpeg'
    ],
    price: 'Intimate & Connected',
    acType: 'AC & Non-AC Available',
    description: 'Features a spotlessly clean attached bathroom fitted with an instant hot water shower, coupled with private bedroom accommodations and living hall access.',
    features: [
      'Instant Hot Water Shower Unit',
      'Modern Sanitary Ware & Sparkling Tile Finish',
      'Direct Connection to Comfortable Bed Suite',
      'Access to Shaded Verandah & Courtyard',
      'AC or Non-AC Configurations on Request',
      '24/7 Running Water & Secure Gated Premises'
    ]
  }
];

function RoomCard({ room }) {
  const [activeImg, setActiveImg] = useState(room.image);

  return (
    <div className="card-3d bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-xl flex flex-col group">
      {/* Image Preview with Badges */}
      <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-900">
        <img
          src={activeImg}
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 brightness-95"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <span className={`text-xs font-bold px-3 py-1 rounded-full shadow-md ${room.badgeColor}`}>
            {room.badge}
          </span>
          <span className="glass-luxury text-[11px] font-bold text-gray-900 px-3 py-1 rounded-full border border-white/60">
            {room.acType}
          </span>
        </div>

        {/* Thumbnail selector overlay on top right/bottom right */}
        {room.thumbnails && room.thumbnails.length > 1 && (
          <div className="absolute bottom-4 right-4 flex items-center gap-1.5 z-10 bg-black/40 backdrop-blur-md p-1.5 rounded-2xl border border-white/20">
            {room.thumbnails.map((thumb, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImg(thumb);
                }}
                className={`w-9 h-9 rounded-xl overflow-hidden border-2 transition-all ${
                  activeImg === thumb ? 'border-resort-gold scale-110 shadow-lg' : 'border-white/40 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={thumb} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Bottom title over image */}
        <div className="absolute bottom-4 left-4 max-w-[65%] z-10 pointer-events-none">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-serif-luxury drop-shadow-md leading-tight">
            {room.name}
          </h3>
          <p className="text-resort-gold text-xs font-semibold mt-0.5">
            {room.price}
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-5">
            {room.description}
          </p>

          {/* Features List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
            {room.features.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 text-resort-green">
                  <Check size={11} strokeWidth={3} />
                </div>
                <span className="font-medium">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center gap-3">
          <a
            href={`https://wa.me/94743283066?text=Hi%20Maya%20Holiday%20Resort,%20I%20am%20interested%20in%20booking%20the%20${encodeURIComponent(room.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 bg-gradient-to-r from-resort-green to-emerald-600 hover:from-emerald-600 hover:to-resort-green text-white font-bold text-xs py-3 px-4 rounded-full text-center transition-all shadow-md hover:shadow-green-500/25 flex items-center justify-center gap-2"
          >
            <MessageCircle size={15} />
            <span>Book on WhatsApp</span>
          </a>

          <a
            href="tel:0743283066"
            className="w-full sm:w-auto bg-amber-50 hover:bg-amber-100 text-resort-brown font-bold text-xs py-3 px-5 rounded-full border border-amber-200 transition-all text-center flex items-center justify-center gap-2"
          >
            <PhoneCall size={14} className="text-resort-gold" />
            <span>0743 283 066</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Rooms() {
  const [filter, setFilter] = useState('all');

  const filteredRooms = roomData.filter((r) => {
    if (filter === 'all') return true;
    if (filter === 'ac') return r.category === 'ac' || r.category === 'both';
    if (filter === 'non-ac') return r.category === 'both';
    if (filter === 'family') return r.suitableFor.includes('family');
    if (filter === 'couple') return r.suitableFor.includes('couple');
    return true;
  });

  return (
    <section id="rooms" className="py-24 px-4 sm:px-8 bg-gradient-to-b from-[#ffffff] via-[#fbfbf9] to-[#ffffff] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-resort-green/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-resort-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-green-100/80 text-resort-green-dark px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-3 border border-green-200">
            <Sparkles size={13} className="text-resort-gold" />
            Accommodation Excellence
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 font-serif-luxury leading-tight">
            Our Luxurious Rooms & Suites
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-3 leading-relaxed">
            Thoughtfully tailored with Ceylon teak touches, modern comforts, and peaceful garden breezes. Choose the ideal setup for your holiday in Anuradhapura.
          </p>

          {/* Interactive Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {[
              { id: 'all', label: 'All Accommodations' },
              { id: 'ac', label: '❄️ AC Rooms' },
              { id: 'non-ac', label: '🌿 Non-AC Breezy' },
              { id: 'family', label: '👨‍👩‍👧‍👦 Family Suited' },
              { id: 'couple', label: '💑 Couples Choice' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                  filter === tab.id
                    ? 'bg-resort-green text-white shadow-lg shadow-green-600/30 scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200 shadow-sm'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-container">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </section>
  );
}
