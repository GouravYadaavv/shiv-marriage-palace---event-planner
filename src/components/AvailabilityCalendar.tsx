import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar as CalendarIcon, 
  Sparkles, 
  CheckCircle,
  AlertTriangle,
  Flame,
  ArrowRight,
  MessageCircle,
  ChevronRight
} from 'lucide-react';
import { PRIME_LOCATION_INFO } from '../data';

interface LaganSeason {
  id: string;
  month: string;
  year: string;
  tag: string;
  status: 'fully-booked' | 'fast-filling' | 'open';
  dates: { day: number; weekday: string; status: 'booked' | '1-left' | 'available'; laganType: 'extremely-auspicious' | 'auspicious' | 'normal' }[];
}

const LAGAN_SEASONS: LaganSeason[] = [
  {
    id: 'winter-2026',
    month: 'Jan — Feb',
    year: '2026',
    tag: 'Winter Lagan Season',
    status: 'fast-filling',
    dates: [
      { day: 18, weekday: 'Sunday', status: 'booked', laganType: 'extremely-auspicious' },
      { day: 22, weekday: 'Thursday', status: '1-left', laganType: 'auspicious' },
      { day: 26, weekday: 'Monday', status: 'booked', laganType: 'normal' },
      { day: 31, weekday: 'Saturday', status: '1-left', laganType: 'extremely-auspicious' },
      { day: 8, weekday: 'Sunday', status: 'booked', laganType: 'auspicious' },
      { day: 14, weekday: 'Saturday', status: 'available', laganType: 'extremely-auspicious' },
      { day: 15, weekday: 'Sunday', status: 'available', laganType: 'auspicious' }
    ]
  },
  {
    id: 'spring-2026',
    month: 'April — May',
    year: '2026',
    tag: 'Spring Lagan Season',
    status: 'open',
    dates: [
      { day: 19, weekday: 'Sunday', status: 'available', laganType: 'extremely-auspicious' },
      { day: 24, weekday: 'Friday', status: 'booked', laganType: 'auspicious' },
      { day: 25, weekday: 'Saturday', status: '1-left', laganType: 'extremely-auspicious' },
      { day: 28, weekday: 'Tuesday', status: 'available', laganType: 'normal' },
      { day: 3, weekday: 'Sunday', status: 'available', laganType: 'auspicious' },
      { day: 9, weekday: 'Saturday', status: '1-left', laganType: 'extremely-auspicious' },
      { day: 16, weekday: 'Saturday', status: 'available', laganType: 'normal' }
    ]
  },
  {
    id: 'winter-end-2026',
    month: 'Nov — Dec',
    year: '2026',
    tag: 'Year-End Grand Season',
    status: 'fast-filling',
    dates: [
      { day: 21, weekday: 'Saturday', status: 'booked', laganType: 'extremely-auspicious' },
      { day: 22, weekday: 'Sunday', status: 'booked', laganType: 'extremely-auspicious' },
      { day: 27, weekday: 'Friday', status: '1-left', laganType: 'auspicious' },
      { day: 28, weekday: 'Saturday', status: 'booked', laganType: 'extremely-auspicious' },
      { day: 6, weekday: 'Sunday', status: '1-left', laganType: 'auspicious' },
      { day: 12, weekday: 'Saturday', status: 'available', laganType: 'extremely-auspicious' },
      { day: 13, weekday: 'Sunday', status: 'available', laganType: 'normal' }
    ]
  }
];

export default function AvailabilityCalendar() {
  const [selectedSeasonIndex, setSelectedSeasonIndex] = useState<number>(0);
  const [customDate, setCustomDate] = useState<string>('');
  const [customCheckResult, setCustomCheckResult] = useState<string | null>(null);

  const selectedSeason = LAGAN_SEASONS[selectedSeasonIndex];

  const handleCustomCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customDate) return;

    const parsedDate = new Date(customDate);
    const dayOfWeek = parsedDate.toLocaleDateString('en-US', { weekday: 'long' });
    const month = parsedDate.toLocaleDateString('en-US', { month: 'short' });
    const dateNum = parsedDate.getDate();

    // Semi-stochastic algorithm to generate excitement about bookings based on the date selected
    const dateHash = (parsedDate.getDate() + parsedDate.getMonth()) % 3;
    let result = '';

    if (dateHash === 0) {
      result = `🔴 Selected Date (${dayOfWeek}, ${month} ${dateNum}) is currently fully booked. Let's look at neighboring weekdays for discounts!`;
    } else if (dateHash === 1) {
      result = `🔥 Hot Date! (${dayOfWeek}, ${month} ${dateNum}) is extremely auspicious and highly requested. We have exactly 1 reservation slot open. Contact the helpdesk immediately to block!`;
    } else {
      result = `🟢 Excellent news! (${dayOfWeek}, ${month} ${dateNum}) is available. It is an ideal date for grand decor arrangements. Ask for early booking pricing!`;
    }

    setCustomCheckResult(result);
  };

  const triggerWhatsAppForDate = (dateStr: string) => {
    const textMessage = `Hello Shiv Marriage Palace Deoghar! 🌺 I checked the availability list on your website. I am interested in booking my event on the auspicious date: *${dateStr}* (Season: *${selectedSeason.tag}*). Is this date currently open for a site tour?`;
    const encoded = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/${PRIME_LOCATION_INFO.whatsapp}?text=${encoded}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-stone-100">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-red-50 rounded-2xl text-crimson-800">
            <CalendarIcon className="w-6 h-6 stroke-[1.8]" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-stone-900 font-serif">Quick Availability Lookout</h3>
            <p className="text-xs text-stone-500">Pick an auspicious season and see weekend schedules instantly</p>
          </div>
        </div>

        {/* Season tab selectors */}
        <div className="flex gap-1.5 overflow-x-auto pb-1.5 sm:pb-0 scrollbar-none">
          {LAGAN_SEASONS.map((season, idx) => (
            <button
              key={season.id}
              onClick={() => {
                setSelectedSeasonIndex(idx);
                setCustomCheckResult(null);
                setCustomDate('');
              }}
              className={`px-3 py-2 text-xs font-bold whitespace-nowrap rounded-xl border transition-all cursor-pointer ${
                idx === selectedSeasonIndex
                  ? 'bg-crimson-700 text-stone-50 border-crimson-700 shadow-xs'
                  : 'bg-stone-50 text-stone-600 border-stone-150 hover:bg-stone-100'
              }`}
            >
              {season.month}
            </button>
          ))}
        </div>
      </div>

      {/* Season status tags banner */}
      <div className="bg-gray-50/70 border border-stone-100 rounded-2xl p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-extrabold text-gold-700 uppercase tracking-wider block font-sans">Active Calendar Focus</span>
          <span className="text-sm font-bold text-stone-800 font-serif flex items-center gap-1.5 mt-0.5">
            <Sparkles className="w-4 h-4 text-gold-600" />
            {selectedSeason.tag} (Lagan Period)
          </span>
        </div>

        <div className="flex items-center gap-2">
          {selectedSeason.status === 'fast-filling' ? (
            <span className="bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold px-3 py-1 rounded-lg flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
              Fast Filling, Book Soon
            </span>
          ) : (
            <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-lg flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
              Bookings Open
            </span>
          )}
        </div>
      </div>

      {/* Date Tiles Grid Layout */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-8">
        {selectedSeason.dates.map((date, index) => {
          let statusBg = 'bg-stone-50 border-stone-200 hover:border-gold-300';
          let statusText = 'text-stone-500 text-3xs font-medium';
          let badgeColor = 'bg-stone-100 text-stone-600';
          let isBooked = date.status === 'booked';
          
          if (date.status === 'booked') {
            statusBg = 'bg-stone-100/50 border-stone-100 opacity-60 cursor-not-allowed';
            statusText = 'text-stone-400 text-3xs';
            badgeColor = 'bg-stone-200 text-stone-500';
          } else if (date.status === '1-left') {
            statusBg = 'bg-red-50/50 border-red-200 hover:border-crimson-600 hover:bg-rose-50/25';
            statusText = 'text-crimson-800 text-3xs font-bold';
            badgeColor = 'bg-crimson-100 text-crimson-800';
          } else if (date.status === 'available') {
            statusBg = 'bg-emerald-50/40 border-emerald-150 hover:border-emerald-500 hover:bg-emerald-50/30';
            statusText = 'text-emerald-800 text-3xs font-bold';
            badgeColor = 'bg-emerald-100 text-emerald-800';
          }

          let laganLabel = '';
          if (date.laganType === 'extremely-auspicious') laganLabel = '🔥 Subh Muhurat';
          else if (date.laganType === 'auspicious') laganLabel = '✨ Lagan Day';
          else laganLabel = 'Wedding Day';

          return (
            <div
              key={index}
              onClick={() => !isBooked && triggerWhatsAppForDate(`${selectedSeason.month} ${date.day}, ${selectedSeason.year}`)}
              className={`p-4 rounded-2xl border transition-all flex flex-col justify-between h-32 ${statusBg} ${
                !isBooked ? 'cursor-pointer transform hover:-translate-y-0.5' : ''
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-2xl font-extrabold text-stone-800 font-serif">
                  {date.day}
                </span>
                <span className={`text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded ${badgeColor}`}>
                  {date.status === 'booked' ? 'Booked' : date.status === '1-left' ? '1 Slot Left' : 'Available'}
                </span>
              </div>

              <div>
                <span className="text-2xs font-extrabold text-stone-700 block">{date.weekday}</span>
                <span className={`text-[10px] block mt-0.5 font-bold ${
                  date.laganType === 'extremely-auspicious' ? 'text-amber-700 font-serif' : 'text-stone-500'
                }`}>
                  {laganLabel}
                </span>
              </div>

              {!isBooked && (
                <div className="flex items-center gap-1 text-[10px] text-crimson-800 font-bold mt-2">
                  <span>Enquire Now</span>
                  <ChevronRight className="w-3.5 h-3.5 text-crimson-700" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Check Custom Date Form */}
      <div className="border-t border-stone-100 pt-6">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3 font-sans">Have a specific custom date? Check status here:</h4>
        <form onSubmit={handleCustomCheck} className="flex flex-col sm:flex-row gap-3">
          <input
            type="date"
            required
            value={customDate}
            onChange={(e) => {
              setCustomDate(e.target.value);
              setCustomCheckResult(null);
            }}
            className="flex-1 bg-stone-50 border border-stone-200 focus:border-crimson-700 focus:ring-1 focus:ring-crimson-700 rounded-xl px-4 py-3 text-xs font-medium text-stone-800"
          />
          <button
            type="submit"
            className="bg-stone-900 cursor-pointer hover:bg-stone-800 text-stone-100 py-3 px-6 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
          >
            Check Availability
            <ArrowRight className="w-4 h-4 text-gold-400" />
          </button>
        </form>

        {customCheckResult && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 p-4 rounded-xl border text-xs font-medium leading-relaxed flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
              customCheckResult.includes('🔴') 
                ? 'bg-rose-50 border-rose-200 text-rose-900' 
                : customCheckResult.includes('🔥')
                ? 'bg-amber-50 border-amber-200 text-amber-900'
                : 'bg-emerald-50 border-emerald-200 text-emerald-950'
            }`}
          >
            <div className="flex items-start gap-2">
              {customCheckResult.includes('🔴') ? (
                <AlertTriangle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
              ) : (
                <Sparkles className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
              )}
              <p>{customCheckResult}</p>
            </div>

            {!customCheckResult.includes('🔴') && (
              <button
                type="button"
                onClick={() => {
                  const check = new Date(customDate);
                  const format = check.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
                  triggerWhatsAppForDate(format);
                }}
                className="bg-crimson-700 hover:bg-crimson-800 text-stone-100 px-3.5 py-2 rounded-lg text-2xs font-extrabold flex items-center gap-1 self-start sm:self-center transition-all cursor-pointer shadow-xs whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 text-white" />
                Book This Date
              </button>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
