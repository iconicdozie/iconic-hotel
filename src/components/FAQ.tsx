import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp, HelpCircle, Search, Sparkles } from "lucide-react";
import { FAQS } from "../data";

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1); // default open first item
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCat, setSelectedCat] = useState<"all" | "Booking" | "Policies" | "Services" | "Dining">("all");

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQS.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCat === "all" ? true : faq.category === selectedCat;
    return matchesSearch && matchesCat;
  });

  return (
    <section id="faq" className="py-24 bg-stone-50 relative">
      <div className="absolute inset-0 bg-[radial-gradient(100%_40%_at_50%_0%,rgba(212,165,55,0.015),transparent)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-luxury-gold-600 font-bold block">
            STAY KNOWLEDGE DIRECTORY
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-navy-950 tracking-tight leading-tight">
            Frequently Asked <span className="font-serif italic text-luxury-gold-500 font-normal">Questions</span>
          </h2>
          <div className="w-16 h-0.5 bg-luxury-gold-500 mx-auto" />
          <p className="font-sans text-stone-500 text-sm max-w-xl mx-auto font-light">
            Everything you need to plan your pristine getaway. Filter questions through our customized indices or type search criteria directly.
          </p>
        </div>

        {/* Search & Categories Header Bar */}
        <div className="mb-10 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-150">
            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="absolute w-4.5 h-4.5 text-gray-450 left-3 top-3.5" />
              <input
                type="text"
                placeholder="Search stay catalog..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-luxury-gold-500 font-medium text-neutral-800"
              />
            </div>

            {/* Cat select */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto overflow-x-auto justify-start md:justify-end">
              {(["all", "Booking", "Policies", "Services", "Dining"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={`px-4 py-2 text-xs tracking-wider uppercase font-bold border cursor-pointer transition-all select-none ${
                    selectedCat === cat
                      ? "bg-luxury-navy-950 text-luxury-gold-500 border-luxury-gold-500 shadow-sm"
                      : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  {cat === "all" ? "All FAQs" : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Accordions stream */}
        <div className="space-y-4" id="faq-accordions-group">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <motion.div
                    layout
                    key={faq.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-white rounded-xl border border-gray-150 shadow-sm overflow-hidden hover:border-luxury-gold-400/25 transition-all"
                  >
                    <button
                      onClick={() => toggleAccordion(faq.id)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 font-serif text-base font-semibold text-luxury-navy-950 focus:outline-none select-none hover:text-luxury-gold-700 cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="flex items-center gap-3">
                        <HelpCircle className="w-5 h-5 text-luxury-gold-500 flex-shrink-0" />
                        {faq.question}
                      </span>
                      <span className="p-1 rounded-full bg-gray-50 text-gray-500 group-hover:text-luxury-gold-600">
                        {isOpen ? <ChevronUp className="w-4 h-4 text-luxury-gold-600" /> : <ChevronDown className="w-4 h-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-6 pb-6 pt-1 text-xs text-stone-550 leading-relaxed max-w-3xl border-t border-gray-50 text-gray-600 font-light">
                            {faq.answer}
                            
                            <div className="mt-4 flex items-center gap-1.5 text-[10px] uppercase font-mono text-luxury-gold-700 font-medium">
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>Filed under: {faq.category} Operations</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            ) : (
              <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-200">
                <p className="text-sm font-medium text-gray-400">No matching questions were found in our stay catalog.</p>
                <button 
                  onClick={() => { setSearchTerm(""); setSelectedCat("all"); }}
                  className="mt-3 text-xs text-luxury-gold-600 hover:underline inline-flex items-center gap-1 font-bold uppercase transition"
                >
                  Reset all query filters
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
