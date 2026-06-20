import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, Sparkles, Check, Clock, Globe } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Please complete all required fields.");
      return;
    }

    setIsLoading(true);

    // Simulate sending message to Guest butler
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      // Clear
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="absolute inset-y-0 left-0 w-[40%] bg-stone-50/50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left max-w-3xl mb-16 space-y-4">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-luxury-gold-600 font-bold block">
            PRIVATE CONCIERGE ACCESS
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-navy-950 tracking-tight leading-tight">
            Establish Secure <span className="font-serif italic text-luxury-gold-500 font-normal">Correspondence</span>
          </h2>
          <div className="w-16 h-0.5 bg-luxury-gold-500" />
          <p className="font-sans text-stone-500 text-sm max-w-xl">
            Our guest relation masters are active around the clock. Forward your specific parameters or private dining inquiries below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact-panel-grid">
          
          {/* Correspondence Form side */}
          <div className="lg:col-span-6 bg-stone-50 rounded-2xl border border-gray-200/50 p-8 shadow-sm flex flex-col justify-between relative overflow-hidden">
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-1.5 mb-2">
                    <Sparkles className="w-4 h-4 text-luxury-gold-500" />
                    <span className="text-[10px] tracking-widest font-mono text-luxury-gold-700 uppercase font-medium">DISCREET CHANNELS SECURE</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1.5 text-[10px] font-bold tracking-wider text-gray-550 uppercase">
                        Legal Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Johnathan Sterling"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-luxury-gold-500 font-medium text-neutral-800"
                      />
                    </div>
                    <div>
                      <label className="block mb-1.5 text-[10px] font-bold tracking-wider text-gray-550 uppercase">
                        Secure Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@sterling.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-luxury-gold-500 font-medium text-neutral-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1.5 text-[10px] font-bold tracking-wider text-gray-550 uppercase">
                      Inquiry subject
                    </label>
                    <input
                      type="text"
                      placeholder="E.g., Private Helicopter Landing Clearance, Dining allergies, Adjoining villas..."
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-luxury-gold-500 font-medium text-neutral-800"
                    />
                  </div>

                  <div>
                    <label className="block mb-1.5 text-[10px] font-bold tracking-wider text-gray-555 uppercase">
                      Your Detailed message
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Share your exact requirements..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-luxury-gold-500 font-medium text-neutral-800"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3.5 bg-luxury-navy-900 text-luxury-gold-500 hover:bg-[#1a2e4d] hover:text-white border border-luxury-gold-500 font-bold uppercase tracking-widest text-xs transition-colors focus:outline-none flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border border-luxury-gold-400 border-t-transparent rounded-full animate-spin"></div>
                          <span>Transmitting Courier...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 text-luxury-gold-500" />
                          <span>Dispatch Transmission</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-6 text-center py-10"
                >
                  <div className="w-16 h-16 bg-luxury-gold-100 text-luxury-gold-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <Check className="w-8 h-8 stroke-[3.5px]" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-serif text-2xl text-luxury-navy-900 font-semibold">Transmission Delivered</h4>
                    <p className="text-stone-550 text-xs leading-relaxed max-w-sm mx-auto">
                      Thank you. Your discrete parameters have been transmitted safely to our <strong className="text-luxury-navy-950 font-bold">Private Concierge Butler Desk</strong>. We will establish contact with you shortly.
                    </p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border border-gray-150 inline-flex flex-col items-center gap-2 max-w-xs justify-center text-center">
                    <div className="flex items-center gap-2 text-luxury-gold-700 text-xs font-bold uppercase font-mono">
                      <Clock className="w-4 h-4 text-luxury-gold-500" />
                      <span>TARGET CORRESPONDENCE</span>
                    </div>
                    <span className="text-[11px] text-zinc-500 font-medium">Standard Response Time: &lt; 15 mins</span>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2 border border-luxury-navy-900 text-luxury-navy-900 hover:bg-stone-100 transition-colors rounded text-xs font-semibold cursor-pointer"
                    >
                      Establish New Message
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Map & Physical Details side */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            
            {/* Contact list cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              <div className="p-4 bg-stone-50 border border-gray-200/50 rounded-xl space-y-1">
                <div className="p-1.5 bg-luxury-gold-500/10 text-luxury-gold-600 rounded-lg inline-block">
                  <Phone className="w-4 h-4" />
                </div>
                <h4 className="font-sans text-[10px] font-bold text-gray-400 tracking-wider uppercase">Direct Hotline</h4>
                <p className="text-xs font-semibold text-luxury-navy-950 truncate">
                  <a href="tel:09136614543" className="hover:text-luxury-gold-600 transition-colors">09136614543</a>
                </p>
              </div>

              <div className="p-4 bg-stone-50 border border-gray-200/50 rounded-xl space-y-1">
                <div className="p-1.5 bg-luxury-gold-500/10 text-luxury-gold-600 rounded-lg inline-block">
                  <Mail className="w-4 h-4" />
                </div>
                <h4 className="font-sans text-[10px] font-bold text-gray-400 tracking-wider uppercase">Secure General</h4>
                <p className="text-xs font-semibold text-luxury-navy-950 truncate">
                  <a href="mailto:princeatsu973@gmail.com" className="hover:text-luxury-gold-600 transition-colors">princeatsu973@gmail.com</a>
                </p>
              </div>

              <div className="p-4 bg-stone-50 border border-gray-200/50 rounded-xl space-y-1">
                <div className="p-1.5 bg-luxury-gold-500/10 text-luxury-gold-600 rounded-lg inline-block">
                  <MapPin className="w-4 h-4" />
                </div>
                <h4 className="font-sans text-[10px] font-bold text-gray-400 tracking-wider uppercase">Lagos Address</h4>
                <p className="text-xs font-semibold text-luxury-navy-950 truncate" title="Plot 1415 Adetokunbo Ademola St, Victoria Island, Lagos, Nigeria">
                  <a href="https://maps.google.com/?q=Plot+1415+Adetokunbo+Ademola+Street,+Victoria+Island,+Lagos,+Nigeria" target="_blank" rel="noreferrer" className="hover:text-luxury-gold-600 transition-colors">Victoria Island, Lagos</a>
                </p>
              </div>

            </div>

            {/* Embedded Satellite Style Map (Highly creative luxury design block) */}
            <div className="relative flex-grow min-h-[280px] bg-luxury-navy-950 rounded-2xl overflow-hidden border border-luxury-gold-500/20 shadow-xl group">
              
              {/* Graphic map grid simulation background */}
              <div className="absolute inset-0 opacity-45 select-none bg-[radial-gradient(#d4a537_1px,transparent_1px)] [background-size:16px_16px] z-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy-950 via-luxury-navy-950/65 to-transparent z-0" />

              {/* Central Radar target visual */}
              <div className="absolute inset-0 m-auto w-32 h-32 border border-luxury-gold-500/15 rounded-full flex items-center justify-center animate-pulse z-10" />
              <div className="absolute inset-0 m-auto w-16 h-16 border border-luxury-gold-500/25 rounded-full flex items-center justify-center z-10" />

              {/* Gold beacon marker pin */}
              <div className="absolute inset-0 m-auto w-4 h-4 bg-luxury-gold-500 rounded-full animate-ping z-10" />
              <div className="absolute inset-0 m-auto w-4.5 h-4.5 bg-luxury-gold-500 border-2 border-white rounded-full z-10 shadow-lg flex items-center justify-center">
                <MapPin className="w-3 h-3 text-luxury-navy-950 fill-luxury-navy-950" />
              </div>

              {/* Floating Map parameters card */}
              <div className="absolute bottom-5 left-5 right-5 bg-luxury-navy-900/90 backdrop-blur-md rounded-xl p-4 border border-luxury-gold-500/15 text-stone-300 z-10 flex justify-between items-center text-xs">
                <div>
                  <h4 className="font-serif text-sm font-semibold text-white flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-luxury-gold-400 animate-spin" style={{ animationDuration: '8s' }} />
                    Victoria Island Residence
                  </h4>
                  <p className="font-mono text-[9px] text-gray-400 mt-1 uppercase">COORDINATES: 6.4281° N, 3.4219° E</p>
                </div>
                <a 
                  href="https://maps.google.com/?q=Plot+1415+Adetokunbo+Ademola+Street,+Victoria+Island,+Lagos,+Nigeria" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-3.5 py-1.5 bg-luxury-gold-500 hover:bg-luxury-gold-400 text-luxury-navy-950 rounded font-bold uppercase text-[9px] tracking-widest transition-colors select-none"
                >
                  Directions
                </a>
              </div>

              {/* Nice watermark layout */}
              <div className="absolute top-5 left-5 z-10 flex items-center gap-1.5 font-mono text-[9px] text-luxury-gold-400 tracking-wider">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span>SATELLITE POSITION VERIFIED</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
