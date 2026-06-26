import React, { useState, useMemo } from 'react';
import { CateringEstimate } from '../types';
import { Sparkles, HelpCircle, Utensils, MessageSquareShare, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CateringEstimator() {
  const [inputs, setInputs] = useState({
    breadPlatterCount: 2,
    pastryPlatterCount: 3,
    coffeeUrnCount: 1,
    guestCount: 25,
    deliveryNeeded: true,
    clientName: '',
    clientContact: '',
    eventDate: ''
  });

  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  // Constants
  const BREAD_PLATTER_PRICE = 45.00; // Serves 8-10, artisan spreads, compound butters
  const PASTRY_PLATTER_PRICE = 55.00; // Assorted twice-baked and fresh scrolls, serves 8-10
  const COFFEE_URN_PRICE = 65.00; // 96oz heritage organic coffee, cups, organic milks, honey, serves 12-15
  const DELIVERY_FEE = 40.00;

  const costBreakdown = useMemo(() => {
    const breadCost = inputs.breadPlatterCount * BREAD_PLATTER_PRICE;
    const pastryCost = inputs.pastryPlatterCount * PASTRY_PLATTER_PRICE;
    const coffeeCost = inputs.coffeeUrnCount * COFFEE_URN_PRICE;
    const subtotal = breadCost + pastryCost + coffeeCost;
    const deliveryCost = inputs.deliveryNeeded ? DELIVERY_FEE : 0;
    const total = subtotal + deliveryCost;

    return {
      breadCost,
      pastryCost,
      coffeeCost,
      subtotal,
      deliveryCost,
      total,
      perGuestCost: inputs.guestCount > 0 ? (total / inputs.guestCount) : 0
    };
  }, [inputs]);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputs.clientName || !inputs.clientContact || !inputs.eventDate) {
      alert("Please specify your name, contact information, and target event date to request a quote reservation.");
      return;
    }
    setInquirySubmitted(true);
  };

  const getWhatsAppMessage = () => {
    const message = `Hi Savor Bakery & Cafe! I'd like to book a catering event for ${inputs.guestCount} guests on ${inputs.eventDate}.
Estimated Setup requested:
- ${inputs.breadPlatterCount} Artisan Bread Platters
- ${inputs.pastryPlatterCount} Specialty Pastry Platters
- ${inputs.coffeeUrnCount} Specialty Coffee Urns
- Delivery requested: ${inputs.deliveryNeeded ? 'Yes' : 'No'}
Estimated Subtotal: $${costBreakdown.total.toFixed(2)}
My Name: ${inputs.clientName}
My Contact: ${inputs.clientContact}
Please confirm availability and lock in our rate!`;
    return encodeURIComponent(message);
  };

  return (
    <div className="py-12 bg-[#FCFAF7] border-t border-b border-minimal-sand" id="catering-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-minimal-gold">Corporate & Events</span>
          <h2 className="text-3xl sm:text-4xl font-serif italic text-minimal-dark mt-2">Artisan Event Catering</h2>
          <div className="w-12 h-[2px] bg-minimal-gold mx-auto mt-4 mb-4"></div>
          <p className="text-stone-600 text-sm sm:text-base font-sans">
            Elevate your morning board meeting, special celebration, or office gathering with authentic heritage sourdough platters, warm laminated croissants, and single-origin coffee dispensers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Interactive Calculator Slider Panel */}
          <div className="lg:col-span-7 bg-white border border-minimal-sand p-6 sm:p-10 rounded-none flex flex-col justify-between shadow-sm text-left">
            <div>
              <h3 className="text-lg font-serif italic text-minimal-dark mb-6 flex items-center gap-2">
                <Utensils className="w-5 h-5 text-minimal-gold" /> Build Your Catering Package
              </h3>

              <div className="space-y-6">
                
                {/* Sliders */}
                {/* 1. Sourdough Platters */}
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <label className="text-xs font-bold text-stone-800 uppercase tracking-wider font-sans">
                      Artisan Sourdough Platters (${BREAD_PLATTER_PRICE}/ea)
                    </label>
                    <span className="text-xs font-bold text-minimal-dark font-mono bg-minimal-sand px-2.5 py-1 rounded-none border border-minimal-dark/10">
                      {inputs.breadPlatterCount} platters
                    </span>
                  </div>
                  <p className="text-stone-500 text-xs mb-2 leading-relaxed">
                    Includes sliced Country Sourdough, Herbed Whipped Butter, Local Wild Honey, and Fresh Lemon Ricotta. Serves 8-10.
                  </p>
                  <input
                    id="bread-platter-slider"
                    type="range"
                    min="0"
                    max="15"
                    value={inputs.breadPlatterCount}
                    onChange={(e) => setInputs({ ...inputs, breadPlatterCount: Number(e.target.value) })}
                    className="w-full accent-minimal-gold cursor-pointer h-1.5 bg-stone-200 rounded-none"
                  />
                </div>

                {/* 2. Pastry Platters */}
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <label className="text-xs font-bold text-stone-800 uppercase tracking-wider font-sans">
                      Assorted Pastries Platters (${PASTRY_PLATTER_PRICE}/ea)
                    </label>
                    <span className="text-xs font-bold text-minimal-dark font-mono bg-minimal-sand px-2.5 py-1 rounded-none border border-minimal-dark/10">
                      {inputs.pastryPlatterCount} platters
                    </span>
                  </div>
                  <p className="text-stone-500 text-xs mb-2 leading-relaxed">
                    Freshly baked assortment of twice-baked Pistachio Croissants, Cardamom Cinnamon Scrolls, and Seasonal Fruit Danishes. Serves 8-10.
                  </p>
                  <input
                    id="pastry-platter-slider"
                    type="range"
                    min="0"
                    max="15"
                    value={inputs.pastryPlatterCount}
                    onChange={(e) => setInputs({ ...inputs, pastryPlatterCount: Number(e.target.value) })}
                    className="w-full accent-minimal-gold cursor-pointer h-1.5 bg-stone-200 rounded-none"
                  />
                </div>

                {/* 3. Coffee Urns */}
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <label className="text-xs font-bold text-stone-800 uppercase tracking-wider font-sans">
                      Specialty Coffee Urns (${COFFEE_URN_PRICE}/ea)
                    </label>
                    <span className="text-xs font-bold text-minimal-dark font-mono bg-minimal-sand px-2.5 py-1 rounded-none border border-minimal-dark/10">
                      {inputs.coffeeUrnCount} urns
                    </span>
                  </div>
                  <p className="text-stone-500 text-xs mb-2 leading-relaxed">
                    96 oz thermal dispensers filled with brewed light-roast Ethiopian coffee. Includes organic compostable cups, lids, sleeves, sugars, and organic milks. Serves 12-15.
                  </p>
                  <input
                    id="coffee-urn-slider"
                    type="range"
                    min="0"
                    max="10"
                    value={inputs.coffeeUrnCount}
                    onChange={(e) => setInputs({ ...inputs, coffeeUrnCount: Number(e.target.value) })}
                    className="w-full accent-minimal-gold cursor-pointer h-1.5 bg-stone-200 rounded-none"
                  />
                </div>

                <div className="w-full h-[1px] bg-minimal-sand/50 my-4"></div>

                {/* Total Guests and Delivery */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5 font-sans">Estimated Guests count</label>
                    <input
                      id="catering-guests-input"
                      type="number"
                      min="1"
                      value={inputs.guestCount}
                      onChange={(e) => setInputs({ ...inputs, guestCount: Math.max(1, Number(e.target.value)) })}
                      className="w-full bg-white border border-minimal-sand rounded-none px-4 py-2.5 text-xs text-stone-850 focus:outline-none focus:ring-1 focus:ring-minimal-gold focus:border-minimal-gold transition-all font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-2 font-sans">Delivery Option</label>
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        id="delivery-checkbox"
                        type="checkbox"
                        checked={inputs.deliveryNeeded}
                        onChange={(e) => setInputs({ ...inputs, deliveryNeeded: e.target.checked })}
                        className="w-4 h-4 text-minimal-dark accent-minimal-gold rounded-none border-minimal-sand focus:ring-1 focus:ring-minimal-gold cursor-pointer"
                      />
                      <span className="text-xs font-bold uppercase tracking-wider text-stone-700 font-sans">
                        Request local Courier (+${DELIVERY_FEE})
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Note info */}
            <div className="mt-6 p-4 bg-[#FCFAF7] border border-minimal-gold rounded-none flex items-start gap-2.5">
              <Sparkles className="w-5 h-5 text-minimal-gold shrink-0 mt-0.5" />
              <div className="text-xs text-minimal-dark leading-relaxed font-sans text-left">
                <span className="font-bold text-minimal-gold uppercase tracking-widest text-[10px] block mb-0.5">Organic Flour Standard:</span> All items are baked the morning of your event and delivered warm in elegant biological packaging. Free setup consultation included for parties above 50 guests.
              </div>
            </div>
          </div>

          {/* Pricing Quote & Direct Inquire Panel */}
          <div className="lg:col-span-5 bg-minimal-dark text-white p-6 sm:p-8 rounded-none flex flex-col justify-between shadow-md border border-minimal-sand/15 text-left">
            <div>
              <div className="border-b border-white/10 pb-4 mb-4">
                <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-minimal-gold font-sans">Estimate Summary</span>
                <h3 className="text-xl font-serif italic mt-1 text-white">Direct Quote Generator</h3>
              </div>

              {/* Items cost detail list */}
              <div className="space-y-3.5 mb-6 text-xs">
                <div className="flex justify-between font-sans">
                  <span className="text-stone-300">Bread Platters ({inputs.breadPlatterCount}x):</span>
                  <span className="font-semibold font-mono">${costBreakdown.breadCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-sans">
                  <span className="text-stone-300">Pastry Platters ({inputs.pastryPlatterCount}x):</span>
                  <span className="font-semibold font-mono">${costBreakdown.pastryCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-sans">
                  <span className="text-stone-300">Coffee Urns ({inputs.coffeeUrnCount}x):</span>
                  <span className="font-semibold font-mono">${costBreakdown.coffeeCost.toFixed(2)}</span>
                </div>
                {inputs.deliveryNeeded && (
                  <div className="flex justify-between font-sans text-stone-300">
                    <span>Local Courier Delivery:</span>
                    <span className="font-semibold font-mono">${DELIVERY_FEE.toFixed(2)}</span>
                  </div>
                )}
                <div className="w-full h-[1px] bg-white/10 my-2"></div>
                <div className="flex justify-between items-baseline pt-1">
                  <span className="text-base font-bold font-serif text-minimal-gold">Estimated Total:</span>
                  <span className="text-2xl font-bold font-mono text-minimal-gold">${costBreakdown.total.toFixed(2)}</span>
                </div>
                <div className="text-right text-xs text-stone-400 font-sans">
                  Approx. <span className="font-semibold text-white">${costBreakdown.perGuestCost.toFixed(2)}</span> per guest
                </div>
              </div>

              {/* Instant Inquiry Form inside Quote Panel */}
              {!inquirySubmitted ? (
                <form onSubmit={handleInquirySubmit} className="space-y-3 border-t border-white/10 pt-4">
                  <div className="text-[10px] font-bold text-minimal-gold uppercase tracking-[0.15em] mb-2 font-sans">
                    Request a Custom Date Hold
                  </div>
                  <div>
                    <input
                      id="catering-client-name"
                      type="text"
                      required
                      placeholder="Your Name / Business"
                      value={inputs.clientName}
                      onChange={(e) => setInputs({ ...inputs, clientName: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-none px-3.5 py-2.5 text-xs text-white placeholder-stone-450 focus:outline-none focus:ring-1 focus:ring-minimal-gold font-sans"
                    />
                  </div>
                  <div>
                    <input
                      id="catering-client-contact"
                      type="text"
                      required
                      placeholder="Phone or Email Contact"
                      value={inputs.clientContact}
                      onChange={(e) => setInputs({ ...inputs, clientContact: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-none px-3.5 py-2.5 text-xs text-white placeholder-stone-450 focus:outline-none focus:ring-1 focus:ring-minimal-gold font-sans"
                    />
                  </div>
                  <div>
                    <input
                      id="catering-client-date"
                      type="date"
                      required
                      value={inputs.eventDate}
                      onChange={(e) => setInputs({ ...inputs, eventDate: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-none px-3.5 py-2.5 text-xs text-white placeholder-stone-450 focus:outline-none focus:ring-1 focus:ring-minimal-gold font-sans cursor-pointer"
                    />
                  </div>
                  <button
                    id="submit-catering-proposal-btn"
                    type="submit"
                    className="w-full mt-2 py-3 bg-minimal-gold hover:bg-white hover:text-minimal-dark text-white font-bold rounded-none text-xs uppercase tracking-widest transition-all cursor-pointer"
                  >
                    Generate Proposal Quote
                  </button>
                </form>
              ) : (
                <div className="border-t border-white/10 pt-4 space-y-4">
                  <div className="bg-white/5 border border-minimal-gold p-4 rounded-none text-xs text-minimal-gold font-sans leading-relaxed">
                    <strong className="block text-white mb-1 font-bold uppercase tracking-wider">Proposal Calculated!</strong>
                    Your custom package has been held. Lock in this rate immediately by sharing the pre-filled estimate with our team.
                  </div>
                  <div className="flex gap-2">
                    <button
                      id="whatsapp-catering-share"
                      onClick={() => {
                        window.open(`https://wa.me/14155550182?text=${getWhatsAppMessage()}`, '_blank');
                      }}
                      className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-none text-xs uppercase tracking-widest flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <MessageSquareShare className="w-4 h-4" /> Whatsapp Quote
                    </button>
                    <button
                      id="reset-catering-calculator"
                      onClick={() => setInquirySubmitted(false)}
                      className="py-3 px-4 bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white font-bold rounded-none text-xs uppercase tracking-widest transition-all cursor-pointer border border-white/10"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 text-[9px] text-stone-400 font-sans leading-relaxed">
              * Official proposals and item replacements are free. A 50% deposit lock is standard upon agreement of terms for large events.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
