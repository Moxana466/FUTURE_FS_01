import React, { useState, useEffect } from 'react';
import { BUSINESS_INFO, INITIAL_REVIEWS } from './data';
import { Review } from './types';
import CafeMenu from './components/CafeMenu';
import ReservationForm from './components/ReservationForm';
import CateringEstimator from './components/CateringEstimator';
import InteractiveMap from './components/InteractiveMap';
import ProposalPitchDeck from './components/ProposalPitchDeck';
import { 
  Coffee, 
  MapPin, 
  Clock, 
  Star, 
  Instagram, 
  Facebook, 
  Compass, 
  CheckCircle, 
  Users, 
  ChevronRight, 
  Flame, 
  HeartHandshake, 
  Plus, 
  MessageSquare,
  Sparkles,
  BookOpen,
  Briefcase,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [showPitch, setShowPitch] = useState(false);
  const [activeStoryStage, setActiveStoryStage] = useState(0);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);

  // Review Form state
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    comment: '',
    tag: 'Regular Customer'
  });
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Interactive Story Stages
  const sourdoughStages = [
    {
      title: "1. Hand-Mixing Grains",
      desc: "We combine local stone-ground heritage whole wheat and white flour with natural spring water, hydrated precisely at 78% for optimal pocket cell expansion.",
      icon: "🌾",
      stat: "78% Hydration Rate"
    },
    {
      title: "2. The Cold Culture Ferment",
      desc: "Our dough slowly cultivates in cold cellars for 48 hours. This allows natural wild bacteria to digest gluten complexes, unlocking intense organic taste.",
      icon: "🧪",
      stat: "48-Hour Cold Rise"
    },
    {
      title: "3. Traditional Stone Hearth Bake",
      desc: "The boules slide directly onto thick soapstone hearth decks preheated to 460°F, injected with water steam to lock in moisture and yield a gorgeous blistered mahogany crust.",
      icon: "🔥",
      stat: "460°F Stone Deck"
    },
    {
      title: "4. Cool & Crumb Settle",
      desc: "Fresh loaves rest on wooden racks for 1 hour to allow the moist crumb structure to settle. This yields a springy, tender interior that slices perfectly.",
      icon: "🪵",
      stat: "1 Hour Rest Time"
    }
  ];

  // Load user reviews from local storage on load
  useEffect(() => {
    try {
      const savedReviews = localStorage.getItem('savor_user_reviews');
      if (savedReviews) {
        setReviews([...INITIAL_REVIEWS, ...JSON.parse(savedReviews)]);
      }
    } catch (e) {
      console.error("Error reading saved reviews", e);
    }
  }, []);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) {
      alert("Please enter your name and a brief comment to post your feedback.");
      return;
    }

    const reviewToAdd: Review = {
      id: "rev_" + Math.random().toString(36).substr(2, 9),
      name: newReview.name,
      rating: Number(newReview.rating),
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0],
      tag: newReview.tag
    };

    try {
      const savedReviewsStr = localStorage.getItem('savor_user_reviews');
      const savedArray = savedReviewsStr ? JSON.parse(savedReviewsStr) : [];
      const updatedSaved = [reviewToAdd, ...savedArray];
      localStorage.setItem('savor_user_reviews', JSON.stringify(updatedSaved));

      setReviews([reviewToAdd, ...reviews]);
      setReviewSuccess(true);
      setNewReview({
        name: '',
        rating: 5,
        comment: '',
        tag: 'Regular Customer'
      });
      setTimeout(() => setReviewSuccess(false), 4000);
    } catch (e) {
      console.error("Error saving review", e);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-minimal-bg min-h-screen text-minimal-dark selection:bg-minimal-gold selection:text-white flex flex-col justify-between">
      
      {/* Top Banner indicating dev pitch deck */}
      <div className="bg-minimal-dark text-minimal-bg text-[10px] py-3 px-4 text-center font-sans font-bold flex items-center justify-center gap-2 border-b border-minimal-sand/10 relative z-40 uppercase tracking-widest">
        <span>💼 Coded for Local Business Pitch. Click <strong>"Proposal & Monetization"</strong> to see client conversion insights.</span>
        <button 
          onClick={() => setShowPitch(true)} 
          className="underline hover:text-minimal-gold font-black ml-1.5 cursor-pointer bg-transparent border-none p-0 tracking-widest"
        >
          View Sales Proposal Deck &rarr;
        </button>
      </div>

      {/* Sticky Header Nav */}
      <header className="sticky top-0 bg-minimal-bg/95 backdrop-blur-md border-b border-minimal-sand z-30 transition-all h-20 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center justify-between">
            
            {/* Logo Brand */}
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-8 h-8 bg-minimal-gold rounded-full flex items-center justify-center text-white font-serif font-bold text-sm">
                S
              </div>
              <div>
                <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-minimal-dark block leading-none">SAVOR</span>
                <span className="text-[9px] font-sans font-bold tracking-widest text-minimal-gold uppercase block mt-0.5">Artisan Bakery</span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-minimal-dark/70 font-sans">
              <button onClick={() => scrollToSection('philosophy-section')} className="hover:text-minimal-gold transition-colors cursor-pointer">Story</button>
              <button onClick={() => scrollToSection('menu-section')} className="hover:text-minimal-gold transition-colors cursor-pointer">Menu</button>
              <button onClick={() => scrollToSection('catering-section')} className="hover:text-minimal-gold transition-colors cursor-pointer">Catering</button>
              <button onClick={() => scrollToSection('reservation-section')} className="hover:text-minimal-gold transition-colors cursor-pointer">Reservations</button>
              <button onClick={() => scrollToSection('contact-section')} className="hover:text-minimal-gold transition-colors cursor-pointer">Location</button>
            </nav>

            {/* CTAs */}
            <div className="flex items-center gap-2.5">
              <button
                id="proposal-toggle-header-btn"
                onClick={() => setShowPitch(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 bg-minimal-dark hover:bg-minimal-gold text-white text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer rounded-none"
              >
                <Briefcase className="w-3.5 h-3.5 text-minimal-gold" /> Proposal & ROI
              </button>
              <button
                id="book-header-btn"
                onClick={() => scrollToSection('reservation-section')}
                className="px-5 py-2.5 border border-minimal-dark text-[10px] font-bold uppercase tracking-widest hover:bg-minimal-dark hover:text-white transition-all text-minimal-dark rounded-none cursor-pointer"
              >
                Book Table
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Main Content Areas */}
      <main className="flex-grow">
        
        {/* Section 1: Hero Banner */}
        <section className="relative overflow-hidden bg-minimal-bg border-b border-minimal-sand py-16 sm:py-24 lg:py-32">
          {/* Subtle background abstract decorations */}
          <div className="absolute top-1/4 right-1/10 w-96 h-96 bg-minimal-gold/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-1/12 left-1/12 w-80 h-80 bg-minimal-sand/5 rounded-full blur-2xl pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-center">
              
              {/* Text Side */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-minimal-gold mb-6 inline-block border-b border-minimal-gold pb-1.5 font-sans">
                  Concept 2026 / 100% Organic Sourdough
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light italic leading-[1.1] mb-6 text-minimal-dark">
                  Handcrafted daily. <br />
                  <span className="text-minimal-gold font-normal italic">Slow fermented.</span> <br />
                  Always organic.
                </h1>

                <p className="text-stone-600 text-sm sm:text-base max-w-xl font-sans leading-relaxed">
                  We bake rustic, thick-crusted country bread and hand-laminated french butter pastries over stone hearth stone decks using a decades-old wild yeast starter. 
                </p>

                {/* CTAs */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
                  <button
                    id="hero-reserve-btn"
                    onClick={() => scrollToSection('reservation-section')}
                    className="px-8 py-4 bg-minimal-dark hover:bg-minimal-gold text-white font-bold uppercase tracking-widest text-xs text-center transition-all cursor-pointer rounded-none"
                  >
                    Reserve Table (Direct)
                  </button>
                  <button
                    id="hero-menu-btn"
                    onClick={() => scrollToSection('menu-section')}
                    className="px-8 py-4 border border-minimal-sand text-minimal-dark hover:bg-minimal-sand/30 font-bold uppercase tracking-widest text-xs text-center transition-all cursor-pointer rounded-none"
                  >
                    Browse Our Menu
                  </button>
                </div>

                {/* Core trust tags */}
                <div className="pt-6 grid grid-cols-3 gap-4 border-t border-minimal-sand max-w-md">
                  <div className="flex items-center gap-1.5 text-stone-600 text-[11px] font-bold uppercase tracking-wider font-sans">
                    <CheckCircle className="w-4 h-4 text-minimal-gold shrink-0" /> No Additives
                  </div>
                  <div className="flex items-center gap-1.5 text-stone-600 text-[11px] font-bold uppercase tracking-wider font-sans">
                    <CheckCircle className="w-4 h-4 text-minimal-gold shrink-0" /> Wild Yeast
                  </div>
                  <div className="flex items-center gap-1.5 text-stone-600 text-[11px] font-bold uppercase tracking-wider font-sans">
                    <CheckCircle className="w-4 h-4 text-minimal-gold shrink-0" /> Direct-Trade
                  </div>
                </div>

              </div>

              {/* Graphic Side */}
              <div className="lg:col-span-5 relative animate-fade-in">
                {/* Visual Frame */}
                <div className="relative rounded-none overflow-hidden aspect-[4/3] sm:aspect-[4/3] shadow-md border border-minimal-sand bg-minimal-sand">
                  <img
                    src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800"
                    alt="Savor artisan sourdough fresh out of oven"
                    className="w-full h-full object-cover filter grayscale-[10%]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-minimal-dark/5"></div>
                  
                  {/* Floating Testimonial Inside Hero Image */}
                  <div className="absolute bottom-4 left-4 right-4 bg-minimal-bg p-5 rounded-none border border-minimal-dark flex flex-col justify-between shadow-md">
                    <div className="flex items-center gap-1 text-minimal-gold">
                      {[1,2,3,4,5].map(x => <Star key={x} className="w-3.5 h-3.5 fill-current" />)}
                    </div>
                    <p className="text-xs text-minimal-dark font-sans italic mt-2 leading-relaxed">
                      "The sourdough has a deep caramelized mahogany crust that crunches like a dream."
                    </p>
                    <span className="text-[9px] font-bold text-minimal-gold font-sans block mt-2 uppercase tracking-widest">— HELENA J., LOCAL REGULAR</span>
                  </div>
                </div>

                {/* Overlap background badge */}
                <div className="absolute -top-4 -left-4 bg-minimal-gold text-white p-4 rounded-none border border-minimal-gold/20 text-center max-w-[110px] hidden sm:block">
                  <span className="block text-xl font-bold font-serif leading-none">48h</span>
                  <span className="block text-[9px] font-sans font-bold uppercase tracking-widest mt-1 leading-tight">Slow Ferment Rise</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 2: Story / Philosophy & Interactive Stages */}
        <section className="py-20 bg-white" id="philosophy-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
              
              {/* Graphic Left */}
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="relative rounded-none overflow-hidden aspect-[4/5] shadow-sm border border-minimal-sand bg-minimal-sand">
                  <img
                    src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=800"
                    alt="Baking artisan loaves"
                    className="w-full h-full object-cover filter grayscale-[10%]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-minimal-dark/5"></div>
                </div>
              </div>

              {/* Text Right */}
              <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-minimal-gold block">Our Core Philosophy</span>
                <h2 className="text-3xl sm:text-4xl font-serif italic text-minimal-dark leading-tight">
                  {BUSINESS_INFO.storyTitle}
                </h2>
                <div className="w-12 h-[2px] bg-minimal-gold"></div>
                
                <h3 className="text-minimal-dark/90 text-base sm:text-lg font-bold uppercase tracking-wider font-sans leading-relaxed">
                  {BUSINESS_INFO.storySubtitle}
                </h3>

                <p className="text-stone-600 text-sm sm:text-base font-sans leading-relaxed">
                  {BUSINESS_INFO.storyBody1}
                </p>

                <p className="text-stone-600 text-sm sm:text-base font-sans leading-relaxed">
                  {BUSINESS_INFO.storyBody2}
                </p>

                <div className="pt-4 flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <HeartHandshake className="w-5 h-5 text-minimal-gold" />
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-minimal-dark/80 font-sans">Regenerative Sourcing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Compass className="w-5 h-5 text-minimal-gold" />
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-minimal-dark/80 font-sans">Heritage Grains</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Interactive Sourdough Craft Steps timeline */}
            <div className="bg-[#FCFAF7] border border-minimal-sand p-6 sm:p-10 rounded-none shadow-sm">
              <div className="text-center max-w-xl mx-auto mb-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-minimal-gold block mb-1 font-sans">Explore Our Process</span>
                <h3 className="text-2xl font-serif italic text-minimal-dark">How Savor Sourdough is Made</h3>
                <p className="text-stone-500 text-xs font-sans mt-1">
                  We never bypass natural fermentation. Tap the steps below to see the patient journey of our dough.
                </p>
              </div>

              {/* Step tabs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {sourdoughStages.map((stage, idx) => (
                  <button
                    key={idx}
                    id={`stage-tab-${idx}`}
                    onClick={() => setActiveStoryStage(idx)}
                    className={`p-4 rounded-none text-left border transition-all cursor-pointer ${
                      activeStoryStage === idx
                        ? 'bg-minimal-dark border-minimal-dark text-white shadow-sm'
                        : 'bg-white border-minimal-sand hover:bg-minimal-sand/20 text-minimal-dark/80'
                    }`}
                  >
                    <div className="text-xl mb-2">{stage.icon}</div>
                    <div className="text-xs font-bold uppercase tracking-wider truncate font-sans">{stage.title}</div>
                    <div className={`text-[9px] mt-1.5 font-mono uppercase tracking-widest ${activeStoryStage === idx ? 'text-minimal-gold' : 'text-stone-400'}`}>
                      {stage.stat}
                    </div>
                  </button>
                ))}
              </div>

              {/* Step details block */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStoryStage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white border border-minimal-sand p-6 sm:p-8 rounded-none flex flex-col sm:flex-row gap-6 items-center justify-between shadow-sm"
                >
                  <div className="space-y-3.5 max-w-xl text-left">
                    <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-minimal-gold font-sans border-b border-minimal-gold/20 pb-0.5 inline-block">Active Craft Showcase</span>
                    <h4 className="text-xl font-serif italic text-minimal-dark">{sourdoughStages[activeStoryStage].title}</h4>
                    <p className="text-stone-600 text-sm leading-relaxed font-sans">
                      {sourdoughStages[activeStoryStage].desc}
                    </p>
                  </div>
                  <div className="shrink-0 bg-minimal-bg border border-minimal-sand px-6 py-4 rounded-none text-center min-w-[170px]">
                    <span className="block text-[9px] text-stone-400 font-bold uppercase tracking-widest font-sans mb-1.5">Standard</span>
                    <span className="text-xs font-bold text-minimal-gold font-mono uppercase tracking-widest block">{sourdoughStages[activeStoryStage].stat}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

            </div>

          </div>
        </section>

        {/* Section 3: Interactive Catalog Menu */}
        <section className="bg-stone-50 border-y border-stone-200/50">
          <CafeMenu />
        </section>

        {/* Section 4: Interactive Catering Estimator */}
        <section className="bg-white">
          <CateringEstimator />
        </section>

        {/* Section 5: Reservations */}
        <section className="bg-stone-50 border-t border-stone-200/50">
          <ReservationForm />
        </section>

        {/* Section 6: Testimonials & Review submission Form */}
        <section className="py-20 bg-minimal-bg border-t border-minimal-sand" id="testimonials-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-minimal-gold block">Local Opinions</span>
              <h2 className="text-3xl sm:text-4xl font-serif italic text-minimal-dark mt-2">What Our Customers Say</h2>
              <div className="w-12 h-[2px] bg-minimal-gold mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              
              {/* Testimonials List */}
              <div className="lg:col-span-7 space-y-5">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    id={`review-item-${rev.id}`}
                    className="border border-minimal-sand p-6 rounded-none bg-white flex items-start gap-4 shadow-sm text-left"
                  >
                    <div className="bg-minimal-sand text-minimal-dark p-3 rounded-none text-base shrink-0 w-11 h-11 flex items-center justify-center font-bold font-serif">
                      {rev.name[0]}
                    </div>
                    <div className="space-y-1.5 text-left min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-bold text-sm sm:text-base text-minimal-dark truncate font-serif">{rev.name}</h4>
                        <span className="bg-minimal-sand/50 text-minimal-dark text-[9px] font-bold px-2 py-0.5 rounded-none font-sans uppercase tracking-wider">
                          {rev.tag}
                        </span>
                      </div>
                      
                      {/* Stars */}
                      <div className="flex items-center text-minimal-gold gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'text-stone-200'}`} />
                        ))}
                      </div>

                      <p className="text-stone-600 text-xs sm:text-sm font-sans leading-relaxed">
                        {rev.comment}
                      </p>

                      <span className="text-[10px] text-stone-400 block font-mono font-medium">Published on {rev.date}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dynamic Review Submitter Form */}
              <div className="lg:col-span-5 bg-white border border-minimal-sand p-6 sm:p-8 rounded-none shadow-sm text-left">
                <h3 className="text-lg font-serif italic text-minimal-dark mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-minimal-gold" /> Share Your Experience
                </h3>
                <p className="text-stone-500 text-xs font-sans mb-5 leading-relaxed">
                  Have you recently grabbed some fresh sourdough or enjoyed a morning latte? Help other neighbors discover Savor by posting your feedback.
                </p>

                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  
                  {/* Name */}
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5 font-sans">Your Name *</label>
                    <input
                      id="rev-form-name"
                      type="text"
                      required
                      placeholder="e.g. Samuel Ortiz"
                      value={newReview.name}
                      onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                      className="w-full bg-white border border-minimal-sand rounded-none px-3.5 py-2.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-minimal-gold font-sans"
                    />
                  </div>

                  {/* Rating Selector */}
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5 font-sans">Your Rating *</label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((stars) => (
                        <button
                          key={stars}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating: stars })}
                          className="text-minimal-gold hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star className={`w-6 h-6 ${stars <= newReview.rating ? 'fill-current' : 'text-stone-300'}`} />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-stone-600 font-sans ml-2">{newReview.rating} out of 5</span>
                    </div>
                  </div>

                  {/* Role Tag Selector */}
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5 font-sans">How do you know Savor? *</label>
                    <select
                      id="rev-form-tag"
                      value={newReview.tag}
                      onChange={(e) => setNewReview({ ...newReview, tag: e.target.value })}
                      className="w-full bg-white border border-minimal-sand rounded-none px-3.5 py-2.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-minimal-gold font-sans cursor-pointer"
                    >
                      <option value="Regular Customer">Regular Customer (Neighborhood local)</option>
                      <option value="First-Time Visitor">First-Time Visitor</option>
                      <option value="Coffee Connoisseur">Specialty Coffee Enthusiast</option>
                      <option value="Local Guide">Google Local Guide</option>
                    </select>
                  </div>

                  {/* Comment box */}
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1.5 font-sans">Review Comment *</label>
                    <textarea
                      id="rev-form-comment"
                      rows={3}
                      required
                      placeholder="Share your thoughts about Savor's bread, coffee, or cozy sunlit space..."
                      value={newReview.comment}
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                      className="w-full bg-white border border-minimal-sand rounded-none px-3.5 py-2.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-minimal-gold font-sans leading-relaxed"
                    ></textarea>
                  </div>

                  {/* Submit Review */}
                  <button
                    id="submit-review-btn"
                    type="submit"
                    className="w-full py-3 bg-minimal-dark hover:bg-minimal-gold text-white font-bold rounded-none text-xs uppercase tracking-widest transition-all cursor-pointer"
                  >
                    Publish Verified Local Review
                  </button>

                  {/* Success box */}
                  <AnimatePresence>
                    {reviewSuccess && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 text-[11px] rounded-none font-sans"
                      >
                        🌟 Review published successfully! It has been added to our live customer board below and cached in your session. Thank you for supporting small local bakeries!
                      </motion.div>
                    )}
                  </AnimatePresence>

                </form>
              </div>

            </div>

          </div>
        </section>

        {/* Section 7: Contact Info & Maps */}
        <section className="bg-minimal-bg">
          <InteractiveMap />
        </section>

      </main>

      {/* Footer Branding Area */}
      <footer className="bg-minimal-dark text-stone-400 border-t border-minimal-sand/10 py-16 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 text-left">
            
            {/* Branding Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-minimal-gold rounded-full flex items-center justify-center text-white font-serif font-bold text-xs">
                  S
                </div>
                <span className="font-serif font-bold text-white tracking-widest text-sm uppercase">SAVOR BAKERY & CAFE</span>
              </div>
              <p className="text-xs text-stone-400 leading-relaxed font-sans">
                Slow-fermented country sourdough breads, flaky French pastries, and responsibly sourced direct-trade heirloom coffee roasted in micro-batches.
              </p>
              <div className="flex items-center gap-3">
                <a href={BUSINESS_INFO.socials.instagram} target="_blank" rel="noreferrer" className="text-stone-400 hover:text-white transition-colors" title="Instagram"><Instagram className="w-4 h-4" /></a>
                <a href={BUSINESS_INFO.socials.facebook} target="_blank" rel="noreferrer" className="text-stone-400 hover:text-white transition-colors" title="Facebook"><Facebook className="w-4 h-4" /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 font-sans">Quick Navigation</h4>
              <ul className="space-y-2.5 text-xs font-sans">
                <li><button onClick={() => scrollToSection('philosophy-section')} className="hover:text-white transition-colors cursor-pointer text-left">Our Sourdough Philosophy</button></li>
                <li><button onClick={() => scrollToSection('menu-section')} className="hover:text-white transition-colors cursor-pointer text-left">Artisanal Daily Menu</button></li>
                <li><button onClick={() => scrollToSection('catering-section')} className="hover:text-white transition-colors cursor-pointer text-left">Event Catering Costs</button></li>
                <li><button onClick={() => scrollToSection('reservation-section')} className="hover:text-white transition-colors cursor-pointer text-left">Table Bookings</button></li>
              </ul>
            </div>

            {/* Sourcing policies */}
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 font-sans">Agricultural Integrity</h4>
              <p className="text-stone-400 text-xs leading-relaxed font-sans mb-3">
                All grain is milled locally. Starters are cultivated with purely wild airborne yeasts. No additives, instant baker's powders, or commercial yeast ever touches our mixes.
              </p>
              <span className="text-[10px] text-minimal-gold bg-minimal-gold/10 border border-minimal-gold/20 px-2.5 py-1 rounded-none font-sans font-bold uppercase tracking-widest">
                🌾 Regenerative Partners
              </span>
            </div>

            {/* Contact quick look */}
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 font-sans">Quick Contact</h4>
              <ul className="space-y-2.5 text-xs font-sans">
                <li>📞 Phone: <span className="text-stone-300 font-semibold">{BUSINESS_INFO.phone}</span></li>
                <li>✉️ Email: <span className="text-stone-300 font-semibold">{BUSINESS_INFO.email}</span></li>
                <li>📍 Location: <span className="text-stone-300 font-semibold">Walnut St, San Francisco</span></li>
                <li className="pt-2 text-stone-500 text-[10px]">Coded by Google AI Studio Intern Program</li>
              </ul>
            </div>

          </div>

          <div className="border-t border-stone-900 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-500">
            <p className="font-sans">&copy; {new Date().getFullYear()} Savor Artisan Bakery & Cafe. Handcrafted for local growth.</p>
            <div className="flex items-center gap-4 mt-4 sm:mt-0">
              <button 
                onClick={() => setShowPitch(true)} 
                className="text-minimal-gold hover:text-white font-bold tracking-widest uppercase text-[10px] flex items-center gap-1.5 cursor-pointer bg-transparent border-none p-0"
              >
                💼 Open Developer Proposal & Monetization Deck <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Pitch Deck Slide-In Modal */}
      <AnimatePresence>
        {showPitch && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPitch(false)}
              className="absolute inset-0 bg-minimal-dark/80 backdrop-blur-md"
            ></motion.div>

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-5xl bg-minimal-dark rounded-none overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col border border-minimal-sand/30"
            >
              <div className="overflow-y-auto">
                <ProposalPitchDeck onClose={() => setShowPitch(false)} />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
