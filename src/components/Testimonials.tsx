import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex(prev => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex(prev => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 bg-stone-50 relative overflow-hidden">
      
      {/* Visual background details */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
      <div className="absolute -right-32 -bottom-32 w-96 h-96 bg-luxury-gold-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-luxury-gold-600 font-bold block">
            GENUINE LUXURY RATINGS
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-navy-950 tracking-tight leading-tight">
            Loved By <span className="font-serif italic text-luxury-gold-500 font-normal">Distinguished Guests</span>
          </h2>
          <div className="w-16 h-0.5 bg-luxury-gold-500 mx-auto" />
          <p className="font-sans text-stone-550 text-sm max-w-xl mx-auto">
            Discover what our loyal patrons across the globe say about their private stay escapes at the Iconic Hotel.
          </p>
        </div>

        {/* Testimonial Active Display Layout */}
        <div className="relative bg-white rounded-2xl border border-gray-100 shadow-2xl p-8 md:p-14 overflow-hidden">
          
          {/* Large luxury quotation icon */}
          <div className="absolute -right-2 top-0 text-gray-100 pointer-events-none transform translate-y-2 select-none">
            <Quote className="w-48 h-48 stroke-[0.3px]" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.35 }}
              className="space-y-6 relative z-10"
            >
              {/* Stars & Category */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-1.5">
                  {Array.from({ length: TESTIMONIALS[activeIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-luxury-gold-500 text-luxury-gold-500" />
                  ))}
                </div>
                <div className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-wider bg-stone-100 text-stone-600 px-3 py-1 rounded">
                  <Check className="w-3.5 h-3.5 text-green-500" />
                  <span>VERIFIED GUEST STAY // {TESTIMONIALS[activeIndex].roomType}</span>
                </div>
              </div>

              {/* Quotes text */}
              <p className="font-serif text-lg md:text-2xl font-light text-luxury-navy-950 leading-relaxed italic pr-4">
                "{TESTIMONIALS[activeIndex].reviewText}"
              </p>

              {/* Profile info footer */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                <img
                  src={TESTIMONIALS[activeIndex].avatar}
                  alt={TESTIMONIALS[activeIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-luxury-gold-400 select-none shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-sans text-sm font-bold text-luxury-navy-950">{TESTIMONIALS[activeIndex].name}</h4>
                  <p className="text-xs text-gray-400 mt-1">{TESTIMONIALS[activeIndex].country} • Stayed {TESTIMONIALS[activeIndex].date}</p>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Testimonial Select triggers */}
          <div className="absolute bottom-10 right-10 flex gap-2 z-20">
            <button
              onClick={handlePrev}
              className="p-2.5 bg-gray-100 hover:bg-luxury-gold-500 text-gray-700 hover:text-luxury-navy-950 rounded transition-all cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-2.5 bg-gray-100 hover:bg-luxury-gold-500 text-gray-700 hover:text-luxury-navy-950 rounded transition-all cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Small avatar indicator deck */}
        <div className="flex justify-center items-center gap-3 mt-8">
          {TESTIMONIALS.map((test, index) => (
            <div
              key={test.id}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                activeIndex === index ? "w-10 bg-luxury-gold-500" : "w-2.5 bg-gray-300"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
