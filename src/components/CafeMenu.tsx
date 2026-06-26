import React, { useState, useMemo } from 'react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data';
import { Search, SlidersHorizontal, Info, Eye, X, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CafeMenu() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Offerings' },
    { id: 'bread', label: 'Organic Bread' },
    { id: 'pastry', label: 'Laminated Pastries' },
    { id: 'coffee', label: 'Specialty Coffee' },
    { id: 'brunch', label: 'All-Day Brunch' }
  ];

  const allAvailableTags = useMemo(() => {
    const tagsSet = new Set<string>();
    MENU_ITEMS.forEach(item => item.tags.forEach(t => tagsSet.add(t)));
    return Array.from(tagsSet);
  }, []);

  const handleTagToggle = (tag: string) => {
    if (activeTags.includes(tag)) {
      setActiveTags(activeTags.filter(t => t !== tag));
    } else {
      setActiveTags([...activeTags, tag]);
    }
  };

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesTags = activeTags.every(tag => item.tags.includes(tag));
      return matchesSearch && matchesCategory && matchesTags;
    });
  }, [searchTerm, activeCategory, activeTags]);

  return (
    <div className="py-12" id="menu-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-minimal-gold">Savor the Craft</span>
          <h2 className="text-3xl sm:text-4xl font-serif italic text-minimal-dark mt-2">Our Artisanal Offerings</h2>
          <div className="w-12 h-[2px] bg-minimal-gold mx-auto mt-4 mb-4"></div>
          <p className="text-stone-600 text-sm sm:text-base font-sans">
            Freshly baked in micro-batches with slow sourdough fermentation and hand-brewed single-origin heritage beans.
          </p>
        </div>

        {/* Controls Grid */}
        <div className="bg-white border border-minimal-sand p-6 rounded-none mb-10 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Category Buttons */}
            <div className="flex flex-wrap gap-2 items-center">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  id={`cat-btn-${cat.id}`}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2.5 text-xs font-bold uppercase tracking-widest rounded-none transition-all font-sans cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-minimal-dark text-white shadow-sm'
                      : 'bg-white text-minimal-dark hover:bg-minimal-sand/20 border border-minimal-sand'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                id="menu-search-input"
                type="text"
                placeholder="Search sourdough, pastries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-minimal-sand rounded-none pl-9 pr-4 py-2.5 text-xs text-stone-800 placeholder-stone-450 focus:outline-none focus:ring-1 focus:ring-minimal-gold focus:border-minimal-gold transition-all font-sans"
              />
            </div>

          </div>

          {/* Tag Filters */}
          <div className="mt-4 pt-4 border-t border-minimal-sand flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5 font-sans mr-2">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Dietary & Features:
            </span>
            {allAvailableTags.map(tag => {
              const isSelected = activeTags.includes(tag);
              return (
                <button
                  key={tag}
                  id={`tag-filter-${tag.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => handleTagToggle(tag)}
                  className={`px-3 py-1 rounded-none text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-minimal-gold/15 text-minimal-dark border-minimal-gold'
                      : 'bg-minimal-bg text-minimal-dark/70 border-minimal-sand hover:bg-minimal-sand/30'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
            {activeTags.length > 0 && (
              <button
                id="clear-tags-btn"
                onClick={() => setActiveTags([])}
                className="text-xs font-bold text-red-700 uppercase tracking-wider hover:text-red-800 underline underline-offset-2 ml-auto cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Menu Grid */}
        <AnimatePresence mode="popLayout">
          {filteredItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center py-16 bg-white rounded-none border border-dashed border-minimal-sand"
            >
              <Info className="w-8 h-8 text-stone-400 mx-auto mb-3" />
              <p className="text-stone-600 font-medium">No delicacies match your filters.</p>
              <button
                id="reset-search-btn"
                onClick={() => {
                  setSearchTerm('');
                  setActiveCategory('all');
                  setActiveTags([]);
                }}
                className="mt-3 px-5 py-2.5 bg-minimal-dark text-white rounded-none text-xs font-bold uppercase tracking-widest hover:bg-minimal-gold transition-all cursor-pointer"
              >
                Clear All Search Filters
              </button>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredItems.map(item => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  id={`menu-card-${item.id}`}
                  className="bg-white border border-minimal-sand rounded-none overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col justify-between text-left"
                >
                  <div>
                    {/* Image Box */}
                    <div className="relative h-56 overflow-hidden bg-minimal-sand">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover filter grayscale-[10%] transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-minimal-dark/40 via-transparent to-transparent opacity-60"></div>
                      
                      {/* Price Badge */}
                      <div className="absolute top-4 right-4 bg-white px-3 py-1.5 rounded-none border border-minimal-dark shadow-sm text-minimal-dark font-bold font-mono text-xs uppercase tracking-wider">
                        ${item.price.toFixed(2)}
                      </div>

                      {/* Tag list */}
                      <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5 max-w-[80%]">
                        {item.tags.map(t => (
                          <span key={t} className="bg-minimal-dark/95 text-white px-2 py-0.5 rounded-none text-[9px] font-bold tracking-widest uppercase font-sans">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Content Box */}
                    <div className="p-5">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <div className="flex items-center text-minimal-gold">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span className="text-xs font-semibold ml-1 text-stone-850">{item.rating.toFixed(1)}</span>
                        </div>
                        <span className="text-stone-300 text-xs">•</span>
                        <span className="text-stone-500 text-xs font-sans">{item.reviewsCount} reviews</span>
                      </div>

                      <h3 className="text-lg font-serif italic text-minimal-dark leading-snug group-hover:text-minimal-gold transition-colors">
                        {item.name}
                      </h3>
                      
                      <p className="text-stone-600 text-xs sm:text-sm mt-2 line-clamp-2 leading-relaxed font-sans">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Footer CTA */}
                  <div className="p-5 pt-0">
                    <button
                      id={`view-details-${item.id}`}
                      onClick={() => setSelectedItem(item)}
                      className="w-full py-3 bg-white hover:bg-minimal-dark hover:text-white text-minimal-dark font-bold uppercase tracking-widest border border-minimal-dark rounded-none transition-all duration-350 text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Eye className="w-4 h-4" /> View Recipe Details
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-minimal-dark/80 backdrop-blur-sm"
            ></motion.div>

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-none overflow-hidden shadow-2xl border border-minimal-dark max-h-[90vh] flex flex-col z-10 text-left"
            >
              {/* Close Button */}
              <button
                id="close-modal-btn"
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 bg-white hover:bg-minimal-dark text-minimal-dark p-2 rounded-none border border-minimal-dark hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto">
                {/* Hero Image */}
                <div className="relative h-64 sm:h-72 bg-minimal-sand">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className="w-full h-full object-cover filter grayscale-[10%]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-minimal-dark/70 via-transparent to-transparent"></div>
                  <div className="absolute bottom-5 left-6 text-white pr-10">
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {selectedItem.tags.map(t => (
                        <span key={t} className="bg-minimal-gold text-white px-2.5 py-0.5 rounded-none text-[9px] font-bold tracking-widest uppercase font-sans">
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif italic leading-tight">{selectedItem.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-minimal-sand text-center">
                    <div>
                      <span className="block text-[9px] uppercase tracking-widest text-stone-400 font-bold font-sans">Price</span>
                      <span className="text-sm sm:text-base font-bold text-minimal-dark font-mono">${selectedItem.price.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-widest text-stone-400 font-bold font-sans">Energy</span>
                      <span className="text-sm sm:text-base font-bold text-minimal-dark font-mono">{selectedItem.calories} kcal</span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-widest text-stone-400 font-bold font-sans">Rating</span>
                      <span className="text-sm sm:text-base font-bold text-minimal-gold flex items-center justify-center gap-1 font-sans">
                        <Star className="w-4 h-4 fill-current" /> {selectedItem.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-2 font-sans">About This Recipe</h4>
                    <p className="text-stone-700 text-xs sm:text-sm font-sans leading-relaxed">
                      {selectedItem.description}
                    </p>
                  </div>

                  {/* Ingredients */}
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-3 font-sans">Craft Ingredients</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.ingredients.map((ing, idx) => (
                        <span key={idx} className="bg-[#FCFAF7] border border-minimal-sand px-3 py-1.5 rounded-none text-stone-700 text-xs font-medium font-sans">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Why Sourced info */}
                  <div className="bg-[#FCFAF7] border border-minimal-gold p-5 rounded-none flex items-start gap-3">
                    <Info className="w-5 h-5 text-minimal-gold shrink-0 mt-0.5" />
                    <div className="text-xs text-minimal-dark font-sans leading-relaxed">
                      <strong className="font-bold block mb-1 uppercase tracking-wider text-minimal-gold">Sustainably Sourced</strong>
                      At Savor, our ingredients are 100% organic and locally-milled. This recipe contains zero preservative chemicals, artificial stabilizers, or industrial bleaching agents. Good for your digestion, excellent for the ecosystem.
                    </div>
                  </div>

                  {/* Footer Call to Action */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      id="modal-order-whatsapp-btn"
                      onClick={() => {
                        const message = encodeURIComponent(`Hi Savor Bakery, I am interested in ordering the "${selectedItem.name}" ($${selectedItem.price.toFixed(2)}) from your website! Is it available today?`);
                        window.open(`https://wa.me/14155550182?text=${message}`, '_blank');
                      }}
                      className="flex-1 py-3.5 bg-minimal-dark hover:bg-minimal-gold text-white font-bold uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Inquire via WhatsApp
                    </button>
                    <button
                      id="modal-close-action-btn"
                      onClick={() => setSelectedItem(null)}
                      className="py-3.5 px-6 bg-white hover:bg-minimal-sand/30 text-minimal-dark font-bold uppercase tracking-widest border border-minimal-sand rounded-none text-xs transition-all cursor-pointer"
                    >
                      Close Details
                    </button>
                  </div>

                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
