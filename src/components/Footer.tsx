import { useState, FormEvent } from "react";
import { Facebook, Instagram, Twitter, Linkedin, Sparkles, MapPin, ArrowUp, Calendar, Send, Check, Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }, 1200);
  };

  return (
    <footer className="bg-luxury-navy-950 text-stone-400 py-20 relative border-t border-luxury-gold-500/10">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-luxury-gold-500/30 to-transparent" />

      {/* Structural elements */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        
        {/* Luxury Newsletter Dispatch Row */}
        <div className="bg-luxury-navy-900 border border-luxury-gold-500/20 p-8 md:p-12 rounded-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-luxury-gold-500 animate-pulse" />
              <span className="text-[10px] tracking-[0.3em] font-mono text-luxury-gold-500 uppercase font-semibold">THE DISPATCH</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
              Subscribe to the <span className="italic font-serif font-normal text-luxury-gold-500">Iconic Dispatch</span>
            </h3>
            <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed max-w-xl">
              Receive exclusive previews of seasonal suites, private culinary events, and VIP estate clearance rates directly to your inbox. Unsolicited disclosures are strictly forbidden.
            </p>
          </div>
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-4 rounded-lg flex items-center gap-3 text-xs font-mono"
                >
                  <Check className="w-5 h-5 stroke-[3px] text-emerald-400 flex-shrink-0" />
                  <div>
                    <p className="font-bold uppercase tracking-wider text-emerald-300">DISPATCH SECURED</p>
                    <p className="text-[10px] text-emerald-400/80 mt-0.5">Your email credentials have been added to our private register.</p>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleSubscribe}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <div className="relative flex-grow">
                    <input
                      type="email"
                      required
                      placeholder="ENTER PRIVATE EMAIL ADDRESS"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3.5 bg-luxury-navy-950/80 border border-luxury-gold-500/20 text-white rounded-lg text-xs font-mono tracking-wider placeholder-stone-500 focus:border-luxury-gold-500 focus:outline-none transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-3.5 bg-luxury-gold-500 hover:bg-[#a7813e] disabled:bg-luxury-gold-550/40 text-white font-bold uppercase tracking-widest text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md rounded-lg sm:flex-shrink-0"
                  >
                    {loading ? (
                      <span className="animate-pulse">registering...</span>
                    ) : (
                      <>
                        <span>SUBSCRIBE</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Main upper footer: split directories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-luxury-gold-500/10">
          
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-[0.2em] text-white">
                ICONIC
              </span>
              <span className="font-sans text-[10px] tracking-[0.4em] text-luxury-gold-500 font-bold -mt-1 block uppercase">
                HOTEL & VILLAS
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm font-light text-stone-300">
              Since 1926, ICONIC HOTEL has defined elite beachfront relaxation and meticulous hospitality, blending European heritage with completely discrete smart suite living.
            </p>
            
            {/* Social handles */}
            <div className="flex gap-3 pt-2">
              {[
                { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" }
              ].map((soc, idx) => {
                const IconComp = soc.icon;
                return (
                  <a
                    key={idx}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-luxury-navy-900 border border-luxury-gold-500/10 rounded-lg text-stone-300 hover:text-white hover:border-luxury-gold-500 hover:bg-[#172a45] transition-all duration-300 shadow-sm"
                    aria-label={`Visit our ${soc.label} page`}
                  >
                    <IconComp className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Directory 1 */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-sans text-xs font-bold text-white tracking-widest uppercase">The Estate</h4>
            <ul className="space-y-2.5 text-xs">
              {["Home", "Rooms & Suites", "Elite Penthouses", "Soma Spa Wellness", "Beachfront Pool"].map(link => (
                <li key={link}>
                  <a href="#rooms" className="hover:text-luxury-gold-500 transition-colors duration-200">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Directory 2 */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-sans text-xs font-bold text-white tracking-widest uppercase">Concierge Desk</h4>
            <ul className="space-y-2.5 text-xs">
              {["Yacht Charters", "Private Helicopter", "Butler Reservation", "Aromatherapy Guide", "Exclusive Wine Cellar"].map(link => (
                <li key={link}>
                  <a href="#amenities" className="hover:text-luxury-gold-500 transition-colors duration-200">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Location & Rates */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-sans text-xs font-bold text-white tracking-widest uppercase">Lagos Office</h4>
            <div className="space-y-3.5 text-xs leading-relaxed font-light text-stone-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-luxury-gold-500 flex-shrink-0 mt-0.5" />
                <span>Plot 1415 Adetokunbo Ademola St, Victoria Island, Lagos, Nigeria</span>
              </p>
              <p className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-luxury-gold-500 flex-shrink-0 mt-0.5" />
                <a href="tel:09136614543" className="hover:text-luxury-gold-400 transition-colors">09136614543</a>
              </p>
              <p className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-luxury-gold-500 flex-shrink-0 mt-0.5" />
                <a href="mailto:princeatsu973@gmail.com" className="hover:text-luxury-gold-400 transition-colors">princeatsu973@gmail.com</a>
              </p>
              <p className="flex items-start gap-2">
                <Calendar className="w-4 h-4 text-luxury-gold-500 flex-shrink-0 mt-0.5" />
                <span>Reservations active 24/7. Response within 15 minutes.</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright & meta links */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-2 text-[11px]">
          
          <div className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-luxury-gold-500 animate-pulse" />
            <p className="font-mono text-zinc-550 leading-none text-stone-305">
              &copy; {currentYear} ICONIC HOTEL & VILLAS. All rights reserved.
            </p>
          </div>

          {/* Policy options */}
          <div className="flex flex-wrap justify-center items-center gap-6 text-zinc-500 font-mono">
            <a href="#privacy" className="hover:text-luxury-gold-500 transition-colors">Privacy Charter</a>
            <a href="#terms" className="hover:text-luxury-gold-500 transition-colors">Discreet Terms</a>
            <a href="#cookies" className="hover:text-luxury-gold-500 transition-colors">Cookies registry</a>
            
            {/* Scroll back to top */}
            <button
              onClick={handleScrollTop}
              className="p-3 bg-luxury-navy-900 border border-luxury-gold-500/20 rounded-full hover:border-luxury-gold-500 text-stone-200 hover:text-luxury-gold-500 transition-all cursor-pointer shadow-md"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
