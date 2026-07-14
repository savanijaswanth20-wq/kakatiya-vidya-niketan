import React, { useState, useEffect } from 'react';
import { Student } from '../types';
import { Search, Save, ClipboardList } from 'lucide-react';

interface MarksEntryModuleProps {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
}

export function MarksEntryModule({ students, setStudents }: MarksEntryModuleProps) {
  const [studentId, setStudentId] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [marks, setMarks] = useState<Record<string, string>>({
    'English': '',
    'Mathematics': '',
    'Science': '',
    'Social': '',
    'Telugu': '',
    'Hindi': ''
  });

  const handleSearch = () => {
    const student = students.find(s => s.admissionNo === studentId);
    if (student) {
      setSelectedStudent(student);
      setMarks(student.subjectMarks ? 
        Object.keys(marks).reduce((acc, sub) => ({ ...acc, [sub]: student.subjectMarks![sub]?.toString() || '' }), {}) :
        { 'English': '', 'Mathematics': '', 'Science': '', 'Social': '', 'Telugu': '', 'Hindi': '' }
      );
    } else {
      setSelectedStudent(null);
      alert('Student not found');
    }
  };

  const calculateTotal = () => {
    return Object.keys(marks).reduce((sum, key) => sum + (parseInt(marks[key]) || 0), 0);
  };

  const calculatePercentage = () => {
    const total = calculateTotal();
    const count = Object.keys(marks).filter(key => marks[key] !== '').length;
    return count > 0 ? (total / (count * 100)) * 100 : 0;
  };

  const handleSave = () => {
    if (!selectedStudent) return;
    
    setStudents(prev => prev.map(s => {
      if (s.admissionNo === selectedStudent.admissionNo) {
        const updatedMarks: Record<string, number> = {};
        Object.keys(marks).forEach(sub => {
          const val = marks[sub];
          if (val !== '') updatedMarks[sub] = parseInt(val);
        });
        return { ...s, subjectMarks: updatedMarks };
      }
      return s;
    }));
    alert('Results saved successfully!');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
          <ClipboardList className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Student Results Entry</h2>
      </div>
      
      <div className="flex gap-4 mb-8">
        <input 
          type="text" 
          value={studentId} 
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="Enter Admission Number"
          className="border border-gray-300 rounded-lg p-2 flex-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
        />
        <button onClick={handleSearch} className="bg-emerald-600 text-white px-6 py-2 rounded-lg flex items-center hover:bg-emerald-700 transition-colors">
          <Search className="w-5 h-5 mr-2" /> Search
        </button>
      </div>

      {selectedStudent && (
        <div className="space-y-6 pt-6 border-t border-gray-100 animate-fade-in">
          <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-700"><strong>Name:</strong> {selectedStudent.name}</p>
            <p className="text-gray-700"><strong>Class:</strong> {selectedStudent.currentClass}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
            {Object.keys(marks).map(sub => (
              <div key={sub} className="flex justify-between items-center bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
                <label className="font-medium text-gray-700">{sub}</label>
                <input 
                  type="number" 
                  value={marks[sub]}
                  onChange={(e) => setMarks({...marks, [sub]: e.target.value})}
                  className="border border-gray-200 rounded-lg p-2 w-20 text-center outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="-"
                />
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 font-bold text-lg text-gray-800">
            <p>Total: <span className="text-emerald-600">{calculateTotal()}</span></p>
            <p>Percentage: <span className="text-emerald-700">{calculatePercentage().toFixed(2)}%</span></p>
          </div>

          <button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 transition-colors text-white font-bold py-3 px-6 rounded-lg w-full mt-4 flex items-center justify-center gap-2">
            <Save className="w-5 h-5" /> Save Results
          </button>
        </div>
      )}
    </div>
  );
}
