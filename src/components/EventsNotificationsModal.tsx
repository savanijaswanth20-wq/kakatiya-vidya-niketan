import React, { useState, useEffect } from 'react';
import { 
  X, 
  Calendar as CalendarIcon, 
  MapPin, 
  Clock, 
  Tag, 
  Bell, 
  Search, 
  Filter, 
  Share2, 
  Download, 
  ArrowRight, 
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Info,
  CalendarCheck,
  LayoutGrid,
  List,
  AlertTriangle,
  Archive,
  BookOpen,
  Sparkles,
  Printer
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SchoolEvent } from '../types';
import { MOCK_EVENTS } from '../data/mockEvents';

interface EventsNotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES = [
  { id: 'All', label: 'All Announcements' },
  { id: 'PTM', label: 'Parent-Teacher Meet (PTM)' },
  { id: 'Exams', label: 'Examinations' },
  { id: 'Cultural', label: 'Cultural Fests' },
  { id: 'Sports', label: 'Sports & Games' },
  { id: 'Annual Day', label: 'Annual Day' },
  { id: 'Workshops', label: 'Workshops & Labs' },
  { id: 'Competitions', label: 'Competitions' },
  { id: 'Holidays', label: 'Holidays' },
  { id: 'Circulars', label: 'Official Circulars' },
  { id: 'Admissions', label: 'Admissions' }
];

export function EventsNotificationsModal({ isOpen, onClose }: EventsNotificationsModalProps) {
  const [events, setEvents] = useState<SchoolEvent[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'calendar'>('grid');
  const [showArchived, setShowArchived] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<SchoolEvent | null>(null);
  
  // Calendar Navigation
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 21)); // Pin around June 21, 2026 metadata date
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  // Live countdown state
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [nextEvent, setNextEvent] = useState<SchoolEvent | null>(null);

  // Load events
  const loadEventsData = () => {
    const saved = localStorage.getItem('kvnSchoolEvents');
    if (saved) {
      const parsed: SchoolEvent[] = JSON.parse(saved);
      const filtered = parsed.filter(e => e.id !== 'EVT-103');
      if (parsed.length !== filtered.length) {
        localStorage.setItem('kvnSchoolEvents', JSON.stringify(filtered));
      }
      setEvents(filtered);
    } else {
      localStorage.setItem('kvnSchoolEvents', JSON.stringify(MOCK_EVENTS));
      setEvents(MOCK_EVENTS);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadEventsData();
      
      // Register listener for admin changes
      const handleUpdate = () => loadEventsData();
      window.addEventListener('kvnEventsUpdated', handleUpdate);
      return () => window.removeEventListener('kvnEventsUpdated', handleUpdate);
    }
  }, [isOpen]);

  // Find nearest upcoming event for countdown
  useEffect(() => {
    if (events.length === 0) return;
    
    const todayStr = '2026-06-21'; // metadata current date reference
    
    const upcoming = events
      .filter(e => e.isPublished && e.date >= todayStr)
      .sort((a, b) => a.date.localeCompare(b.date));
      
    if (upcoming.length > 0) {
      setNextEvent(upcoming[0]);
    } else {
      setNextEvent(null);
    }
  }, [events]);

  // Real-time ticking countdown simulation centered on June 21, 2026 
  useEffect(() => {
    if (!nextEvent) return;

    const timer = setInterval(() => {
      const targetTime = new Date(`${nextEvent.date}T${nextEvent.time.includes('AM') || nextEvent.time.includes('PM') ? nextEvent.time.split(' - ')[0] : '09:00 AM'}`).getTime();
      // Simulate ticking forward from virtual date June 21, 2026
      const simulatedNow = new Date().getTime(); // Standard real-time fallback ticks cleanly
      
      // Since virtual date is in 2026, let's parse difference
      const targetDate = new Date(nextEvent.date + 'T09:30:00');
      const virtualNow = new Date();
      // Force virtual date calculation to match June 2026 timeline
      virtualNow.setFullYear(2026, 5, 21); // June 21, 2026
      
      const diff = targetDate.getTime() - virtualNow.getTime();
      
      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setCountdown({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [nextEvent]);

  if (!isOpen) return null;

  const todayStr = '2026-06-21';

  // Filters logic
  const filteredEvents = events.filter(evt => {
    // Check publication
    if (!evt.isPublished) return false;

    // Past vs Future
    const isPast = evt.date < todayStr;
    if (showArchived) {
      if (!isPast) return false;
    } else {
      if (isPast) return false;
    }

    // Category Filter
    if (selectedCategory !== 'All' && evt.category !== selectedCategory) return false;

    // Calendar Specific Day filter
    if (viewMode === 'calendar' && selectedDay !== null) {
      const dayStr = String(selectedDay).padStart(2, '0');
      const monthStr = String(currentDate.getMonth() + 1).padStart(2, '0');
      const yearStr = String(currentDate.getFullYear());
      const selectedDateString = `${yearStr}-${monthStr}-${dayStr}`;
      if (evt.date !== selectedDateString) return false;
    }

    // Search Query
    const query = searchQuery.toLowerCase().trim();
    if (query) {
      const matchTitle = evt.title.toLowerCase().includes(query);
      const matchDesc = evt.description.toLowerCase().includes(query);
      const matchVenue = evt.venue.toLowerCase().includes(query);
      return matchTitle || matchDesc || matchVenue;
    }

    return true;
  });

  // Highlight urgent and important announcements
  const urgentNotices = events.filter(e => e.isPublished && e.priority === 'Urgent' && e.date >= todayStr);

  // Calendar calculations
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDayIndex = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());
  
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedDay(null);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedDay(null);
  };

  // Helper to get events count on a specific date
  const getEventsOnDate = (dayNum: number) => {
    const dayStr = String(dayNum).padStart(2, '0');
    const monthStr = String(currentDate.getMonth() + 1).padStart(2, '0');
    const yearStr = String(currentDate.getFullYear());
    const dateStr = `${yearStr}-${monthStr}-${dayStr}`;
    return events.filter(e => e.isPublished && e.date === dateStr);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 backdrop-blur-md overflow-y-auto px-4 py-6">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        className="bg-slate-50 rounded-2xl shadow-3xl max-w-6xl w-full max-h-[92vh] overflow-hidden flex flex-col border border-slate-200"
      >
        {/* Header Section */}
        <div className="bg-gradient-to-r from-kvn-primary to-[#1e40af] text-white p-6 relative overflow-hidden shrink-0">
          {/* Ambient graphic */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
          
          <div className="flex justify-between items-start relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-kvn-secondary shadow-inner">
                <Bell className="w-6 h-6 animate-swing" />
              </div>
              <div>
                <span className="bg-kvn-secondary/20 border border-kvn-secondary/30 text-kvn-secondary text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase">
                  Notice Board
                </span>
                <h2 className="text-2xl md:text-3xl font-display font-bold mt-1 tracking-tight" id="modal-notification-board-heading">Notification Board</h2>
                <p className="text-xs text-blue-200">Kakatiya Vidyaniketan Info Desk • Current Date: June 21, 2026</p>
              </div>
            </div>
            
            <button 
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white transition-all shadow-sm"
              id="close-events-btn"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Dynamic Countdown Header for Nearest Urgent Event */}
        {nextEvent && !showArchived && (
          <div className="bg-amber-500 text-white px-6 py-3.5 flex flex-col md:flex-row justify-between items-center gap-3 shadow-md shrink-0 border-b border-amber-600">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-red-600 animate-ping shrink-0" />
              <p className="text-sm font-bold tracking-tight">
                UPCOMING: <span className="underline font-extrabold">{nextEvent.title}</span> ({nextEvent.date})
              </p>
            </div>
            {/* Countdown timer values */}
            <div className="flex gap-2 text-xs font-mono font-bold">
              <div className="bg-amber-600 px-2.5 py-1 rounded shadow-inner flex items-center gap-1">
                <span className="text-sm">{String(countdown.days).padStart(2, '0')}</span><span>Days</span>
              </div>
              <div className="bg-amber-600 px-2.5 py-1 rounded shadow-inner flex items-center gap-1">
                <span className="text-sm">{String(countdown.hours).padStart(2, '0')}</span><span>Hrs</span>
              </div>
              <div className="bg-amber-600 px-2.5 py-1 rounded shadow-inner flex items-center gap-1">
                <span className="text-sm">{String(countdown.minutes).padStart(2, '0')}</span><span>Min</span>
              </div>
              <div className="bg-amber-600 px-2.5 py-1 rounded shadow-inner flex items-center gap-1">
                <span className="text-sm">{String(countdown.seconds).padStart(2, '0')}</span><span>Sec</span>
              </div>
            </div>
          </div>
        )}

        {/* Live Urgent announcements ticker if any */}
        {urgentNotices.length > 0 && !showArchived && (
          <div className="bg-red-50 border-b border-red-200 px-6 py-2.5 flex items-center gap-2 shrink-0">
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
            <span className="text-xs font-extrabold text-red-700 tracking-wider uppercase shrink-0">CRITICAL:</span>
            <div className="overflow-hidden relative w-full h-5 text-xs text-red-800 font-semibold">
              <div className="absolute animate-[marquee_25s_linear_infinite] whitespace-nowrap pl-[100%] flex gap-12">
                {urgentNotices.map((n, i) => (
                  <span key={i} className="hover:underline cursor-pointer" onClick={() => setSelectedEvent(n)}>
                    ⚠️ {n.title} on {n.date} at {n.venue} ({n.time})
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Filters and Search Bar Container */}
        <div className="bg-white p-5 border-b border-gray-200 flex flex-col md:flex-row gap-4 items-center justify-between shrink-0 shadow-sm">
          {/* Search Box inputs */}
          <div className="relative w-full md:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search notices, events, venues..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-kvn-primary focus:border-kvn-primary outline-none transition-all"
            />
          </div>

          {/* Quick toggle filters */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {/* List/Grid View mode switch */}
            <div className="bg-gray-100 p-0.5 rounded-xl border border-gray-200 flex shrink-0 mr-2">
              <button
                onClick={() => { setViewMode('grid'); setSelectedDay(null); }}
                className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-kvn-primary' : 'text-gray-500 hover:text-gray-900'}`}
                title="Grid presentation"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => { setViewMode('list'); setSelectedDay(null); }}
                className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-kvn-primary' : 'text-gray-500 hover:text-gray-900'}`}
                title="List noticeboard presentation"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`p-1.5 rounded-lg transition-all ${viewMode === 'calendar' ? 'bg-white shadow-sm text-kvn-primary' : 'text-gray-500 hover:text-gray-900'}`}
                title="Calendar Grid presentation"
              >
                <CalendarIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Active vs Archived toggling */}
            <div className="bg-gray-100 p-0.5 rounded-xl border border-gray-200 flex shrink-0 mr-2">
              <button
                onClick={() => { setShowArchived(false); setSelectedDay(null); }}
                className={`text-xs px-3 py-1.5 rounded-lg font-bold transition-all ${!showArchived ? 'bg-white text-kvn-primary shadow-sm' : 'text-gray-500'}`}
              >
                Active
              </button>
              <button
                onClick={() => { setShowArchived(true); setSelectedDay(null); }}
                className={`text-xs px-3 py-1.5 rounded-lg font-bold transition-all ${showArchived ? 'bg-white text-kvn-primary shadow-sm animate-pulse' : 'text-gray-500'}`}
              >
                <span className="flex items-center gap-1"><Archive className="w-3 h-3" /> Past</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Main Area */}
        <div className="flex-grow overflow-y-auto p-6 bg-slate-50 flex flex-col md:flex-row gap-6">
          
          {/* Categories Sidebar List */}
          <div className="w-full md:w-56 shrink-0 space-y-1.5 print:hidden">
            <span className="text-[10px] font-extrabold text-gray-400 tracking-widest uppercase px-3 block mb-1">
              Filter by Category
            </span>
            <div className="flex md:flex-col overflow-x-auto gap-1 hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
              {CATEGORIES.map(cat => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => { setSelectedCategory(cat.id); setSelectedDay(null); }}
                    className={`text-left text-xs px-4 py-2.5 rounded-xl font-semibold transition-all shrink-0 md:w-full flex items-center justify-between ${
                      isSelected 
                        ? 'bg-kvn-primary text-white shadow-md' 
                        : 'bg-white hover:bg-slate-100 text-gray-700 border border-gray-200/60'
                    }`}
                  >
                    <span>{cat.label}</span>
                    {isSelected && <Sparkles className="w-3 h-3 text-kvn-secondary hidden md:block" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Events Listings / Layout content views */}
          <div className="flex-grow">
            {viewMode === 'calendar' ? (
              /* CALENDAR VIEW SECTION */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Visual Calendar Grid Card */}
                <div className="lg:col-span-7 bg-white p-5 rounded-2xl shadow-md border border-gray-100">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-bold text-gray-800 text-sm">
                      {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                    </h4>
                    <div className="flex gap-1.5">
                      <button onClick={prevMonth} className="p-1 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors">
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button onClick={nextMonth} className="p-1 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 text-center font-bold text-xs text-gray-400 border-b pb-2 mb-2">
                    <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1.5 text-center">
                    {/* Blank spaces for preceding month overlap */}
                    {Array.from({ length: firstDayIndex }).map((_, idx) => (
                      <div key={`blank-${idx}`} className="h-10 text-transparent" />
                    ))}

                    {/* Numeric Days */}
                    {Array.from({ length: daysInMonth }).map((_, idx) => {
                      const dayNum = idx + 1;
                      const dayEvents = getEventsOnDate(dayNum);
                      const isSelected = selectedDay === dayNum;
                      
                      // Highlight metadata reference day June 21, 2026
                      const isCurrentMDate = currentDate.getFullYear() === 2026 && currentDate.getMonth() === 5 && dayNum === 21;

                      return (
                        <button
                          key={`day-${dayNum}`}
                          onClick={() => setSelectedDay(isSelected ? null : dayNum)}
                          className={`h-10 rounded-xl relative flex flex-col items-center justify-center font-bold text-xs transition-all ${
                            isSelected 
                              ? 'bg-kvn-secondary text-white ring-2 ring-amber-300 shadow' 
                              : isCurrentMDate 
                                ? 'bg-blue-50 text-kvn-primary ring-1 ring-blue-300'
                                : 'bg-slate-50 hover:bg-[#1E3A8A]/5 text-gray-700'
                          }`}
                        >
                          <span>{dayNum}</span>
                          
                          {/* Circle pointer indicators for event counts */}
                          {dayEvents.length > 0 && (
                            <span className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${
                              isSelected 
                                ? 'bg-white' 
                                : dayEvents.some(d => d.priority === 'Urgent') ? 'bg-red-500' : 'bg-[#1E3A8A]'
                            }`} />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-500 font-semibold">
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-red-500 rounded-full inline-block" /> Urgent Event</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-[#1E3A8A] rounded-full inline-block" /> Regular Event</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-amber-500 rounded-full inline-block" /> Selected Day</span>
                  </div>
                </div>

                {/* Day Specific Events list */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="bg-slate-100 px-4 py-2.5 rounded-xl flex items-center justify-between border border-gray-200">
                    <span className="text-xs font-bold text-gray-600">
                      {selectedDay 
                        ? `Events on June ${selectedDay}, 2026` 
                        : 'Select any calendar day to show events'}
                    </span>
                    {selectedDay && (
                      <button onClick={() => setSelectedDay(null)} className="text-xs text-kvn-primary hover:underline font-bold">
                        Clear filter
                      </button>
                    )}
                  </div>

                  {filteredEvents.length === 0 ? (
                    <div className="bg-white p-8 rounded-2xl border text-center text-gray-500">
                      <CalendarCheck className="w-10 h-10 mx-auto text-gray-300 mb-2" />
                      <p className="text-xs font-semibold">No planned events on this selected date.</p>
                    </div>
                  ) : (
                    filteredEvents.map((evt) => (
                      <EventMiniCard key={evt.id} evt={evt} onOpen={() => setSelectedEvent(evt)} />
                    ))
                  )}
                </div>

              </div>
            ) : (
              /* LIST AND GRID VIEWS */
              <div>
                {filteredEvents.length === 0 ? (
                  <div className="bg-white p-12 rounded-2xl border text-center text-gray-500 max-w-lg mx-auto mt-6">
                    <Bell className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                    <p className="text-sm font-bold text-slate-700">No Announcements Found</p>
                    <p className="text-xs mt-1 text-slate-400">There are no events matching your selected category, search keyword, or status.</p>
                  </div>
                ) : (
                  <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-5' : 'space-y-4'}>
                    {filteredEvents.map((evt) => (
                      <EventBoardCard key={evt.id} evt={evt} isList={viewMode === 'list'} onOpen={() => setSelectedEvent(evt)} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

        {/* Footer (Hidden in print) */}
        <div className="p-4 bg-white border-t border-gray-200 flex justify-between items-center shrink-0 text-xs text-gray-500 print:hidden font-semibold">
          <span className="flex items-center gap-1"><Info className="w-3.5 h-3.5 text-kvn-primary" /> Active events are pinned until they end</span>
          <span>Contact desk: phone +91 90300 88545</span>
        </div>
      </motion.div>

      {/* READ MORE MODAL DRAWER INSIDE */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 backdrop-blur-sm px-4 py-8">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col relative overflow-hidden"
            >
              {/* Event Image Banner */}
              <div className="relative h-48 md:h-56 bg-slate-900 border-b w-full overflow-hidden shrink-0">
                {selectedEvent.image ? (
                  <img 
                    src={selectedEvent.image} 
                    alt={selectedEvent.title} 
                    className="w-full h-full object-cover brightness-75"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1E3A8A] to-[#1e40af]">
                    <Bell className="w-16 h-16 text-white/10" />
                  </div>
                )}

                {/* Badges Overlay */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full text-white uppercase tracking-wider ${
                    selectedEvent.priority === 'Urgent' ? 'bg-red-600' : selectedEvent.priority === 'Important' ? 'bg-amber-500' : 'bg-blue-600'
                  }`}>
                    {selectedEvent.priority}
                  </span>
                  <span className="text-[10px] bg-white/90 text-kvn-primary font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {selectedEvent.category}
                  </span>
                </div>

                <button
                  onClick={() => setSelectedEvent(null)}
                  className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white rounded-full p-1.5 transition-all outline-none"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Event Details Content */}
              <div className="p-6 md:p-8 flex-grow overflow-y-auto space-y-5">
                <div>
                  <span className="text-[10px] text-gray-400 font-mono font-bold uppercase block tracking-wider">{selectedEvent.id} • Posted recently</span>
                  <h3 className="text-xl md:text-2xl font-bold font-display text-gray-900 mt-1 leading-tight">{selectedEvent.title}</h3>
                </div>

                {/* Meta details bar */}
                <div className="grid grid-cols-2 gap-4 border-y border-gray-100 py-3 text-xs text-gray-600">
                  <div className="flex items-center gap-2 font-semibold">
                    <CalendarIcon className="w-4 h-4 text-kvn-primary" />
                    <div>
                      <p className="text-[10px] text-gray-400">DATE</p>
                      <p className="text-gray-900 font-bold">{selectedEvent.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 font-semibold">
                    <Clock className="w-4 h-4 text-kvn-primary" />
                    <div>
                      <p className="text-[10px] text-gray-400">TIME</p>
                      <p className="text-gray-900 font-bold">{selectedEvent.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 col-span-2 font-semibold">
                    <MapPin className="w-4 h-4 text-kvn-primary" />
                    <div>
                      <p className="text-[10px] text-gray-400">VENUE LOCATION</p>
                      <p className="text-gray-900 font-bold">{selectedEvent.venue}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-bold text-gray-500 block uppercase tracking-wider">Announcement Details</span>
                  <p className="text-sm font-sans leading-relaxed text-gray-700 whitespace-pre-line">{selectedEvent.description}</p>
                </div>

                {selectedEvent.pdfUrl && (
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-800">Circular Attachment</p>
                        <p className="text-[10px] text-gray-400 truncate max-w-xs">{selectedEvent.pdfUrl}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => alert(`Beginning download of circular file: ${selectedEvent.pdfUrl}`)}
                      className="bg-kvn-primary text-white hover:bg-kvn-primary-light text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all"
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  </div>
                )}
              </div>

              {/* Read More Dialog Footer Actions */}
              <div className="p-4 bg-slate-50 border-t border-gray-100 flex justify-end gap-3 shrink-0">
                <button
                  onClick={() => {
                    window.print();
                  }}
                  className="bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all"
                >
                  <Printer className="w-4 h-4" /> Print Notice
                </button>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="bg-kvn-primary text-white hover:bg-kvn-primary-light text-xs font-bold px-5 py-2 rounded-xl transition-all"
                >
                  Close Notice
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

/* MINI COMPONENT FOR CALENDAR DAY SELECTION LIST */
function EventMiniCard({ evt, onOpen }: { key?: any; evt: SchoolEvent; onOpen: () => void }) {
  return (
    <div 
      onClick={onOpen}
      className={`p-3 bg-white border rounded-xl hover:shadow-md transition-all cursor-pointer flex gap-3 items-center group ${
        evt.priority === 'Urgent' ? 'border-l-4 border-l-red-500' : evt.priority === 'Important' ? 'border-l-4 border-l-amber-500' : 'border-l-4 border-l-blue-500'
      }`}
    >
      <div className="flex-grow min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{evt.category}</span>
          <span className={`text-[8px] font-bold px-1.5 py-0.2 rounded-full ${
            evt.priority === 'Urgent' ? 'bg-red-50 text-red-500' : evt.priority === 'Important' ? 'bg-amber-50 text-amber-600' : 'bg-blue-55 text-blue-600'
          }`}>{evt.priority}</span>
        </div>
        <h5 className="text-xs font-bold text-gray-800 group-hover:text-kvn-primary truncate">{evt.title}</h5>
        <p className="text-[10px] text-gray-500 flex items-center gap-1 mt-0.5"><Clock className="w-3 h-3 text-gray-400" /> {evt.time}</p>
      </div>
      <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-kvn-primary group-hover:translate-x-0.5 transition-all" />
    </div>
  );
}

/* EVENT HIGHLIGHT CARD COMPONENT */
function EventBoardCard({ evt, isList, onOpen }: { key?: any; evt: SchoolEvent; isList: boolean; onOpen: () => void }) {
  
  if (isList) {
    return (
      <div 
        onClick={onOpen}
        className="bg-white p-4 rounded-xl border border-gray-200/80 shadow-sm flex flex-col md:flex-row gap-4 items-start justify-between cursor-pointer group hover:shadow-md hover:border-kvn-primary/40 transition-all border-l-4"
        style={{ borderLeftColor: evt.priority === 'Urgent' ? '#DC2626' : evt.priority === 'Important' ? '#D97706' : '#1E3A8A' }}
      >
        <div className="flex-grow min-w-0">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="text-[10px] bg-slate-100 text-[#1E3A8A] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              {evt.category}
            </span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
              evt.priority === 'Urgent' ? 'bg-red-50 text-red-600' : evt.priority === 'Important' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
            }`}>
              {evt.priority}
            </span>
            <span className="text-[10px] text-gray-400 font-mono font-bold ml-auto">{evt.id}</span>
          </div>
          <h4 className="text-sm font-extrabold text-gray-900 group-hover:text-kvn-primary transition-colors leading-snug">{evt.title}</h4>
          <p className="text-xs text-gray-500 line-clamp-1 mt-1 leading-relaxed">{evt.description}</p>
          
          <div className="flex flex-wrap items-center gap-4 text-[11px] text-gray-500 mt-3 font-semibold">
            <span className="flex items-center gap-1"><CalendarIcon className="w-3.5 h-3.5 text-kvn-primary" /> {evt.date}</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-kvn-primary" /> {evt.time}</span>
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-kvn-primary" /> {evt.venue}</span>
          </div>
        </div>
        <button className="bg-slate-50 text-kvn-primary group-hover:bg-kvn-primary group-hover:text-white px-3.5 py-1.5 rounded-lg border border-gray-150 transition-all text-[11px] font-bold self-end md:self-center shrink-0">
          Read Notice
        </button>
      </div>
    );
  }

  // STANDARD GRID PRESENTATION
  return (
    <div 
      onClick={onOpen}
      className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-kvn-primary/30 cursor-pointer overflow-hidden flex flex-col justify-between group transition-all"
    >
      <div>
        {/* Poster image banner */}
        <div className="relative h-40 bg-slate-900 overflow-hidden">
          {evt.image ? (
            <img 
              src={evt.image} 
              alt={evt.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-kvn-primary/40 to-slate-950 flex items-center justify-center text-white/5 font-bold text-4xl uppercase select-none">
              {evt.category}
            </div>
          )}

          {/* Absolute Tags */}
          <div className="absolute top-3 left-3 flex gap-1.5">
            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full text-white uppercase tracking-wider ${
              evt.priority === 'Urgent' ? 'bg-red-600' : evt.priority === 'Important' ? 'bg-amber-500' : 'bg-blue-600'
            }`}>
              {evt.priority}
            </span>
          </div>

          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            {evt.category}
          </div>
        </div>

        {/* Info card */}
        <div className="p-5">
          <span className="text-[10px] text-gray-400 font-mono font-semibold uppercase">{evt.id} • Pinned Notice</span>
          <h4 className="text-sm font-extrabold text-gray-900 group-hover:text-[#1E3A8A] transition-colors mt-0.5 line-clamp-1 leading-snug">
            {evt.title}
          </h4>
          <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
            {evt.description}
          </p>
        </div>
      </div>

      {/* Meta grid layout footer info */}
      <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between">
        <div className="text-[10px] text-gray-500 font-bold space-y-0.5">
          <span className="flex items-center gap-1"><CalendarIcon className="w-3.5 h-3.5 text-kvn-secondary" /> {evt.date}</span>
          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-kvn-secondary" /> {evt.venue}</span>
        </div>
        <button className="text-xs font-bold text-kvn-primary hover:text-kvn-secondary flex items-center gap-1 transition-colors">
          Read details <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}
