import { 
  Wifi, 
  Car, 
  UtensilsCrossed, 
  TreePine, 
  ShieldCheck, 
  Clock, 
  ShowerHead, 
  Coffee,
  Sparkles,
  Wind
} from 'lucide-react';

const amenitiesList = [
  {
    icon: <Wind className="text-resort-green" size={26} />,
    title: 'AC & Non-AC Choices',
    desc: 'Select from chilled inverter air-conditioning or natural cool tropical ventilation.',
    tag: 'Climate Comfort'
  },
  {
    icon: <UtensilsCrossed className="text-resort-gold" size={26} />,
    title: 'Kitchen & Dining Space',
    desc: 'Fully equipped kitchen with gas cooker and utensils for family home cooking.',
    tag: 'Self-Cooking'
  },
  {
    icon: <Wifi className="text-resort-green" size={26} />,
    title: 'High-Speed Wi-Fi',
    desc: 'Continuous wireless coverage throughout all rooms and garden verandahs.',
    tag: 'Always Connected'
  },
  {
    icon: <Car className="text-resort-gold" size={26} />,
    title: 'Free Secure Parking',
    desc: 'Spacious on-site private parking suitable for cars, vans, and family tour vehicles.',
    tag: 'Gated & Safe'
  },
  {
    icon: <TreePine className="text-resort-green" size={26} />,
    title: 'Lush Tropical Lawn',
    desc: 'Relaxing outdoor greenery, fresh morning air, and birdsong away from city noise.',
    tag: 'Nature Immersion'
  },
  {
    icon: <ShowerHead className="text-resort-gold" size={26} />,
    title: 'Hot Water & En-Suite',
    desc: 'Modern, spotlessly clean private attached bathrooms with instant hot water showers.',
    tag: 'Spotless Clean'
  },
  {
    icon: <Coffee className="text-resort-green" size={26} />,
    title: 'Tea & Coffee Service',
    desc: 'Complimentary tea kettle setup with fresh Ceylon tea and herbal options on request.',
    tag: 'Ceylon Hospitality'
  },
  {
    icon: <Clock className="text-resort-gold" size={26} />,
    title: 'Flexible Check-In',
    desc: 'Easy coordination for pilgrimage early arrivals and relaxed late departures.',
    tag: 'Pilgrim Friendly'
  }
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 px-4 sm:px-8 bg-white relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100/80 text-resort-green-dark px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-3 border border-green-200">
            <Sparkles size={13} className="text-resort-gold" />
            Designed For Your Comfort
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 font-serif-luxury leading-tight">
            Resort Facilities & Perks
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-3 leading-relaxed">
            Every convenience has been arranged so that you, your family, or your partner feel completely relaxed and cared for.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-container">
          {amenitiesList.map((item, index) => (
            <div
              key={index}
              className="card-3d bg-[#fbfbf9] hover:bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform border border-gray-100">
                  {item.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-resort-darkyellow mb-1 block">
                  {item.tag}
                </span>
                <h3 className="text-lg font-bold text-gray-900 font-serif-luxury mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Feature Highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative rounded-3xl overflow-hidden h-64 shadow-lg group">
            <img
              src="/Images/Inside/Kitchen.jpeg"
              alt="Kitchen Facility"
              className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-90"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 block mb-1">
                Self-Cooking Freedom
              </span>
              <h4 className="text-xl font-bold font-serif-luxury leading-tight">
                Complete Family Kitchen
              </h4>
              <p className="text-xs text-white/80 mt-1">
                Gas cooker, refrigerator, rice cooker, and preparation countertops.
              </p>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden h-64 shadow-lg group">
            <img
              src="/Images/Inside/attached%20bathroom-2.jpeg"
              alt="Designer Bathroom"
              className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-90"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-300 block mb-1">
                Spotless Hygiene
              </span>
              <h4 className="text-xl font-bold font-serif-luxury leading-tight">
                Hot Water & Rain Showers
              </h4>
              <p className="text-xs text-white/80 mt-1">
                Modern en-suite bathrooms fitted with 24/7 instant hot water heaters.
              </p>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden h-64 shadow-lg group">
            <img
              src="/Images/Outdoor/3.jpeg"
              alt="Tropical Garden Lawn"
              className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-90"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <span className="text-[10px] uppercase font-bold tracking-widest text-resort-gold block mb-1">
                Peace & Greenery
              </span>
              <h4 className="text-xl font-bold font-serif-luxury leading-tight">
                Lush Garden Grounds
              </h4>
              <p className="text-xs text-white/80 mt-1">
                Private tropical garden lawn, blooming flora, and safe child-friendly spaces.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
