import React, { useState, useRef, useEffect } from 'react';
import { 
  Users, 
  FileText, 
  CalendarCheck, 
  CreditCard, 
  Image as ImageIcon, 
  LogOut,
  LayoutDashboard,
  CheckCircle,
  Upload,
  Download,
  Mail,
  MessageCircle,
  MessageSquare,
  X,
  Loader2,
  Settings,
  Sun,
  Maximize,
  PlusCircle,
  Edit2,
  Trash2,
  Bell,
  BookOpen,
  ClipboardList,
  Printer,
  IdCard
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { MarksEntryModule } from './MarksEntryModule';
import { AdmissionModule, CLASSES, SUBJECTS_BY_LEVEL, getSubjectLevel, MOCK_STUDENTS } from './AdmissionModule';
import { StudentIdGenerator } from './StudentIdGenerator';
import { EventsModule } from './EventsModule';
import { FeesAdminModule } from './FeesAdminModule';
import { AcademicsAdminModule } from './AcademicsAdminModule';
import { facilitiesData } from './Facilities';
import { Student } from '../types';
import { ClassAcademicData } from '../data/mockAcademics';
import { pushRealtimeNotification } from '../utils/notifications';

interface AdminDashboardProps {
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  academicsData: ClassAcademicData[];
  setAcademicsData: React.Dispatch<React.SetStateAction<ClassAcademicData[]>>;
}

export function AdminDashboard({ onLogout, activeTab, setActiveTab, academicsData, setAcademicsData }: AdminDashboardProps) {
  const [globalStudents, setGlobalStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('kvnGlobalStudents');
    return saved ? JSON.parse(saved) : MOCK_STUDENTS;
  });

  useEffect(() => {
    localStorage.setItem('kvnGlobalStudents', JSON.stringify(globalStudents));
    // Dispatch an event so other components can pick up the new students if needed
    window.dispatchEvent(new Event('kvnStudentsUpdated'));
  }, [globalStudents]);
  
  const tabs = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'admission', label: 'Online Admission', icon: <Users className="w-5 h-5" /> },
    { id: 'idcard', label: 'Student ID Generator', icon: <IdCard className="w-5 h-5" /> },
    { id: 'results', label: 'Student Results', icon: <FileText className="w-5 h-5" /> },
    { id: 'attendance', label: 'Attendance Tracking', icon: <CalendarCheck className="w-5 h-5" /> },
    { id: 'academics', label: 'Academics Control', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'fees', label: 'Fee Management', icon: <CreditCard className="w-5 h-5" /> },
    { id: 'gallery', label: 'Event Gallery', icon: <ImageIcon className="w-5 h-5" /> },
    { id: 'events', label: 'Events & Notices', icon: <Bell className="w-5 h-5" /> },
    { id: 'settings', label: 'Website Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="flex bg-gray-50 min-h-[85vh]">
      {/* Sidebar */}
      <aside className="w-64 bg-kvn-primary text-white flex-shrink-0 shadow-xl hidden md:flex flex-col print:hidden">
        <div className="p-6">
          <h2 className="text-xl font-bold font-display tracking-wide">Admin Portal</h2>
          <p className="text-blue-200 text-xs mt-1">School ERP System</p>
        </div>
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                activeTab === tab.id 
                  ? 'bg-kvn-secondary text-white' 
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
        <div className="p-4">
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center space-x-2 bg-white/10 hover:bg-red-500/80 text-white px-4 py-2 rounded-lg transition-colors text-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout Account</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto w-full print:p-0 print:overflow-visible">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'dashboard' && <DashboardOverview setActiveTab={setActiveTab} />}
          {activeTab === 'admission' && <AdmissionModule students={globalStudents} setStudents={setGlobalStudents} />}
          {activeTab === 'idcard' && <StudentIdGenerator students={globalStudents} />}
          {activeTab === 'results' && <ResultsModule students={globalStudents} setStudents={setGlobalStudents} />}
          {activeTab === 'attendance' && <AttendanceModule students={globalStudents} setStudents={setGlobalStudents} />}
          {activeTab === 'academics' && <AcademicsAdminModule academicsData={academicsData} setAcademicsData={setAcademicsData} />}
          {activeTab === 'fees' && <FeesAdminModule />}
          {activeTab === 'gallery' && <GalleryModule />}
          {activeTab === 'events' && <EventsModule />}
          {activeTab === 'settings' && <WebsiteSettingsModule />}
        </motion.div>
      </main>
    </div>
  );
}

function DashboardOverview({ setActiveTab }: { setActiveTab: (t: string) => void }) {
  const stats = [
    { label: 'Today Attendance', value: '94%', color: 'bg-teal-500', tab: 'attendance' },
    { label: 'Pending Fees', value: '12%', color: 'bg-orange-500', tab: 'fees' },
    { label: 'Results Declared', value: '8/10', color: 'bg-indigo-500', tab: 'results' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">System Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div 
            key={i} 
            onClick={() => setActiveTab(stat.tab)}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow text-left"
          >
            <p className="text-sm text-gray-500 font-semibold mb-1">{stat.label}</p>
            <p className={`text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-600`}>
              {stat.value}
            </p>
            <div className={`mt-4 h-1 w-full rounded-full ${stat.color} opacity-20`}></div>
          </div>
        ))}
      </div>

    </div>
  );
}



function ResultsModule({ students, setStudents }: { students: Student[], setStudents: React.Dispatch<React.SetStateAction<Student[]>> }) {
  const [selectedClass, setSelectedClass] = useState(CLASSES[2]); // Default '1st Standard'
  const [selectedSubject, setSelectedSubject] = useState(SUBJECTS_BY_LEVEL['PRIMARY'][0]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [viewMode, setViewMode] = useState<'entry' | 'box-entry' | 'viewAll'>('entry');

  const [messageDialog, setMessageDialog] = useState<{
    isOpen: boolean;
    type: 'mms' | 'whatsapp' | 'email';
    studentName: string;
    contact: string;
    status: 'idle' | 'sending' | 'success' | 'error';
  } | null>(null);

  const handleClassChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newClass = e.target.value;
    setSelectedClass(newClass);
    setSelectedSubject(SUBJECTS_BY_LEVEL[getSubjectLevel(newClass)][0]);
    setIsLoaded(false);
  };

  const calculateGrade = (marks: string) => {
    const m = parseInt(marks);
    if (isNaN(m)) return '-';
    if (m >= 90) return 'A+';
    if (m >= 80) return 'A';
    if (m >= 70) return 'B';
    if (m >= 60) return 'C';
    if (m >= 50) return 'D';
    return 'F';
  };

  const handleMarksChange = (r: string, value: string) => {
    setStudents(prev => prev.map(s => {
      if (s.admissionNo === r) {
        const numValue = parseInt(value);
        const validValue = isNaN(numValue) ? undefined : (numValue > 100 ? 100 : (numValue < 0 ? 0 : numValue));
        
        const updatedMarks = { 
          ...s.subjectMarks, 
        };
        
        if (validValue !== undefined) {
           updatedMarks[selectedSubject] = validValue;
        } else {
           delete updatedMarks[selectedSubject];
        }

        // recalculate passed/failed status? We can just say entered if there's any mark
        return { ...s, subjectMarks: updatedMarks, resultStatus: Object.keys(updatedMarks).length > 0 ? 'Entered' : 'Pending' };
      }
      return s;
    }));
  };

  const handleNameChange = (r: string, newName: string) => {
    setStudents(prev => prev.map(s => s.admissionNo === r ? { ...s, name: newName } : s));
  };

  const handlePhoneChange = (r: string, newPhone: string) => {
    setStudents(prev => prev.map(s => s.admissionNo === r ? { ...s, mobile: newPhone } : s));
  };

  const handleEmailChange = (r: string, newEmail: string) => {
    setStudents(prev => prev.map(s => s.admissionNo === r ? { ...s, email: newEmail } : s));
  };

  const handleAddStudent = () => {
    // Adding student logic moved to Admission module.
    // For simplicity, just alert to use Admission to add student.
    alert('Please add new students through the Admission Module.');
  };

  const handleSendMessage = (type: 'mms' | 'whatsapp' | 'email', studentName: string, contact: string) => {
    if (!contact) {
      alert(`Please provide a valid contact for ${type.toUpperCase()}.`);
      return;
    }
    setMessageDialog({ isOpen: true, type, studentName, contact, status: 'sending' });
    
    // Simulate real-life sending delay
    setTimeout(() => {
      setMessageDialog(prev => prev ? { ...prev, status: 'success' } : null);
      
      const studentObj = students.find(s => s.name === studentName);
      if (studentObj) {
        const score = studentObj.subjectMarks?.[selectedSubject];
        const gradeValue = score !== undefined ? calculateGrade(score.toString()) : 'Pending';
        const scoreText = score !== undefined ? `${score}/100 marks (Grade: ${gradeValue})` : 'pending evaluation';
        pushRealtimeNotification({
          studentAdmissionNo: studentObj.admissionNo,
          type: type === 'email' ? 'Email' : type === 'mms' ? 'SMS' : 'WhatsApp',
          title: `Academic Marks Alert: ${selectedSubject}`,
          content: `Dear Parent, assessment marks for your ward ${studentName} in ${selectedSubject} have been updated to ${scoreText}. Please log into the parent portal to view details.`,
        });
      }
      
      setTimeout(() => {
        setMessageDialog(null);
      }, 2000); // close after 2s of success
    }, 2500);
  };

  const handleLoad = () => setIsLoaded(true);

  const handleDownloadTemplate = () => {
    try {
      const classStudents = students.filter(s => s.currentClass === selectedClass);
      let csvContent = "Admission No,Student Name,Marks\n";
      csvContent += classStudents.map(s => `${s.admissionNo},${s.name},`).join("\n");
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Result_Template_${selectedClass.replace(/\s+/g, '_')}_${selectedSubject.replace(/\s+/g, '_')}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      alert("Error generating template.");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 print:border-none print:shadow-none print:p-0">
      <div className="flex justify-between items-center mb-6 print:hidden">
        <h2 className="text-2xl font-bold text-gray-800">Student Results</h2>
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button 
            onClick={() => setViewMode('entry')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${viewMode === 'entry' ? 'bg-white shadow text-kvn-primary' : 'text-gray-600 hover:text-gray-900'}`}
          >
            Enter Marks (Grid)
          </button>
          <button 
            onClick={() => setViewMode('box-entry')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${viewMode === 'box-entry' ? 'bg-white shadow text-kvn-primary' : 'text-gray-600 hover:text-gray-900'}`}
          >
            Enter Marks (Box-Type)
          </button>
          <button 
            onClick={() => setViewMode('viewAll')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${viewMode === 'viewAll' ? 'bg-white shadow text-kvn-primary' : 'text-gray-600 hover:text-gray-900'}`}
          >
            View All
          </button>
        </div>
      </div>

      {viewMode === 'entry' && (
        <>
          <div className="grid md:grid-cols-3 gap-4 mb-8 print:hidden">
            <select 
              value={selectedClass} 
              onChange={handleClassChange}
              className="border border-gray-300 rounded-lg p-2 focus:ring-kvn-primary focus:border-kvn-primary"
            >
          {CLASSES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <div className="relative">
          <input 
            type="text"
            list="subject-options"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 focus:ring-kvn-primary focus:border-kvn-primary min-w-[200px] outline-none"
            placeholder="Select or type subject"
          />
          <datalist id="subject-options">
            {SUBJECTS_BY_LEVEL[getSubjectLevel(selectedClass)].map((sub) => (
              <option key={sub} value={sub} />
            ))}
          </datalist>
        </div>
        <button onClick={handleLoad} className="bg-kvn-secondary hover:bg-orange-600 transition-colors text-white font-medium rounded-lg p-2">
          Load Students
        </button>
      </div>

      {!isLoaded ? (
        <div className="bg-gray-50 p-4 rounded-xl border border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-500 py-12">
          <FileText className="w-12 h-12 mb-3 text-gray-400" />
          <p>Select class and subject to enter marks.</p>
          <button onClick={handleDownloadTemplate} className="mt-4 flex items-center text-kvn-primary hover:underline text-sm font-medium">
            <Download className="w-4 h-4 mr-1" /> Download Result CSV Template
          </button>
        </div>
      ) : (
        <div className="animate-fade-in border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
             <h3 className="font-bold text-gray-800">
               Entering Marks for {selectedClass} - {selectedSubject}
             </h3>
             <span className="text-sm font-medium text-gray-500">Max Marks: 100</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-gray-200 text-sm text-gray-600 uppercase tracking-wider">
                  <th className="p-4 font-semibold">Roll No.</th>
                  <th className="p-4 font-semibold w-1/5">Student Name</th>
                  <th className="p-4 font-semibold w-1/5">Parent Phone</th>
                  <th className="p-4 font-semibold w-1/5">Parent Email</th>
                  <th className="p-4 font-semibold w-24">Marks</th>
                  <th className="p-4 font-semibold w-20">Grade</th>
                  <th className="p-4 font-semibold text-center">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {students.filter(s => s.currentClass === selectedClass).map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 text-gray-700 font-medium">#{s.admissionNo}</td>
                    <td className="p-4">
                      <input 
                        type="text" 
                        value={s.name}
                        onChange={(e) => handleNameChange(s.admissionNo, e.target.value)}
                        className="w-full border border-gray-200 rounded px-2 py-1.5 focus:ring-2 focus:ring-kvn-primary outline-none text-gray-900 font-semibold bg-transparent hover:bg-white focus:bg-white" 
                        placeholder="Student Name" 
                      />
                    </td>
                    <td className="p-4">
                      <input 
                        type="tel" 
                        value={s.mobile}
                        onChange={(e) => handlePhoneChange(s.admissionNo, e.target.value)}
                        className="w-full border border-gray-200 rounded px-2 py-1.5 focus:ring-2 focus:ring-kvn-primary outline-none text-gray-900 bg-transparent hover:bg-white focus:bg-white" 
                        placeholder="Phone Number" 
                      />
                    </td>
                    <td className="p-4">
                      <input 
                        type="email" 
                        value={s.email || ''}
                        onChange={(e) => handleEmailChange(s.admissionNo, e.target.value)}
                        className="w-full border border-gray-200 rounded px-2 py-1.5 focus:ring-2 focus:ring-kvn-primary outline-none text-gray-900 bg-transparent hover:bg-white focus:bg-white" 
                        placeholder="Email Address" 
                      />
                    </td>
                    <td className="p-4">
                      <input 
                        type="number" 
                        min="0" max="100"
                        value={s.subjectMarks?.[selectedSubject] !== undefined ? s.subjectMarks[selectedSubject] : ''}
                        onChange={(e) => handleMarksChange(s.admissionNo, e.target.value)}
                        className="w-full border border-gray-300 rounded px-3 py-1.5 focus:ring-2 focus:ring-kvn-primary outline-none" 
                        placeholder="0-100" 
                      />
                    </td>
                    <td className="p-4 text-gray-800 font-bold text-center">
                       {s.subjectMarks?.[selectedSubject] !== undefined ? calculateGrade(s.subjectMarks[selectedSubject].toString()) : '-'}
                    </td>
                    <td className="p-4 text-center">
                      <span className={`text-xs px-2 py-1 rounded-full font-semibold ${s.subjectMarks?.[selectedSubject] !== undefined ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {s.subjectMarks?.[selectedSubject] !== undefined ? 'Entered' : 'Pending'}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                       <div className="flex justify-end gap-1.5">
                         <button 
                           onClick={() => handleSendMessage('whatsapp', s.name, s.mobile)}
                           className="p-1.5 bg-green-50 text-green-600 hover:bg-green-100 rounded-md transition-colors"
                           title="Communicate via WhatsApp"
                         >
                           <MessageCircle className="w-4 h-4" />
                         </button>
                         <button 
                           onClick={() => handleSendMessage('mms', s.name, s.mobile)}
                           className="p-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-md transition-colors"
                           title="Communicate via MMS"
                         >
                           <MessageSquare className="w-4 h-4" />
                         </button>
                         <button 
                           onClick={() => handleSendMessage('email', s.name, s.email || '')}
                           className="p-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-md transition-colors"
                           title="Communicate via Email"
                         >
                           <Mail className="w-4 h-4" />
                         </button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-gray-50 p-4 border-t border-gray-200 flex justify-between items-center print:hidden">
            <div className="flex gap-3">
              <button 
                onClick={() => {
                  const classStudents = students.filter(s => s.currentClass === selectedClass);
                  const subjects = Array.from(new Set([
                    ...SUBJECTS_BY_LEVEL[getSubjectLevel(selectedClass)],
                    ...classStudents.flatMap(s => Object.keys(s.subjectMarks || {}))
                  ]));
                  const currentIndex = subjects.indexOf(selectedSubject);
                  if (currentIndex >= 0 && currentIndex < subjects.length - 1) {
                    setSelectedSubject(subjects[currentIndex + 1]);
                  } else {
                    setSelectedSubject(subjects[0]);
                  }
                }}
                className="px-4 py-2 text-sm font-medium text-kvn-primary bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Next Subject &rarr;
              </button>
              <button 
                onClick={() => {
                  const subjectName = prompt("Enter new subject name:");
                  if (subjectName && subjectName.trim() !== '') {
                    setSelectedSubject(subjectName.trim());
                  }
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                + Add Subject
              </button>
              <button 
                onClick={() => window.print()}
                className="px-4 py-2 text-sm font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <Printer className="w-4 h-4 text-rose-600" />
                Realtime PDF Print
              </button>
            </div>
            <button onClick={() => {
              // Calculate overall result status here
              setStudents(prev => prev.map(s => {
                if (s.currentClass === selectedClass) {
                  const marks = Object.values(s.subjectMarks || {}) as number[];
                  if (marks.length === 0) return { ...s, resultStatus: 'Pending' };
                  const hasFailedSubject = marks.some(m => m < 35); // assuming 35 is passing mark
                  const totalMarks = marks.reduce((sum, mark) => sum + mark, 0);
                  const avgMarks = marks.length > 0 ? Math.round(totalMarks / marks.length) : 0;
                  const grade = calculateGrade(avgMarks.toString());
                  
                  return {
                    ...s,
                    resultStatus: hasFailedSubject ? 'Fail' : 'Pass',
                    grade: grade
                  };
                }
                return s;
              }));
              setViewMode('viewAll');
            }} className="bg-kvn-primary hover:bg-kvn-primary-light transition-colors text-white font-bold py-2 px-6 rounded-lg flex items-center shadow-sm">
               <CheckCircle className="w-4 h-4 mr-2" /> Save Results
            </button>
          </div>
        </div>
      )}
      </>
      )}

      {viewMode === 'box-entry' && (
        <div className="mt-4 border-t border-gray-100 pt-4">
          <MarksEntryModule students={students} setStudents={setStudents} />
        </div>
      )}

      {viewMode === 'viewAll' && (() => {
        const classStudents = students.filter(s => s.currentClass === selectedClass);
        const dynamicSubjects = Array.from(new Set([
          ...SUBJECTS_BY_LEVEL[getSubjectLevel(selectedClass)],
          ...classStudents.flatMap(s => Object.keys(s.subjectMarks || {}))
        ]));
        
        return (
        <div className="animate-fade-in">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-6 print:hidden">
            <select 
              value={selectedClass} 
              onChange={handleClassChange}
              className="border border-gray-300 rounded-lg p-2 focus:ring-kvn-primary focus:border-kvn-primary max-w-xs text-sm"
            >
              {CLASSES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <button 
              onClick={() => window.print()}
              className="px-4 py-2 text-sm font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 transition-colors flex items-center gap-2 shadow-sm"
            >
              <Printer className="w-4 h-4 text-rose-600" />
              Realtime PDF Print
            </button>
          </div>
          <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-max">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs text-gray-600 font-bold uppercase tracking-wider">
                    <th className="p-4">Roll No.</th>
                    <th className="p-4">Student Name</th>
                    {dynamicSubjects.map(sub => (
                      <th key={sub} className="p-4 text-center">{sub}</th>
                    ))}
                    <th className="p-4 text-center border-l border-gray-200">Total</th>
                    <th className="p-4 text-center">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {classStudents.map((s) => {
                    const subjectMarks = s.subjectMarks || {};
                    const marksValues = Object.values(subjectMarks);
                    const totalMarks = marksValues.reduce((sum, mark) => sum + mark, 0);
                    const avgMarks = marksValues.length > 0 ? Math.round(totalMarks / marksValues.length) : 0;
                    const totalGrade = calculateGrade(avgMarks.toString());
                    return (
                      <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4 text-gray-700 font-medium whitespace-nowrap">#{s.admissionNo}</td>
                        <td className="p-4 text-gray-900 font-semibold whitespace-nowrap">{s.name}</td>
                        {dynamicSubjects.map(sub => (
                          <td key={sub} className="p-4 text-center font-medium text-gray-600">
                             <input 
                              type="number"
                              min="0" max="100"
                              value={subjectMarks[sub] !== undefined ? subjectMarks[sub] : ''}
                              onChange={(e) => {
                                const val = parseInt(e.target.value);
                                const validValue = isNaN(val) ? undefined : Math.min(100, Math.max(0, val));
                                setStudents(prev => prev.map(st => {
                                  if (st.admissionNo === s.admissionNo) {
                                    const updatedMarks = { ...st.subjectMarks };
                                    if (validValue !== undefined) updatedMarks[sub] = validValue;
                                    else delete updatedMarks[sub];
                                    return { 
                                      ...st, 
                                      subjectMarks: updatedMarks,
                                      resultStatus: Object.keys(updatedMarks).length > 0 ? 'Entered' : 'Pending'
                                    };
                                  }
                                  return st;
                                }));
                              }}
                              className="w-16 border border-transparent hover:border-gray-200 focus:border-kvn-primary bg-transparent focus:bg-white rounded px-1 py-1 text-center font-medium outline-none transition-colors"
                              placeholder="-"
                            />
                          </td>
                        ))}
                        <td className="p-4 text-center font-bold text-gray-800 border-l border-gray-100 bg-gray-50/50">{totalMarks}</td>
                        <td className="p-4 text-center bg-gray-50/50">
                          <span className="bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1 rounded-full font-bold">
                            {totalGrade}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        );
      })()}

      <AnimatePresence>
        {messageDialog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full mx-4"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full flex items-center justify-center ${
                    messageDialog.type === 'whatsapp' ? 'bg-green-100 text-green-600' : 
                    messageDialog.type === 'email' ? 'bg-blue-100 text-blue-600' : 'bg-indigo-100 text-indigo-600'
                  }`}>
                    {messageDialog.type === 'whatsapp' && <MessageCircle className="w-5 h-5" />}
                    {messageDialog.type === 'mms' && <MessageSquare className="w-5 h-5" />}
                    {messageDialog.type === 'email' && <Mail className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 leading-tight">
                      Sending {messageDialog.type.toUpperCase()}
                    </h3>
                    <p className="text-sm text-gray-500 truncate max-w-[180px]">{messageDialog.contact}</p>
                  </div>
                </div>
                {messageDialog.status !== 'sending' && (
                  <button onClick={() => setMessageDialog(null)} className="text-gray-400 hover:text-gray-600 transition-colors p-1" title="Close">
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
              
              <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 mb-5 text-sm text-gray-600 relative mt-2 shadow-inner">
                 <div className="absolute -top-2 left-6 w-0 h-0 border-l-[8px] border-l-transparent border-b-[8px] border-b-gray-100 border-r-[8px] border-r-transparent"></div>
                 <p className="font-semibold text-gray-800 mb-2">Dear Parent of {messageDialog.studentName},</p>
                 <p className="leading-relaxed">Here are the latest result updates for {messageDialog.studentName}. Please log in to the KV School Portal to view accurate performance insights and term remarks.</p>
              </div>

              <div className="flex justify-center items-center py-2 h-12">
                {messageDialog.status === 'sending' ? (
                  <div className="flex items-center text-kvn-primary font-semibold">
                    <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                    Connecting & Sending...
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center text-green-700 font-bold bg-green-50 px-5 py-2.5 rounded-full border border-green-200"
                  >
                    <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                    Message Delivered
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* HIGH FIDELITY REALTIME PRINTABLE PDF MARKSHEET / REPORT TEMPLATE */}
      <div className="hidden print:block text-black bg-white p-8 font-sans max-w-4xl mx-auto">
        <div className="text-center border-b-2 border-double border-gray-800 pb-5 mb-6">
          <div className="flex justify-center items-center gap-3 mb-2">
            <h1 className="text-3xl font-extrabold tracking-tight uppercase" style={{ color: '#1e3a8a' }}>
              Kakatiya Vidya Niketan
            </h1>
          </div>
          <p className="text-xs uppercase font-bold tracking-wider text-gray-400 mb-1">
            Affiliated to Central Board of Secondary Education • School Code: 20432
          </p>
          <p className="text-xs text-gray-400">
            Main Campus: Kakatiya Nagar, Hyderabad, Telangana - 500008 • Contact: info@kakatiyavidyaniketan.edu
          </p>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold uppercase text-gray-800 tracking-wide">
              {viewMode === 'entry' ? 'Active Subject Performance Ledger' : 'Consolidated Class Progressive Ledger'}
            </h2>
            <p className="text-xs text-gray-400 font-medium">Real-time Certified System Copy</p>
          </div>
          <div className="text-right text-xs space-y-1 text-gray-500 font-medium font-sans">
            <p>Academic Year: <span className="font-bold text-gray-800 font-sans">2026-2027</span></p>
            <p>Class / Standard: <span className="font-bold text-gray-800 font-sans">{selectedClass}</span></p>
            {viewMode === 'entry' && (
              <p>Subject Name: <span className="font-bold text-gray-800 font-sans">{selectedSubject}</span></p>
            )}
            <p>Issue Date: <span className="font-bold text-gray-800 font-sans">{new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}</span></p>
          </div>
        </div>

        {viewMode === 'entry' ? (
          <div>
            <table className="w-full text-left text-xs border-collapse border border-gray-400">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-400 font-bold uppercase text-gray-800">
                  <th className="p-3 border border-gray-400 font-bold uppercase">Roll ID</th>
                  <th className="p-3 border border-gray-400 font-bold uppercase">Student Name</th>
                  <th className="p-3 border border-gray-400 font-bold uppercase text-center">Barth (DOB)</th>
                  <th className="p-3 border border-gray-400 font-bold uppercase">Parent Mobile</th>
                  <th className="p-3 border border-gray-400 font-bold uppercase text-center">Marks (100)</th>
                  <th className="p-3 border border-gray-400 font-bold uppercase text-center">Letter Grade</th>
                  <th className="p-3 border border-gray-400 font-bold uppercase text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {students.filter(s => s.currentClass === selectedClass).map(s => {
                  const val = s.subjectMarks?.[selectedSubject];
                  return (
                    <tr key={s.id} className="border-b border-gray-400">
                      <td className="p-3 border border-gray-400 font-mono font-bold">#{s.admissionNo}</td>
                      <td className="p-3 border border-gray-400 font-bold text-gray-800">{s.name}</td>
                      <td className="p-3 border border-gray-400 text-center font-mono">{s.dob || '-'}</td>
                      <td className="p-3 border border-gray-400">{s.mobile}</td>
                      <td className="p-3 border border-gray-400 text-center font-bold text-sm">
                        {val !== undefined ? val : '-'}
                      </td>
                      <td className="p-3 border border-gray-400 text-center font-bold text-gray-800 font-sans">
                        {val !== undefined ? calculateGrade(val.toString()) : '-'}
                      </td>
                      <td className="p-3 border border-gray-400 text-center">
                        <span className={`font-bold uppercase text-[10px] ${val !== undefined && val >= 35 ? 'text-green-800 font-sans' : 'text-red-800 font-sans'}`}>
                          {val === undefined ? 'Pending' : (val >= 35 ? 'PASS' : 'FAIL')}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div>
            {(() => {
              const classStudents = students.filter(s => s.currentClass === selectedClass);
              const dynamicSubjects = Array.from(new Set([
                ...SUBJECTS_BY_LEVEL[getSubjectLevel(selectedClass)],
                ...classStudents.flatMap(s => Object.keys(s.subjectMarks || {}))
              ]));
              return (
                <table className="w-full text-left text-xs border-collapse border border-gray-400">
                  <thead>
                    <tr className="bg-gray-100 border-b border-gray-400 font-bold uppercase text-gray-800">
                      <th className="p-3 border border-gray-400 font-bold uppercase">Roll ID</th>
                      <th className="p-3 border border-gray-400 font-bold uppercase">Student Name</th>
                      <th className="p-3 border border-gray-400 font-bold uppercase text-center">Barth (DOB)</th>
                      {dynamicSubjects.map(sub => (
                        <th key={sub} className="p-3 border border-gray-400 font-bold uppercase text-center">{sub}</th>
                      ))}
                      <th className="p-3 border border-gray-400 font-bold uppercase text-center bg-gray-50">Total</th>
                      <th className="p-3 border border-gray-400 font-bold uppercase text-center bg-gray-50">Avg Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {classStudents.map(s => {
                      const subjectMarks = s.subjectMarks || {};
                      const marksValues = Object.values(subjectMarks);
                      const totalMarks = marksValues.reduce((sum, mark) => sum + mark, 0);
                      const avgMarks = marksValues.length > 0 ? Math.round(totalMarks / marksValues.length) : 0;
                      const totalGrade = calculateGrade(avgMarks.toString());
                      return (
                        <tr key={s.id} className="border-b border-gray-400">
                          <td className="p-3 border border-gray-400 font-mono font-bold">#{s.admissionNo}</td>
                          <td className="p-3 border border-gray-400 font-bold text-gray-800">{s.name}</td>
                          <td className="p-3 border border-gray-400 text-center font-mono">{s.dob || '-'}</td>
                          {dynamicSubjects.map(sub => (
                            <td key={sub} className="p-3 border border-gray-400 text-center font-semibold">
                              {subjectMarks[sub] !== undefined ? subjectMarks[sub] : '-'}
                            </td>
                          ))}
                          <td className="p-3 border border-gray-400 text-center font-bold bg-gray-50">{totalMarks}</td>
                          <td className="p-3 border border-gray-400 text-center font-bold bg-gray-50 font-sans">{totalGrade}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              );
            })()}
          </div>
        )}

        <div className="mt-12 grid grid-cols-3 gap-8 text-center text-xs">
          <div className="pt-8 border-t border-dashed border-gray-600">
            <p className="font-bold text-gray-800">Class Teacher Signature</p>
            <p className="text-[10px] text-gray-400 mt-1">Sign & Verification Stamp</p>
          </div>
          <div className="pt-8 border-t border-dashed border-gray-600">
            <p className="font-bold text-gray-800">Academic Evaluator</p>
            <p className="text-[10px] text-gray-400 mt-1">Digital ERP Operator Verification</p>
          </div>
          <div className="pt-8 border-t border-dashed border-gray-600">
            <p className="font-bold text-gray-800">Principal Sign & Stamp</p>
            <p className="text-[10px] text-gray-400 mt-1">Kakatiya Vidya Niketan</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AttendanceModule({ students, setStudents }: { students: Student[], setStudents: React.Dispatch<React.SetStateAction<Student[]>> }) {
  const [selectedClass, setSelectedClass] = useState(CLASSES[2]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isLoaded, setIsLoaded] = useState(false);

  const [messageDialog, setMessageDialog] = useState<{
    isOpen: boolean;
    type: 'mms' | 'whatsapp' | 'email';
    studentName: string;
    contact: string;
    status: 'idle' | 'sending' | 'success' | 'error';
  } | null>(null);

  const handleStatusChange = (admissionNo: string, newStatus: string) => {
    setStudents(prev => prev.map(s => s.admissionNo === admissionNo ? { ...s, attendanceStatus: newStatus } : s));
  };

  const handleSendMessage = (type: 'mms' | 'whatsapp' | 'email', studentName: string, contact: string) => {
    if (!contact) {
      alert(`Please provide a valid contact for ${type.toUpperCase()}.`);
      return;
    }
    setMessageDialog({ isOpen: true, type, studentName, contact, status: 'sending' });
    
    // Simulate real-life sending delay
    setTimeout(() => {
      setMessageDialog(prev => prev ? { ...prev, status: 'success' } : null);
      
      const studentObj = students.find(s => s.name === studentName);
      if (studentObj) {
        const statusVal = studentObj.attendanceStatus || 'Absent';
        pushRealtimeNotification({
          studentAdmissionNo: studentObj.admissionNo,
          type: type === 'email' ? 'Email' : type === 'mms' ? 'SMS' : 'WhatsApp',
          title: `Attendance Alert: ${statusVal}`,
          content: `Dear Parent, this is to inform you that your child ${studentName} has been marked ${statusVal} today (${date}). Please contact the school office if you have any questions.`,
        });
      }
      
      setTimeout(() => {
        setMessageDialog(null);
      }, 2000); // close after 2s of success
    }, 2500);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 relative">
      <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
         <h2 className="text-2xl font-bold text-gray-800">Daily Attendance</h2>
         <div className="flex gap-4 items-center">
            <select 
              value={selectedClass} 
              onChange={(e) => { setSelectedClass(e.target.value); setIsLoaded(false); }}
              className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-kvn-primary focus:border-kvn-primary"
            >
              {CLASSES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input 
              type="date" 
              value={date} 
              onChange={(e) => { setDate(e.target.value); setIsLoaded(false); }}
              className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-kvn-primary focus:border-kvn-primary"
            />
            <button 
              onClick={() => setIsLoaded(true)}
              className="bg-kvn-secondary hover:bg-orange-600 transition-colors text-white font-medium rounded-lg px-4 py-2 text-sm"
            >
              Load Register
            </button>
         </div>
      </div>

      {!isLoaded ? (
        <div className="border border-gray-200 rounded-lg p-12 flex flex-col items-center justify-center bg-gray-50">
          <CalendarCheck className="w-16 h-16 text-gray-400 mb-4" />
          <h3 className="text-lg font-bold text-gray-600 mb-2">Select Class & Date</h3>
          <p className="text-gray-500">Choose a class and date, then click 'Load Register' to mark attendance.</p>
        </div>
      ) : (
        <div className="animate-fade-in border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-max">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs text-gray-600 font-bold uppercase tracking-wider">
                    <th className="p-4 w-20">Roll No.</th>
                    <th className="p-4">Student Name</th>
                    <th className="p-4 w-40 text-center">Status</th>
                    <th className="p-4 w-48 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {students.filter(s => s.currentClass === selectedClass).map((s) => (
                    <tr key={s.id} className={`transition-colors ${s.attendanceStatus === 'Absent' ? 'bg-red-50/50' : 'hover:bg-gray-50'}`}>
                      <td className="p-4 text-gray-700 font-medium whitespace-nowrap">#{s.admissionNo}</td>
                      <td className="p-4 text-gray-900 font-semibold whitespace-nowrap">{s.name}</td>
                      <td className="p-4 text-center">
                        <select
                          value={s.attendanceStatus || 'Present'}
                          onChange={(e) => handleStatusChange(s.admissionNo, e.target.value)}
                          className={`text-sm rounded-md px-2 py-1.5 font-semibold outline-none border ${
                            s.attendanceStatus === 'Present' || !s.attendanceStatus ? 'bg-green-100 text-green-700 border-green-200 focus:ring-2 focus:ring-green-400' : 
                            s.attendanceStatus === 'Absent' ? 'bg-red-100 text-red-700 border-red-200 focus:ring-2 focus:ring-red-400' :
                            'bg-yellow-100 text-yellow-700 border-yellow-200 focus:ring-2 focus:ring-yellow-400'
                          }`}
                        >
                          <option value="Present">Present</option>
                          <option value="Absent">Absent</option>
                          <option value="Late">Late</option>
                        </select>
                      </td>
                      <td className="p-4 text-right">
                         {s.attendanceStatus === 'Absent' ? (
                           <div className="flex justify-end gap-1.5 animate-fade-in">
                             <button 
                               onClick={() => handleSendMessage('whatsapp', s.name, s.mobile)}
                               className="p-1.5 bg-green-50 text-green-600 hover:bg-green-100 border border-green-100 rounded-md transition-colors shadow-sm"
                               title="Send WhatsApp Alert"
                             >
                               <MessageCircle className="w-4 h-4" />
                             </button>
                             <button 
                               onClick={() => handleSendMessage('mms', s.name, s.mobile)}
                               className="p-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 border border-indigo-100 rounded-md transition-colors shadow-sm"
                               title="Send SMS Alert"
                             >
                               <MessageSquare className="w-4 h-4" />
                             </button>
                             <button 
                               onClick={() => handleSendMessage('email', s.name, s.email)}
                               className="p-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-100 rounded-md transition-colors shadow-sm"
                               title="Send Email Alert"
                             >
                               <Mail className="w-4 h-4" />
                             </button>
                           </div>
                         ) : (
                           <span className="text-gray-400 text-sm italic">-</span>
                         )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-gray-50 border-t border-gray-200 p-4 flex justify-between items-center text-sm font-medium text-gray-600">
               <div>
                 Present: <span className="text-green-600 font-bold">{students.filter(s => s.currentClass === selectedClass && (s.attendanceStatus === 'Present' || !s.attendanceStatus)).length}</span> | 
                 Absent: <span className="text-red-600 font-bold ml-1">{students.filter(s => s.currentClass === selectedClass && s.attendanceStatus === 'Absent').length}</span>
               </div>
               <button className="bg-kvn-primary text-white px-6 py-2 rounded-lg font-medium shadow-sm hover:bg-kvn-primary-light transition-colors flex items-center">
                 <CheckCircle className="w-4 h-4 mr-2" /> Save Attendance
               </button>
            </div>
        </div>
      )}

      <AnimatePresence>
        {messageDialog && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[2px] rounded-xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-xl shadow-2xl border border-gray-100 p-6 max-w-sm w-full mx-4"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full flex items-center justify-center ${
                    messageDialog.type === 'whatsapp' ? 'bg-green-100 text-green-600' : 
                    messageDialog.type === 'email' ? 'bg-blue-100 text-blue-600' : 'bg-indigo-100 text-indigo-600'
                  }`}>
                    {messageDialog.type === 'whatsapp' && <MessageCircle className="w-5 h-5" />}
                    {messageDialog.type === 'mms' && <MessageSquare className="w-5 h-5" />}
                    {messageDialog.type === 'email' && <Mail className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 leading-tight">
                      Absent Alert
                    </h3>
                    <p className="text-sm text-gray-500 truncate max-w-[180px]">To: {messageDialog.contact}</p>
                  </div>
                </div>
                {messageDialog.status !== 'sending' && (
                  <button onClick={() => setMessageDialog(null)} className="text-gray-400 hover:text-gray-600 transition-colors p-1" title="Close">
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
              
              <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 mb-5 text-sm text-gray-600 relative mt-2 shadow-inner">
                 <div className="absolute -top-2 left-6 w-0 h-0 border-l-[8px] border-l-transparent border-b-[8px] border-b-gray-100 border-r-[8px] border-r-transparent"></div>
                 <p className="font-semibold text-gray-800 mb-2">Dear Parent of {messageDialog.studentName},</p>
                 <p className="leading-relaxed">This is to inform you that {messageDialog.studentName} is marked <strong className="text-red-500">Absent</strong> today ({date}). Please contact the school office if you have any questions.</p>
              </div>

              <div className="flex justify-center items-center py-2 h-12">
                {messageDialog.status === 'sending' ? (
                  <div className="flex items-center text-kvn-primary font-semibold">
                    <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                    Sending Alert...
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center text-green-700 font-bold bg-green-50 px-5 py-2.5 rounded-full border border-green-200"
                  >
                    <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                    Alert Sent successfully
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function GalleryModule() {
  const [albums, setAlbums] = useState<any[]>([]);
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    import('./Gallery').then(module => {
      const savedAlbums = localStorage.getItem('kvnGalleryAlbums');
      if (savedAlbums) {
        try {
          setAlbums(JSON.parse(savedAlbums));
        } catch {
          setAlbums(module.defaultAlbums || []);
        }
      } else {
        // Migration support in Admin
        const oldItems = localStorage.getItem('kvnGalleryItems');
        if (oldItems) {
           try {
             const parsedOld = JSON.parse(oldItems);
             const migrated = parsedOld.map((item: any) => ({
                id: item.id,
                title: item.title,
                coverImage: item.image,
                items: [{ id: item.id + '-1', url: item.image, type: item.type || 'image' }]
             }));
             setAlbums(migrated);
             localStorage.setItem('kvnGalleryAlbums', JSON.stringify(migrated));
           } catch(e) {}
        } else {
           setAlbums(module.defaultAlbums || []);
           localStorage.setItem('kvnGalleryAlbums', JSON.stringify(module.defaultAlbums || []));
        }
      }
    });
  }, []);

  const saveAlbums = (newAlbums: any[]) => {
    setAlbums(newAlbums);
    localStorage.setItem('kvnGalleryAlbums', JSON.stringify(newAlbums));
    window.dispatchEvent(new Event('kvnGalleryUpdate'));
  };

  const createAlbum = () => {
    const newAlbum = {
      id: Date.now().toString(),
      title: 'New Album',
      coverImage: '',
      items: []
    };
    saveAlbums([newAlbum, ...albums]);
    setSelectedAlbumId(newAlbum.id);
  };

  const deleteAlbum = (id: string) => {
    saveAlbums(albums.filter(a => a.id !== id));
    if (selectedAlbumId === id) setSelectedAlbumId(null);
  };

  const updateAlbumTitle = (id: string, title: string) => {
    const updated = albums.map(a => a.id === id ? { ...a, title } : a);
    saveAlbums(updated);
  };
  
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0 || !selectedAlbumId) return;

    // We can't access latest albums via closure easily with multiple events without functional state updates,
    // so we'll collect all new items and then update state once if using FileReader sequentially.
    // However, FileReader is async. Easiest is to process one by one or Promise.all.
    
    const filePromises = Array.from(files).map((file: File) => {
      return new Promise<any>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          resolve({
            id: `${Date.now()}-${Math.random()}`,
            url: e.target?.result as string,
            type: file.type.startsWith('video/') ? 'video' : 'image'
          });
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(filePromises).then(newItems => {
      setAlbums(currentAlbums => {
        const updated = currentAlbums.map(a => {
          if (a.id === selectedAlbumId) {
            const mergedItems = [...newItems, ...(a.items || [])];
            return { 
              ...a, 
              items: mergedItems,
              coverImage: mergedItems.length > 0 ? mergedItems[0].url : a.coverImage
            };
          }
          return a;
        });
        localStorage.setItem('kvnGalleryAlbums', JSON.stringify(updated));
        window.dispatchEvent(new Event('kvnGalleryUpdate'));
        return updated;
      });
    });
    
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeItem = (albumId: string, itemId: string) => {
    const updated = albums.map(a => {
      if (a.id === albumId) {
        const newItems = (a.items || []).filter((i: any) => i.id !== itemId);
        return {
           ...a,
           items: newItems,
           coverImage: newItems.length > 0 ? newItems[0].url : ''
        }
      }
      return a;
    });
    saveAlbums(updated);
  };

  if (selectedAlbumId) {
    const album = albums.find(a => a.id === selectedAlbumId);
    if (!album) return null;

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => setSelectedAlbumId(null)}
            className="text-gray-500 hover:text-gray-800 flex items-center bg-gray-100 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors"
          >
            ← Back to Albums
          </button>
        </div>

        <div className="flex justify-between items-center mb-6">
          <input
            type="text"
            value={album.title}
            onChange={(e) => updateAlbumTitle(album.id, e.target.value)}
            className="text-2xl font-bold text-gray-800 border-b-2 border-transparent hover:border-gray-300 focus:border-kvn-primary bg-transparent outline-none pb-1"
            placeholder="Album Title..."
          />
        </div>
        
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-kvn-primary transition-colors cursor-pointer mb-8"
        >
          <input 
            type="file" 
            accept="image/*,video/*"
            multiple 
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="hidden" 
          />
          <Upload className="w-8 h-8 mb-2 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-700">Add Photos / Videos</h3>
          <p className="text-xs mt-1 mb-4">Select multiple files at once</p>
          <button className="bg-kvn-primary text-white font-medium px-4 py-2 rounded-lg hover:bg-kvn-primary-light transition-colors text-sm">
            Select Media
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 md:grid-cols-5 gap-4">
          {(album.items || []).map((item: any) => (
            <div key={item.id} className="border border-gray-200 rounded-xl overflow-hidden relative group shadow-sm bg-black/5 aspect-square">
              {item.type === 'video' || item.url?.startsWith('data:video') ? (
                <video src={item.url} className="w-full h-full object-cover" controls muted />
              ) : (
                <img src={item.url} className="w-full h-full object-cover" />
              )}
              <button 
                onClick={() => removeItem(album.id, item.id)}
                className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
                title="Remove Media"
              >
                <X size={14} />
              </button>
            </div>
          ))}
          {(!album.items || album.items.length === 0) && (
            <div className="col-span-full py-8 text-center text-gray-400">
              <ImageIcon className="w-8 h-8 mx-auto mb-2 opacity-30" />
              <p className="text-sm">No items in this album yet.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
        <h2 className="text-2xl font-bold text-gray-800">Gallery Media Management</h2>
        <button 
          onClick={createAlbum}
          className="bg-kvn-primary text-white px-4 py-2 rounded-lg hover:bg-kvn-primary-light transition-colors flex items-center font-semibold text-sm"
        >
          <PlusCircle className="w-4 h-4 mr-2" />
          Create Album
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {albums.map(album => (
          <div key={album.id} className="border border-gray-200 rounded-xl overflow-hidden relative group shadow-sm bg-white flex flex-col">
            <div 
              className="aspect-video w-full relative bg-gray-100 flex-shrink-0 cursor-pointer"
              onClick={() => setSelectedAlbumId(album.id)}
            >
              {album.coverImage ? (
                 album.coverImage.startsWith('data:video') || album.coverImage.endsWith('.mp4') ? (
                   <video src={album.coverImage} className="w-full h-full object-cover" muted />
                 ) : (
                   <img src={album.coverImage} alt={album.title} className="w-full h-full object-cover" />
                 )
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                   <ImageIcon size={32} className="opacity-40 mb-2" />
                   <span className="text-xs font-medium">Empty Album</span>
                </div>
              )}
              
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-semibold bg-black/50 px-3 py-1 rounded-full backdrop-blur-sm shadow-md flex items-center">
                  <Edit2 size={14} className="mr-2" />
                  Edit Album
                </span>
              </div>
            </div>
            
            <div className="p-4 flex items-center justify-between border-t border-gray-100">
              <div>
                <h3 className="font-semibold text-gray-800 truncate" title={album.title}>{album.title}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{album.items?.length || 0} items</p>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); deleteAlbum(album.id); }}
                className="text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors flex-shrink-0"
                title="Delete Album"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {albums.length === 0 && (
           <div className="col-span-full py-12 text-center text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-200">
             <ImageIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
             <p className="font-medium text-gray-600 mb-1">No albums found</p>
             <p className="text-sm">Create an album to start uploading photos and videos.</p>
           </div>
        )}
      </div>
    </div>
  );
}

function WebsiteSettingsModule() {
  const [bgImage, setBgImage] = useState<string>('https://www.kakatiyavidyaniketan.com/assets/school-DXQ0YtH5.jpg');
  const [brightness, setBrightness] = useState<number>(100);
  const [bgSize, setBgSize] = useState<string>('cover');
  const [overlayStyle, setOverlayStyle] = useState<string>('none');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Facility settings
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>(facilitiesData[0].id);
  const [facilityImages, setFacilityImages] = useState<Record<string, string>>({});
  const facilityFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Load hero settings
    // Load facility images from local storage
    const loadedImages: Record<string, string> = {};
    facilitiesData.forEach(f => {
      const saved = localStorage.getItem(`kvnCustomFacilityImage_${f.id}`);
      if (saved) loadedImages[f.id] = saved;
    });
    setFacilityImages(loadedImages);

    const savedBg = localStorage.getItem('kvnCustomHeroBg');
    if (savedBg) {
      setBgImage(savedBg);
    }
    const savedBrightness = localStorage.getItem('kvnCustomHeroBrightness');
    if (savedBrightness) {
      setBrightness(parseInt(savedBrightness));
    }
    const savedSize = localStorage.getItem('kvnCustomHeroBgSize');
    if (savedSize) {
      setBgSize(savedSize);
    }
    const savedOverlay = localStorage.getItem('kvnCustomHeroOverlay');
    if (savedOverlay) {
      setOverlayStyle(savedOverlay);
    }
  }, []);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        setBgImage(dataUrl);
        localStorage.setItem('kvnCustomHeroBg', dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFacilityImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        setFacilityImages(prev => ({...prev, [selectedFacilityId]: dataUrl}));
        localStorage.setItem(`kvnCustomFacilityImage_${selectedFacilityId}`, dataUrl);
        window.dispatchEvent(new Event('kvnFacilityImageUpdated'));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFacilityImageReset = () => {
    localStorage.removeItem(`kvnCustomFacilityImage_${selectedFacilityId}`);
    setFacilityImages(prev => {
      const newImages = {...prev};
      delete newImages[selectedFacilityId];
      return newImages;
    });
    window.dispatchEvent(new Event('kvnFacilityImageUpdated'));
  };

  const handleResetBg = () => {
    localStorage.removeItem('kvnCustomHeroBg');
    localStorage.removeItem('kvnCustomHeroBrightness');
    localStorage.removeItem('kvnCustomHeroBgSize');
    localStorage.removeItem('kvnCustomHeroOverlay');
    setBgImage('https://www.kakatiyavidyaniketan.com/assets/school-DXQ0YtH5.jpg');
    setBrightness(100);
    setBgSize('cover');
    setOverlayStyle('none');
  };

  const handleBrightnessChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    setBrightness(val);
    localStorage.setItem('kvnCustomHeroBrightness', val.toString());
  };

  const handleSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setBgSize(val);
    localStorage.setItem('kvnCustomHeroBgSize', val);
  };

  const handleOverlayChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setOverlayStyle(val);
    localStorage.setItem('kvnCustomHeroOverlay', val);
  };

  const getOverlayClass = () => {
    switch(overlayStyle) {
      case 'glossy': 
        return 'bg-black/30 backdrop-blur-md';
      case 'light-glossy':
        return 'bg-white/20 backdrop-blur-md';
      case 'dark':
        return 'bg-black/70';
      case 'none':
        return 'bg-transparent';
      case 'gradient':
      default:
        return 'bg-gradient-to-b from-kvn-primary/80 via-kvn-primary/40 to-kvn-primary/90';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Website Settings</h2>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Hero Background Control */}
        <div className="border border-gray-200 rounded-xl p-6 bg-gray-50 flex flex-col gap-6">
          <div>
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
              <ImageIcon className="w-5 h-5 text-kvn-primary" />
              Hero Background
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Update the main background image on the homepage. Changes save automatically.
            </p>

            <div className="aspect-video w-full rounded-lg overflow-hidden bg-gray-200 border border-gray-300 relative shadow-inner mb-4">
              <div 
                className="absolute inset-0 bg-center bg-no-repeat transition-all"
                style={{
                  backgroundImage: bgImage.startsWith('url(') ? bgImage : `url("${bgImage}")`,
                  filter: `brightness(${brightness}%)`,
                  backgroundSize: bgSize
                }}
              />
              <div className={`absolute inset-0 pointer-events-none transition-all duration-300 ${getOverlayClass()}`} />
              <div className="absolute inset-x-0 bottom-0 p-4 pt-12 bg-gradient-to-t from-black/60 to-transparent pointer-events-none text-white font-bold text-sm">
                Preview
              </div>
            </div>

            <input 
              type="file" 
              accept="image/*" 
              ref={fileInputRef}
              onChange={handleImageUpload}
              className="hidden" 
            />
            
            <div className="flex gap-3">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 flex justify-center items-center gap-2 bg-kvn-primary hover:bg-kvn-primary-light text-white font-medium py-2 rounded-lg transition-colors shadow-sm"
              >
                <Upload size={18} />
                Upload Image
              </button>
              <button 
                onClick={handleResetBg}
                className="px-4 py-2 text-sm font-medium text-red-600 bg-white hover:bg-red-50 border border-red-200 rounded-lg transition-colors"
              >
                Reset Default
              </button>
            </div>
          </div>
        </div>

        {/* Display Settings */}
        <div className="border border-gray-200 rounded-xl p-6 flex flex-col gap-6">
          <div>
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
              <Sun className="w-5 h-5 text-kvn-primary" />
              Image Controls
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              Adjust the visual appearance of the hero background image.
            </p>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold text-gray-700">Brightness</label>
                  <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs font-bold">{brightness}%</span>
                </div>
                <input 
                  type="range" 
                  min="20" 
                  max="150" 
                  value={brightness}
                  onChange={handleBrightnessChange}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-kvn-secondary"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1 font-medium">
                  <span>Darker</span>
                  <span>Normal (100)</span>
                  <span>Brighter</span>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <Maximize className="w-4 h-4 text-gray-400" />
                  <label className="text-sm font-semibold text-gray-700">Image Sizing</label>
                </div>
                <select 
                  value={bgSize}
                  onChange={handleSizeChange}
                  className="w-full bg-white border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-kvn-primary focus:border-kvn-primary block p-2.5 transition-colors mb-4"
                >
                  <option value="cover">Cover (Fill screen completely)</option>
                  <option value="contain">Contain (Show full image)</option>
                  <option value="auto">Auto (Original size)</option>
                  <option value="100% 100%">Stretch (Force fill)</option>
                </select>

                <div className="flex items-center gap-2 mb-3 mt-4">
                  <div className="w-4 h-4 rounded bg-gradient-to-br from-gray-400 to-gray-600 outline outline-1 outline-gray-300" />
                  <label className="text-sm font-semibold text-gray-700">Overlay Style</label>
                </div>
                <select 
                  value={overlayStyle}
                  onChange={handleOverlayChange}
                  className="w-full bg-white border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-kvn-primary focus:border-kvn-primary block p-2.5 transition-colors"
                >
                  <option value="gradient">Standard Brand Gradient</option>
                  <option value="glossy">Dark Glossy (Glassmorphism Blur)</option>
                  <option value="light-glossy">Light Glossy (Glassmorphism Blur)</option>
                  <option value="dark">Dark Solid</option>
                  <option value="none">No Overlay (Transparent)</option>
                </select>

                <p className="text-xs text-gray-500 mt-3">
                  "Cover" is recommended for hero sections. You can add an optional overlay mask.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Facility Image Controls */}
      <div className="mt-8 border border-gray-200 rounded-xl p-6 bg-gray-50 flex flex-col gap-6">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
            <ImageIcon className="w-5 h-5 text-kvn-primary" />
            Facility Images
          </h3>
          <p className="text-sm text-gray-500 mb-6">
            Customize the images displayed in the "Our Facilities" section on the homepage.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="mb-4">
                <label className="text-sm font-semibold text-gray-700 block mb-2">Select Facility</label>
                <select
                  value={selectedFacilityId}
                  onChange={(e) => setSelectedFacilityId(e.target.value)}
                  className="w-full bg-white border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-kvn-primary focus:border-kvn-primary block p-2.5"
                >
                  {facilitiesData.map(f => (
                    <option key={f.id} value={f.id}>{f.title}</option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3 mt-6">
                <input 
                  type="file" 
                  accept="image/*" 
                  ref={facilityFileInputRef}
                  onChange={handleFacilityImageUpload}
                  className="hidden" 
                />
                <button 
                  onClick={() => facilityFileInputRef.current?.click()}
                  className="flex-1 flex justify-center items-center gap-2 bg-kvn-primary hover:bg-kvn-primary-light text-white font-medium py-2 rounded-lg transition-colors shadow-sm"
                >
                  <Upload size={18} />
                  Upload New Image
                </button>
                {facilityImages[selectedFacilityId] && (
                  <button 
                    onClick={handleFacilityImageReset}
                    className="px-4 py-2 text-sm font-medium text-red-600 bg-white hover:bg-red-50 border border-red-200 rounded-lg transition-colors"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">Current Preview</label>
              <div className="aspect-[16/10] w-full max-w-sm rounded-lg overflow-hidden bg-gray-200 border border-gray-300 relative shadow-inner">
                {selectedFacilityId === 'transport' || selectedFacilityId === 'classroom' ? (
                  <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm font-medium text-gray-500 bg-white shadow-inner">
                    This facility uses a customized SVG interactive component rather than a static image.
                  </div>
                ) : (
                  <img 
                    src={facilityImages[selectedFacilityId] || (Array.isArray(facilitiesData.find(f => f.id === selectedFacilityId)?.image) ? (facilitiesData.find(f => f.id === selectedFacilityId)?.image as string[])[0] : facilitiesData.find(f => f.id === selectedFacilityId)?.image as string)} 
                    alt="Facility Preview"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

