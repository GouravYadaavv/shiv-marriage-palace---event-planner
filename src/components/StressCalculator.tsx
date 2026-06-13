import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  Check, 
  Sparkles, 
  Calendar, 
  Users, 
  Home, 
  Utensils, 
  PartyPopper, 
  ArrowRight,
  ShieldAlert,
  ShieldCheck,
  MessageCircle,
  Clock
} from 'lucide-react';
import { EventType } from '../types';
import { PRIME_LOCATION_INFO } from '../data';

export default function StressCalculator() {
  const [eventType, setEventType] = useState<EventType>('wedding');
  const [guests, setGuests] = useState<number>(300);
  const [includeRooms, setIncludeRooms] = useState<boolean>(true);
  const [roomsCount, setRoomsCount] = useState<number>(15);
  const [includeCatering, setIncludeCatering] = useState<boolean>(true);
  const [cateringTier, setCateringTier] = useState<'standard' | 'royal' | 'emperor'>('royal');
  const [includeDecor, setIncludeDecor] = useState<boolean>(true);
  
  // Custom contact details
  const [userName, setUserName] = useState<string>('');
  const [userPhone, setUserPhone] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [showQuoteResult, setShowQuoteResult] = useState<boolean>(false);

  // Calculate stress saved percentage
  const calculateStressSaved = () => {
    let score = 10; // baseline
    if (includeDecor) score += 30;
    if (includeRooms) score += 25;
    if (includeCatering) score += 35;
    return score;
  };

  // Pricing calculations (realistic estimations for Deoghar region)
  const calculateEstimate = () => {
    let baseVenueCost = 60000; // standard rent
    if (eventType === 'wedding') baseVenueCost = 110000;
    if (eventType === 'reception') baseVenueCost = 90000;
    
    let decorCost = 0;
    if (includeDecor) {
      if (eventType === 'wedding') decorCost = 75000;
      else if (eventType === 'reception') decorCost = 50000;
      else decorCost = 35000;
    }

    let roomsCost = 0;
    if (includeRooms) {
      roomsCost = roomsCount * 1500; // ₹1500 per AC room
    }

    let cateringCost = 0;
    if (includeCatering) {
      let ratePerPlate = 400; // standard veg
      if (cateringTier === 'royal') ratePerPlate = 550; // premium elements
      if (cateringTier === 'emperor') ratePerPlate = 750; // elaborate luxury desserts + 5 cuisines
      cateringCost = guests * ratePerPlate;
    }

    const totalMin = baseVenueCost + decorCost + roomsCost + cateringCost;
    const totalMax = Math.round(totalMin * 1.15); // variance buffer
    
    return {
      min: Math.round(totalMin / 1000) * 1000,
      max: Math.round(totalMax / 1000) * 1000
    };
  };

  const stressScore = calculateStressSaved();
  const estimateRange = calculateEstimate();

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userPhone) {
      alert("Please fill in your name and contact phone number first.");
      return;
    }

    const serviceSummary = [
      `Event Type: *${eventType.toUpperCase()}*`,
      selectedDate ? `Event Date: *${selectedDate}*` : '',
      `Estimated Guests: *${guests}*`,
      includeDecor ? '✅ *Full Royal Floral Decoration*' : '❌ No Decoration',
      includeRooms ? `✅ *${roomsCount} AC Rooms Accommodation*` : '❌ No Rooms Included',
      includeCatering ? `✅ *${cateringTier.toUpperCase()} Pure Vegetarian Catering*` : '❌ No Catering Included',
      `*Stress-Free Score Saved: ${stressScore}%*`
    ].filter(Boolean).join('\n• ');

    const textMessage = `Hello Shiv Marriage Palace & Event Planner! 🌟

My name is *${userName}* (Phone: *${userPhone}*).

I checked my stress-free event package on your website. Here are my event requirements:
• ${serviceSummary}

I would like to:
👉 *Get a Free Quote and Confirm Booking Availability.*

Please contact me back on this number. Thank you!`;

    const encoded = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/${PRIME_LOCATION_INFO.whatsapp}?text=${encoded}`;
    
    // Open in a new tab safely
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setShowQuoteResult(true);
  };

  return (
    <div id="calculator-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Configuration Controls */}
      <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-stone-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-rose-50 rounded-2xl text-crimson-800">
            <Calculator className="w-6 h-6 stroke-[1.8]" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-stone-900 font-serif">Plan Your Stress-Free Event</h3>
            <p className="text-xs text-stone-500">Pick options to generate your custom low-risk package</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Step 1: Event Type */}
          <div>
            <label className="block text-sm font-semibold text-stone-800 mb-3 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-crimson-50 text-crimson-700 flex items-center justify-center font-mono text-xs font-bold">1</span>
              Select Celebration Type
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {(['wedding', 'reception', 'shagun', 'birthday', 'anniversary', 'corporate'] as EventType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setEventType(type)}
                  className={`py-2 px-1 text-center rounded-xl text-xs font-semibold capitalize border transition-all ${
                    eventType === type 
                      ? 'bg-crimson-700 text-white border-crimson-700 shadow-sm shadow-crimson-200' 
                      : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {type === 'shagun' ? 'Engagement' : type}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Guest Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-stone-800 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-crimson-50 text-crimson-700 flex items-center justify-center font-mono text-xs font-bold">2</span>
                Estimated Guest Size
              </label>
              <span className="bg-gold-50 text-gold-900 border border-gold-200 text-sm font-bold px-3 py-1 rounded-lg flex items-center gap-1.5">
                <Users className="w-4 h-4 text-gold-700" />
                {guests} Guests
              </span>
            </div>
            <input 
              type="range" 
              min="100" 
              max="1000" 
              step="50"
              value={guests} 
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full h-2 bg-stone-100 rounded-lg appearance-none cursor-pointer accent-crimson-700" 
            />
            <div className="flex justify-between text-2xs text-stone-400 mt-1">
              <span>100 Small Gathering</span>
              <span>500 Grand Wedding</span>
              <span>1000+ Emperor Feast</span>
            </div>
          </div>

          {/* Step 3: Interactive Options */}
          <div className="space-y-4 pt-2 border-t border-stone-100">
            <label className="text-sm font-semibold text-stone-800 flex items-center gap-2 mb-1">
              <span className="w-5 h-5 rounded-full bg-crimson-50 text-crimson-700 flex items-center justify-center font-mono text-xs font-bold">3</span>
              Customize Your Conveniences
            </label>

            {/* Option A: Banquet & Stage Decoration */}
            <div className={`p-4 rounded-2xl border transition-all ${includeDecor ? 'border-crimson-200 bg-red-50/25' : 'border-stone-200 bg-white'}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="includeDecor"
                    checked={includeDecor}
                    onChange={(e) => setIncludeDecor(e.target.checked)}
                    className="w-5 h-5 rounded text-crimson-700 focus:ring-crimson-500 border-stone-300 mt-0.5 accent-crimson-700 cursor-pointer"
                  />
                  <div>
                    <label htmlFor="includeDecor" className="text-sm font-bold text-stone-900 cursor-pointer flex items-center gap-1.5">
                      The Grand Banquet & Stage Decor 
                      <span className="text-[10px] uppercase tracking-wider bg-gold-100 text-gold-900 px-1.5 py-0.5 rounded font-bold">Palace Standard</span>
                    </label>
                    <p className="text-xs text-stone-500 mt-0.5">High-end floral installations, dynamic color theme lights, gate arch, and luxurious carpets.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Option B: Guest Rooms */}
            <div className={`p-4 rounded-2xl border transition-all ${includeRooms ? 'border-crimson-200 bg-red-50/25' : 'border-stone-200 bg-white'}`}>
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="includeRooms"
                  checked={includeRooms}
                  onChange={(e) => setIncludeRooms(e.target.checked)}
                  className="w-5 h-5 rounded text-crimson-700 focus:ring-crimson-500 border-stone-300 mt-0.5 accent-crimson-700 cursor-pointer"
                />
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label htmlFor="includeRooms" className="text-sm font-bold text-stone-900 cursor-pointer">
                      Comfort Stay Lodging
                    </label>
                    {includeRooms && (
                      <span className="bg-stone-100 text-stone-800 text-xs font-bold px-2 py-0.5 rounded-md flex items-center gap-1 self-start">
                        <Home className="w-3.5 h-3.5 text-stone-500" />
                        {roomsCount} AC Rooms Suite
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-500 mt-0.5">Pristine clean AC rooms inside the gated wedding campus with attached baths for guests.</p>
                  
                  {includeRooms && (
                    <div className="mt-3 bg-white p-3 rounded-xl border border-stone-100">
                      <div className="flex justify-between text-2xs font-semibold text-stone-600 mb-1">
                        <span>Rooms Needed:</span>
                        <span>{roomsCount} Rooms</span>
                      </div>
                      <input 
                        type="range" 
                        min="2" 
                        max="25" 
                        value={roomsCount} 
                        onChange={(e) => setRoomsCount(Number(e.target.value))}
                        className="w-full h-1.5 bg-stone-100 rounded-lg appearance-none cursor-pointer accent-stone-700" 
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Option C: Catering Tier */}
            <div className={`p-4 rounded-2xl border transition-all ${includeCatering ? 'border-crimson-200 bg-red-50/25' : 'border-stone-200 bg-white'}`}>
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="includeCatering"
                  checked={includeCatering}
                  onChange={(e) => setIncludeCatering(e.target.checked)}
                  className="w-5 h-5 rounded text-crimson-700 focus:ring-crimson-500 border-stone-300 mt-0.5 accent-crimson-700 cursor-pointer"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <label htmlFor="includeCatering" className="text-sm font-bold text-stone-900 cursor-pointer">
                      Gourmet Vegetarian Catering
                    </label>
                  </div>
                  <p className="text-xs text-stone-500 mt-0.5">Pure vegetarian delicacies from veteran local chefs. Highly acclaimed sweet counters.</p>
                  
                  {includeCatering && (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        { tier: 'standard', label: 'Standard Classic', desc: '₹400/plate. 20+ Items.', tag: 'Pocket Friendly' },
                        { tier: 'royal', label: 'Royal Gold Feast', desc: '₹550/plate. 32+ Items.', tag: 'Popular Choice' },
                        { tier: 'emperor', label: 'Emperor Grand Buffet', desc: '₹750/plate. 48+ Veg Starters.', tag: 'Premium Extravaganza' }
                      ].map((item) => (
                        <button
                          key={item.tier}
                          type="button"
                          onClick={() => setCateringTier(item.tier as any)}
                          className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all ${
                            cateringTier === item.tier
                              ? 'border-gold-500 bg-gold-50/50 shadow-xs'
                              : 'border-stone-150 bg-white hover:bg-stone-50'
                          }`}
                        >
                          <span className="text-3xs font-bold uppercase tracking-wider text-gold-700 block">{item.tag}</span>
                          <span className="text-xs font-bold text-stone-900 mt-0.5">{item.label}</span>
                          <span className="text-[11px] font-bold text-crimson-800 mt-1">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Analysis & Real-Time Stress Score Card */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        {/* Real-time investment & Stress score calculations */}
        <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl border border-stone-800">
          {/* Subtle design accents */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-crimson-800 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold-600 rounded-full blur-3xl opacity-10 pointer-events-none"></div>

          {/* Heading */}
          <div className="flex justify-between items-center border-b border-stone-800 pb-4 mb-6">
            <span className="text-xs uppercase tracking-widest text-gold-300 font-semibold">Live Package Analysis</span>
            <span className="text-2xs bg-stone-800 px-2.5 py-1 rounded-full text-stone-300 flex items-center gap-1 animate-pulse">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              Estimates Verified for 2026
            </span>
          </div>

          {/* Stress Saved Score Indicator */}
          <div className="mb-8">
            <div className="flex justify-between items-end mb-2">
              <div>
                <span className="text-2xs uppercase tracking-wider text-stone-400 block font-semibold">Your Mental Health Score</span>
                <span className="text-base font-bold text-white flex items-center gap-1">
                  {stressScore === 100 ? (
                    <>
                      <ShieldCheck className="w-5 h-5 text-emerald-400 fill-emerald-950/45" />
                      100% Blissful Celebration!
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-5 h-5 text-gold-400" />
                      {stressScore}% Hassle-Free Planning
                    </>
                  )}
                </span>
              </div>
            </div>

            {/* Simulated scale thermometer */}
            <div className="w-full bg-stone-800 h-3 rounded-full overflow-hidden flex">
              <motion.div 
                className="h-full bg-gradient-to-r from-gold-500 to-emerald-500"
                style={{ width: `${stressScore}%` }}
                initial={{ width: 0 }}
                animate={{ width: `${stressScore}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </div>
            
            <div className="mt-3 p-3 bg-stone-800/50 rounded-xl border border-stone-800 text-xs text-stone-300">
              {stressScore === 100 && (
                <p>✨ <strong className="text-emerald-400 font-semibold">Ultimate stress-free booking:</strong> Venue, catering, AC rooms, and decoration are handled entirely in-house. Your only responsibility is to welcome your guests!</p>
              )}
              {stressScore < 100 && (
                <p>⚠️ <strong className="text-gold-400 font-semibold">Caution:</strong> Managing {100 - stressScore}% of services outside means dealing with multi-vendor coordination during critical hours.</p>
              )}
            </div>
          </div>

          {/* Investment Estimation Summary */}
          <div className="mb-6 pt-4 border-t border-stone-800">
            <span className="text-2xs uppercase tracking-wider text-stone-400 block font-medium">Estimated Package Investment Range</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-gold-400 font-serif">
                ₹{estimateRange.min.toLocaleString('en-IN')}
              </span>
              <span className="text-stone-500 font-medium">to</span>
              <span className="text-2xl sm:text-3xl font-bold text-stone-100 font-serif">
                ₹{estimateRange.max.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-2xs text-stone-500 mt-2">
              *Estimated budget based on local market costs of Deoghar. Food plate cost included for {guests} guests. Tax excluded.
            </p>
          </div>

          {/* Free Planning Quote Capture Form */}
          <form onSubmit={handleSendWhatsApp} className="pt-6 border-t border-stone-800 space-y-4">
            <h4 className="text-sm font-bold text-gold-300 font-serif mb-1">Lock In This Event Rate</h4>
            
            <div>
              <input 
                type="text" 
                required
                placeholder="Full Name (e.g. Sanjay Mishra)"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full text-xs bg-stone-800 border border-stone-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 rounded-xl px-3.5 py-3 text-white placeholder-stone-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input 
                type="tel" 
                required
                placeholder="Phone (e.g., +91 9845...)"
                value={userPhone}
                onChange={(e) => setUserPhone(e.target.value)}
                className="text-xs bg-stone-800 border border-stone-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 rounded-xl px-3.5 py-3 text-white placeholder-stone-500"
              />
              <input 
                type="date" 
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="text-xs bg-stone-800 border border-stone-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 rounded-xl px-3.5 py-3 text-white placeholder-stone-400"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 cursor-pointer relative bg-crimson-700 hover:bg-crimson-800 text-stone-100 py-3.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md hover:scale-[1.01] hover:shadow-lg accent-rose-950"
            >
              <MessageCircle className="w-4.5 h-4.5 text-white animate-bounce" />
              Get a Free Quote for Your Event
            </button>
            
            <p className="text-3xs text-stone-500 text-center flex items-center justify-center gap-1.5 mt-2">
              <Clock className="w-3 h-3 text-gold-600" />
              Instant quote template generated with no commitment.
            </p>
          </form>
        </div>

        {/* Success Card Invitation Triggered */}
        <AnimatePresence>
          {showQuoteResult && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-gold-50 border border-gold-300 rounded-3xl p-6 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <PartyPopper className="w-16 h-16 text-gold-700" />
              </div>
              
              <div className="flex items-center gap-2 mb-2 text-gold-900">
                <Sparkles className="w-5 h-5 text-gold-600" />
                <span className="text-xs font-extrabold uppercase tracking-wider font-serif">Proposed Package Created!</span>
              </div>
              <h4 className="text-base font-serif text-stone-900 font-bold mb-1">Invitation Proposal Compiled</h4>
              <p className="text-xs text-stone-600">
                A custom template structured for WhatsApp was sent to your browser clipboard layout. If your chat didn’t open, click the button again or call us immediately on <span className="font-bold text-stone-900">{PRIME_LOCATION_INFO.phone}</span>.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
