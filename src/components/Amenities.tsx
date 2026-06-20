import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Waves, Sparkles, Dumbbell, Wifi, Utensils, Users, Car, Clock, ShieldAlert } from "lucide-react";
import { AMENITIES } from "../data";

// Helper to resolve string iconName to Lucide components
function getIcon(name: string) {
  switch (name) {
    case "Waves": return Waves;
    case "Sparkles": return Sparkles;
    case "Dumbbell": return Dumbbell;
    case "Wifi": return Wifi;
    case "Utensils": return Utensils;
    case "Users": return Users;
    case "Car": return Car;
    case "Clock": return Clock;
    default: return ShieldAlert;
  }
}

export default function Amenities() {
  const [activeAmenityIndex, setActiveAmenityIndex] = useState(0);

  const activeAmenity = AMENITIES[activeAmenityIndex];
  const ActiveIcon = getIcon(activeAmenity.iconName);

  return (
    <section id="amenities" className="py-24 bg-luxury-navy-950 text-white relative overflow-hidden">
      
      {/* Decorative gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(212,165,55,0.05),transparent_50%50)] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-luxury-gold-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-luxury-gold-500 font-bold block">
            ESTATE EXPERIENCES & SERVICES
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-stone-100 tracking-tight leading-tight">
            The Heights of <span className="italic font-serif text-luxury-gold-500 font-normal">Refined Amenities</span>
          </h2>
          <div className="w-16 h-0.5 bg-luxury-gold-500" />
          <p className="font-sans text-stone-400 text-sm max-w-xl">
            At ICONIC HOTEL, we hold hospitality to the highest golden standards. Explore our state-of-the-art facilities crafted to nurture your physical and spiritual rejuvenation.
          </p>
        </div>

        {/* Dynamic Display Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Active Highlight Panel (Visual Showcase) */}
          <div className="lg:col-span-6 flex flex-col justify-between overflow-hidden rounded-xl bg-luxury-navy-900 border border-luxury-gold-500/15 relative group">
            
            {/* Main Visual background image */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeAmenity.id}
                  src={activeAmenity.image}
                  alt={activeAmenity.name}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 0.45, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy-950 via-luxury-navy-950/50 to-transparent" />
            </div>

            {/* Float badge or tech descriptor */}
            <div className="relative z-10 p-6 flex justify-between items-start">
              <span className="text-[10px] tracking-widest font-mono text-luxury-gold-400 bg-luxury-gold-500/10 border border-luxury-gold-500/20 px-3 py-1 rounded">
                EXPERIENCE MATRIX NO. {activeAmenityIndex + 1}
              </span>
              <span className="text-[9px] font-mono text-stone-400">AVAILABLE 24/7 FOR RESIDENTS</span>
            </div>

            {/* Details overlay */}
            <div className="relative z-10 p-8 space-y-4">
              <div className="p-3 bg-luxury-gold-500/10 text-luxury-gold-400 rounded-lg inline-flex border border-luxury-gold-500/20">
                <ActiveIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-stone-100">{activeAmenity.name}</h3>
                <p className="text-stone-300 text-xs leading-relaxed mt-2 max-w-md font-light">
                  {activeAmenity.description}
                </p>
              </div>
              <div className="pt-3 flex items-center gap-1.5 text-[11px] font-mono text-luxury-gold-300 font-semibold uppercase">
                <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                <span>Complimentary All-Inclusive Premium access</span>
              </div>
            </div>

          </div>

          {/* Interactive Right Grid Select Panel */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AMENITIES.map((amenity, idx) => {
              const Icon = getIcon(amenity.iconName);
              const isActive = activeAmenityIndex === idx;
              return (
                <div
                  key={amenity.id}
                  onClick={() => setActiveAmenityIndex(idx)}
                  className={`p-5 rounded-xl border transition-all duration-500 cursor-pointer flex items-start gap-4 select-none hover:-translate-y-1.5 hover:shadow-[0_12px_30px_rgba(197,160,89,0.12)] ${
                    isActive
                      ? "bg-gradient-to-br from-luxury-gold-500/15 to-luxury-gold-500/5 border-luxury-gold-500 text-white shadow-[0_0_20px_rgba(212,165,55,0.15)]"
                      : "bg-luxury-navy-900 border-luxury-gold-500/20 hover:border-luxury-gold-500/70 text-stone-300"
                  }`}
                  id={`amenity-item-${amenity.id}`}
                >
                  <div className={`p-2.5 rounded-lg flex-shrink-0 transition-colors ${isActive ? "bg-luxury-gold-500 text-luxury-navy-950 font-bold" : "bg-luxury-navy-950 text-luxury-gold-400"}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-sans text-xs font-bold tracking-wider uppercase">
                      {amenity.name}
                    </h4>
                    <p className="text-[11px] text-gray-400 font-light line-clamp-2">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
