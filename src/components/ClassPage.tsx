import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, Calendar, FileText, Download, Bell, BookOpen, 
  User, Award, Clock, FileSpreadsheet, CheckCircle, Flame, ExternalLink
} from 'lucide-react';
import { ClassAcademicData } from '../data/mockAcademics';

interface ClassPageProps {
  classData: ClassAcademicData;
  onBack: () => void;
  classesList: ClassAcademicData[];
  onClassChange?: (classId: string) => void;
}

export function ClassPage({ classData, onBack, classesList = [], onClassChange }: ClassPageProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'timetable' | 'faculty' | 'materials' | 'exams'>('overview');

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation / Switcher breadcrumb */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-bold bg-white px-4 py-2 border border-slate-100 rounded-xl hover:bg-slate-50 hover:text-kvn-primary transition-all text-slate-700 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Academics
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Switch Class:</span>
            <select
              value={classData.id}
              onChange={(e) => onClassChange && onClassChange(e.target.value)}
              className="bg-white border border-slate-200 text-sm font-bold rounded-xl px-3 py-1.5 focus:ring-2 focus:ring-kvn-primary outline-none text-slate-800 shadow-sm cursor-pointer"
            >
              {classesList.map((cls, idx) => (
                <option key={`${cls.id}-${idx}`} value={cls.id}>
                  {cls.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Hero Class Banner Card */}
        <div className="bg-gradient-to-r from-teal-800 to-indigo-900 rounded-3xl text-white p-6 md:p-10 shadow-xl mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 relative overflow-hidden">
          <div className="absolute right-0 top-0 opacity-10 transform translate-x-12 -translate-y-12">
            <BookOpen className="w-96 h-96" />
          </div>

          <div className="relative z-10">
            <span className="text-xs font-extrabold uppercase tracking-widest bg-teal-400/20 text-teal-300 border border-teal-400/30 px-3 py-1 rounded-full">
              AP State Board (APSCERT) Standard
            </span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mt-3">
              {classData.name} Academic Portal
            </h1>
            <p className="text-indigo-100 mt-2 text-sm md:text-base max-w-xl font-medium">
              Welcome to the centralized e-classroom portal for {classData.name}. Parents and pupils can access schedule charts, announcements, and syllabus blueprints directly below.
            </p>
            <div className="flex flex-wrap gap-4 mt-4">
              <span className="inline-flex items-center gap-1.5 text-xs bg-white/10 px-3 py-1.5 rounded-xl font-bold">
                <Calendar className="w-3.5 h-3.5 text-teal-300" />
                Session: {classData.academicYear}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs bg-white/10 px-3 py-1.5 rounded-xl font-bold">
                <Flame className="w-3.5 h-3.5 text-orange-300" />
                {classData.subjects.length} Subjects
              </span>
            </div>
          </div>

          {/* Class Teacher Badge */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl flex items-center gap-4 relative z-10 w-full md:w-auto shrink-0">
            <img
              src={classData.classTeacher?.photoUrl || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80"}
              alt={classData.classTeacher?.name || "Teacher"}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-full object-cover border-2 border-teal-400 shrink-0"
            />
            <div className="overflow-hidden max-w-[200px]">
              <p className="text-[10px] text-teal-300 font-extrabold uppercase tracking-wider">Class Advisor</p>
              <h4 className="text-base font-black truncate leading-snug">{classData.classTeacher?.name || "TBD"}</h4>
              <p className="text-xs text-indigo-100 truncate mt-0.5">{classData.classTeacher?.qualification || ""}</p>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-slate-200 overflow-x-auto pb-1 gap-2 mb-8">
          {[
            { id: 'overview', label: 'Overview & Syllabus', icon: <BookOpen className="w-4 h-4" /> },
            { id: 'timetable', label: 'Timetable', icon: <Clock className="w-4 h-4" /> },
            { id: 'faculty', label: 'Subject Faculty', icon: <User className="w-4 h-4" /> },
            { id: 'materials', label: 'Study Downloads', icon: <FileText className="w-4 h-4" /> },
            { id: 'exams', label: 'Exam Schedules', icon: <Award className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 whitespace-nowrap px-5 py-3.5 border-b-2 font-bold text-sm transition-all focus:outline-none ${
                activeTab === tab.id
                  ? 'border-kvn-primary text-kvn-primary bg-kvn-primary/5 rounded-t-xl'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Announcements & Syllabus Overview */}
              <div className="lg:col-span-2 space-y-8">
                {/* School Announcements */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="bg-orange-50 text-orange-600 p-2 rounded-xl">
                      <Bell className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">Class Board Announcements</h2>
                  </div>
                  <div className="space-y-4">
                    {(classData.announcements || []).map((ann, idx) => (
                      <div key={`${ann.id}-${idx}`} className="p-4 bg-orange-50/50 border border-orange-100/50 rounded-xl">
                        <div className="flex justify-between items-start gap-4">
                          <h4 className="font-bold text-slate-900">{ann.title}</h4>
                          <span className="text-[10px] font-bold text-slate-500 bg-white border border-slate-100 px-2.5 py-1 rounded-md shrink-0">
                            {ann.date}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 mt-2 whitespace-normal leading-relaxed">{ann.content}</p>
                      </div>
                    ))}
                    {(classData.announcements || []).length === 0 && (
                      <p className="text-sm text-slate-500 text-center py-6">No current class announcements pinned.</p>
                    )}
                  </div>
                </div>

                {/* Syllabus Curriculum Block */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="bg-emerald-50 text-emerald-600 p-2 rounded-xl">
                      <FileSpreadsheet className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">Curricula & Syllabus Summary</h2>
                  </div>
                  <div className="space-y-6">
                    {(classData.subjects || []).map((subj, idx) => (
                      <div key={`${subj.name}-${idx}`} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 p-4 border border-slate-50 rounded-xl hover:bg-slate-50 transition-colors">
                        <div className="max-w-md">
                          <h3 className="font-bold text-slate-900 text-base">{subj.name}</h3>
                          <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-extrabold">APSCERT Pattern</p>
                          <p className="text-sm text-slate-600 mt-2 leading-relaxed">{subj.syllabusOverview}</p>
                        </div>
                        <div className="bg-slate-100/60 p-3 rounded-xl flex items-center gap-3 w-full sm:w-auto sm:max-w-xs self-start">
                          <img
                            src={subj.teacher?.photoUrl || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80"}
                            alt={subj.teacher?.name || "Teacher"}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-full object-cover shrink-0 border border-white shadow"
                          />
                          <div className="overflow-hidden">
                            <h4 className="text-xs font-bold text-slate-800 truncate">{subj.teacher?.name || "TBD"}</h4>
                            <p className="text-[10px] text-slate-500 truncate">{subj.teacher?.qualification || ""}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Class info cards */}
              <div className="space-y-6">
                {/* Advisor Bio Contact card */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center">
                  <img
                    src={classData.classTeacher?.photoUrl || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80"}
                    alt={classData.classTeacher?.name || "Teacher"}
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 rounded-full object-cover border-4 border-slate-100 mx-auto mb-4 shadow"
                  />
                  <h3 className="text-lg font-extrabold text-slate-800 leading-tight">{classData.classTeacher?.name || "TBD Teacher"}</h3>
                  <p className="text-xs text-kvn-secondary font-bold mt-1 uppercase tracking-widest">{classData.classTeacher?.designation || ""}</p>
                  <p className="text-xs text-slate-500 mt-2 bg-slate-50 py-2 px-3 rounded-lg font-semibold inline-block">
                    {classData.classTeacher?.qualification || ""}
                  </p>
                  <div className="mt-4 pt-4 border-t border-slate-50 space-y-3 text-left">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Class Advisor:</span>
                      <span className="font-bold text-slate-800">{classData.name}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">AP State Syllabus:</span>
                      <span className="font-bold text-emerald-600 inline-flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Yes
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Weekly Classes:</span>
                      <span className="font-bold text-slate-800">48 Periods</span>
                    </div>
                  </div>
                </div>

                {/* Info Card Fast Contacts */}
                <div className="bg-indigo-900 text-white p-6 rounded-2xl relative overflow-hidden shadow-md">
                  <div className="absolute right-0 bottom-0 opacity-10">
                    <User className="w-32 h-32" />
                  </div>
                  <h4 className="font-bold text-lg mb-2">Need Consultation?</h4>
                  <p className="text-xs text-indigo-200 leading-relaxed max-w-[220px]">
                    Parents wishing to connect with subject mentors can trigger appointment slots during school council hours.
                  </p>
                  <button className="bg-white/13 border border-white/20 text-white mt-4 w-full py-2.5 rounded-xl text-xs font-bold hover:bg-white/20 transition-all">
                    Reach Out School Desk
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'timetable' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Weekly Schedule Chart</h2>
                  <p className="text-sm text-slate-500 mt-0.5">Classes scheduled Monday through Saturday</p>
                </div>
                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Normal Timings: 08:30 AM - 04:00 PM
                </span>
              </div>

              <div className="overflow-x-auto border border-slate-100 rounded-xl">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Period Details</th>
                      <th className="px-4 py-4 font-bold text-xs uppercase tracking-wider text-center">Monday</th>
                      <th className="px-4 py-4 font-bold text-xs uppercase tracking-wider text-center">Tuesday</th>
                      <th className="px-4 py-4 font-bold text-xs uppercase tracking-wider text-center">Wednesday</th>
                      <th className="px-4 py-4 font-bold text-xs uppercase tracking-wider text-center">Thursday</th>
                      <th className="px-4 py-4 font-bold text-xs uppercase tracking-wider text-center">Friday</th>
                      <th className="px-4 py-4 font-bold text-xs uppercase tracking-wider text-center">Saturday</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(classData.timetable || []).map((row, idx) => {
                      // Insert Lunch Break after period 4
                      const isLunchRow = idx === 4;
                      return (
                        <React.Fragment key={`${row.period}-${idx}`}>
                          {isLunchRow && (
                            <tr key={`lunch-break-${idx}`} className="bg-slate-50/50">
                              <td className="px-6 py-2.5 font-semibold text-xs text-slate-500 uppercase tracking-wider">
                                12:00 PM - 12:45 PM
                              </td>
                              <td colSpan={6} className="text-center font-extrabold text-xs text-slate-400 uppercase tracking-widest py-2.5 bg-yellow-50/30 text-yellow-600 border-y border-yellow-105/50">
                                🍕 Mid-day Lunch Break
                              </td>
                            </tr>
                          )}
                          <tr key={`period-row-${idx}`} className="hover:bg-slate-50/60 transition-all font-medium text-slate-700">
                            <td className="px-6 py-4 font-bold text-slate-900 border-r border-slate-50 bg-slate-50/30">
                              {row.period}
                            </td>
                            <td className="px-4 py-4 text-center border-r border-slate-50">
                              <span className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100/70 text-slate-800 block">
                                {row.monday}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-center border-r border-slate-50">
                              <span className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100/70 text-slate-800 block">
                                {row.tuesday}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-center border-r border-slate-50">
                              <span className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100/70 text-slate-800 block">
                                {row.wednesday}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-center border-r border-slate-50">
                              <span className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100/70 text-slate-800 block">
                                {row.thursday}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-center border-r border-slate-50">
                              <span className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100/70 text-slate-800 block">
                                {row.friday}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-center">
                              <span className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700 block">
                                {row.saturday}
                              </span>
                            </td>
                          </tr>
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'faculty' && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-850">Class Subject Instructors</h2>
                <p className="text-sm text-slate-500">AP State Council curriculum subject-wise certified faculty allocation.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {(classData.subjects || []).map((subj, idx) => (
                  <div key={`${subj.name}-${idx}`} className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm text-center flex flex-col justify-between">
                    <div>
                      <span className="inline-block bg-teal-50 text-teal-700 text-[10px] font-extrabold uppercase px-3 py-1 rounded-full mb-4">
                        {subj.name}
                      </span>
                      <img
                        src={subj.teacher?.photoUrl || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80"}
                        alt={subj.teacher?.name || "Teacher"}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 rounded-full object-cover border-4 border-slate-50 mx-auto mb-3 shadow"
                      />
                      <h4 className="font-extrabold text-slate-800 leading-tight truncate">{subj.teacher?.name || "TBD"}</h4>
                      <p className="text-xs text-slate-500 mt-1 truncate">{subj.teacher?.qualification || ""}</p>
                      <p className="text-[11px] text-kvn-secondary font-bold mt-1 uppercase tracking-wider">{subj.teacher?.designation || ""}</p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-50 text-xs text-slate-400">
                      Standard: <span className="font-bold text-slate-700">{classData.name} Section</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">E-Resources & Term Syllabus PDFs</h2>
                  <p className="text-sm text-slate-500">Standard educational downloads compiled by mentors</p>
                </div>
              </div>

              <div className="divide-y divide-slate-150">
                {(classData.studyMaterials || []).map((mat, idx) => (
                  <div key={`${mat.id}-${idx}`} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-slate-100 text-slate-600 p-3 rounded-xl mt-0.5 shrink-0">
                        <FileText className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-base">{mat.title}</h4>
                        <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                          <span className="font-bold text-slate-600 uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded-md">
                            {mat.type}
                          </span>
                          <span>Size: {mat.size}</span>
                        </div>
                      </div>
                    </div>

                    <button className="bg-kvn-primary hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all inline-flex items-center gap-1.5 self-start sm:self-center shadow-md shadow-kvn-primary/10">
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  </div>
                ))}

                {(classData.studyMaterials || []).length === 0 && (
                  <div className="text-center py-12 text-slate-500">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                    <p className="font-bold">No study materials listed yet.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'exams' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-800">Upcoming Test & Examinations Blueprints</h2>
                <p className="text-sm text-slate-500">AP State Council standardized evaluative blueprint</p>
              </div>

              <div className="overflow-x-auto border border-slate-100 rounded-xl">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Subject Paper</th>
                      <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Exam Date</th>
                      <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Writing Hours</th>
                      <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-right">Max Marks</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(classData.exams || []).map((ex, idx) => (
                      <tr key={`${ex.subject}-${idx}`} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 font-bold text-slate-900">{ex.subject}</td>
                        <td className="px-6 py-4 font-semibold text-slate-600">{ex.date}</td>
                        <td className="px-6 py-4 font-medium text-slate-500">{ex.time}</td>
                        <td className="px-6 py-4 font-bold text-right text-emerald-600">{ex.maxMarks} Marks</td>
                      </tr>
                    ))}

                    {(classData.exams || []).length === 0 && (
                      <tr>
                        <td colSpan={4} className="text-center py-12 text-slate-500">
                          <Award className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                          <p className="font-bold">No current exam timetable dispatched.</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
}
