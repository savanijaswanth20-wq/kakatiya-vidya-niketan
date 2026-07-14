import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Search, FileText, Download, TrendingUp, CheckCircle, ChevronLeft } from 'lucide-react';
import { MOCK_STUDENTS } from './AdmissionModule';
import { Student } from '../types';

interface CheckResultsModalProps {
  onClose: () => void;
}

export function CheckResultsModal({ onClose }: CheckResultsModalProps) {
  const [step, setStep] = useState(1);
  const [admissionNo, setAdmissionNo] = useState('');
  const [dob, setDob] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [error, setError] = useState('');
  
  const [allStudents, setAllStudents] = useState<Student[]>([]);
  const [studentResult, setStudentResult] = useState<Student | null>(null);
  const [showRegistry, setShowRegistry] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('kvnGlobalStudents');
    if (saved) {
      setAllStudents(JSON.parse(saved));
    } else {
      setAllStudents(MOCK_STUDENTS);
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      
      const found = allStudents.find(
        s => s.admissionNo.trim().toUpperCase() === admissionNo.trim().toUpperCase() && s.dob === dob
      );
      
      if (found) {
        setStudentResult(found);
        setShowResult(true);
        setStep(2);
        setError('');
      } else {
        setError('Invalid Admission Number or Date of Birth. Please check and try again.');
      }
    }, 800);
  };

  const handleDownload = () => {
    alert("Downloading PDF Report Card...");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="flex justify-between items-center p-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
             {step === 2 && (
               <button onClick={() => {setStep(1); setShowResult(false);}} className="text-gray-400 hover:text-gray-800">
                 <ChevronLeft className="w-5 h-5" />
               </button>
             )}
             <div className="bg-indigo-100 p-2 rounded-lg">
               <FileText className="w-5 h-5 text-indigo-600" />
             </div>
             <h3 className="font-bold text-gray-800 text-lg">Student Results Portal</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-800 transition-colors p-1 rounded-md hover:bg-gray-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h4 className="text-xl font-bold text-gray-800 mb-2">Check Your Results</h4>
                <p className="text-sm text-gray-500">Enter your admission number and date of birth to view current term performance.</p>
              </div>

              <form onSubmit={handleSearch} className="space-y-4">
                {error && (
                  <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 flex items-start gap-2">
                    <span className="mt-0.5">⚠️</span>
                    <p>{error}</p>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Admission Number</label>
                  <input
                    type="text"
                    required
                    value={admissionNo}
                    onChange={(e) => setAdmissionNo(e.target.value)}
                    placeholder="e.g. KVN2026-001"
                    className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 focus:bg-white transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Date of Birth</label>
                  <input
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 focus:bg-white transition-colors"
                  />
                </div>
                
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full py-3 mt-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors flex justify-center items-center gap-2 shadow-md disabled:bg-indigo-400"
                >
                  {isLoading ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <Search className="w-5 h-5" /> Fetch Results
                    </>
                  )}
                </button>
              </form>


            </div>
          )}

          {step === 2 && showResult && studentResult && (
             <div className="animate-fade-in">
               <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-5 border border-indigo-100 mb-6 flex justify-between items-center">
                 <div>
                   <p className="text-xs text-indigo-500 font-bold tracking-wider mb-1">TERM I EXAMINATIONS 2026</p>
                   <h2 className="text-xl font-bold text-gray-900">{studentResult.name}</h2>
                   <p className="text-sm text-gray-600">Class {studentResult.currentClass} • {studentResult.admissionNo}</p>
                   <p className="text-xs text-indigo-600 font-semibold mt-1 bg-white/60 inline-block px-2 py-0.5 rounded border border-indigo-100/50">Date of Birth: {studentResult.dob}</p>
                 </div>
                 <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-indigo-100 flex-col">
                   <span className="text-xl font-black text-indigo-600">{studentResult.grade || '-'}</span>
                   <span className="text-[10px] text-gray-500 font-bold">Grade</span>
                 </div>
               </div>

               <div className="space-y-4 mb-6">
                 <h3 className="font-bold text-gray-800 border-b border-gray-100 pb-2">Subject Performance</h3>
                 
                 {studentResult.subjectMarks && Object.entries(studentResult.subjectMarks).map(([sub, marks]) => (
                   <div key={sub} className="flex items-center justify-between">
                     <span className="text-sm font-medium text-gray-700">{sub}</span>
                     <div className="flex items-center gap-3">
                       <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                         <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${(Number(marks) / 100) * 100}%` }}></div>
                       </div>
                       <span className="text-sm font-bold w-12 text-right">{marks}/100</span>
                     </div>
                   </div>
                 ))}
                 
                 {(!studentResult.subjectMarks || Object.keys(studentResult.subjectMarks).length === 0) && (
                   <p className="text-sm text-gray-500 text-center py-4 bg-gray-50 rounded-lg">Results not declared yet.</p>
                 )}
               </div>

               {studentResult.resultStatus === 'Pass' && (
                 <div className="bg-green-50 rounded-lg p-4 flex items-start gap-3 border border-green-200">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-gray-800">Result Status: Pass</h4>
                      <p className="text-sm text-gray-600 mt-1">Excellent performance. Keep up the good work!</p>
                    </div>
                 </div>
               )}
               {studentResult.resultStatus === 'Fail' && (
                 <div className="bg-red-50 rounded-lg p-4 flex items-start gap-3 border border-red-200">
                    <CheckCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-gray-800">Result Status: Needs Improvement</h4>
                      <p className="text-sm text-gray-600 mt-1">Please refer to teachers for further guidance and support.</p>
                    </div>
                 </div>
               )}

               <button 
                  onClick={handleDownload}
                  className="w-full mt-6 py-3 bg-white border-2 border-indigo-600 text-indigo-700 font-bold rounded-xl hover:bg-indigo-50 transition-colors flex justify-center items-center gap-2"
                >
                  <Download className="w-5 h-5" /> Download PDF Report
                </button>
             </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
