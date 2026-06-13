/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Star, 
  MapPin, 
  ShieldCheck, 
  Home, 
  Utensils, 
  Zap, 
  Check, 
  MessageCircle, 
  Sparkles, 
  Phone, 
  Award, 
  Heart, 
  Clock, 
  ArrowRight, 
  PartyPopper,
  Menu,
  X
} from 'lucide-react';
import { SERVICES, STRESS_RELIEVERS, FAQS, PRIME_LOCATION_INFO } from './data';
import StressCalculator from './components/StressCalculator';
import AvailabilityCalendar from './components/AvailabilityCalendar';
import ReviewSection from './components/ReviewSection';

// Resolve generated image assets
const IMAGES = {
  royal_hall_hero: '/src/assets/images/royal_hall_hero_1781349821159.jpg',
  comfort_stays_room: '/src/assets/images/comfort_stays_room_1781349836031.jpg',
  wedding_stage_decor: '/src/assets/images/wedding_stage_decor_1781349852245.jpg',
  royal_catering_buffet: '/src/assets/images/royal_catering_buffet_1781349868767.jpg'
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<string | null>('faq-1');

  // Trigger quick WhatsApp chat
  const handleQuickInquiry = (topic: string) => {
    const textMessage = `Hello Shiv Marriage Palace Deoghar! 🌟 I am reviewing your services online and would like to ask some questions regarding: *${topic}*. Please connect me with the planning manager. Thank you!`;
    const encoded = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/${PRIME_LOCATION_INFO.whatsapp}?text=${encoded}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const scrollSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50/50 font-sans selection:bg-rose-100 selection:text-crimson-900 overflow-x-hidden antialiased">
      
      {/* Sticky Premium Header / Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gold-200/50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-full bg-crimson-850 flex items-center justify-center text-white font-serif font-extrabold text-base border-2 border-gold-300 shadow-sm md:w-11 md:h-11">
              🏛️
            </div>
            <div>
              <span className="text-sm font-black tracking-wide text-stone-900 font-serif block sm:text-base">
                SHIV MARRIAGE PALACE
              </span>
              <span className="text-[10px] text-gold-700 tracking-widest font-extrabold uppercase block -mt-1">
                &amp; Event Planner &bull; Deoghar
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => scrollSection('advantage-section')} 
              className="text-xs font-bold text-stone-600 hover:text-crimson-800 transition-colors uppercase cursor-pointer"
            >
              Why We Are Stress-Free
            </button>
            <button 
              onClick={() => scrollSection('showcase-section')} 
              className="text-xs font-bold text-stone-600 hover:text-crimson-800 transition-colors uppercase cursor-pointer"
            >
              Our Venues &amp; Stays
            </button>
            <button 
              onClick={() => scrollSection('booking-hub-section')} 
              className="text-xs font-bold text-stone-600 hover:text-crimson-800 transition-colors uppercase cursor-pointer"
            >
              Interactive Estimator
            </button>
            <button 
              onClick={() => scrollSection('testimonials-section')} 
              className="text-xs font-bold text-stone-600 hover:text-crimson-800 transition-colors uppercase cursor-pointer"
            >
              Customer Stories
            </button>
          </nav>

          {/* Header Action Button */}
          <div className="hidden sm:block">
            <button
              onClick={() => handleQuickInquiry('General Booking Inquiry')}
              className="bg-crimson-700 hover:bg-crimson-800 text-stone-100 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all shadow-xs cursor-pointer hover:shadow-md hover:scale-[1.01]"
            >
              <MessageCircle className="w-4 h-4 text-white animate-pulse" />
              <span>Free Consultation</span>
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-lg text-stone-700 hover:bg-stone-50 border border-stone-200 transition-all"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-crimson-800" /> : <Menu className="w-5 h-5 text-stone-900" />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-white border-t border-stone-100 md:hidden px-4 py-4 space-y-3 shadow-inner"
          >
            <button 
              onClick={() => scrollSection('advantage-section')} 
              className="block w-full text-left text-xs font-bold py-2 text-stone-600 hover:text-crimson-850"
            >
              Why We Are Stress-Free
            </button>
            <button 
              onClick={() => scrollSection('showcase-section')} 
              className="block w-full text-left text-xs font-bold py-2 text-stone-600 hover:text-crimson-850"
            >
              Our Venues &amp; Stays
            </button>
            <button 
              onClick={() => scrollSection('booking-hub-section')} 
              className="block w-full text-left text-xs font-bold py-2 text-stone-600 hover:text-crimson-850"
            >
              Interactive Estimator
            </button>
            <button 
              onClick={() => scrollSection('testimonials-section')} 
              className="block w-full text-left text-xs font-bold py-2 text-stone-600 hover:text-crimson-850"
            >
              Customer Stories
            </button>
            <button
              onClick={() => handleQuickInquiry('Mobile Quick Call')}
              className="w-full bg-crimson-700 hover:bg-crimson-800 text-stone-100 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Booking Office
            </button>
          </motion.div>
        )}
      </header>

      {/* Royal Hero Section */}
      <section className="relative bg-stone-900 text-white min-h-[580px] sm:min-h-[640px] flex items-center overflow-hidden">
        {/* Cinematic Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.royal_hall_hero} 
            alt="Shiv Marriage Palace banquet hall setup" 
            className="w-full h-full object-cover object-center opacity-40 filter scale-102 transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-900/90 to-stone-950/70"></div>
          {/* Subtle wedding patterns overlay */}
          <div className="absolute inset-0 wedding-pattern opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Hero Content Left */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2.5 bg-crimson-900/70 border border-crimson-600/50 px-3.5 py-1.5 rounded-full text-stone-200 text-xs font-bold tracking-wide uppercase mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-gold-400 fill-gold-940" />
              <span>Deoghar's Top-Rated Banquet Venue</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span className="text-gold-200">4.3 ★</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-black tracking-tight font-serif leading-tight text-white mb-6">
              Where Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-amber-200">Special Moments</span> Find a Home.
            </h1>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-xl mb-8">
              Take a breath. No running after 10 vendors in Williams Town. Get our complete <strong>All-In-One Palace, Guest House &amp; Event Planner</strong> package. Hand over the stress, we host the celebration.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto">
              {/* Primary CTA */}
              <button
                onClick={() => scrollSection('booking-hub-section')}
                className="bg-gold-500 hover:bg-gold-600 text-stone-950 px-6 py-4 rounded-xl text-xs font-black tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-md transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Check Venue Availability</span>
                <ArrowRight className="w-4 h-4 text-stone-950 stroke-[2.5]" />
              </button>

              {/* Secondary CTA */}
              <button
                onClick={() => handleQuickInquiry('Palace Brochure Request')}
                className="bg-white/10 hover:bg-white/15 text-white border border-white/20 backdrop-blur-xs px-6 py-4 rounded-xl text-xs font-bold uppercase flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4 text-gold-400" />
                <span>Call Wedding Desk</span>
              </button>
            </div>

            {/* Quick Badges of Trust */}
            <div className="flex items-center gap-6 mt-10 text-xs text-stone-400 flex-wrap">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-400" />
                140+ Google Reviews
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-400" />
                25+ Guesthouse AC Suites
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-400" />
                Dual Backup Gens
              </span>
            </div>
          </div>

          {/* Hero Visual Right - Elegant Frame of the Banquet Hall */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative p-3 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md">
              <div className="absolute inset-0 border border-gold-400/20 rounded-3xl m-3 pointer-events-none"></div>
              <img 
                src={IMAGES.wedding_stage_decor} 
                alt="Beautiful Wedding Stage setup" 
                className="rounded-2xl shadow-2xl border border-stone-800 object-cover aspect-4/3 w-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-5 left-5 right-5 bg-stone-950/80 backdrop-blur-md border border-stone-800 p-4 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-gold-300 tracking-wider">On-Site Decor Showcase</span>
                <p className="text-xs font-bold text-white mt-0.5 font-serif">Royal floral stages personalized for every wedding</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Location Banner */}
      <section className="bg-white border-y border-stone-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gold-100/60 rounded-full text-gold-900 border border-gold-200">
              <MapPin className="w-5 h-5 text-gold-700" />
            </div>
            <div>
              <span className="text-3xs uppercase tracking-wider text-stone-400 block font-bold">Prime Accessible Location</span>
              <p className="text-xs sm:text-sm font-bold text-stone-800">
                College Road, Williams Town, Deoghar (Near Bajla Mahila College)
              </p>
            </div>
          </div>

          <div className="h-px w-full md:w-px md:h-10 bg-stone-200"></div>

          <div className="flex items-center gap-8 text-center sm:text-left flex-wrap justify-center">
            <div>
              <span className="text-xl font-bold text-stone-900 font-serif">4.3 ★</span>
              <span className="text-[10px] uppercase text-stone-400 block mt-0.5">Google Rating</span>
            </div>
            <div>
              <span className="text-xl font-bold text-stone-900 font-serif">140+</span>
              <span className="text-[10px] uppercase text-stone-400 block mt-0.5">Happy Weddings</span>
            </div>
            <div>
              <span className="text-xl font-bold text-stone-900 font-serif">100%</span>
              <span className="text-[10px] uppercase text-stone-400 block mt-0.5">Stress-Free Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* The All-in-One Advantage Section */}
      <section id="advantage-section" className="py-16 md:py-24 bg-stone-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-2xs font-extrabold text-crimson-850 bg-rose-50 border border-rose-100 px-3 py-1 rounded-full uppercase tracking-wider">
              No Stress, Just Celebration!
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 mt-3 font-serif">
              The "All-In-One" Advantage
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm mt-2">
              Shiv Marriage Palace combines your banquet booking, family stay, and coordinator duties into a single high-quality system.
            </p>
          </div>

          {/* Comparison table style blocks */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left side: Why standard is highly stressful */}
            <div className="lg:col-span-5 bg-white border border-stone-200 rounded-3xl p-6 shadow-xs relative">
              <div className="absolute top-4 right-4 bg-rose-100 text-rose-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                The Hard Way
              </div>
              <h3 className="text-base font-bold text-stone-900 font-serif mb-5">Typical Wedding Planning Noise</h3>
              
              <div className="space-y-4">
                {[
                  { title: 'Multiple Vendors', desc: 'Running after five freelancers who don’t talk to each other.' },
                  { title: 'Separate Accommodation', desc: 'Guests stay 3km away, complaining about booking cars.' },
                  { title: 'Cleanliness Panic', desc: 'Bathrooms kept messy by temporary contracted cleaners.' },
                  { title: 'No Power Security', desc: 'Power cuts off in middle of reception, searching generator keys.' }
                ].map((item, index) => (
                  <div key={index} className="flex gap-3 items-start bg-stone-50/50 p-3 rounded-xl border border-stone-100">
                    <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-800 flex items-center justify-center font-bold text-xs mt-0.5">✕</span>
                    <div>
                      <h4 className="text-xs font-bold text-stone-800">{item.title}</h4>
                      <p className="text-3xs text-stone-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Middle decorative stress saver percentage visual pointer */}
            <div className="lg:col-span-2 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gold-200 flex items-center justify-center text-gold-900 text-xl font-bold border-2 border-gold-400/50 shadow-sm">
                VS
              </div>
              <span className="text-2xs text-stone-400 font-bold block mt-3">Why local families choose us</span>
            </div>

            {/* Right side: Shiv Way - Peace and Bliss */}
            <div className="lg:col-span-5 bg-stone-900 border border-gold-400/20 rounded-3xl p-6 shadow-md relative text-white">
              <div className="absolute top-4 right-4 bg-gold-500 text-stone-950 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                The Shiv Way
              </div>
              <h3 className="text-base font-bold text-gold-300 font-serif mb-5">Pure Festive Peace of Mind</h3>

              <div className="space-y-4">
                {STRESS_RELIEVERS.map((item, index) => (
                  <div key={index} className="flex gap-3 items-start bg-stone-850 p-3 rounded-xl border border-stone-800">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs mt-0.5">✓</span>
                    <div>
                      <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                        {item.title}
                        <span className="bg-emerald-950 text-emerald-400 text-[9px] uppercase px-1 rounded font-normal">No Stress</span>
                      </h4>
                      <p className="text-3xs text-stone-300 mt-0.5">{item.shivWay}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Showcase Section */}
      <section id="showcase-section" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-2xs font-extrabold text-gold-800 bg-gold-100/50 border border-gold-200 px-3 py-1 rounded-full uppercase tracking-wider text-center">
              Our Prime Offerings
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 mt-3 font-serif">
              Three Services, One Gated Campus
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm mt-2">
              Every detail is managed by our in-house crew who knows Deoghar rituals and guest care.
            </p>
          </div>

          {/* Catalog of Offerings */}
          <div className="space-y-16">
            {SERVICES.map((srv, idx) => {
              const isEven = idx % 2 === 0;
              // Map placeholder names to real generated image URLs
              const srvImg = IMAGES[srv.image as keyof typeof IMAGES] || IMAGES.royal_hall_hero;

              return (
                <div 
                  key={srv.id} 
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}
                >
                  {/* Photo frame */}
                  <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="relative group overflow-hidden rounded-3xl border border-stone-200 shadow-sm bg-stone-100">
                      <img 
                        src={srvImg} 
                        alt={srv.title} 
                        className="w-full object-cover aspect-16/10 rounded-3xl group-hover:scale-101 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <span className="text-3xs font-extrabold text-gold-400 uppercase tracking-widest block">Featured Facility</span>
                        <h4 className="text-sm font-bold font-serif">{srv.title}</h4>
                      </div>
                    </div>
                  </div>

                  {/* Description space */}
                  <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'} space-y-4`}>
                    <span className="text-2xs font-extrabold text-crimson-800 uppercase tracking-wider">{srv.subtitle}</span>
                    <h3 className="text-xl sm:text-2xl font-bold font-serif text-stone-950">{srv.title}</h3>
                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">{srv.description}</p>
                    
                    <ul className="space-y-2 mt-4">
                      {srv.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex gap-2 items-start text-xs text-stone-700">
                          <Check className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 flex gap-3">
                      <button
                        onClick={() => handleQuickInquiry(`Inquiry for ${srv.title}`)}
                        className="bg-stone-900 hover:bg-stone-800 text-white text-3xs font-bold px-4 py-2.5 rounded-xl uppercase transition-all cursor-pointer inline-flex items-center gap-1.5"
                      >
                        Ask Details
                        <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Core Suite Section: Estimatation & Calendar booking section */}
      <section id="booking-hub-section" className="py-16 md:py-24 bg-gradient-to-b from-stone-50 to-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-2xs font-extrabold text-crimson-850 bg-rose-50 border border-rose-100 px-3 py-1 rounded-full uppercase tracking-wider">
              No Stress Live Panel
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 mt-3 font-serif">
              Instant Quote &amp; Date Lookout Hub
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm mt-3">
              Configure of rooms, guests, and food style instantly. Check the open weekend dates and text the manager to lock your rates!
            </p>
          </div>

          <StressCalculator />

          {/* Side by side with Auspicious lagan dates checker */}
          <div className="mt-16 bg-stone-900/5 p-1 rounded-3xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start p-4">
              <div className="lg:col-span-4 p-4 self-center space-y-4">
                <div className="inline-flex w-10 h-10 rounded-full bg-gold-100 text-gold-900 items-center justify-center font-serif font-bold text-sm">
                  🏮
                </div>
                <h3 className="text-xl font-bold font-serif text-stone-900">Auspicious Lagan Calendars</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  We maintain a master list of official auspicious ceremony dates (Subh Lagan) for weddings. Tap a date on the calendar to enquire if that morning slot is available.
                </p>
                <div className="p-3.5 bg-white border border-stone-150 rounded-2xl">
                  <div className="flex gap-2">
                    <span className="w-1.5 h-6 bg-crimson-700 rounded-sm"></span>
                    <p className="text-3xs text-stone-500 leading-normal">
                      <strong>Deoghar Tip:</strong> High auspice weekends sell out early. Locking the banquet hall 6 months ahead ensures premium florist priority!
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <AvailabilityCalendar />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Deoghar Trusts Us & Review section */}
      <section id="testimonials-section" className="py-16 md:py-24 bg-white border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-2xs font-extrabold text-gold-800 bg-gold-100/50 border border-gold-200 px-3 py-1 rounded-full uppercase tracking-wider">
              100% Verified Customer Voices
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 mt-3 font-serif">
              Why Deoghar Trusts Us
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm mt-2">
              For over a decade, Williams Town families have trusted us to take away the wedding morning panic. Read verified reviews.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Reviews list component */}
            <div className="lg:col-span-8">
              <ReviewSection />
            </div>

            {/* Live Location map and address highlights info */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-md border border-stone-800">
                <span className="text-3xs uppercase tracking-widest text-gold-400 font-extrabold block">Location &amp; Landmark</span>
                <h4 className="text-base font-bold font-serif text-white mt-1">Our Prime Spot in Deoghar</h4>
                <p className="text-xs text-stone-300 mt-2.5 leading-relaxed">
                  Located near the historic <strong>Rama Devi Bajla Mahila College on College Road</strong>, making it safe for families and exceptionally simple for out-of-town guest cars to locate.
                </p>

                <div className="mt-5 space-y-3 pt-4 border-t border-stone-800">
                  <div className="flex items-start gap-2.5 text-xs text-stone-300">
                    <MapPin className="w-4.5 h-4.5 text-gold-500 shrink-0 mt-0.5" />
                    <span>{PRIME_LOCATION_INFO.address}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-300">
                    <Award className="w-4.5 h-4.5 text-gold-500 shrink-0 mt-0.5" />
                    <span>Official Landmark: {PRIME_LOCATION_INFO.landmark}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-300">
                    <Phone className="w-4.5 h-4.5 text-gold-500 shrink-0 mt-0.5" />
                    <span>Office: {PRIME_LOCATION_INFO.phone}</span>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    onClick={() => handleQuickInquiry('Location and Tour Booking')}
                    className="w-full bg-gold-600 hover:bg-gold-700 text-stone-950 py-3 rounded-xl text-xs font-black uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Request Campus Tour Map</span>
                    <ArrowRight className="w-4 h-4 text-stone-950 stroke-[2]" />
                  </button>
                </div>
              </div>

              {/* Special Stress Free planner quote badge */}
              <div className="bg-rose-50 border border-rose-100 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute top-2 right-2 text-2xl opacity-15">🌸</div>
                <h4 className="text-sm font-bold text-crimson-850 font-serif">Quick Budget Reminder</h4>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Booking individual items (decor + guesthouse + caterer) separately in Deoghar can cost up to <strong>25% more</strong> in agency overheads. Our Consolidated All-In-One booking saves money AND sleepless nights.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic booking section FAQ block */}
      <section className="py-16 md:py-24 bg-stone-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-2xs font-extrabold text-stone-500 uppercase tracking-wider block font-sans">Common Stress Relievers</span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 mt-2 font-serif">
              Answering Your Concerns
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm mt-2">
              We know weddings can be tense. Here are candid answers directly from our booking managers.
            </p>
          </div>

          {/* Accordion FAQ list */}
          <div className="bg-white border border-stone-200 rounded-3xl p-4 sm:p-6 shadow-xs space-y-3">
            {FAQS.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className={`rounded-2xl border transition-all ${isOpen ? 'border-gold-300 bg-gold-50/10' : 'border-stone-100 bg-white'}`}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="w-full text-left px-4 py-4 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-bold text-stone-900 font-serif">{faq.question}</span>
                    <span className="text-xs text-gold-800 shrink-0 font-bold bg-gold-100/50 w-6 h-6 rounded-full flex items-center justify-center">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-stone-600 leading-relaxed border-t border-stone-100/40 pt-2 bg-white/50 rounded-b-2xl">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* WhatsApp prompt card */}
          <div className="bg-white rounded-3xl p-6 mt-12 border-2 border-dashed border-gold-300 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3.5 text-center sm:text-left flex-col sm:flex-row">
              <div className="w-11 h-11 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 text-lg border border-emerald-200">
                💬
              </div>
              <div>
                <h4 className="text-sm font-bold text-stone-900">Still have custom wedding requirements?</h4>
                <p className="text-3xs sm:text-2xs text-stone-500 mt-0.5">Let's solve them on WhatsApp in under 5 minutes with our main planner!</p>
              </div>
            </div>

            <button
              onClick={() => handleQuickInquiry('Custom Marriage Package negotiation')}
              className="bg-emerald-600 hover:bg-emerald-700 text-stone-50 px-5 py-3 rounded-xl text-3xs font-black uppercase tracking-wider flex items-center gap-2 self-stretch sm:self-auto justify-center transition-all cursor-pointer hover:shadow-xs shadow-emerald-200/50"
            >
              <MessageCircle className="w-4 h-4 text-white" />
              Start Chat
            </button>
          </div>
        </div>
      </section>

      {/* Trust Quote Bottom Accent Banner */}
      <section className="crimson-gradient text-white py-14 relative overflow-hidden">
        <div className="absolute inset-0 wedding-pattern opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-4">
          <span className="text-2xs font-extrabold uppercase text-gold-400 tracking-widest block font-sans">Family Trust Since 2012</span>
          <h2 className="text-2xl sm:text-3xl font-black font-serif tracking-tight leading-snug">
            "An outstanding marriage event is when the parents can sit and laugh with relatives, not worry about grocery counts."
          </h2>
          <p className="text-stone-300 text-xs">- Shiv Palace Booking Desk Mantra</p>
          
          <div className="pt-4 flex justify-center gap-4">
            <button
              onClick={() => scrollSection('booking-hub-section')}
              className="bg-gold-500 hover:bg-gold-600 text-stone-950 font-black px-6 py-3 rounded-xl text-3xs uppercase tracking-wider transition-all cursor-pointer"
            >
              Lock Auspicious Lagan Rates
            </button>
          </div>
        </div>
      </section>

      {/* Site Footer */}
      <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 text-xs">
          {/* Col 1: Brand details */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2">
              <span className="text-stone-100 font-extrabold tracking-wider font-serif uppercase text-sm">
                SHIV MARRIAGE PALACE &amp; PLANNERS
              </span>
            </div>
            <p className="text-stone-500 text-3xs leading-relaxed max-w-sm">
              Offering premium weddings, banquets, shagun rituals, corporate meets, and guest house comfort blocks under one safe campus in Deoghar (Williams Town). Driven by simplicity, quality, and complete guest delight.
            </p>
            <p className="text-stone-600 text-4xs">
              &copy; 2026 Shiv Marriage Palace &amp; Event Planner. All rights reserved.
            </p>
          </div>

          {/* Col 2: High Level Offerings list */}
          <div className="md:col-span-3 space-y-2.5">
            <span className="text-stone-300 font-bold uppercase tracking-wider block">Integrated Conveniences</span>
            <ul className="space-y-1.5 text-stone-500 text-3xs">
              <li>&bull; Grand Marriage Hall (800+ Cap)</li>
              <li>&bull; On-Campus Safe Guest House</li>
              <li>&bull; Gourmet Veg Catering Buffets</li>
              <li>&bull; Premium Royal Thematic Stages</li>
              <li>&bull; Automatic Heavy Power Generators</li>
            </ul>
          </div>

          {/* Col 3: Direct phone helpdesk backup */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-stone-300 font-bold uppercase tracking-wider block">Office Verification Desk</span>
            <p className="text-stone-500 text-3xs leading-normal">
              Address: College Road, Williams Town,<br />
              Deoghar, Jharkhand - 814112<br />
              Landmark: Near Rama Devi Bajla Mahila College
            </p>
            <div className="pt-2">
              <span className="text-stone-500 text-4xs block uppercase">Direct Inquiry Hotline</span>
              <a href={`tel:${PRIME_LOCATION_INFO.phone}`} className="text-sm font-bold text-gold-400 hover:underline">
                {PRIME_LOCATION_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

