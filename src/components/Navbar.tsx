import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Rooms", href: "#rooms" },
    { name: "Amenities", href: "#amenities" },
    { name: "Gallery", href: "#gallery" },
    { name: "About", href: "#about" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <>
      <nav
        id="luxury-navbar"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          scrolled
            ? "bg-luxury-navy-950/95 backdrop-blur-md py-4 shadow-xl border-b border-luxury-gold-500/10"
            : "bg-transparent py-6"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo with gold accents */}
          <a href="#home" className="flex items-center gap-2 group transition-opacity hover:opacity-90">
            <div className="text-2xl font-bold tracking-tighter text-white uppercase font-sans">
              ICONIC <span className="text-luxury-gold-500 font-bold">HOTEL</span>
            </div>
          </a>

          {/* Center Navigation Links (Hidden on mobile) */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs tracking-widest text-stone-300 font-bold hover:text-luxury-gold-500 uppercase transition-colors duration-300 relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-luxury-gold-550 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action: Book Now */}
          <div className="hidden sm:flex items-center gap-4">
            <span className="hidden xl:flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-gray-400">
              <ShieldCheck className="w-3.5 h-3.5 text-luxury-gold-500" />
              BEST WEB RATE
            </span>
            <button
              onClick={onOpenBooking}
              className="bg-luxury-navy-900 text-luxury-gold-500 hover:bg-[#1a2e4d] hover:text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors border border-luxury-gold-500 cursor-pointer shadow-md"
            >
              Book Now
            </button>
          </div>

          {/* Hamburger Menu Icon (Lg Screen Hidden) */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 focus:outline-none transition-colors text-white hover:text-luxury-gold-400"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Slide Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-30 lg:hidden flex flex-col justify-between p-8 pt-24"
          >
            {/* Background luxury graphics */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(212,165,55,0.06),transparent_60%)] pointer-events-none" />

            <div className="space-y-6 select-none">
              <p className="text-[10px] font-mono tracking-widest text-luxury-gold-500 border-b border-luxury-gold-500/20 pb-2 uppercase">
                Global Yacht & Suite Index
              </p>
              <div className="flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <motion.a
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-sans text-2xl font-extrabold uppercase tracking-tight text-stone-100 hover:text-luxury-gold-500 transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* CTA in the mobile menu bottom */}
            <div className="space-y-6 pt-5 border-t border-luxury-gold-500/15">
              <div className="flex justify-between items-center text-xs text-stone-400 font-mono">
                <span>Concierge Desk</span>
                <span>09136614543</span>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-4 bg-luxury-gold-500 hover:bg-luxury-gold-400 text-luxury-navy-950 font-bold uppercase text-xs tracking-widest rounded transition-all duration-300 flex items-center justify-center gap-2"
              >
                Book Your Stay
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
