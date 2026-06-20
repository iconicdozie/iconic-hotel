import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, ChevronLeft, ChevronRight, Camera, Sparkles } from "lucide-react";

interface GalleryItem {
  id: number;
  title: string;
  category: "Interiors" | "Suites" | "Gastronomy" | "Exterior";
  image: string;
  aspect: string; // Tailwind class for item weight
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Grand Atrium Reception Lounge",
    category: "Interiors",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    aspect: "md:col-span-2 md:row-span-2"
  },
  {
    id: 2,
    title: "The Iconic Beachfront Infinity Pool",
    category: "Exterior",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80",
    aspect: "md:col-span-1 md:row-span-1"
  },
  {
    id: 3,
    title: "The President Suite King Bed",
    category: "Suites",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
    aspect: "md:col-span-1 md:row-span-1"
  },
  {
    id: 4,
    title: "Ambrosia Gourmet Dining Table",
    category: "Gastronomy",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    aspect: "md:col-span-1 md:row-span-2"
  },
  {
    id: 5,
    title: "Soma Spa Holistic Massage Lounge",
    category: "Interiors",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    aspect: "md:col-span-1 md:row-span-1"
  },
  {
    id: 6,
    title: "Coastal Private Resort Sea Deck",
    category: "Exterior",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
    aspect: "md:col-span-2 md:row-span-1"
  },
  {
    id: 7,
    title: "Sunken Poolside Cocktail Pavilion",
    category: "Gastronomy",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    aspect: "md:col-span-1 md:row-span-1"
  },
  {
    id: 8,
    title: "Luxury Ocean Deep Bathing Tub",
    category: "Suites",
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80",
    aspect: "md:col-span-1 md:row-span-1"
  }
];

export default function Gallery() {
  const [filter, setFilter] = useState<"all" | "Interiors" | "Suites" | "Gastronomy" | "Exterior">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = GALLERY_ITEMS.filter(item => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev === 0 ? filteredItems.length - 1 : (prev ?? 0) - 1));
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev === filteredItems.length - 1 ? 0 : (prev ?? 0) + 1));
    }
  };

  return (
    <section id="gallery" className="py-24 bg-white relative">
      <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-stone-50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-luxury-gold-600 font-bold block">
            VISUAL SPLENDOR
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-navy-950 tracking-tight leading-tight">
            Our Estate in <span className="font-serif italic text-luxury-gold-500 font-normal">Full Detail</span>
          </h2>
          <div className="w-16 h-0.5 bg-luxury-gold-500 mx-auto" />
          <p className="font-sans text-stone-500 text-sm max-w-xl mx-auto font-light">
            Take an intimate scroll through the gorgeous designs of ICONIC HOTEL, from our ocean terraces to gourmet micro-details.
          </p>

          {/* Filters Bar */}
          <div className="flex flex-wrap justify-center items-center gap-2 pt-6">
            {(["all", "Interiors", "Suites", "Gastronomy", "Exterior"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 text-xs tracking-widest font-bold uppercase transition-all border cursor-pointer ${
                  filter === cat
                    ? "bg-luxury-navy-900 text-luxury-gold-500 border-luxury-gold-500 shadow-sm"
                    : "bg-white border-gray-200 text-gray-400 hover:bg-gray-55 hover:text-gray-600"
                }`}
              >
                {cat === "all" ? "View All Photos" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Mosaic Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[220px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightboxIndex(idx)}
                className={`relative group rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ${item.aspect}`}
                id={`gallery-item-${item.id}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gold glowing overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy-950/80 via-luxury-navy-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />

                {/* Floating zoom indicator */}
                <div className="absolute top-4 right-4 p-2 bg-black/60 text-luxury-gold-400 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm border border-luxury-gold-500/10">
                  <Maximize2 className="w-4 h-4" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 text-white">
                  <span className="text-[9px] font-mono tracking-widest text-luxury-gold-400 uppercase block">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-sm font-semibold text-stone-100 mt-1">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 md:p-8 select-none"
            id="gallery-lightbox"
          >
            {/* Top header */}
            <div className="flex justify-between items-center text-white relative z-10 w-full max-w-7xl mx-auto pt-4">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-luxury-gold-400" />
                <span className="text-[10px] font-mono tracking-widest text-luxury-gold-300 uppercase">
                  ESTATE CATALOG VIEW // ROOM DETAIL
                </span>
              </div>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5 text-luxury-gold-300" />
              </button>
            </div>

            {/* Main Stage with Navigation controls */}
            <div className="relative flex-grow flex items-center justify-center w-full max-w-5xl mx-auto">
              
              {/* Left trigger */}
              <button
                onClick={handlePrev}
                className="absolute left-2 md:-left-16 p-3 bg-white/5 hover:bg-white/15 rounded-full text-white/80 transition-all z-10 hover:text-luxury-gold-300 cursor-pointer"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="max-h-[70vh] flex items-center justify-center rounded-lg overflow-hidden border border-luxury-gold-500/10 bg-black/40 shadow-2xl relative"
                >
                  <img
                    src={filteredItems[lightboxIndex].image}
                    alt={filteredItems[lightboxIndex].title}
                    className="max-h-[70vh] max-w-full object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Right trigger */}
              <button
                onClick={handleNext}
                className="absolute right-2 md:-right-16 p-3 bg-white/5 hover:bg-white/15 rounded-full text-white/80 transition-all z-10 hover:text-luxury-gold-300 cursor-pointer"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

            </div>

            {/* Bottom info banner */}
            <div className="text-center text-white py-4 relative z-10 w-full max-w-xl mx-auto space-y-1 bg-luxury-navy-950/80 p-5 rounded-lg border border-luxury-gold-500/5">
              <span className="text-[10px] font-mono tracking-widest text-luxury-gold-400 uppercase block font-semibold">
                IMAGE {lightboxIndex + 1} OF {filteredItems.length} — CATEGORY: {filteredItems[lightboxIndex].category}
              </span>
              <h3 className="font-serif text-lg text-stone-100">{filteredItems[lightboxIndex].title}</h3>
              <div className="flex justify-center items-center gap-1 text-[11px] text-zinc-400 mt-2">
                <Sparkles className="w-3.5 h-3.5 text-luxury-gold-400" />
                <span>Raw, untouched architecture on layout.</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
