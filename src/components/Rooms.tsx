import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, Sparkles, Star, Bed, Eye, Users } from "lucide-react";
import { ROOMS } from "../data";

interface RoomsProps {
  onOpenBooking: (roomId?: string) => void;
}

export default function Rooms({ onOpenBooking }: RoomsProps) {
  const [filter, setFilter] = useState<"all" | "elite" | "premium">("all");

  const filteredRooms = ROOMS.filter(room => {
    if (filter === "elite") return room.pricePerNight >= 800000; // presidential & penthouse
    if (filter === "premium") return room.pricePerNight < 800000; // ocean suite, garden vills, classic king...
    return true;
  });

  return (
    <section id="rooms" className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(100%_40%_at_50%_0%,rgba(212,165,55,0.025),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-luxury-gold-600 font-bold block">
            IMPECCABLE RESIDENCES
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-navy-950 tracking-tight leading-tight">
            Our Premium <span className="font-serif italic text-luxury-gold-500 font-normal">Chambers & Suites</span>
          </h2>
          <div className="w-16 h-0.5 bg-luxury-gold-500 mx-auto" />
          <p className="font-sans text-stone-500 text-sm max-w-xl mx-auto font-light">
            Luxury defined by space, volume, and exquisite detail. Explore bespoke sanctuaries curated for complete privacy and relaxation.
          </p>

          {/* Luxury Filter Tabs */}
          <div className="flex flex-wrap justify-center items-center gap-2 pt-6">
            <button
              onClick={() => setFilter("all")}
              className={`px-6 py-2.5 text-xs tracking-widest uppercase font-bold transition-all border cursor-pointer ${
                filter === "all"
                  ? "bg-luxury-navy-900 text-luxury-gold-500 border-luxury-gold-500 shadow-sm"
                  : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
              }`}
            >
              All Chambers ({ROOMS.length})
            </button>
            <button
              onClick={() => setFilter("elite")}
              className={`px-6 py-2.5 text-xs tracking-widest uppercase font-bold transition-all border cursor-pointer ${
                filter === "elite"
                  ? "bg-luxury-navy-900 text-luxury-gold-500 border-luxury-gold-500 shadow-sm"
                  : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
              }`}
            >
              Elite Penthouses (2)
            </button>
            <button
              onClick={() => setFilter("premium")}
              className={`px-6 py-2.5 text-xs tracking-widest uppercase font-bold transition-all border cursor-pointer ${
                filter === "premium"
                  ? "bg-luxury-navy-900 text-luxury-gold-500 border-luxury-gold-500 shadow-sm"
                  : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
              }`}
            >
              Premium Suites (4)
            </button>
          </div>
        </div>

        {/* Room Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredRooms.map((room) => (
              <motion.div
                layout
                key={room.id}
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.4 }}
                className="group flex flex-col justify-between bg-white border border-gray-100 rounded-xl overflow-hidden hover:-translate-y-2 hover:shadow-[0_25px_60px_-15px_rgba(197,160,89,0.2)] hover:border-luxury-gold-500 transition-all duration-500 relative"
                id={`room-card-${room.id}`}
              >
                {/* Image panel with price overlay */}
                <div className="relative overflow-hidden aspect-[4/3] selection:bg-transparent">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {/* Luxury view overlay badge */}
                  <div className="absolute top-4 left-4 bg-black/75 text-white/90 text-[10px] px-3 py-1 bg-gradient-to-r from-luxury-navy-950/80 to-luxury-navy-900 backdrop-blur-md rounded border border-luxury-gold-400/20 font-mono tracking-wider uppercase">
                    {room.viewType}
                  </div>
                  
                  {/* Daily Rate Badge */}
                  <div className="absolute bottom-4 right-4 bg-luxury-navy-950/95 backdrop-blur-md text-white px-4 py-1.5 rounded border border-luxury-gold-400/30 text-right">
                    <p className="text-[9px] uppercase font-mono text-luxury-gold-300 font-bold tracking-widest leading-none">From tariff</p>
                    <p className="text-sm font-bold font-serif leading-none mt-1">
                      <span className="text-lg text-luxury-gold-400">₦{room.pricePerNight.toLocaleString()}</span> <span className="text-[10px] text-gray-450 font-normal">/ Night</span>
                    </p>
                  </div>
                </div>

                {/* Content Panel */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-lg font-bold text-luxury-navy-950 group-hover:text-luxury-gold-700 transition-colors">
                        {room.name}
                      </h3>
                      {room.pricePerNight >= 800000 && (
                        <span className="text-[9px] font-mono tracking-widest bg-luxury-gold-100 text-luxury-gold-700 border border-luxury-gold-300/40 px-2.5 py-1 rounded-full font-bold uppercase">
                          VIP Elite
                        </span>
                      )}
                    </div>
                    
                    <p className="text-stone-505 text-xs font-light leading-relaxed text-gray-600 line-clamp-3">
                      {room.description}
                    </p>

                    {/* Room Attributes list */}
                    <div className="grid grid-cols-3 gap-2 py-3 border-y border-stone-200/50 text-[11px] text-gray-500 font-sans">
                      <div className="flex items-center gap-1">
                        <Maximize2 className="w-3.5 h-3.5 text-luxury-gold-500 flex-shrink-0" />
                        <span className="truncate">{room.size.split(" / ")[0]}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bed className="w-3.5 h-3.5 text-luxury-gold-500 flex-shrink-0" />
                        <span className="truncate">{room.bedType.split(" ")[0]} Bed</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-luxury-gold-500 flex-shrink-0" />
                        <span className="truncate">{room.capacity.replace("Up to ", "")}</span>
                      </div>
                    </div>

                    {/* Premium Perks list */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {room.features.slice(0, 3).map((feat, i) => (
                        <span key={feat} className="text-[10px] font-medium text-gray-500 bg-stone-100 flex items-center gap-1 px-2.5 py-1 rounded">
                          <span className="w-1 h-1 bg-luxury-gold-500 rounded-full" />
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Booking Trigger */}
                  <div className="mt-8">
                    <button
                      onClick={() => onOpenBooking(room.id)}
                      className="w-full py-3.5 text-center text-xs tracking-widest font-bold text-white uppercase bg-luxury-navy-900 group-hover:bg-luxury-gold-500 group-hover:text-white transition-all duration-300 border border-luxury-gold-500/20 cursor-pointer shadow-md"
                    >
                      Book This Suite
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
