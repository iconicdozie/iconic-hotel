import React, { useState, useEffect } from "react";
import { Star, Award, Shield, Medal, Users, Sparkles, Building } from "lucide-react";
import { motion } from "motion/react";

interface CounterProps {
  target: number;
  duration?: number;
  suffix?: string;
  decimals?: number;
}

function AnimatedCounter({ target, duration = 2000, suffix = "", decimals = 0 }: CounterProps) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const current = progress * target;
      setValue(current);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };
    window.requestAnimationFrame(step);
  }, [target, duration]);

  return (
    <span>
      {decimals > 0 ? value.toFixed(decimals) : Math.floor(value).toLocaleString()}
      {suffix}
    </span>
  );
}

export default function TrustProof() {
  const awards = [
    {
      icon: Award,
      title: "Condé Nast Traveler Gold",
      desc: "Top 10 Global Resorts list 2026"
    },
    {
      icon: Medal,
      title: "Forbes 5-Star Rating",
      desc: "Elite Luxury Hospitality Award"
    },
    {
      icon: Shield,
      title: "World Boutique Stars",
      desc: "Exceptional Concierge Service"
    }
  ];

  return (
    <div className="bg-luxury-navy-950 py-16 relative z-20 border-y border-luxury-gold-500/10">
      {/* Structural limits */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Stars and numbers */}
            <div className="lg:col-span-4 flex flex-col md:flex-row lg:flex-col items-center justify-center lg:items-start lg:justify-start gap-4 text-center lg:text-left border-b lg:border-b-0 lg:border-r border-luxury-gold-500/15 pb-8 lg:pb-0 lg:pr-8">
              <div className="bg-luxury-gold-500/10 px-4 py-1.5 rounded-full border border-luxury-gold-500/15">
                <span className="text-xs font-mono font-semibold tracking-wider text-luxury-gold-300">
                  TRUSTED BY 10,000+ GUESTS
                </span>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-center lg:justify-start gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="w-4.5 h-4.5 fill-luxury-gold-500 text-luxury-gold-500" 
                    />
                  ))}
                </div>
                <p className="text-stone-300 text-xs font-medium tracking-wide mt-1">
                  Consistently rated <span className="text-white font-bold">4.98 / 5</span> from global client surveys.
                </p>
              </div>
            </div>

            {/* Awards grid */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {awards.map((award, i) => {
                const IconComp = award.icon;
                return (
                  <motion.div
                    key={award.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex items-center gap-3 bg-luxury-navy-900/40 p-4 rounded-lg border border-luxury-gold-500/5 hover:border-luxury-gold-500/15 transition-all duration-300"
                  >
                    <div className="p-2.5 rounded-lg bg-luxury-gold-500/10 text-luxury-gold-400">
                      <IconComp className="w-5 h-5 flex-shrink-0" />
                    </div>
                    <div>
                      <h4 className="font-serif text-xs font-bold tracking-wider text-slate-100 uppercase">
                        {award.title}
                      </h4>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        {award.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

          </div>

          {/* Animated Metrics Row */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-luxury-gold-500/15 text-center relative"
          >
            {/* Stat 1 */}
            <div className="space-y-1 group">
              <div className="flex justify-center mb-1 text-luxury-gold-500 opacity-60 group-hover:opacity-100 transition-opacity">
                <Users className="w-5 h-5" />
              </div>
              <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-none">
                <AnimatedCounter target={12850} suffix="+" />
              </p>
              <p className="text-[10px] sm:text-xs tracking-widest font-mono text-luxury-gold-400 uppercase font-semibold">Happy Guests Served</p>
            </div>
            
            {/* Stat 2 */}
            <div className="space-y-1 group border-y md:border-y-0 md:border-x border-luxury-gold-500/15 py-6 md:py-0">
              <div className="flex justify-center mb-1 text-luxury-gold-500 opacity-60 group-hover:opacity-100 transition-opacity">
                <Sparkles className="w-5 h-5" />
              </div>
              <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-none">
                <AnimatedCounter target={4.98} decimals={2} suffix=" / 5" />
              </p>
              <p className="text-[10px] sm:text-xs tracking-widest font-mono text-luxury-gold-400 uppercase font-semibold">Guest Satisfaction Rating</p>
            </div>

            {/* Stat 3 */}
            <div className="space-y-1 group">
              <div className="flex justify-center mb-1 text-luxury-gold-500 opacity-60 group-hover:opacity-100 transition-opacity">
                <Building className="w-5 h-5" />
              </div>
              <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-none">
                <AnimatedCounter target={28} />
              </p>
              <p className="text-[10px] sm:text-xs tracking-widest font-mono text-luxury-gold-400 uppercase font-semibold">Luxury Rooms & Villas</p>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
