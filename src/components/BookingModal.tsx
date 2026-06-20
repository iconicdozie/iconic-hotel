import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, Calendar, User, Mail, Phone, Sparkles, ShieldCheck, CreditCard, Gift, Clock, Trash } from "lucide-react";
import { Room, BookingSubmission } from "../types";
import { ROOMS } from "../data";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoomId?: string;
  onSuccessToast?: (msg: string) => void;
}

export default function BookingModal({
  isOpen,
  onClose,
  selectedRoomId,
  onSuccessToast
}: BookingModalProps) {
  const [selectedRoom, setSelectedRoom] = useState<Room>(ROOMS[0]);
  const [checkIn, setCheckIn] = useState("2026-06-20");
  const [checkOut, setCheckOut] = useState("2026-06-23");
  const [guests, setGuests] = useState(2);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [addSpa, setAddSpa] = useState(false);
  const [addTransfer, setAddTransfer] = useState(false);
  const [addChampagne, setAddChampagne] = useState(false);

  // Booking states
  const [step, setStep] = useState<"form" | "loading" | "ticket">("form");
  const [reservationCode, setReservationCode] = useState("");
  const [nights, setNights] = useState(3);

  useEffect(() => {
    if (selectedRoomId) {
      const room = ROOMS.find(r => r.id === selectedRoomId);
      if (room) setSelectedRoom(room);
    }
  }, [selectedRoomId, isOpen]);

  // Handle calculating stay nights
  useEffect(() => {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setNights(isNaN(diffDays) ? 1 : diffDays || 1);
  }, [checkIn, checkOut]);

  if (!isOpen) return null;

  const handleRoomChange = (roomId: string) => {
    const rm = ROOMS.find(r => r.id === roomId);
    if (rm) setSelectedRoom(rm);
  };

  // Add-on cost definitions
  const SPA_COST = 150000; // per guest
  const TRANSFER_COST = 190000; // flat
  const CHAMPAGNE_COST = 280000; // flat

  const basePrice = selectedRoom.pricePerNight * nights;
  const spaTotal = addSpa ? SPA_COST * guests : 0;
  const transferTotal = addTransfer ? TRANSFER_COST : 0;
  const champagneTotal = addChampagne ? CHAMPAGNE_COST : 0;
  const subtotal = basePrice + spaTotal + transferTotal + champagneTotal;
  const luxuryTax = Math.round(subtotal * 0.12);
  const totalAmount = subtotal + luxuryTax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) {
      alert("Please complete all required fields.");
      return;
    }

    setStep("loading");
    
    // Simulate luxury booking response
    setTimeout(() => {
      const randCode = "IC-" + Math.floor(100000 + Math.random() * 900000);
      setReservationCode(randCode);
      setStep("ticket");
      if (onSuccessToast) {
        onSuccessToast(`Successfully booked ${selectedRoom.name}!`);
      }
    }, 2400);
  };

  const resetAndClose = () => {
    setStep("form");
    setFullName("");
    setEmail("");
    setPhone("");
    setSpecialRequests("");
    setAddSpa(false);
    setAddTransfer(false);
    setAddChampagne(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/80 backdrop-blur-md">
      <AnimatePresence mode="wait">
        {step === "form" && (
          <motion.div
            key="booking-form"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -15 }}
            transition={{ duration: 0.4 }}
            className="relative w-full max-w-4xl overflow-hidden bg-white shadow-2xl rounded-2xl"
            id="luxury-booking-form-modal"
          >
            {/* Header banner */}
            <div className="relative py-6 text-white px-8 bg-luxury-navy-900 border-b border-luxury-gold-500/20">
              <button
                onClick={onClose}
                className="absolute p-2 transition-colors rounded-full top-5 right-6 hover:bg-white/10 text-luxury-gold-300"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-5 h-5 text-luxury-gold-400" />
                <span className="text-xs font-mono tracking-widest text-luxury-gold-400 uppercase">SECURE DISCREET BLOCK</span>
              </div>
              <h3 className="text-2xl font-serif tracking-wide text-luxury-gold-200">
                Reserve Your Iconic Suite
              </h3>
              <p className="max-w-md text-sm text-gray-400">
                Immerse yourself in world-class splendor. Complete the form to establish your private stay catalog.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-0 max-h-[80vh] overflow-y-auto">
              {/* Form Side */}
              <div className="p-8 md:col-span-7 space-y-6">
                <div>
                  <label className="block mb-2 text-xs font-bold tracking-wider text-gray-700 uppercase">
                    Select Your Chamber
                  </label>
                  <select
                    value={selectedRoom.id}
                    onChange={(e) => handleRoomChange(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-luxury-gold-500 focus:ring-1 focus:ring-luxury-gold-500"
                  >
                    {ROOMS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} — ₦{r.pricePerNight.toLocaleString()} / Unit Night
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 text-xs font-bold tracking-wider text-gray-700 uppercase">
                      Check-In Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute w-4 h-4 text-gray-400 left-3.5 top-3.5" />
                      <input
                        type="date"
                        required
                        value={checkIn}
                        min="2026-06-20"
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full pl-10 pr-3 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-luxury-gold-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block mb-2 text-xs font-bold tracking-wider text-gray-700 uppercase">
                      Check-Out Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute w-4 h-4 text-gray-400 left-3.5 top-3.5" />
                      <input
                        type="date"
                        required
                        value={checkOut}
                        min={checkIn}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full pl-10 pr-3 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-luxury-gold-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 text-xs font-bold tracking-wider text-gray-700 uppercase">
                      Private Guests Count
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={4}
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-luxury-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-xs font-bold tracking-wider text-gray-700 uppercase">
                      Telephone Contact
                    </label>
                    <div className="relative">
                      <Phone className="absolute w-4 h-4 text-gray-400 left-3.5 top-3.5" />
                      <input
                        type="tel"
                        required
                        placeholder="09136614543"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-luxury-gold-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 text-xs font-bold tracking-wider text-gray-700 uppercase">
                      Full Legal Name
                    </label>
                    <div className="relative">
                      <User className="absolute w-4 h-4 text-gray-400 left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        placeholder="Chief Alao Babajide"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-luxury-gold-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block mb-2 text-xs font-bold tracking-wider text-gray-700 uppercase">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute w-4 h-4 text-gray-400 left-3.5 top-3.5" />
                      <input
                        type="email"
                        required
                        placeholder="princeatsu973@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-luxury-gold-500"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-xs font-bold tracking-wider text-gray-700 uppercase">
                    Special Requests & Concierge Note (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="E.g., Preferred dietary restrictions, specific room aroma, extra feather cushions..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-luxury-gold-500"
                  />
                </div>

                {/* VIP Addons Section */}
                <div className="space-y-3 pt-2 border-t border-gray-100">
                  <h4 className="text-xs font-bold tracking-widest text-luxury-gold-700 uppercase flex items-center gap-1.5">
                    <Gift className="w-3.5 h-3.5" />
                    Ascent Elite Amenities Add-Ons
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div 
                      onClick={() => setAddSpa(!addSpa)}
                      className={`p-3.5 border rounded-lg cursor-pointer transition-all flex items-start gap-3 select-none ${
                        addSpa ? "border-luxury-gold-400 bg-luxury-gold-100/40" : "border-gray-100 hover:border-gray-200 bg-white"
                      }`}
                    >
                      <input 
                        type="checkbox" 
                        checked={addSpa} 
                        onChange={() => {}} 
                        className="mt-1 accent-luxury-gold-500"
                      />
                      <div>
                        <p className="text-xs font-semibold text-gray-800">Soma Spa Full Access</p>
                        <p className="text-[11px] text-gray-500">₦{SPA_COST.toLocaleString()}/guest • Unlimited treats</p>
                      </div>
                    </div>

                    <div 
                      onClick={() => setAddTransfer(!addTransfer)}
                      className={`p-3.5 border rounded-lg cursor-pointer transition-all flex items-start gap-3 select-none ${
                        addTransfer ? "border-luxury-gold-400 bg-luxury-gold-100/40" : "border-gray-100 hover:border-gray-200 bg-white"
                      }`}
                    >
                      <input 
                        type="checkbox" 
                        checked={addTransfer} 
                        onChange={() => {}} 
                        className="mt-1 accent-luxury-gold-400"
                      />
                      <div>
                        <p className="text-xs font-semibold text-gray-800">Rolls-Royce VIP Transfer</p>
                        <p className="text-[11px] text-gray-500">₦{TRANSFER_COST.toLocaleString()} flat • Elite chauffeur</p>
                      </div>
                    </div>

                    <div 
                      onClick={() => setAddChampagne(!addChampagne)}
                      className={`p-3.5 border rounded-lg cursor-pointer transition-all flex items-start gap-3 select-none ${
                        addChampagne ? "border-luxury-gold-400 bg-luxury-gold-100/40" : "border-gray-100 hover:border-gray-200"
                      }`}
                    >
                      <input 
                        type="checkbox" 
                        checked={addChampagne} 
                        onChange={() => {}} 
                        className="mt-1 accent-luxury-gold-400"
                      />
                      <div>
                        <p className="text-xs font-semibold text-gray-800">Chamber Caviar & Champagne</p>
                        <p className="text-[11px] text-gray-500">₦{CHAMPAGNE_COST.toLocaleString()} flat • Dom Pérignon ready</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 p-3 text-[11px] bg-blue-50/50 rounded-lg text-luxury-navy-700">
                      <ShieldCheck className="w-5 h-5 flex-shrink-0 text-luxury-gold-500" />
                      <span>Complimentary high-speed Enterprise Wi-Fi, organic coffee, and valet service are automatically included.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price Calculation Side */}
              <div className="p-8 md:col-span-5 bg-stone-50 border-t md:border-t-0 md:border-l border-stone-200/60 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold tracking-widest text-gray-700 uppercase mb-4 pb-2 border-b border-gray-200/80">
                    Stay & Tariff Matrix
                  </h4>

                  {/* Room Overview Info */}
                  <div className="mb-6 overflow-hidden rounded-lg bg-white border border-gray-100 shadow-sm">
                    <img 
                      src={selectedRoom.image} 
                      alt={selectedRoom.name} 
                      className="object-cover w-full h-32"
                    />
                    <div className="p-4">
                      <h5 className="font-serif text-sm font-semibold text-luxury-navy-900">{selectedRoom.name}</h5>
                      <p className="text-xs text-gray-500 mt-0.5">{selectedRoom.size} • {selectedRoom.viewType}</p>
                      <div className="flex justify-between items-center mt-3 text-xs bg-luxury-gold-100/40 p-2 rounded border border-luxury-gold-200/40 text-luxury-gold-700 font-medium">
                        <span>Rate / Night</span>
                        <span>₦{selectedRoom.pricePerNight.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Realtime breakdown */}
                  <div className="space-y-3.5 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span className="flex items-center gap-1">Base Stay ({nights} {nights > 1 ? "nights" : "night"})</span>
                      <span className="font-semibold text-gray-800">₦{basePrice.toLocaleString()}</span>
                    </div>

                    {addSpa && (
                      <div className="flex justify-between">
                        <span>Soma Spa Access ({guests} pax)</span>
                        <span className="font-semibold text-gray-800">+₦{spaTotal.toLocaleString()}</span>
                      </div>
                    )}

                    {addTransfer && (
                      <div className="flex justify-between">
                        <span>VIP Luxury Airport Transfer</span>
                        <span className="font-semibold text-gray-800">+₦{transferTotal.toLocaleString()}</span>
                      </div>
                    )}

                    {addChampagne && (
                      <div className="flex justify-between">
                        <span>Chamber Caviar & Champagne</span>
                        <span className="font-semibold text-gray-800">+₦{champagneTotal.toLocaleString()}</span>
                      </div>
                    )}

                    <div className="pt-3 border-t border-gray-200/80 flex justify-between font-medium text-gray-800">
                      <span>Subtotal Tariff</span>
                      <span>₦{subtotal.toLocaleString()}</span>
                    </div>

                    <div className="flex justify-between text-[11px] text-gray-500">
                      <span>Luxury Stay Tax (12%)</span>
                      <span>₦{luxuryTax.toLocaleString()}</span>
                    </div>

                    <div className="pt-4 border-t-2 border-dashed border-gray-300 flex justify-between text-base font-serif text-luxury-navy-900">
                      <span className="font-semibold">Complete Tariff</span>
                      <span className="font-bold text-luxury-gold-600">₦{totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <button
                    type="submit"
                    className="w-full py-4 text-xs font-bold tracking-widest text-center text-white transition-all uppercase rounded-lg bg-luxury-navy-900 hover:bg-luxury-navy-800 hover:shadow-lg flex items-center justify-center gap-2 border border-luxury-gold-500/25 cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4 text-luxury-gold-400" />
                    Confirm Secure Booking
                  </button>
                  <p className="text-[10px] text-center text-gray-400 flex items-center justify-center gap-1">
                    <Clock className="w-3 h-3 text-luxury-gold-500" />
                    Discreet 256-bit luxury SSL secure checkout.
                  </p>
                </div>
              </div>
            </form>
          </motion.div>
        )}

        {step === "loading" && (
          <motion.div
            key="booking-loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-md p-10 text-center bg-luxury-navy-900 shadow-2xl rounded-2xl border border-luxury-gold-400/20 text-white"
          >
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full border-2 border-luxury-gold-500/20 animate-ping"></div>
              <div className="absolute inset-2 rounded-full border border-luxury-gold-400 animate-spin border-t-transparent"></div>
              <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-luxury-gold-400 animate-pulse" />
            </div>
            <h4 className="text-xl font-serif text-luxury-gold-200 mb-2">Authenticating Charter Status</h4>
            <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
              Our reservation systems are verifying matching custom premium chambers and activating dedicated guest profiles. Please hold...
            </p>
          </motion.div>
        )}

        {step === "ticket" && (
          <motion.div
            key="booking-ticket"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", damping: 18 }}
            className="relative w-full max-w-xl overflow-hidden bg-white shadow-2xl rounded-2xl border-4 border-luxury-gold-500"
          >
            {/* Success ribbon */}
            <div className="bg-luxury-navy-950 text-white p-5 text-center relative overflow-hidden border-b border-luxury-gold-400/20">
              <div className="absolute -left-12 -top-12 w-24 h-24 bg-luxury-gold-500/10 rounded-full blur-xl"></div>
              <div className="absolute -right-12 -top-12 w-24 h-24 bg-luxury-gold-500/10 rounded-full blur-xl"></div>
              <p className="text-xs font-mono tracking-widest text-luxury-gold-400 uppercase flex items-center justify-center gap-1.5 font-bold">
                <Check className="w-4 h-4 text-green-400 stroke-[3px]" />
                RESERVATION FULLY CONFIRMED
              </p>
              <h4 className="text-3xl font-serif text-luxury-gold-100 tracking-wide mt-2">Your Iconic Boarding Pass</h4>
              <p className="text-[11px] text-stone-400 font-mono mt-1">ESTABLISHED: {new Date().toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'})}</p>
            </div>

            {/* Ticket portion */}
            <div className="p-8 space-y-6 relative">
              {/* Semi circle cutouts for ticket look */}
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-black/80 rounded-full z-10"></div>
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-black/80 rounded-full z-10"></div>

              {/* Guest Details */}
              <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs pb-5 border-b border-dashed border-stone-200">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Lead Guest</p>
                  <p className="font-semibold text-gray-800 text-sm mt-0.5">{fullName}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Reservation Reference</p>
                  <p className="font-mono font-bold text-luxury-gold-600 text-sm mt-0.5">{reservationCode}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Assigned Chamber</p>
                  <p className="font-serif font-semibold text-gray-800 mt-0.5">{selectedRoom.name}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Stay Span</p>
                  <p className="font-semibold text-gray-800 mt-0.5">{nights} {nights > 1 ? "Nights" : "Night"} ({guests} {guests > 1 ? "Guests" : "Guest"})</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Check-In</p>
                  <p className="font-semibold text-gray-700 mt-0.5">{checkIn} (From 3:00 PM)</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Check-Out</p>
                  <p className="font-semibold text-gray-700 mt-0.5">{checkOut} (By 12:00 PM)</p>
                </div>
              </div>

              {/* Upgraded Perks list */}
              <div className="bg-stone-50 p-4 rounded-lg border border-stone-100 text-xs">
                <p className="font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-2 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-luxury-gold-500" />
                  Inclusive Signature Amenities & Extras
                </p>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-600">
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-luxury-gold-500" /> Gigabit Wi-Fi
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-luxury-gold-500" /> Private Valet Parking
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-luxury-gold-500" /> Standard In-Room Wine
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-luxury-gold-500" /> 24/7 Concierge Tech
                  </span>
                  {addSpa && (
                    <span className="font-bold text-luxury-gold-700 flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-luxury-gold-500" /> Soma Spa Unlimited
                    </span>
                  )}
                  {addTransfer && (
                    <span className="font-bold text-luxury-gold-700 flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-luxury-gold-500" /> Rolls-Royce VIP Tranfer
                    </span>
                  )}
                  {addChampagne && (
                    <span className="font-bold text-luxury-gold-700 flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-luxury-gold-500" /> Dom Pérignon Special Setup
                    </span>
                  )}
                </div>
              </div>

              {/* Barcode section simulating airline booking ticket */}
              <div className="flex flex-col items-center justify-center pt-3 select-none">
                <div className="flex items-center gap-0.5 h-10 w-full max-w-[280px]">
                  {Array.from({ length: 48 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="bg-neutral-900" 
                      style={{ 
                        width: i % 5 === 0 ? "3px" : i % 3 === 0 ? "1px" : i % 2 === 0 ? "2px" : "1.5px", 
                        height: "100%",
                        opacity: i % 8 === 0 ? 0.35 : 1
                      }}
                    />
                  ))}
                </div>
                <p className="font-mono text-[9px] tracking-[6px] text-gray-500 uppercase mt-2">
                  * {reservationCode} * 2026-STAY
                </p>
              </div>

              {/* Summary of price and print button */}
              <div className="bg-stone-50/50 p-4 border border-stone-200/50 rounded-lg flex items-center justify-between text-xs mt-3">
                <div>
                  <p className="text-gray-400 font-bold uppercase text-[9px]">Ultimate Certified Bill</p>
                  <p className="text-sm font-semibold text-neutral-800">₦{totalAmount.toLocaleString()}</p>
                  <p className="text-[10px] text-green-600 font-medium">Pre-authorized card token</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      window.print();
                    }}
                    className="px-4 py-2 border border-luxury-navy-900 rounded font-semibold text-xs text-luxury-navy-900 hover:bg-stone-100 transition-colors cursor-pointer"
                  >
                    Print Pass
                  </button>
                  <button 
                    onClick={resetAndClose}
                    className="px-4 py-2 bg-luxury-navy-900 rounded font-semibold text-xs text-white hover:bg-luxury-navy-800 transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
