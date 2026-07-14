import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Phone, LogIn, LogOut, FileText, Calendar, BookOpen, 
  MessageSquare, IndianRupee, Sparkles, AlertCircle, Check, 
  Send, UserCheck, ShieldAlert, Award, Clock, Printer, Bell
} from 'lucide-react';
import { Student } from '../types';
import { ClassAcademicData } from '../data/mockAcademics';
import { MOCK_STUDENTS } from './AdmissionModule';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ParentNotification } from '../utils/notifications';

interface ParentPortalProps {
  academicsData: ClassAcademicData[];
  onBackToHome: () => void;
}

interface ParentFeedback {
  id: string;
  studentId: string;
  teacherName: string;
  subject: string;
  message: string;
  timestamp: string;
}

export function ParentPortal({ academicsData, onBackToHome }: ParentPortalProps) {
  const [studentId, setStudentId] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Auth state
  const [isLogged, setIsLogged] = useState(false);
  const [activeStudent, setActiveStudent] = useState<Student | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'progress' | 'timetable' | 'notifications' | 'teacher'>('overview');

  // Real-time parent notifications state
  const [realtimeNotifs, setRealtimeNotifs] = useState<ParentNotification[]>([]);
  const [hasNewNotif, setHasNewNotif] = useState(false);

  // Interactive leaf/message inputs
  const [feedbackSubject, setFeedbackSubject] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);
  const [savedFeedbacks, setSavedFeedbacks] = useState<ParentFeedback[]>([]);

  // Load parent feedbacks & restore sessions if any
  useEffect(() => {
    const storedFeedbacks = localStorage.getItem('kvnParentFeedbacks');
    if (storedFeedbacks) {
      setSavedFeedbacks(JSON.parse(storedFeedbacks));
    }

    const savedSession = localStorage.getItem('kvnActiveParentSession');
    if (savedSession) {
      try {
        const parsed = JSON.parse(savedSession);
        // recheck if student still exists in global db
        const savedStudents = localStorage.getItem('kvnGlobalStudents');
        const studentsList: Student[] = savedStudents ? JSON.parse(savedStudents) : MOCK_STUDENTS;
        const matched = studentsList.find(s => s.admissionNo === parsed.admissionNo);
        if (matched) {
          setActiveStudent(matched);
          setIsLogged(true);
        }
      } catch (e) {
        localStorage.removeItem('kvnActiveParentSession');
      }
    }
  }, []);

  // Real-time notification loading and tracking updates
  useEffect(() => {
    if (!activeStudent) return;
    
    const loadNotifs = () => {
      try {
        const stored = localStorage.getItem('kvnRealtimeNotifications');
        if (stored) {
          const parsed: ParentNotification[] = JSON.parse(stored);
          const filtered = parsed.filter(n => n.studentAdmissionNo === activeStudent.admissionNo);
          setRealtimeNotifs(filtered);
          const hasUnread = filtered.some(n => !n.read);
          setHasNewNotif(hasUnread);
        }
      } catch (err) {
        console.error('Failed to load realtime notifications:', err);
      }
    };

    loadNotifs();

    window.addEventListener('kvnParentNotificationsUpdated', loadNotifs);
    return () => {
      window.removeEventListener('kvnParentNotificationsUpdated', loadNotifs);
    };
  }, [activeStudent]);

  // Mark all notifications as read when entering the notifications tab
  useEffect(() => {
    if (activeTab === 'notifications' && realtimeNotifs.length > 0 && activeStudent) {
      try {
        const stored = localStorage.getItem('kvnRealtimeNotifications');
        if (stored) {
          const parsed: ParentNotification[] = JSON.parse(stored);
          const updated = parsed.map(n => {
            if (n.studentAdmissionNo === activeStudent.admissionNo) {
              return { ...n, read: true };
            }
            return n;
          });
          localStorage.setItem('kvnRealtimeNotifications', JSON.stringify(updated));
          setRealtimeNotifs(prev => prev.map(n => ({ ...n, read: true })));
          setHasNewNotif(false);
        }
      } catch (err) {
        console.error('Failed to update read status:', err);
      }
    }
  }, [activeTab, activeStudent]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const savedStudents = localStorage.getItem('kvnGlobalStudents');
      const studentsList: Student[] = savedStudents ? JSON.parse(savedStudents) : MOCK_STUDENTS;

      const matched = studentsList.find(s => {
        // Normalize IDs and phone numbers to check robustly
        const inputId = studentId.trim().toUpperCase();
        const recordId = s.admissionNo.trim().toUpperCase();
        
        const inputPhone = phoneNumber.replace(/\D/g, '');
        const recordPhone = s.mobile.replace(/\D/g, '');

        return recordId === inputId && recordPhone === inputPhone;
      });

      if (matched) {
        setActiveStudent(matched);
        setIsLogged(true);
        localStorage.setItem('kvnActiveParentSession', JSON.stringify(matched));
      } else {
        setError('No record matches this Student ID and Parent Phone combination. Please verify and try again.');
      }
    }, 1200);
  };

  const handleLogout = () => {
    setIsLogged(false);
    setActiveStudent(null);
    setStudentId('');
    setPhoneNumber('');
    localStorage.removeItem('kvnActiveParentSession');
  };

  // Find class data matching student class name dynamically
  const getMatchedClassData = (): ClassAcademicData | undefined => {
    if (!activeStudent) return undefined;
    const stdName = activeStudent.currentClass.toLowerCase();
    
    let classId = 'Class-1';
    if (stdName.includes('lkg')) classId = 'LKG';
    else if (stdName.includes('ukg')) classId = 'UKG';
    else if (stdName.includes('nurs')) classId = 'Nursery';
    else {
      const match = stdName.match(/\d+/);
      if (match) {
        classId = `Class-${match[0]}`;
      }
    }
    return academicsData.find(c => c.id === classId);
  };

  const currentClassData = getMatchedClassData();

  // Handle Feedback Submit
  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeStudent || !feedbackSubject.trim() || !feedbackMessage.trim()) return;

    const teacherName = currentClassData?.classTeacher?.name || 'Homeroom Teacher';
    const newFeedback: ParentFeedback = {
      id: `fb-${Date.now()}`,
      studentId: activeStudent.admissionNo,
      teacherName,
      subject: feedbackSubject.trim(),
      message: feedbackMessage.trim(),
      timestamp: new Date().toLocaleString()
    };

    const updated = [newFeedback, ...savedFeedbacks];
    setSavedFeedbacks(updated);
    localStorage.setItem('kvnParentFeedbacks', JSON.stringify(updated));

    setFeedbackSubject('');
    setFeedbackMessage('');
    setFeedbackSuccess(true);
    setTimeout(() => setFeedbackSuccess(false), 4000);
  };

  // Prepare marks chart data
  const getMarksChartData = () => {
    if (!activeStudent || !activeStudent.subjectMarks) return [];
    return Object.entries(activeStudent.subjectMarks).map(([subj, marks]) => ({
      name: subj,
      Marks: Number(marks)
    }));
  };

  const chartData = getMarksChartData();

  return (
    <div className="section min-h-screen bg-slate-50/70 py-12 px-4 sm:px-6 lg:px-8 print:p-0 print:bg-white print:min-h-0">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation Breadcrumb / Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 print:hidden">
          <div>
            <div className="flex items-center gap-2 text-sm text-slate-500 font-semibold mb-1">
              <span className="hover:text-kvn-primary cursor-pointer" onClick={onBackToHome}>Home</span>
              <span>/</span>
              <span className="text-slate-800">Parent Portal</span>
            </div>
            <h1 className="text-3xl font-display font-bold text-kvn-primary">Parent Portal</h1>
          </div>
          {isLogged && (
            <button 
              onClick={handleLogout}
              className="self-start sm:self-auto flex items-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-600 font-extrabold text-xs px-4 py-2.5 rounded-xl border border-rose-200/50 transition-all uppercase tracking-wider"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {!isLogged ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-w-5xl mx-auto"
            >
              {/* Left Column info graphic */}
              <div className="lg:col-span-5 bg-kvn-primary text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-kvn-secondary/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

                <div className="relative z-10">
                  <div className="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                    <UserCheck className="w-6 h-6 text-kvn-secondary" />
                  </div>
                  <h2 className="text-2xl font-display font-bold text-white mb-4">Direct Parent Communication</h2>
                  <p className="text-blue-100 text-sm leading-relaxed mb-6 font-light">
                    Welcome to the Kakatiya Vidya Niketan e-Portal. Securely monitor your children's real-time academic calendars, grade records, monthly timetables, and stay in direct sync with their primary homeroom tutors.
                  </p>
                  
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3 text-xs text-blue-50">
                      <div className="w-5 h-5 rounded-full bg-kvn-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-kvn-secondary" />
                      </div>
                      <div>
                        <span className="font-bold text-white">Academic Pinboards</span>
                        <p className="text-[11px] text-blue-200 mt-0.5">Instant alerts directly pinned from your child's mentors.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-xs text-blue-50">
                      <div className="w-5 h-5 rounded-full bg-kvn-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-kvn-secondary" />
                      </div>
                      <div>
                        <span className="font-bold text-white">Dynamic Interactive Calendars</span>
                        <p className="text-[11px] text-blue-200 mt-0.5">Stay aware of scheduled exams, holidays, and operations.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-xs text-blue-50">
                      <div className="w-5 h-5 rounded-full bg-kvn-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-kvn-secondary" />
                      </div>
                      <div>
                        <span className="font-bold text-white">Direct Feedback Logs</span>
                        <p className="text-[11px] text-blue-200 mt-0.5">Send secure digital messages to class educators anytime.</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="relative z-10 mt-12 pt-6 border-t border-white/10 flex items-center gap-3">
                  <div className="text-xs bg-white/10 px-3 py-1 text-slate-200 rounded-full font-bold">Nursery to 12th Std</div>
                  <div className="text-[11px] text-blue-200 font-semibold uppercase tracking-wider">AP State Board</div>
                </div>
              </div>

              {/* Right Column Login Form */}
              <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-slate-800">Secure Parent Sign In</h3>
                  <p className="text-sm text-slate-500 mt-1">Please specify your student admission ID alongside your registered contact number.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                  {error && (
                    <div className="p-4 bg-rose-50 text-rose-600 text-sm rounded-xl border border-rose-100 flex items-start gap-3 animate-headshake">
                      <ShieldAlert className="w-5 h-5 shrink-0 text-rose-500 mt-0.5" />
                      <div>
                        <p className="font-bold">Authentication failed</p>
                        <p className="text-xs text-rose-500/80 mt-1">{error}</p>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs uppercase font-extrabold tracking-wider text-slate-500 mb-2">Student Admission ID</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <User className="w-5 h-5" />
                      </div>
                      <input 
                        type="text"
                        required
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        placeholder="e.g. KVN2026-001"
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-kvn-primary focus:ring-1 focus:ring-kvn-primary rounded-xl outline-none font-semibold transition-all text-slate-800 text-sm placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-extrabold tracking-wider text-slate-500 mb-2">Parent Registered Phone</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Phone className="w-5 h-5" />
                      </div>
                      <input 
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="e.g. 9876543210"
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-kvn-primary focus:ring-1 focus:ring-kvn-primary rounded-xl outline-none font-semibold transition-all text-slate-800 text-sm placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full mt-6 bg-kvn-primary text-white hover:bg-opacity-95 font-bold py-3.5 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex justify-center items-center gap-2 text-sm uppercase tracking-wider disabled:bg-slate-300 outline-none cursor-pointer"
                  >
                    {isLoading ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4" /> Verify Credentials
                      </>
                    )}
                  </button>
                </form>

                {/* Helpful Demo Credentials Guide */}
                <div className="mt-8 pt-6 border-t border-slate-100 bg-slate-50/50 rounded-2xl p-5 border border-slate-100/60">
                  <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase text-slate-400 tracking-wider mb-3">
                    <Sparkles className="w-4 h-4 text-kvn-secondary" />
                    <span>Demo Credentials Guide (Parent Portal)</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                    <div className="p-3 bg-white/95 rounded-xl border border-slate-100 hover:shadow-sm transition-all">
                      <p className="font-bold text-slate-800">Saanvi Kumar (9th Std)</p>
                      <p className="mt-1 font-mono text-[11px] text-slate-500">ID: <span className="text-kvn-primary font-bold">KVN2026-001</span></p>
                      <p className="font-mono text-[11px] text-slate-500">Phone: <span className="text-slate-800 font-bold">9876543210</span></p>
                    </div>
                    <div className="p-3 bg-white/95 rounded-xl border border-slate-100 hover:shadow-sm transition-all">
                      <p className="font-bold text-slate-800">Diya Patel (1st Std)</p>
                      <p className="mt-1 font-mono text-[11px] text-slate-500">ID: <span className="text-kvn-primary font-bold">KVN2026-003</span></p>
                      <p className="font-mono text-[11px] text-slate-500">Phone: <span className="text-slate-800 font-bold">9876543212</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            activeStudent && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6 print:hidden"
              >
                
                {/* Parent Dashboard Layout Header Card */}
                <div className="bg-[#0b1b40] text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-xl border border-[#1e3a8a]/20">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-kvn-secondary/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                  
                  <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white border border-white/10 shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)]">
                        {activeStudent.photoUrl ? (
                          <img 
                            src={activeStudent.photoUrl} 
                            alt={activeStudent.name} 
                            className="w-full h-full object-cover rounded-2xl" 
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <span className="text-2xl font-black">{activeStudent.name[0]}</span>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] bg-kvn-secondary text-slate-900 font-extrabold uppercase px-2.5 py-0.5 rounded-full">Student Portal Enabled</span>
                          <span className="text-xs font-semibold text-blue-200">ID: {activeStudent.admissionNo}</span>
                        </div>
                        <h2 className="text-2xl font-display font-bold mt-1 text-white">
                          Parent Dashboard: <span className="text-kvn-secondary">{activeStudent.name}</span>
                        </h2>
                        <p className="text-xs text-blue-100 mt-1">
                          Standard Section: <strong className="text-white">{activeStudent.currentClass}</strong> • Homeroom Supervisor: <strong className="text-white">{currentClassData?.classTeacher?.name || 'TBD'}</strong>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="bg-white/10 backdrop-blur border border-white/5 px-4 py-2.5 rounded-xl text-center">
                        <span className="block text-[10px] text-blue-200 uppercase tracking-wide font-extrabold">Final Status</span>
                        <span className="text-sm font-black text-white">{activeStudent.resultStatus || 'N/A'}</span>
                      </div>
                      <div className="bg-white/10 backdrop-blur border border-white/5 px-4 py-2.5 rounded-xl text-center">
                        <span className="block text-[10px] text-blue-200 uppercase tracking-wide font-extrabold">Grade Average</span>
                        <span className="text-sm font-black text-rose-300">{activeStudent.grade || '-'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dashboard Tabs Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column Navigation Tabs */}
                  <div className="lg:col-span-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-md space-y-1">
                    <p className="text-[10px] font-black tracking-widest text-slate-400 uppercase px-3.5 mb-2">My Portals</p>
                    <button 
                      onClick={() => setActiveTab('overview')}
                      className={`w-full text-left py-3 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-3 ${
                        activeTab === 'overview' 
                          ? 'bg-kvn-primary text-white shadow-md' 
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <User className="w-4 h-4 shrink-0" /> Student Profile Overview
                    </button>
                    <button 
                      onClick={() => setActiveTab('progress')}
                      className={`w-full text-left py-3 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-3 ${
                        activeTab === 'progress' 
                          ? 'bg-kvn-primary text-white shadow-md' 
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <FileText className="w-4 h-4 shrink-0" /> Academic Report & Chart
                    </button>
                    <button 
                      onClick={() => setActiveTab('timetable')}
                      className={`w-full text-left py-3 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-3 ${
                        activeTab === 'timetable' 
                          ? 'bg-kvn-primary text-white shadow-md' 
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <Calendar className="w-4 h-4 shrink-0" /> Class Timetable Chart
                    </button>
                    <button 
                      onClick={() => setActiveTab('notifications')}
                      className={`w-full text-left py-3 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between gap-3 ${
                        activeTab === 'notifications' 
                          ? 'bg-kvn-primary text-white shadow-md' 
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <BookOpen className="w-4 h-4 shrink-0" /> Teacher Pinboard & Study
                      </div>
                      {hasNewNotif && (
                        <span className="flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                        </span>
                      )}
                    </button>
                    <button 
                      onClick={() => setActiveTab('teacher')}
                      className={`w-full text-left py-3 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-3 ${
                        activeTab === 'teacher' 
                          ? 'bg-kvn-primary text-white shadow-md' 
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" /> Contact Homeroom Teacher
                    </button>
                  </div>

                  {/* Right Column Content Panel */}
                  <div className="lg:col-span-9 space-y-6">
                    
                    {/* Tab 1: Overview */}
                    {activeTab === 'overview' && (
                      <div className="space-y-6 animate-fade-in">
                        {/* Highlights Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          
                          {/* Attendance Card */}
                          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full border-4 border-indigo-100 border-t-indigo-500 shrink-0 flex items-center justify-center">
                              <span className="text-sm font-black text-indigo-700">88%</span>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-400 font-extrabold uppercase">Monthly Attendance</p>
                              <h4 className="text-base font-bold text-slate-800 mt-0.5">Regular attendee</h4>
                              <p className="text-[11px] text-slate-500 mt-0.5">Registered days: 22 / 25</p>
                            </div>
                          </div>

                          {/* Fee Balance Card */}
                          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
                            <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500 shrink-0 border border-amber-100">
                              <IndianRupee className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-400 font-extrabold uppercase">Term Fee Dues</p>
                              <h4 className="text-base font-bold text-slate-800 mt-0.5">₹5,000 Outstanding</h4>
                              <p className="text-[11px] text-slate-500 mt-0.5">Paid: ₹15,000 (Term 1)</p>
                            </div>
                          </div>

                          {/* Health Card */}
                          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
                            <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500 shrink-0 border border-emerald-100">
                              <Award className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-400 font-extrabold uppercase">Class Progress</p>
                              <h4 className="text-base font-bold text-slate-800 mt-0.5">Top Tier Record</h4>
                              <p className="text-[11px] text-emerald-600 mt-0.5 font-bold">Cleared First FA-1 Exam</p>
                            </div>
                          </div>

                        </div>

                        {/* Student profile details */}
                        <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
                          <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">Student Enrollment Record</h3>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-xs text-slate-600">
                            <div className="flex justify-between items-center py-2 border-b border-slate-50/50">
                              <span className="font-semibold text-slate-400">Full Scholar Name</span>
                              <span className="font-bold text-slate-800">{activeStudent.name}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-slate-50/50">
                              <span className="font-semibold text-slate-400">Aadhaar Unified Number</span>
                              <span className="font-mono font-bold text-slate-800">{activeStudent.aadhaar || 'N/A'}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-slate-50/50">
                              <span className="font-semibold text-slate-400">Date of Birth (DOB)</span>
                              <span className="font-bold text-slate-800">{activeStudent.dob}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-slate-50/50">
                              <span className="font-semibold text-slate-400">Gender Mapping</span>
                              <span className="font-bold text-slate-800">{activeStudent.gender}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-slate-50/50">
                              <span className="font-semibold text-slate-400">Primary Blood Group</span>
                              <span className="font-bold text-slate-800 bg-rose-50 text-rose-600 px-3 py-0.5 rounded-full">{activeStudent.bloodGroup || 'O+'}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-slate-50/50">
                              <span className="font-semibold text-slate-400">Parent/Father Name</span>
                              <span className="font-bold text-slate-800">{activeStudent.fatherName}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-slate-50/50">
                              <span className="font-semibold text-slate-400">Mother Name</span>
                              <span className="font-bold text-slate-800">{activeStudent.motherName}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-slate-50/50">
                              <span className="font-semibold text-slate-400">Registered Contact</span>
                              <span className="font-bold text-slate-800">{activeStudent.mobile}</span>
                            </div>
                            <div className="md:col-span-2 flex justify-between items-start py-2 border-b border-slate-50/50">
                              <span className="font-semibold text-slate-400">Primary Address</span>
                              <span className="font-semibold text-slate-800 text-right max-w-md">{activeStudent.address}</span>
                            </div>
                          </div>
                        </div>

                        {/* Homeroom teacher reference widget */}
                        {currentClassData?.classTeacher && (
                          <div className="p-5 border border-slate-100 bg-white shadow-sm rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-3.5">
                              <img 
                                src={currentClassData.classTeacher.photoUrl} 
                                alt={currentClassData.classTeacher.name} 
                                className="w-12 h-12 rounded-full object-cover shrink-0 border border-slate-100"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <p className="text-[9px] text-slate-400 font-extrabold uppercase">Homeroom Class Mentor</p>
                                <h4 className="text-sm font-extrabold text-slate-800">{currentClassData.classTeacher.name}</h4>
                                <p className="text-[10px] text-slate-500">{currentClassData.classTeacher.qualification}</p>
                              </div>
                            </div>
                            <button 
                              onClick={() => setActiveTab('teacher')}
                              className="text-xs bg-slate-50 font-bold px-3.5 py-1.5 rounded-xl hover:bg-slate-100 text-kvn-primary transition-all flex items-center gap-2 border border-slate-200/40"
                            >
                              Message Supervisor
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Tab 2: Progress (Report Cards) */}
                    {activeTab === 'progress' && (
                      <div className="space-y-6 animate-fade-in">
                        <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
                            <div>
                              <h3 className="text-lg font-bold text-slate-800">Academic Score Board</h3>
                              <p className="text-xs text-slate-500 mt-1">Real-time marks distribution and trend chart for the current term.</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
                              <button
                                onClick={() => window.print()}
                                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer"
                              >
                                <Printer className="w-4 h-4" /> Print Report Card
                              </button>
                              <div className="bg-slate-100/60 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700">
                                Cumulative Grade Target: <strong className="text-rose-600 font-extrabold uppercase">{activeStudent.grade || 'Pending'}</strong>
                              </div>
                            </div>
                          </div>

                          {/* Recharts dynamic chart rendering */}
                          {chartData.length > 0 ? (
                            <div className="mb-8">
                              <p className="text-[10px] font-black tracking-widest text-[#1e3a8a] uppercase mb-4">Subject Marks Comparison</p>
                              <div className="w-full h-64 md:h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} tickLine={false} axisLine={false} />
                                    <Tooltip 
                                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #f1f5f9', borderRadius: '12px', fontSize: '12px' }}
                                      cursor={{ fill: '#e2e8f0', opacity: 0.2 }}
                                    />
                                    <Bar dataKey="Marks" fill="#1E3A8A" radius={[6, 6, 0, 0]}>
                                      {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.Marks >= 75 ? '#1E3A8A' : entry.Marks >= 40 ? '#F59E0B' : '#E11D48'} />
                                      ))}
                                    </Bar>
                                  </BarChart>
                                </ResponsiveContainer>
                              </div>
                            </div>
                          ) : (
                            <p className="text-sm text-slate-400 text-center py-6 bg-slate-50 rounded-2xl mb-6">No performance marks registered yet.</p>
                          )}

                          {/* Table breakdown */}
                          <div className="overflow-x-auto space-y-4">
                            <p className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Interactive Scorecard</p>
                            <table className="w-full text-left border-collapse text-xs">
                              <thead>
                                <tr className="border-b border-slate-100 text-slate-400 font-bold">
                                  <th className="py-3 px-1">Subject Name</th>
                                  <th className="py-3 px-1">Maximum Scale</th>
                                  <th className="py-3 px-1">Obtained Score</th>
                                  <th className="py-3 px-1 text-right">Remarks</th>
                                </tr>
                              </thead>
                              <tbody>
                                {Object.entries(activeStudent.subjectMarks || {}).map(([subj, marks]) => {
                                  const val = Number(marks);
                                  return (
                                    <tr key={subj} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                                      <td className="py-3.5 px-1 font-bold text-slate-800">{subj}</td>
                                      <td className="py-3.5 px-1 text-slate-400 font-mono">100 Marks</td>
                                      <td className="py-3.5 px-1">
                                        <span className={`font-mono font-black border px-2 py-0.5 rounded-md ${
                                          val >= 75 ? 'text-primary border-blue-100 bg-blue-50/30' :
                                          val >= 50 ? 'text-amber-600 border-amber-100 bg-amber-50/30' :
                                          'text-rose-600 border-rose-100 bg-rose-50/30'
                                        }`}>{val} / 100</span>
                                      </td>
                                      <td className="py-3.5 px-1 text-right">
                                        <span className={`text-[10px] font-extrabold uppercase ${
                                          val >= 75 ? 'text-emerald-600' : val >= 50 ? 'text-amber-500' : 'text-rose-500'
                                        }`}>
                                          {val >= 90 ? 'Outstanding' : val >= 75 ? 'Excellent' : val >= 50 ? 'Good Pass' : 'Academic support needed'}
                                        </span>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Tab 3: Timetable Chart */}
                    {activeTab === 'timetable' && (
                      <div className="space-y-6 animate-fade-in">
                        <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
                          <div className="border-b border-slate-100 pb-5 mb-6">
                            <h3 className="text-lg font-bold text-slate-800">Class Timetable</h3>
                            <p className="text-xs text-slate-500 mt-1">Daily schedule, hours, and courses distribution representing Class Section: <strong>{activeStudent.currentClass}</strong>.</p>
                          </div>

                          {currentClassData?.timetable && currentClassData.timetable.length > 0 ? (
                            <div className="overflow-x-auto">
                              <table className="w-full text-left border-collapse text-xs min-w-[700px]">
                                <thead>
                                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-600 font-bold">
                                    <th className="py-3.5 px-4 rounded-l-xl">Period & Class Hour</th>
                                    <th className="py-3.5 px-3">Mon</th>
                                    <th className="py-3.5 px-3">Tue</th>
                                    <th className="py-3.5 px-3">Wed</th>
                                    <th className="py-3.5 px-3">Thu</th>
                                    <th className="py-3.5 px-3">Fri</th>
                                    <th className="py-3.5 px-3 rounded-r-xl">Sat</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                  {currentClassData.timetable.map((row, idx) => (
                                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                                      <td className="py-3.5 px-4 font-bold text-slate-800 bg-slate-50/20 whitespace-nowrap">
                                        <div className="flex items-center gap-2">
                                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                                          {row.period}
                                        </div>
                                      </td>
                                      <td className="py-3.5 px-3 font-semibold text-slate-600 whitespace-nowrap">{row.monday}</td>
                                      <td className="py-3.5 px-3 font-semibold text-slate-600 whitespace-nowrap">{row.tuesday}</td>
                                      <td className="py-3.5 px-3 font-semibold text-slate-600 whitespace-nowrap">{row.wednesday}</td>
                                      <td className="py-3.5 px-3 font-semibold text-slate-600 whitespace-nowrap">{row.thursday}</td>
                                      <td className="py-3.5 px-3 font-semibold text-slate-600 whitespace-nowrap">{row.friday}</td>
                                      <td className="py-3.5 px-3 font-semibold text-slate-600 whitespace-nowrap">{row.saturday}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          ) : (
                            <p className="text-sm text-slate-400 text-center py-6 bg-slate-50 rounded-2xl">Class schedule records not published yet.</p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Tab 4: Pinboard / Announcements */}
                    {activeTab === 'notifications' && (
                      <div className="space-y-6 animate-fade-in">
                        {/* Real-time Email, MMS, and WhatsApp broadcast history */}
                        <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
                          <div className="border-b border-slate-100 pb-3 mb-6 flex items-center justify-between">
                            <div>
                              <h3 className="text-lg font-bold text-slate-800">Direct Parents Inbox</h3>
                              <p className="text-xs text-slate-400 mt-1">Real-time alerts, emails, and SMS/WhatsApp messages sent directly to your registered contacts.</p>
                            </div>
                            <span className="text-xs font-black bg-rose-50 text-rose-600 px-3 py-1 rounded-full uppercase tracking-wider animate-pulse flex items-center gap-1.5 border border-rose-100">
                              <span className="w-2 h-2 rounded-full bg-rose-500"></span> Live Node
                            </span>
                          </div>

                          {realtimeNotifs && realtimeNotifs.length > 0 ? (
                            <div className="space-y-4">
                              {realtimeNotifs.map((notif) => (
                                <div 
                                  key={notif.id} 
                                  className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50/80 transition-all shadow-sm group relative overflow-hidden animate-fade-in"
                                >
                                  {/* Visual highlight cue */}
                                  <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-indigo-600"></div>
                                  
                                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                                    <div className="flex items-center gap-2.5">
                                      <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-lg border flex items-center gap-1.5 ${
                                        notif.type === 'WhatsApp' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                        notif.type === 'Email' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                        'bg-indigo-50 text-indigo-700 border-indigo-100'
                                      }`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${
                                          notif.type === 'WhatsApp' ? 'bg-emerald-500' :
                                          notif.type === 'Email' ? 'bg-blue-500' :
                                          'bg-indigo-500'
                                        }`} />
                                        {notif.type} Link
                                      </span>
                                      <h4 className="font-extrabold text-slate-800 text-sm leading-snug group-hover:text-indigo-950 transition-colors">
                                        {notif.title}
                                      </h4>
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-extrabold text-neutral-400">
                                      <Clock className="w-3.5 h-3.5" />
                                      <span>{notif.date} • {notif.timestamp}</span>
                                    </div>
                                  </div>
                                  <p className="text-xs text-slate-600 leading-relaxed font-semibold pl-2">
                                    {notif.content}
                                  </p>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-10 bg-slate-50/60 rounded-2xl border border-dashed border-slate-200">
                              <Bell className="w-8 h-8 text-slate-300 mx-auto mb-2 animate-bounce" />
                              <p className="text-xs text-slate-500 font-bold">No direct broadcast logs on this login session yet.</p>
                              <p className="text-[10px] text-slate-400 mt-1">Official SMS, Email and WhatsApp communications will reflect here instantly.</p>
                            </div>
                          )}
                        </div>

                        {/* Custom Class Announcements */}
                        <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
                          <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">Class Pinboard & Memorandums</h3>
                          
                          {currentClassData?.announcements && currentClassData.announcements.length > 0 ? (
                            <div className="space-y-4">
                              {currentClassData.announcements.map((ann) => (
                                <div key={ann.id} className="p-5 rounded-2xl border border-slate-50 bg-slate-50/20 hover:border-kvn-primary/20 hover:bg-slate-50/40 transition-all">
                                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                    <h4 className="font-extrabold text-slate-800 text-sm">{ann.title}</h4>
                                    <span className="text-[10px] font-extrabold text-neutral-400 bg-slate-100 px-2.5 py-0.5 rounded-full">{ann.date}</span>
                                  </div>
                                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">{ann.content}</p>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-xs text-slate-400 py-6 text-center bg-slate-50 rounded-2xl font-bold">No announcements published on this pinboard yet.</p>
                          )}
                        </div>

                        {/* Study Materials */}
                        <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
                          <div className="border-b border-slate-100 pb-3 mb-6">
                            <h3 className="text-lg font-bold text-slate-800">Syllabus & Material Downloads</h3>
                            <p className="text-xs text-slate-400 mt-1">Download class files, practice homework guides, and assessment schemes.</p>
                          </div>

                          {currentClassData?.studyMaterials && currentClassData.studyMaterials.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {currentClassData.studyMaterials.map((mat) => (
                                <div key={mat.id} className="p-4 border border-slate-100 hover:border-slate-200 bg-white shadow-sm rounded-xl flex items-center justify-between gap-3">
                                  <div>
                                    <h4 className="font-bold text-slate-800 text-xs line-clamp-1">{mat.title}</h4>
                                    <p className="text-[10px] text-slate-500 mt-0.5">Type: <span className="font-bold text-kvn-primary">{mat.type}</span> • Size: {mat.size}</p>
                                  </div>
                                  <a 
                                    href="#"
                                    onClick={(e) => { e.preventDefault(); alert(`Downloading file: ${mat.title}`); }}
                                    className="text-[10px] font-extrabold px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-[#1e3a8a] border border-slate-200/60 rounded-lg whitespace-nowrap transition-colors"
                                  >
                                    Get doc
                                  </a>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-xs text-slate-400 py-6 text-center bg-slate-50 rounded-12">No syllabus materials loaded yet.</p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Tab 5: Contact Homeroom Teacher */}
                    {activeTab === 'teacher' && (
                      <div className="space-y-6 animate-fade-in">
                        <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
                          <div className="border-b border-slate-100 pb-5 mb-6">
                            <h3 className="text-lg font-bold text-slate-800">Homeroom Communications</h3>
                            <p className="text-xs text-slate-500 mt-1">Send a synchronized, secure message to your child's primary class supervisor.</p>
                          </div>

                          {/* Success Alert */}
                          {feedbackSuccess && (
                            <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100 flex items-start gap-3.5 mb-6 animate-headshake">
                              <Check className="w-5 h-5 text-emerald-500 mt-0.5" />
                              <div>
                                <p className="font-bold">Message Submitted Successfully</p>
                                <p className="text-xs text-emerald-600/80 mt-1">Your response has been dispatched securely to the class mentor. They will follow up during regular parent counseling hours.</p>
                              </div>
                            </div>
                          )}

                          <form onSubmit={handleFeedbackSubmit} className="space-y-5">
                            <div>
                              <label className="block text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-2">Subject Title</label>
                              <input 
                                type="text"
                                required
                                value={feedbackSubject}
                                onChange={(e) => setFeedbackSubject(e.target.value)}
                                placeholder="e.g., Query regarding Term-1 mathematics syllabus progress"
                                className="w-full text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold focus:ring-1 focus:ring-kvn-primary outline-none"
                              />
                            </div>

                            <div>
                              <label className="block text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-2">Your Message / Concerns</label>
                              <textarea 
                                required
                                rows={4}
                                value={feedbackMessage}
                                onChange={(e) => setFeedbackMessage(e.target.value)}
                                placeholder="State your detailed questions, queries or special attention requirements..."
                                className="w-full text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold focus:ring-1 focus:ring-kvn-primary outline-none"
                              />
                            </div>

                            <button 
                              type="submit"
                              className="bg-kvn-primary text-white hover:bg-opacity-95 font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 outline-none cursor-pointer"
                            >
                              <Send className="w-4 h-4" /> Send Message
                            </button>
                          </form>
                        </div>

                        {/* List of previously sent messages */}
                        <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
                          <h3 className="text-sm font-extrabold text-slate-800 mb-4">Transmission History ({savedFeedbacks.filter(f => f.studentId === activeStudent.admissionNo).length})</h3>
                          <div className="space-y-4">
                            {savedFeedbacks.filter(f => f.studentId === activeStudent.admissionNo).map((fb) => (
                              <div key={fb.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/30">
                                <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                                  <h4 className="font-bold text-slate-800 text-xs">{fb.subject}</h4>
                                  <span className="text-[9px] text-slate-400 font-mono">{fb.timestamp}</span>
                                </div>
                                <p className="text-xs text-slate-500 leading-relaxed font-semibold">{fb.message}</p>
                                <div className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-400 font-bold">
                                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
                                  <span>Sent to: {fb.teacherName} (Pending Response)</span>
                                </div>
                              </div>
                            ))}

                            {savedFeedbacks.filter(f => f.studentId === activeStudent.admissionNo).length === 0 && (
                              <p className="text-xs text-slate-400 py-6 text-center bg-slate-50/50 rounded-xl font-bold">No message transmissions recorded yet.</p>
                            )}
                          </div>
                        </div>

                      </div>
                    )}

                  </div>

                </div>

              </motion.div>
            )
          )}
        </AnimatePresence>

        {isLogged && activeStudent && (
          <div className="hidden print:block bg-white p-8 border-8 border-double border-indigo-950 rounded-3xl max-w-4xl mx-auto text-slate-800 font-sans shadow-none my-12">
            {/* Header */}
            <div className="flex flex-col items-center justify-center border-b-2 border-slate-300 pb-6 mb-6">
              <div className="flex items-center gap-4 mb-3">
                <img 
                  src="https://www.kakatiyavidyaniketan.com/assets/ktvnlogo-DAL-OIom.png" 
                  alt="Kakatiya Vidya Niketan" 
                  className="w-20 h-20 object-contain shrink-0" 
                  referrerPolicy="no-referrer"
                />
                <div className="text-center sm:text-left">
                  <h1 className="font-display font-black text-3xl text-indigo-950 tracking-wide">
                    KAKATIYA VIDYA NIKETAN
                  </h1>
                  <p className="text-xs text-indigo-600 font-extrabold tracking-widest uppercase mt-0.5 animate-pulse">
                    Affiliated to School Education Board of Andhra Pradesh
                  </p>
                  <p className="text-[10px] text-slate-500 font-semibold mt-0.5">
                    Dharmavaram, Anantapur District, Andhra Pradesh - 515671
                  </p>
                </div>
              </div>
              <div className="w-full text-center mt-3 pt-3 border-t border-dashed border-slate-200">
                <h2 className="text-lg font-extrabold text-indigo-900 tracking-wider uppercase">
                  Academic Progress Report Card
                </h2>
                <p className="text-xs text-slate-500 font-bold mt-0.5">
                  Academic Session: 2025-2026 • Term Assessment: Mid-Term FA-I
                </p>
              </div>
            </div>

            {/* Student details details profile block */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-200 mb-8 items-center">
              <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-xs">
                <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <span className="font-semibold text-slate-500">Student Name:</span>
                  <span className="font-black text-slate-800">{activeStudent.name}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <span className="font-semibold text-slate-500">Father's Name:</span>
                  <span className="font-black text-slate-800">{activeStudent.fatherName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <span className="font-semibold text-slate-500">Admission No:</span>
                  <span className="font-mono font-black text-indigo-950">{activeStudent.admissionNo}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <span className="font-semibold text-slate-500">Mother's Name:</span>
                  <span className="font-black text-slate-800">{activeStudent.motherName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <span className="font-semibold text-slate-500">Class & Section:</span>
                  <span className="font-black text-slate-800">{activeStudent.currentClass}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <span className="font-semibold text-slate-500">Date of Birth (DOB):</span>
                  <span className="font-black text-slate-800">{activeStudent.dob}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <span className="font-semibold text-slate-500">Registered Contact:</span>
                  <span className="font-mono font-bold text-slate-800">{activeStudent.mobile}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <span className="font-semibold text-slate-500">Aadhaar ID Number:</span>
                  <span className="font-mono font-bold text-slate-800">{activeStudent.aadhaar || 'N/A'}</span>
                </div>
              </div>

              {/* Photo Area */}
              <div className="md:col-span-3 flex justify-center">
                <div className="w-24 h-24 rounded-xl border border-slate-300 bg-white p-1 overflow-hidden shadow-sm flex items-center justify-center">
                  {activeStudent.photoUrl ? (
                    <img 
                      src={activeStudent.photoUrl} 
                      alt={activeStudent.name} 
                      className="w-full h-full object-cover rounded-lg"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="text-3xl font-black text-slate-300">{activeStudent.name[0]}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Academic Performance Record Statement */}
            <div className="mb-8">
              <h3 className="text-sm font-black uppercase text-indigo-950 tracking-wider border-b-2 border-indigo-900 pb-1.5 mb-3 flex justify-between items-center">
                <span>Subject Assessment Registry</span>
                <span className="text-xs font-normal text-slate-500 uppercase">Max Scale: 100 Marks</span>
              </h3>
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100/80 text-indigo-950 font-bold border-b border-slate-300">
                    <th className="py-3 px-3">Subject Name</th>
                    <th className="py-3 px-3">Maximum Marks</th>
                    <th className="py-3 px-3">Obtained Score</th>
                    <th className="py-3 px-3 text-right">Academic Remarks / Evaluation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {Object.entries(activeStudent.subjectMarks || {}).map(([subj, marks]) => {
                    const val = Number(marks);
                    return (
                      <tr key={subj} className="hover:bg-slate-50/50">
                        <td className="py-2.5 px-3 font-bold text-slate-800">{subj}</td>
                        <td className="py-2.5 px-3 text-slate-500 font-mono">100 Marks</td>
                        <td className="py-2.5 px-3">
                          <span className="font-mono font-black">{val} / 100</span>
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <span className={`text-[10px] font-extrabold uppercase ${
                            val >= 75 ? 'text-emerald-700' : val >= 50 ? 'text-amber-600' : 'text-rose-600'
                          }`}>
                            {val >= 90 ? 'Outstanding Performance' : val >= 75 ? 'Excellent Work' : val >= 50 ? 'Good Pass' : 'Academic Support Needed'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Summary details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2.5 text-xs">
                <h4 className="font-extrabold text-indigo-900 uppercase">Grand Summary Table</h4>
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="font-semibold text-slate-500">Total Score Obtained:</span>
                  <span className="font-bold text-slate-800">{Object.entries(activeStudent.subjectMarks || {}).reduce((sum, [_, m]) => sum + Number(m), 0)} / {Object.keys(activeStudent.subjectMarks || {}).length * 100}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="font-semibold text-slate-500">Overall Standard Score:</span>
                  <span className="font-bold text-slate-800">
                    {(Object.keys(activeStudent.subjectMarks || {}).length > 0 
                      ? (Object.entries(activeStudent.subjectMarks || {}).reduce((sum, [_, m]) => sum + Number(m), 0) / Object.keys(activeStudent.subjectMarks || {}).length).toFixed(1) 
                      : '0')}%
                  </span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="font-semibold text-slate-500">Result Standing:</span>
                  <span className="font-black text-rose-600 uppercase">{activeStudent.resultStatus || 'PASSED'}</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="font-semibold text-slate-500">Assigned Grade:</span>
                  <span className="font-black text-indigo-600 uppercase">{activeStudent.grade || 'Pending'}</span>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2.5 text-xs">
                <h4 className="font-extrabold text-indigo-900 uppercase">Additional Parameters</h4>
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="font-semibold text-slate-500">Monthly Attendance:</span>
                  <span className="font-bold text-slate-800 font-sans">88% (Regular Attendance)</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="font-semibold text-slate-500">Conduct & discipline:</span>
                  <span className="font-bold text-slate-800">Satisfactory & Excellent</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="font-semibold text-slate-500">Assigned Tutor:</span>
                  <span className="font-bold text-slate-800">{currentClassData?.classTeacher?.name || 'TBD'}</span>
                </div>
              </div>
            </div>

            {/* Official Certification signatures */}
            <div className="grid grid-cols-3 gap-4 pt-12 text-center text-[11px] font-bold text-slate-500 uppercase mt-12">
              <div className="space-y-4">
                <div className="border-b border-slate-400 w-36 mx-auto h-6"></div>
                <p>Class Teacher Signature</p>
              </div>
              <div className="space-y-4">
                <div className="border-b border-slate-400 w-36 mx-auto h-6"></div>
                <p>Parent/Guardian Signature</p>
              </div>
              <div className="space-y-4">
                <div className="border-b border-slate-400 w-36 mx-auto h-6"></div>
                <p>Principal Stamp</p>
              </div>
            </div>

            {/* Document Verification Notice footer */}
            <div className="mt-12 pt-6 border-t border-slate-200 text-center text-[9px] text-slate-400 font-medium">
              Generated automatically on {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}. Kakatiya Vidya Niketan e-Portal. All Rights Reserved @ {new Date().getFullYear()}.
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
