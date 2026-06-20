import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, ArrowRight, ShieldCheck, Sparkles, Check } from "lucide-react";

interface FinalCTAProps {
  onOpenBooking: () => void;
  onSuccessToast?: (msg: string) => void;
}

export default function FinalCTA({ onOpenBooking, onSuccessToast }: FinalCTAProps) {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubscribed(true);
      setEmail("");
      if (onSuccessToast) {
        onSuccessToast("Welcome to the Elite Circle! Check your inbox.");
      }
    }, 1200);
  };

  return (
    <section className="relative py-28 bg-luxury-navy-950 text-white overflow-hidden border-t border-luxury-gold-500/10">
      
      {/* Dynamic background lighting */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-stone-50/5 to-transparent pointer-events-none" />
      <div className="absolute inset-0 z-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80"
          alt="Iconic Hotel Sea Deck Pool Dusk View"
          className="w-full h-full object-cover select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-navy-950 via-luxury-navy-950/75 to-luxury-navy-950" />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,165,55,0.08),transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-10">
        
        {/* Ribbon block */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-luxury-gold-500/15 rounded-full border border-luxury-gold-500/20">
          <Sparkles className="w-4 h-4 text-luxury-gold-400 animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest text-luxury-gold-300 uppercase font-bold">
            ESTATE ESCAPES PRIVATE PORTAL
          </span>
        </div>

        <div className="space-y-4">
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-stone-100 tracking-tight leading-tight">
            Ready for an <br />
            <span className="font-serif italic text-luxury-gold-500 font-normal">Unforgettable Stay?</span>
          </h2>
          <div className="w-16 h-0.5 bg-luxury-gold-500 mx-auto" />
          <p className="font-sans text-stone-300 text-xs sm:text-sm max-w-xl mx-auto font-light leading-relaxed">
            Register your email within our ultra-exclusive Elite Circle club to unlock first-access suite rates, bespoke helicopter clearances, and seasonal resort catalog updates.
          </p>
        </div>

        {/* Dynamic subscription & checkout triggers */}
        <div className="w-full max-w-xl mx-auto space-y-6">
          <AnimatePresence mode="wait">
            {!isSubscribed ? (
              <motion.form
                key="sub-form"
                onSubmit={handleSubscribe}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col sm:flex-row gap-3 bg-white/5 backdrop-blur-md p-2 rounded-xl border border-white/10"
              >
                <div className="relative flex-grow flex items-center pl-3">
                  <Mail className="absolute w-4 h-4 text-luxury-gold-400 left-3" />
                  <input
                    type="email"
                    required
                    placeholder="Enter private email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent pl-10 pr-3 py-3 text-xs focus:outline-none placeholder-stone-400 text-stone-100 font-medium"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3.5 bg-luxury-gold-500 hover:bg-[#a7813e] text-white font-bold uppercase tracking-widest text-xs transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                >
                  {loading ? (
                    <span>Registering...</span>
                  ) : (
                    <>
                      <span>Join Elite Circle</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="sub-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                tabIndex={0}
                className="p-5 rounded-xl bg-gradient-to-r from-luxury-gold-500/15 via-luxury-navy-900 to-luxury-navy-950 border border-luxury-gold-500/20 text-center flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 text-left">
                  <div className="w-10 h-10 bg-luxury-gold-500/10 text-luxury-gold-400 rounded-full flex items-center justify-center border border-luxury-gold-500/30">
                    <Check className="w-5 h-5 stroke-[3px]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wide">Elite Circle Activated</h4>
                    <p className="text-[11px] text-zinc-400 font-light mt-0.5">Your email has been registered for pre-release suite updates.</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-semibold text-luxury-gold-300 uppercase tracking-widest bg-luxury-gold-500/5 px-3 py-1 rounded border border-luxury-gold-500/10">MEMBERSHIP: ACTIVE</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Secure CTA */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-4">
            <button
              onClick={onOpenBooking}
              className="px-8 py-4 bg-luxury-gold-500 hover:bg-[#a7813e] text-white font-bold uppercase tracking-widest text-xs transition-colors duration-300 cursor-pointer shadow-lg hover:shadow-2xl"
            >
              Book Your Premium Stay Now
            </button>
            <span className="text-[10px] font-mono tracking-widest text-gray-400 flex items-center gap-1.5 uppercase font-medium">
              <ShieldCheck className="w-4 h-4 text-luxury-gold-400" />
              GUARANTEED CONFIDENTIAL RATES
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
