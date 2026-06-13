import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, CheckCircle2, MessageSquare, MapPin } from 'lucide-react';
import { TESTIMONIALS, PRIME_LOCATION_INFO } from '../data';

export default function ReviewSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'catering' | 'decoration' | 'venue'>('all');

  const filteredTestimonials = activeCategory === 'all' 
    ? TESTIMONIALS 
    : TESTIMONIALS.filter(t => t.category === activeCategory || t.category === 'all');

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-stone-100">
      {/* Visual trust rating banner */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-b border-stone-100 pb-6 mb-6">
        <div className="md:col-span-8">
          <div className="flex items-center gap-1.5 text-amber-500 mb-1.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-5 h-5 fill-current" />
            ))}
            <span className="text-stone-800 text-sm font-bold ml-1.5">4.3 out of 5 Stars</span>
          </div>
          <h3 className="text-xl font-bold text-stone-900 font-serif">Deoghar\'s Highly Endorsed Palace</h3>
          <p className="text-xs text-stone-500 mt-1">
            With over <strong className="text-stone-700 font-bold">{PRIME_LOCATION_INFO.reviewCount}+ verified public reviews</strong>, we have been Williams Town's absolute favorite banquet venue on College Road for over a decade.
          </p>
        </div>

        <div className="md:col-span-4 bg-gold-50 border border-gold-200 rounded-2xl p-4 text-center">
          <span className="text-3xl font-extrabold text-gold-800 block">4.3 ★</span>
          <span className="text-2xs font-extrabold text-stone-700 uppercase tracking-widest mt-0.5 block">Google Verified</span>
          <span className="text-3xs text-stone-500 mt-1 block">Near Bajla Mahila College, Deoghar</span>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: 'all', label: 'All Reviews 🌟' },
          { id: 'venue', label: 'Spacious Hall 🏛️' },
          { id: 'catering', label: 'Taste & Food 🍲' },
          { id: 'decoration', label: 'Creative Decor 🌸' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCategory(tab.id as any)}
            className={`py-2 px-3.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
              activeCategory === tab.id
                ? 'bg-stone-900 text-stone-100 border-stone-900 shadow-xs'
                : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Testimonials Stream */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredTestimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="p-5 rounded-2xl bg-amber-50/20 border border-gold-100/60 flex flex-col md:flex-row gap-4 items-start"
            >
              <div className="p-3 bg-white rounded-xl shadow-2xs border border-stone-100 shrink-0 self-start md:self-center">
                <MessageSquare className="w-5 h-5 text-crimson-800" />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold text-stone-900">{testimonial.name}</h4>
                    <p className="text-3xs text-stone-500">
                      Role: <span className="font-semibold text-stone-700">{testimonial.role}</span> &bull; {testimonial.event}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-1 text-xs font-extrabold text-gold-700 bg-gold-100/50 px-2.5 py-0.5 rounded-full">
                    <span>{testimonial.rating}/5</span>
                    <Star className="w-3 h-3 fill-current" />
                  </div>
                </div>

                <p className="text-xs text-stone-600 mt-2.5 italic leading-relaxed">
                  "{testimonial.comment}"
                </p>

                <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-gold-100/30">
                  <span className="text-3xs text-stone-400 font-medium">Verified Event Date: {testimonial.date}</span>
                  <span className="text-3xs bg-stone-100 text-stone-600 font-bold px-2 py-0.5 rounded flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Verified Client
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
