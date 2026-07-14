import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Search, User, Compass, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { ClassAcademicData } from '../data/mockAcademics';

interface AcademicsOverviewProps {
  academicsData: ClassAcademicData[];
  onClassSelect: (classId: string) => void;
}

export function AcademicsOverview({ academicsData = [], onClassSelect }: AcademicsOverviewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'kg' | 'primary' | 'secondary'>('all');

  const filteredClasses = academicsData.filter((cls) => {
    const matchesSearch = cls.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (cls.classTeacher?.name || '').toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeFilter === 'all') return matchesSearch;
    if (activeFilter === 'kg') return matchesSearch && (cls.id === 'Nursery' || cls.id === 'LKG' || cls.id === 'UKG');
    if (activeFilter === 'primary') {
      const num = parseInt(cls.id.replace('Class-', ''));
      return matchesSearch && !isNaN(num) && num <= 5;
    }
    if (activeFilter === 'secondary') {
      const num = parseInt(cls.id.replace('Class-', ''));
      return matchesSearch && !isNaN(num) && num > 5;
    }
    return matchesSearch;
  });

  return (
    <div id="academics-overview-section" className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="bg-kvn-primary/10 text-kvn-primary font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            Empowering Minds
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mt-3">
            Academic Programs
          </h1>
          <p className="text-lg text-slate-600 mt-4 leading-relaxed">
            Following <strong className="text-kvn-primary">AP State Board (APSCERT/APSSC) standards</strong>, offering structured holistic learning from kindergarten to senior grades. Explore class portals below.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Classes' },
              { id: 'kg', label: 'Kindergarten (Nurs-UKG)' },
              { id: 'primary', label: 'Primary (Classes 1-5)' },
              { id: 'secondary', label: 'High School (Classes 6-12)' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  activeFilter === tab.id
                    ? 'bg-kvn-primary text-white shadow-md shadow-kvn-primary/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search class or mentor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-kvn-primary md:text-sm outline-none transition-all placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredClasses.map((cls, index) => (
            <motion.div
              key={cls.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              onClick={() => onClassSelect(cls.id)}
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-kvn-primary/30 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-kvn-primary/10 text-kvn-primary p-3 rounded-2xl group-hover:bg-kvn-primary group-hover:text-white transition-all">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-extrabold text-kvn-secondary bg-orange-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {cls.academicYear}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-kvn-primary transition-colors">
                  {cls.name}
                </h3>
                <p className="text-xs text-slate-500 font-semibold mt-1">
                  AP State Syllabus Curriculum
                </p>

                <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                  <div className="flex items-center gap-2.5 text-slate-700">
                    <User className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="text-xs font-semibold truncate">
                      Mentor: <strong className="text-slate-900 font-bold">{cls.classTeacher?.name || 'TBD'}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-500 text-xs">
                    <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>6-Day Academic Timetable</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs font-bold text-kvn-primary pt-3 border-t border-slate-50 group-hover:translate-x-1 transition-transform">
                <span>View Class Portal</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}

          {filteredClasses.length === 0 && (
            <div className="col-span-full py-16 text-center bg-white border border-dashed border-slate-200 rounded-2xl">
              <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-lg font-bold text-slate-800">No Program Matches</p>
              <p className="text-sm text-slate-500">We couldn't find any classes matching "{searchQuery}"</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
