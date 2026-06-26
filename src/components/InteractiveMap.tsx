import React, { useState, useEffect } from 'react';
import { BUSINESS_INFO } from '../data';
import { MapPin, Navigation, Clock, MessageSquare, PhoneCall, Copy, Check } from 'lucide-react';

export default function InteractiveMap() {
  const [copied, setCopied] = useState(false);
  const [statusText, setStatusText] = useState({ open: true, message: "" });

  const copyAddress = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Determine if open/closed dynamically based on standard local time
  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      // Adjust to Pacific Time context or standard local time
      const day = now.getUTCDay(); // 0 Sunday, 1 Monday, 2 Tuesday...
      const hour = now.getUTCHours() - 7; // Convert UTC to PDT (approx)
      const hourAdjusted = hour < 0 ? hour + 24 : hour;

      // Closed on Mondays
      if (day === 1) {
        setStatusText({
          open: false,
          message: "🔴 Closed today (Mondays) for dough cultivation. We open Tuesday at 7:00 AM!"
        });
        return;
      }

      // Weekend Hours: 8:00 AM to 4:00 PM
      if (day === 0 || day === 6) {
        if (hourAdjusted >= 8 && hourAdjusted < 16) {
          setStatusText({
            open: true,
            message: `🟢 Open Now! Weekend Brunch is serving until 4:00 PM. Hot cinnamon scrolls on the shelf.`
          });
        } else {
          setStatusText({
            open: false,
            message: `🔴 Closed. Weekend Hours: 8:00 AM - 4:00 PM. We open tomorrow at 8:00 AM!`
          });
        }
        return;
      }

      // Weekdays: 7:00 AM to 3:00 PM
      if (hourAdjusted >= 7 && hourAdjusted < 15) {
        setStatusText({
          open: true,
          message: `🟢 Open Now! Weekday Sourdough is hot on the racks until 3:00 PM.`
        });
      } else {
        setStatusText({
          open: false,
          message: `🔴 Closed. Weekday Hours: 7:00 AM - 3:00 PM. Come grab fresh espresso tomorrow!`
        });
      }
    };

    checkOpenStatus();
    // Refresh every minute
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-12 bg-[#faf9f5]" id="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-amber-800 font-medium tracking-widest text-xs uppercase font-serif">Visit Savor</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-950 font-serif mt-2">Location & Hours</h2>
          <div className="w-12 h-[2px] bg-amber-800 mx-auto mt-4 mb-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Location details card */}
          <div className="lg:col-span-5 bg-white border border-stone-200/60 p-6 sm:p-8 rounded-3xl flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center gap-2 text-stone-500 mb-2">
                <MapPin className="w-4 h-4 text-amber-800" />
                <span className="text-xs font-semibold uppercase tracking-wider font-sans">Our Address</span>
              </div>
              <h3 className="text-xl font-bold text-stone-950 font-serif mb-3">Walnut Street Bakery</h3>
              <p className="text-stone-600 text-sm font-sans mb-4 leading-relaxed">
                {BUSINESS_INFO.address}
              </p>

              {/* Action row */}
              <div className="flex flex-wrap gap-2.5 mb-6">
                <button
                  id="copy-address-btn"
                  onClick={copyAddress}
                  className="flex items-center gap-1.5 px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold rounded-xl transition-all cursor-pointer border border-stone-200/50"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied to Clipboard!' : 'Copy Address'}
                </button>
                <a
                  id="google-maps-link"
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold rounded-xl transition-all border border-amber-200/50"
                >
                  <Navigation className="w-3.5 h-3.5" /> Google Maps Link
                </a>
              </div>

              <div className="border-t border-stone-100 pt-5 mt-5">
                <div className="flex items-center gap-2 text-stone-500 mb-3">
                  <Clock className="w-4 h-4 text-amber-800" />
                  <span className="text-xs font-semibold uppercase tracking-wider font-sans">Live Status Check</span>
                </div>
                {/* Live Status Checker Block */}
                <div className={`p-4 rounded-2xl border font-sans text-xs sm:text-sm leading-relaxed font-semibold ${
                  statusText.open 
                    ? 'bg-emerald-50 border-emerald-100 text-emerald-950' 
                    : 'bg-stone-100 border-stone-200/70 text-stone-800'
                }`}>
                  {statusText.message}
                </div>
              </div>

              {/* Quick Slices */}
              <div className="mt-6 space-y-2 text-xs font-sans text-stone-500">
                <p>📍 Inside the historic red-brick building, opposite Walnut Park.</p>
                <p>🚴 Stroller & bicycle friendly front racks available.</p>
                <p>🐶 Dog-friendly outdoor wooden benches and fresh water bowls.</p>
              </div>
            </div>

            {/* Direct Instant Contact CTAs */}
            <div className="mt-8 pt-5 border-t border-stone-100 grid grid-cols-2 gap-3">
              <a
                id="call-us-btn"
                href={`tel:${BUSINESS_INFO.phoneFormatted}`}
                className="py-3 px-4 bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-800 font-bold text-center rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all"
              >
                <PhoneCall className="w-4 h-4" /> Call Savor
              </a>
              <a
                id="whatsapp-direct-btn"
                href={`https://wa.me/${BUSINESS_INFO.whatsappFormatted}?text=Hi%20Savor%20Artisan%20Bakery,%20I'd%20like%20to%20ask%20about...`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-center rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all"
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp
              </a>
            </div>

          </div>

          {/* Map display */}
          <div className="lg:col-span-7 bg-white border border-stone-200/60 p-4 sm:p-5 rounded-3xl shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[400px]">
            {/* Custom Interactive Vector Map */}
            <div className="absolute inset-0 bg-stone-50 z-0">
              {/* Elegant Grid Canvas showing a mock neighborhood map */}
              <svg className="w-full h-full opacity-80" xmlns="http://www.w3.org/2000/svg">
                {/* Background Roads Grid */}
                <line x1="0" y1="80" x2="1000" y2="80" stroke="#eae8e2" strokeWidth="24" />
                <line x1="0" y1="260" x2="1000" y2="260" stroke="#eae8e2" strokeWidth="40" />
                <line x1="0" y1="420" x2="1000" y2="420" stroke="#eae8e2" strokeWidth="20" />
                
                <line x1="120" y1="0" x2="120" y2="600" stroke="#eae8e2" strokeWidth="32" />
                <line x1="450" y1="0" x2="450" y2="600" stroke="#eae8e2" strokeWidth="50" />
                <line x1="780" y1="0" x2="780" y2="600" stroke="#eae8e2" strokeWidth="24" />

                {/* Park */}
                <rect x="150" y="20" width="270" height="180" rx="16" fill="#ecf3e6" stroke="#d5e4cb" strokeWidth="2" />
                <text x="285" y="110" fill="#6d8a5c" fontFamily="ui-sans-serif, system-ui" fontSize="12" fontWeight="700" textAnchor="middle">
                  Walnut Park
                </text>

                {/* Surrounding blocks */}
                <rect x="20" y="110" width="70" height="120" rx="8" fill="#f5f3ed" />
                <rect x="520" y="20" width="220" height="90" rx="8" fill="#f5f3ed" />
                <rect x="520" y="130" width="220" height="90" rx="8" fill="#f5f3ed" />
                <rect x="150" y="310" width="270" height="180" rx="12" fill="#f5f3ed" />

                {/* Savor Bakery Landmark Card */}
                <rect x="490" y="250" width="250" height="120" rx="16" fill="#ffffff" stroke="#d4c5b9" strokeWidth="2.5" />
                
                {/* Road Labels */}
                <text x="450" y="10" transform="rotate(90 450 10)" fill="#a39f93" fontFamily="ui-sans-serif" fontSize="10" fontWeight="600" letterSpacing="1">
                  WALNUT STREET
                </text>
                <text x="5" y="265" fill="#a39f93" fontFamily="ui-sans-serif" fontSize="10" fontWeight="600" letterSpacing="1">
                  SACRAMENTO AVENUE
                </text>

                {/* Nearby Subway indicator */}
                <circle cx="120" cy="460" r="14" fill="#1e3a8a" />
                <text x="120" y="464" fill="#ffffff" fontFamily="ui-sans-serif" fontSize="10" fontWeight="bold" textAnchor="middle">M</text>
                <text x="145" y="463" fill="#78716c" fontFamily="ui-sans-serif" fontSize="9" fontWeight="600">Presidio Station (5 min walk)</text>

                {/* Savor Map Pin */}
                <g transform="translate(615, 290)">
                  <circle cx="0" cy="0" r="16" fill="#78350f" className="animate-ping opacity-20" />
                  <circle cx="0" cy="0" r="10" fill="#78350f" />
                  <path d="M-8,-8 L8,8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                  <path d="M-8,8 L8,-8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="0" cy="-22" r="6" fill="#78350f" />
                  <path d="M0,0 L0,-20" stroke="#78350f" strokeWidth="2" />
                </g>

                {/* Floating Map Label */}
                <text x="615" y="350" fill="#78350f" fontFamily="Georgia, serif" fontSize="12" fontWeight="bold" textAnchor="middle">
                  Savor Artisan Bakery
                </text>
              </svg>
            </div>

            {/* Float Info Card */}
            <div className="relative z-10 self-end m-2 bg-stone-900/90 backdrop-blur-md p-4 rounded-2xl max-w-xs border border-white/10 text-xs">
              <span className="text-amber-400 font-bold block mb-1">🚗 Directions Finder</span>
              <p className="text-stone-300 leading-relaxed font-sans mb-3">
                Located right off Walnut Street next to Walnut Park. Ample free street parking is available along Sacramento Ave.
              </p>
              <a
                id="get-directions-map-overlay"
                href="https://maps.google.com/?daddr=104+Walnut+St+San+Francisco+CA+94118"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-white hover:text-amber-400 transition-all font-sans"
              >
                Open Nav Directions <Navigation className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
