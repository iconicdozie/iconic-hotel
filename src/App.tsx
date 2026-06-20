import { useState } from "react";
import { Sparkles, Check, X, ShieldAlert, BadgeAlert } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Sub-components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustProof from "./components/TrustProof";
import Rooms from "./components/Rooms";
import Amenities from "./components/Amenities";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import About from "./components/About";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import BackToTop from "./components/BackToTop";

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preSelectedRoomId, setPreSelectedRoomId] = useState<string | undefined>(undefined);
  
  // Custom luxury toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerOpenBooking = (roomId?: string) => {
    setPreSelectedRoomId(roomId);
    setIsBookingOpen(true);
  };

  const showNotificationToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  return (
    <div className="relative min-h-screen font-sans antialiased text-stone-800 selection:bg-luxury-gold-200 selection:text-luxury-navy-950">
      
      {/* Elegance gold particle effect overlay */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-luxury-navy-950 to-transparent pointer-events-none z-15" />

      {/* Corporate Premium Fixed Global Audio/Greeting Header */}
      <div className="w-full bg-luxury-navy-950 text-[10px] text-luxury-gold-400 font-mono tracking-widest text-center py-2.5 z-40 border-b border-luxury-gold-500/10 relative">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-[9px] md:text-[10px]">
          <span className="flex items-center gap-1.5 font-semibold">
            <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
            LIVE CHAUFFEUR SEATS AVAILABLE // PORT BAY APPOINTMENTS ACTIVE
          </span>
          <span className="hidden sm:inline-block font-medium">BEST GURANTEED RESIDENCE TARIFFS DIRECT ON SITE</span>
        </div>
      </div>

      {/* Navbar with modal hooks */}
      <Navbar onOpenBooking={() => triggerOpenBooking()} />

      {/* Main content body flow */}
      <main className="relative">
        
        {/* HERO SECTION */}
        <Hero onOpenBooking={triggerOpenBooking} />

        {/* SOCIAL & TRUST ACCREDITATION SECTION */}
        <TrustProof />

        {/* SUITES SELECTION SECTION */}
        <Rooms onOpenBooking={triggerOpenBooking} />

        {/* PREMIUM PLUSH AMENITIES GUIDE */}
        <Amenities />

        {/* ASYMMETRICAL MULTIMEDIA GALLERY GRID */}
        <Gallery />

        {/* LUXURY TESTIMONIALS SLIDER */}
        <Testimonials />

        {/* CHRONICLES & ABOUT SECTION */}
        <About />

        {/* KNOWLEDGE AND OPERATIONS FAQ */}
        <FAQ />

        {/* SECURE INQUIRY CHANNELS */}
        <Contact />

        {/* FINAL SIGNUP AND SECURE BOOKING TRIGGERS */}
        <FinalCTA 
          onOpenBooking={() => triggerOpenBooking()} 
          onSuccessToast={showNotificationToast}
        />

      </main>

      {/* COMPREHENSIVE LUXURY FOOTER */}
      <Footer />

      {/* INTERACTIVE COMPREHENSIVE BOOKING STATE RESERVES MACHINE */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedRoomId={preSelectedRoomId}
        onSuccessToast={showNotificationToast}
      />

      {/* AMBIENT LUXURY RADAR GOLD NOTIFICATION PANEL */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed bottom-6 right-6 z-50 p-5 bg-luxury-navy-900 border-2 border-luxury-gold-500 text-white rounded-xl shadow-[0_10px_30px_rgba(212,165,55,0.25)] w-full max-w-sm flex items-start gap-3.5 select-none"
            id="global-luxury-toast-panel"
          >
            <div className="p-2 bg-luxury-gold-500/15 text-luxury-gold-400 rounded-lg border border-luxury-gold-500/20 mt-0.5">
              <Check className="w-5 h-5 stroke-[3px]" />
            </div>
            <div className="flex-grow space-y-1">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-luxury-gold-400 animate-spin" style={{ animationDuration: '6s' }} />
                <span className="text-[10px] tracking-widest font-mono text-luxury-gold-400 uppercase font-semibold">SECURE REPORT STATUS</span>
              </div>
              <p className="text-xs text-stone-200 font-medium leading-relaxed">
                {toastMessage}
              </p>
              <p className="text-[9px] text-gray-400 font-mono uppercase">Private Butler notifications updated.</p>
            </div>
            <button
              onClick={() => setToastMessage(null)}
              className="text-stone-400 hover:text-white transition-colors"
              aria-label="Dismiss Notification"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Scroll to Top trigger */}
      <BackToTop />

    </div>
  );
}
