import { motion } from "motion/react";
import { ShieldCheck, Award, Sparkles, Building } from "lucide-react";

export default function About() {
  const stats = [
    { value: "1926", label: "Year Established" },
    { value: "12", label: "Michelin Food Stars" },
    { value: "100%", label: "Guest Satisfaction" },
    { value: "240", label: "Elite Concierges" }
  ];

  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="absolute inset-y-0 right-0 w-[40%] bg-stone-50/60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Narrative Left Side */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-xs uppercase font-mono tracking-[0.3em] text-luxury-gold-600 font-bold block">
                OUR ROYAL SANCTUARY STORY
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-navy-950 tracking-tight leading-tight">
                Crafting Legacies of <br />
                <span className="font-serif italic text-luxury-gold-500 font-normal">Exceptional Hospitality</span>
              </h2>
              <div className="w-16 h-0.5 bg-luxury-gold-500" />
            </div>

            <div className="space-y-5 font-sans text-stone-600 text-sm leading-relaxed font-light">
              <p>
                Founded in 1926 along the historic exclusive shoreline of Lagos, <strong className="text-luxury-navy-950 font-bold">ICONIC HOTEL</strong> has served as a sanctuary for royalty, global leaders, and discerning travelers seeking the absolute peak of sophisticated leisure.
              </p>
              <p>
                Our core mission is anchored in unconditional pampering and micro-focused guest satisfaction. We believe true luxury is invisible – manifesting in the anticipation of your unique choices before they are spoken, the absolute quiet of your secluded chamber, and the culinary masterpieces cooked especially for your table.
              </p>
              <p>
                From hand-pressed Venetian linens to deep-soaking bathtubs overviewing the private sand coast, every element of our estate is designed to establish an unforgettable state of peaceful equilibrium.
              </p>
            </div>

            {/* Core Values list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-stone-100">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-luxury-gold-100 text-luxury-gold-700 rounded mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold text-luxury-navy-950 uppercase tracking-wider">Unmatched Privacy</h4>
                  <p className="text-[11px] text-gray-500 leading-normal mt-0.5">Discreet entryways, private lifts, and hidden garden corridors.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-luxury-gold-100 text-luxury-gold-700 rounded mt-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold text-luxury-navy-950 uppercase tracking-wider">Michelin Dining</h4>
                  <p className="text-[11px] text-gray-500 leading-normal mt-0.5">Two multi-starred restaurants pairing rare historic vintages.</p>
                </div>
              </div>
            </div>

            {/* Live Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-stone-100 text-center">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="font-serif text-3xl font-semibold text-luxury-gold-600">{stat.value}</p>
                  <p className="text-[10px] uppercase tracking-widest font-mono text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Graphical Collage Right Side */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-stone-200/50 aspect-[4/5] max-w-md mx-auto z-10 transition-transform hover:scale-[1.01] duration-500">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
                alt="Iconic Hotel Historic Lobby"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            {/* Overlapping secondary image */}
            <motion.div
              initial={{ x: 30, y: 30, opacity: 0 }}
              whileInView={{ x: 0, y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="absolute -right-6 -bottom-6 w-1/2 aspect-square rounded-xl overflow-hidden shadow-2xl border-4 border-white z-20 hidden sm:block"
            >
              <img
                src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=500&q=80"
                alt="Iconic Pool Horizon View"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Floating brand establishment stamp */}
            <div className="absolute -left-6 -top-6 bg-luxury-navy-950 text-white p-4 rounded-xl border border-luxury-gold-500/20 shadow-2xl z-20 text-center select-none animate-bounce" style={{ animationDuration: '6s' }}>
              <Building className="w-6 h-6 text-luxury-gold-400 mx-auto" />
              <p className="font-serif font-bold text-xs tracking-widest text-white mt-1 uppercase">EST.</p>
              <p className="font-mono text-[10px] text-luxury-gold-300 font-semibold uppercase leading-none">1926 // NIGERIA</p>
            </div>
            
          </div>

        </div>
      </div>
    </section>
  );
}
