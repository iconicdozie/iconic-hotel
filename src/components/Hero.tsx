import { Calendar, User, Search, MapPin, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { ROOMS } from "../data";

interface HeroProps {
  onOpenBooking: (roomId?: string) => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const [quickRoom, setQuickRoom] = useState(ROOMS[0].id);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50, damping: 15 } }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-luxury-navy-950 overflow-hidden">
      
      {/* Background imagery with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=90"
          alt="Iconic Hotel Grand Suite Pool View"
          className="w-full h-full object-cover object-center transform scale-105 select-none opacity-40 transition-opacity duration-1000"
        />
        {/* Animated luxury gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#050b14] via-[#0a192f] via-[#172a45]/80 to-[#050b14] animate-luxury-gradient opacity-90 mix-blend-overlay" />
        {/* Multi-layered luxury color gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy-950 via-luxury-navy-950/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-navy-950/80 via-transparent to-luxury-navy-950/60" />
      </div>

      {/* Floating elegant grid pattern behind text */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,165,55,0.08),transparent_60%)] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-36 text-center lg:text-left flex flex-col justify-center min-h-screen">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl space-y-8"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 bg-luxury-gold-500/10 rounded-full border border-luxury-gold-500/20">
            <Sparkles className="w-4 h-4 text-luxury-gold-400 animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest text-luxury-gold-300 uppercase font-medium">
              VOTED WORLD'S BEST OCEAN ESCAPE 2026
            </span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              variants={itemVariants}
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tighter"
            >
              Experience <span className="italic font-serif font-normal text-luxury-gold-500">Luxury</span> <br />
              Like Never Before
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="font-sans text-stone-200 text-base md:text-lg font-light leading-relaxed max-w-2xl"
            >
              World-class comfort, premium suites, and exceptional dining in the heart of the city. Anchored in pristine botanical sands with unmatched high-end privacy.
            </motion.p>
          </div>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center pt-4">
            <button
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto bg-luxury-gold-500 text-white px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-[#a7813e] transition-colors shadow-lg cursor-pointer"
            >
              Book Your Stay
            </button>
            <a
              href="#rooms"
              className="w-full sm:w-auto border border-white/30 text-white px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-luxury-navy-900 transition-colors text-center"
            >
              Explore Rooms
            </a>
          </motion.div>
        </motion.div>

        {/* Quick Search Floating Reservation Bar */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, type: "spring", stiffness: 60, damping: 15 }}
          className="mt-16 w-full bg-white/95 backdrop-blur-md text-stone-800 rounded-xl p-5 md:p-6 shadow-2xl border border-luxury-gold-400/20 max-w-5xl mx-auto lg:mx-0 relative z-25"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Location or Greeting */}
            <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-gray-200 pb-3 md:pb-0 md:pr-4">
              <span className="text-[10px] tracking-wider font-bold text-gray-400 uppercase flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-luxury-gold-500" /> Hotel Destination
              </span>
              <p className="font-serif font-semibold text-luxury-navy-900 mt-1">Victoria Island, Lagos</p>
            </div>

            {/* In date */}
            <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-gray-200 pb-3 md:pb-0 md:pr-4">
              <span className="text-[10px] tracking-wider font-bold text-gray-400 uppercase flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-luxury-gold-500" /> Check In / Out
              </span>
              <p className="font-sans text-xs font-semibold text-neutral-800 mt-1">Complimentary luxury luggage storage</p>
            </div>

            {/* Preferred Suites list */}
            <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-gray-200 pb-3 md:pb-0 md:pr-4">
              <span className="text-[10px] tracking-wider font-bold text-gray-400 uppercase flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-luxury-gold-500" /> Select Chamber
              </span>
              <select
                value={quickRoom}
                onChange={(e) => setQuickRoom(e.target.value)}
                className="w-full mt-1 bg-transparent text-sm font-semibold text-neutral-800 focus:outline-none focus:text-luxury-gold-600 appearance-none pr-8 cursor-pointer"
              >
                {ROOMS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit button */}
            <div className="md:col-span-3 pt-2 md:pt-0">
              <button
                onClick={() => onOpenBooking(quickRoom)}
                className="w-full py-4 bg-luxury-navy-900 text-luxury-gold-500 hover:bg-[#1a2e4d] border border-luxury-gold-500 font-bold uppercase tracking-widest text-xs transition-colors duration-250 flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Search className="w-4 h-4 text-luxury-gold-500" />
                Find Best Rate
              </button>
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
