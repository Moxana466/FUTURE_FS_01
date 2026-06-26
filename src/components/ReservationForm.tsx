import React, { useState, useEffect } from 'react';
import { Reservation } from '../types';
import { BUSINESS_INFO } from '../data';
import { Calendar, Users, Clock, ClipboardCheck, Phone, Mail, Trash2, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ReservationForm() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '09:00',
    guests: 2,
    notes: ''
  });
  
  const [errorMsg, setErrorMsg] = useState('');
  const [successReservation, setSuccessReservation] = useState<Reservation | null>(null);

  // Load existing reservations from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('savor_reservations');
      if (saved) {
        setReservations(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Error reading reservations:", e);
    }
  }, []);

  // Save reservations helper
  const saveReservations = (newResList: Reservation[]) => {
    try {
      localStorage.setItem('savor_reservations', JSON.stringify(newResList));
      setReservations(newResList);
    } catch (e) {
      console.error("Error saving reservations:", e);
    }
  };

  // Generate valid hour options based on date
  const timeSlots = React.useMemo(() => {
    if (!formData.date) return ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00'];
    
    const day = new Date(formData.date).getUTCDay();
    // Weekends (Saturday=6, Sunday=0): 8:00 AM - 4:00 PM
    if (day === 0 || day === 6) {
      return ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];
    }
    // Weekdays: 7:00 AM - 3:00 PM
    return ['07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00'];
  }, [formData.date]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessReservation(null);

    // Form Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.date) {
      setErrorMsg("Please fill out all required fields to secure your reservation.");
      return;
    }

    const selectedDate = new Date(formData.date);
    const dayOfWeek = selectedDate.getUTCDay(); // 0 is Sunday, 1 is Monday...

    // Check if Monday (closed)
    if (dayOfWeek === 1) {
      setErrorMsg("Savor is closed on Mondays to prepare fresh wild starters. Please select another date.");
      return;
    }

    // Check if in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const bookingDate = new Date(formData.date + 'T00:00:00');
    if (bookingDate < today) {
      setErrorMsg("We cannot bake in the past! Please select a future date.");
      return;
    }

    // Create the booking object
    const newReservation: Reservation = {
      id: "res_" + Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      date: formData.date,
      time: formData.time,
      guests: Number(formData.guests),
      notes: formData.notes,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    const updated = [newReservation, ...reservations];
    saveReservations(updated);
    setSuccessReservation(newReservation);
    
    // Clear Form (retain profile info for convenience)
    setFormData(prev => ({
      ...prev,
      date: '',
      time: '09:00',
      guests: 2,
      notes: ''
    }));
  };

  const handleCancel = (id: string) => {
    const updated = reservations.filter(res => res.id !== id);
    saveReservations(updated);
  };

  return (
    <div className="py-12 bg-[#FCFAF7] border-t border-b border-minimal-sand" id="reservation-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-minimal-gold">Table Reservations</span>
          <h2 className="text-3xl sm:text-4xl font-serif italic text-minimal-dark mt-2">Reserve a Table</h2>
          <div className="w-12 h-[2px] bg-minimal-gold mx-auto mt-4 mb-4"></div>
          <p className="text-stone-600 text-sm sm:text-base font-sans">
            Secure your spot in our cozy sunlit greenhouse. Walk-ins are always welcome, but reservations are recommended for peak brunch hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Reservation Form */}
          <div className="lg:col-span-7 bg-white border border-minimal-sand p-6 sm:p-10 rounded-none shadow-sm text-left">
            <h3 className="text-lg font-serif italic text-minimal-dark mb-6 flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-minimal-gold" /> Secure Your Spot
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Row 1: Name */}
              <div>
                <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5 font-sans">Your Name *</label>
                <input
                  id="res-name-input"
                  type="text"
                  required
                  placeholder="e.g. Helena Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border border-minimal-sand rounded-none px-4 py-2.5 text-xs text-stone-850 focus:outline-none focus:ring-1 focus:ring-minimal-gold focus:border-minimal-gold transition-all font-sans"
                />
              </div>

              {/* Row 2: Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5 font-sans">Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input
                      id="res-email-input"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-minimal-sand rounded-none pl-10 pr-4 py-2.5 text-xs text-stone-850 focus:outline-none focus:ring-1 focus:ring-minimal-gold focus:border-minimal-gold transition-all font-sans"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5 font-sans">Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input
                      id="res-phone-input"
                      type="tel"
                      required
                      placeholder="(415) 555-0199"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-minimal-sand rounded-none pl-10 pr-4 py-2.5 text-xs text-stone-850 focus:outline-none focus:ring-1 focus:ring-minimal-gold focus:border-minimal-gold transition-all font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Booking parameters */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5 font-sans">Date *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input
                      id="res-date-input"
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-white border border-minimal-sand rounded-none pl-10 pr-4 py-2.5 text-xs text-stone-850 focus:outline-none focus:ring-1 focus:ring-minimal-gold focus:border-minimal-gold transition-all font-sans cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5 font-sans">Guests *</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <select
                      id="res-guests-select"
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                      className="w-full bg-white border border-minimal-sand rounded-none pl-10 pr-4 py-2.5 text-xs text-stone-850 focus:outline-none focus:ring-1 focus:ring-minimal-gold focus:border-minimal-gold transition-all font-sans appearance-none cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5 font-sans">Preferred Time *</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <select
                      id="res-time-select"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full bg-white border border-minimal-sand rounded-none pl-10 pr-4 py-2.5 text-xs text-stone-850 focus:outline-none focus:ring-1 focus:ring-minimal-gold focus:border-minimal-gold transition-all font-sans appearance-none cursor-pointer"
                    >
                      {timeSlots.map(time => {
                        const hr = Number(time.split(':')[0]);
                        const isPm = hr >= 12;
                        const hr12 = hr > 12 ? hr - 12 : hr === 0 ? 12 : hr;
                        const formatted = `${hr12}:${time.split(':')[1]} ${isPm ? 'PM' : 'AM'}`;
                        return (
                          <option key={time} value={time}>{formatted}</option>
                        );
                      })}
                    </select>
                  </div>
                </div>
              </div>

              {/* Special Notes */}
              <div>
                <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5 font-sans">Special Requests (Optional)</label>
                <textarea
                  id="res-notes-input"
                  rows={2}
                  placeholder="e.g. Need window seat, anniversary, wheel-chair accessibility..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-white border border-minimal-sand rounded-none px-4 py-3 text-xs text-stone-850 focus:outline-none focus:ring-1 focus:ring-minimal-gold focus:border-minimal-gold transition-all font-sans"
                ></textarea>
              </div>

              {/* Error Box */}
              {errorMsg && (
                <div className="bg-red-50 border border-red-200 text-red-850 p-4 rounded-none text-xs flex items-start gap-2">
                  <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-red-700" />
                  <p className="font-sans font-bold">{errorMsg}</p>
                </div>
              )}

              {/* Submit button */}
              <button
                id="submit-reservation-btn"
                type="submit"
                className="w-full py-3.5 bg-minimal-dark hover:bg-minimal-gold text-white font-bold rounded-none text-xs uppercase tracking-widest transition-all cursor-pointer"
              >
                Confirm Direct Reservation (100% Commission-Free)
              </button>

            </form>

             {/* Confirmation Banner */}
            <AnimatePresence>
              {successReservation && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="mt-6 bg-[#FCFAF7] border border-minimal-gold p-5 rounded-none text-minimal-dark font-sans"
                >
                  <div className="flex items-start gap-3">
                    <div className="bg-minimal-sand text-minimal-dark p-2 rounded-none border border-minimal-dark/10 shrink-0">
                      <ClipboardCheck className="w-5 h-5 text-minimal-gold" />
                    </div>
                    <div>
                      <h4 className="font-serif italic text-sm sm:text-base text-minimal-dark">Table Confirmed Successfully!</h4>
                      <p className="text-xs sm:text-sm text-stone-600 mt-1">
                        Congratulations, <strong>{successReservation.name}</strong>! Your table for <strong>{successReservation.guests} guests</strong> is booked for <strong>{successReservation.date}</strong> at <strong>{successReservation.time}</strong>.
                      </p>
                      <div className="mt-2.5 bg-white border border-minimal-sand p-2.5 rounded-none inline-block text-xs font-mono font-bold text-stone-800">
                        RESERVATION CODE: <span className="text-minimal-gold text-sm font-bold tracking-wider">{successReservation.id.toUpperCase()}</span>
                      </div>
                      <p className="text-[10px] text-stone-500 mt-2">
                        A direct calendar hold and reminder has been generated. No action required on your end. We look forward to hosting you!
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Current Bookings Ledger */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Hours Cards */}
            <div className="bg-minimal-dark text-white p-6 sm:p-8 rounded-none shadow-sm relative overflow-hidden border border-minimal-sand/15 text-left">
              <div className="absolute right-0 bottom-0 opacity-5 font-serif text-[120px] font-bold select-none pointer-events-none -mb-10 -mr-6">
                Hours
              </div>
              <h3 className="text-base font-serif italic mb-4 border-b border-white/10 pb-2 text-white">Cafe Hours & Policies</h3>
              <ul className="space-y-3.5 text-xs">
                <li className="flex justify-between font-sans">
                  <span className="text-minimal-gold/80 font-bold uppercase tracking-wider text-[10px]">Tuesday – Friday:</span>
                  <span className="font-bold">{BUSINESS_INFO.hours.weekdays}</span>
                </li>
                <li className="flex justify-between font-sans">
                  <span className="text-minimal-gold/80 font-bold uppercase tracking-wider text-[10px]">Saturday & Sunday:</span>
                  <span className="font-bold">{BUSINESS_INFO.hours.weekends}</span>
                </li>
                <li className="flex justify-between font-sans">
                  <span className="text-minimal-gold/80 font-bold uppercase tracking-wider text-[10px]">Monday:</span>
                  <span className="font-bold text-red-400 uppercase tracking-wider">Closed (Sourdough prep)</span>
                </li>
              </ul>
              <div className="mt-5 text-[10px] text-stone-400 font-sans leading-relaxed">
                * Note: Outdoor table requests are accommodated on a first-come, first-served basis. High chairs and stroller space can be checked via special requests.
              </div>
            </div>

            {/* My Active Reservations Card */}
            <div className="bg-white border border-minimal-sand p-6 rounded-none shadow-sm">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-4 font-sans">
                My Active Reservations ({reservations.length})
              </h3>

              {reservations.length === 0 ? (
                <div className="text-center py-8 text-stone-400 font-sans">
                  <p className="text-xs font-medium">No active bookings stored in this session.</p>
                  <p className="text-[10px] text-stone-400 mt-1">Book a table on the left to see it update dynamically!</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                  {reservations.map(res => (
                    <div
                      key={res.id}
                      id={`booking-card-${res.id}`}
                      className="border border-minimal-sand bg-[#FCFAF7] p-3.5 rounded-none flex items-center justify-between group gap-2 text-left"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-minimal-dark truncate font-serif">{res.name}</span>
                          <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 text-[8px] font-bold px-1.5 py-0.5 rounded-none uppercase tracking-wider font-sans">
                            {res.guests}p
                          </span>
                        </div>
                        <div className="text-[11px] text-stone-500 font-sans flex flex-wrap gap-x-2 mt-0.5">
                          <span>{res.date}</span>
                          <span>•</span>
                          <span className="font-semibold text-stone-700">{res.time}</span>
                        </div>
                        {res.notes && (
                          <div className="text-[10px] text-stone-400 truncate mt-1 italic max-w-[200px]">
                            "{res.notes}"
                          </div>
                        )}
                      </div>

                      <button
                        id={`cancel-res-${res.id}`}
                        onClick={() => handleCancel(res.id)}
                        className="text-stone-400 hover:text-red-750 p-2 rounded-none border border-transparent hover:border-red-100 hover:bg-red-50 transition-all shrink-0 cursor-pointer"
                        title="Cancel Reservation"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
