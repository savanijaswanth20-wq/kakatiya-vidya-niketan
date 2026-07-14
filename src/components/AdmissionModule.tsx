import React, { useState } from 'react';
import { Search, Plus, Edit, Eye, Trash2, Download, X, Upload , FileText, Users, IdCard, Printer } from 'lucide-react';
import { Student } from '../types';

// Mock Data
export const MOCK_STUDENTS: Student[] = [
  {
    id: 'n1', admissionNo: 'KVN2026-N01', name: 'Little Aarush', dob: '2023-01-14', gender: 'Male', bloodGroup: 'O+', aadhaar: '1111 2222 3333', photoUrl: '', fatherName: 'Ram', motherName: 'Sita', mobile: '9988776655', email: 'n1@example.com', occupation: 'Doctor', address: '123 Avenue', prevSchool: '', prevClass: '', tcNumber: '', admissionDate: '2026-06-01', currentClass: 'Nursery', subjects: [],
    marks: '', grade: '-', resultStatus: 'Pending', subjectMarks: { 'English': 99, 'Rhymes': 100, 'Drawing': 95 }, attendanceStatus: 'Present'
  },
  {
    id: '1', admissionNo: 'KVN2026-001', name: 'Saanvi Kumar', dob: '2012-05-14', gender: 'Female', bloodGroup: 'O+', aadhaar: '1234 5678 9012', photoUrl: '', fatherName: 'Rajesh Kumar', motherName: 'Priya Kumar', mobile: '9876543210', email: 'rajesh@example.com', occupation: 'Software Engineer', address: '123 Tech Park', prevSchool: 'GPS', prevClass: '8th Standard', tcNumber: 'TC-089', admissionDate: '2026-06-01', currentClass: '9th Standard', subjects: ['English', 'Mathematics', 'Science', 'Social Studies', 'Telugu', 'Computer'],
    marks: '', grade: '-', resultStatus: 'Pending', subjectMarks: { 'English': 85, 'Mathematics': 92, 'Science': 88 }, attendanceStatus: 'Present'
  },
  {
    id: '2', admissionNo: 'KVN2026-002', name: 'Aarav Sharma', dob: '2018-05-14', gender: 'Male', bloodGroup: 'A+', aadhaar: '2234 5678 9012', photoUrl: '', fatherName: 'Amit Sharma', motherName: 'Neha Sharma', mobile: '9876543211', email: 'parent1@example.com', occupation: 'Doctor', address: '123 Avenue', prevSchool: '', prevClass: '', tcNumber: '', admissionDate: '2026-06-01', currentClass: '1st Standard', subjects: [],
    marks: '', grade: '-', resultStatus: 'Pending', subjectMarks: { 'English': 85, 'Mathematics': 92, 'Science': 88 }, attendanceStatus: 'Present'
  },
  {
    id: '3', admissionNo: 'KVN2026-003', name: 'Diya Patel', dob: '2018-08-20', gender: 'Female', bloodGroup: 'B+', aadhaar: '3234 5678 9012', photoUrl: '', fatherName: 'Ravi Patel', motherName: 'Kavita Patel', mobile: '9876543212', email: 'parent2@example.com', occupation: 'Business', address: '124 Avenue', prevSchool: '', prevClass: '', tcNumber: '', admissionDate: '2026-06-01', currentClass: '1st Standard', subjects: [],
    marks: '', grade: '-', resultStatus: 'Pending', subjectMarks: { 'English': 90, 'Mathematics': 85, 'Science': 95 }, attendanceStatus: 'Present'
  },
  {
    id: '4', admissionNo: 'KVN2026-004', name: 'Ishaan Kumar', dob: '2018-03-10', gender: 'Male', bloodGroup: 'O+', aadhaar: '4234 5678 9012', photoUrl: '', fatherName: 'Suresh Kumar', motherName: 'Anita Kumar', mobile: '9876543213', email: 'parent3@example.com', occupation: 'Teacher', address: '125 Avenue', prevSchool: '', prevClass: '', tcNumber: '', admissionDate: '2026-06-01', currentClass: '1st Standard', subjects: [],
    marks: '', grade: '-', resultStatus: 'Pending', subjectMarks: { 'English': 78, 'Mathematics': 80, 'Science': 82 }, attendanceStatus: 'Present'
  },
  {
    id: '5', admissionNo: 'KVN2026-005', name: 'Rohan Gupta', dob: '2018-11-05', gender: 'Male', bloodGroup: 'AB+', aadhaar: '5234 5678 9012', photoUrl: '', fatherName: 'Vinay Gupta', motherName: 'Suman Gupta', mobile: '9876543214', email: 'parent4@example.com', occupation: 'Engineer', address: '126 Avenue', prevSchool: '', prevClass: '', tcNumber: '', admissionDate: '2026-06-01', currentClass: '1st Standard', subjects: [],
    marks: '', grade: '-', resultStatus: 'Pending', subjectMarks: { 'English': 95, 'Mathematics': 98, 'Science': 91 }, attendanceStatus: 'Present'
  },
  {
    id: '11', admissionNo: 'KVN2026-111', name: 'Neha Reddy', dob: '2009-08-20', gender: 'Female', bloodGroup: 'B+', aadhaar: '7777 8888 9999', photoUrl: '', fatherName: 'Vikas', motherName: 'Anitha', mobile: '9000100020', email: 'v@example.com', occupation: 'Engineer', address: '44 Tech Park', prevSchool: '', prevClass: '', tcNumber: '', admissionDate: '2026-06-01', currentClass: '11th Standard', subjects: [],
    marks: '', grade: '-', resultStatus: 'Pending', subjectMarks: { 'English': 80, 'Physics': 75, 'Mathematics': 90 }, attendanceStatus: 'Present'
  },
  {
    id: '12', admissionNo: 'KVN2026-121', name: 'Rahul Varma', dob: '2008-04-10', gender: 'Male', bloodGroup: 'O+', aadhaar: '9999 0000 1111', photoUrl: '', fatherName: 'Surendra', motherName: 'Kavya', mobile: '9000200030', email: 'sk@example.com', occupation: 'Business', address: '22 Avenue', prevSchool: '', prevClass: '', tcNumber: '', admissionDate: '2026-06-01', currentClass: '12th Standard', subjects: [],
    marks: '', grade: '-', resultStatus: 'Pending', subjectMarks: { 'English': 85, 'Physics': 85, 'Commerce': 90 }, attendanceStatus: 'Present'
  }
];

export const CLASSES = [
  'Nursery', 'LKG', 'UKG',
  '1st Standard', '2nd Standard', '3rd Standard', '4th Standard', '5th Standard',
  '6th Standard', '7th Standard', '8th Standard', '9th Standard', '10th Standard',
  '11th Standard', '12th Standard'
];

export const SUBJECTS_BY_LEVEL = {
  'KG': ['English', 'Rhymes', 'Numbers', 'Drawing', 'Activities'],
  'PRIMARY': ['English', 'Mathematics', 'EVS', 'Telugu', 'Hindi', 'Computer'],
  'SECONDARY': ['English', 'Mathematics', 'Science', 'Social Studies', 'Telugu', 'Hindi', 'Computer'],
  'HIGHER': ['English', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Commerce', 'Economics']
};

export function getSubjectLevel(cls: string) {
  if (['Nursery', 'LKG', 'UKG'].includes(cls)) return 'KG';
  if (['1st Standard', '2nd Standard', '3rd Standard', '4th Standard', '5th Standard'].includes(cls)) return 'PRIMARY';
  if (['6th Standard', '7th Standard', '8th Standard', '9th Standard', '10th Standard'].includes(cls)) return 'SECONDARY';
  return 'HIGHER';
}

export interface ModuleProps {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
}

export function AdmissionModule({ students, setStudents }: ModuleProps) {
  const [view, setView] = useState<'list' | 'form' | 'view'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const [filterClass, setFilterClass] = useState<string>('All');
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [idCardStudent, setIdCardStudent] = useState<Student | null>(null);

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.admissionNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = filterClass === 'All' || s.currentClass === filterClass;
    return matchesSearch && matchesClass;
  });

  const handleAdd = () => {
    setEditingStudent(null);
    setView('form');
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setView('form');
  };

  const handleView = (student: Student) => {
    setEditingStudent(student);
    setView('view');
  };

  const handleDelete = (student: Student) => {
    setStudentToDelete(student);
  };

  const confirmDelete = () => {
    if (studentToDelete) {
      setStudents(students.filter(s => s.id !== studentToDelete.id));
      setStudentToDelete(null);
    }
  };

  const cancelDelete = () => {
    setStudentToDelete(null);
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    let photoUrl = editingStudent?.photoUrl || '';
    const photoUpload = formData.get('photoUpload') as File;
    if (photoUpload && photoUpload.size > 0) {
      photoUrl = URL.createObjectURL(photoUpload);
    }

    // In a real app we'd construct the Student object from formData.
    // For now we'll do a simple mock save.
    const newStudent = {
      ...editingStudent,
      id: editingStudent?.id || Math.random().toString(),
      admissionNo: formData.get('admissionNo') as string,
      name: formData.get('name') as string,
      currentClass: formData.get('currentClass') as string,
      dob: formData.get('dob') as string,
      gender: formData.get('gender') as string,
      bloodGroup: formData.get('bloodGroup') as string,
      aadhaar: formData.get('aadhaar') as string,
      fatherName: formData.get('fatherName') as string,
      motherName: formData.get('motherName') as string,
      mobile: formData.get('mobile') as string,
      email: formData.get('email') as string,
      photoUrl: photoUrl
    } as Student;

    if (editingStudent) {
      setStudents(students.map(s => s.id === editingStudent.id ? newStudent : s));
    } else {
      setStudents([...students, newStudent]);
    }
    setView('list');
  };

  const handleExport = () => {
    if (filteredStudents.length === 0) {
      alert('No students to export.');
      return;
    }

    const headers = ['Admission No', 'Name', 'Class', 'DOB', 'Gender', 'Blood Group', 'Aadhaar', 'Father Name', 'Mother Name', 'Mobile', 'Email'];
    const csvRows = [headers.join(',')];

    for (const student of filteredStudents) {
      const row = [
        student.admissionNo,
        `"${student.name}"`,
        student.currentClass,
        student.dob,
        student.gender,
        student.bloodGroup || '',
        student.aadhaar || '',
        `"${student.fatherName}"`,
        `"${student.motherName}"`,
        student.mobile,
        student.email || ''
      ];
      csvRows.push(row.join(','));
    }

    const csvData = csvRows.join('\n');
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `students_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (view === 'view' && editingStudent) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <Eye className="w-6 h-6 mr-2 text-kvn-primary" />
            Student Profile: {editingStudent.name}
          </h2>
          <button onClick={() => setView('list')} className="text-gray-500 hover:text-gray-800">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1 border border-gray-200 rounded-xl p-6 text-center bg-gray-50">
            <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center text-gray-400 overflow-hidden shadow-inner">
               {editingStudent.photoUrl ? (
                 <img src={editingStudent.photoUrl} alt="Student" className="w-full h-full object-cover" />
               ) : (
                 <Users className="w-12 h-12" />
               )}
            </div>
            <h3 className="font-bold text-xl">{editingStudent.name}</h3>
            <p className="text-kvn-primary font-medium">{editingStudent.currentClass}</p>
            <p className="text-gray-500 text-sm mt-1">{editingStudent.admissionNo}</p>
          </div>
          
          <div className="md:col-span-2 space-y-6">
            <div>
              <h4 className="font-semibold text-lg text-gray-800 border-b pb-2 mb-4">Personal Details</h4>
              <div className="grid grid-cols-2 gap-4 text-sm whitespace-pre-wrap">
                <p><span className="text-gray-500 block text-xs uppercase tracking-wider">DOB</span><span className="font-medium">{editingStudent.dob}</span></p>
                <p><span className="text-gray-500 block text-xs uppercase tracking-wider">Gender</span><span className="font-medium">{editingStudent.gender}</span></p>
                <p><span className="text-gray-500 block text-xs uppercase tracking-wider">Blood Group</span><span className="font-medium">{editingStudent.bloodGroup || 'N/A'}</span></p>
                <p><span className="text-gray-500 block text-xs uppercase tracking-wider">Aadhaar</span><span className="font-medium">{editingStudent.aadhaar || 'N/A'}</span></p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-lg text-gray-800 border-b pb-2 mb-4">Parent Details</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <p><span className="text-gray-500 block text-xs uppercase tracking-wider">Father Name</span><span className="font-medium">{editingStudent.fatherName}</span></p>
                <p><span className="text-gray-500 block text-xs uppercase tracking-wider">Mother Name</span><span className="font-medium">{editingStudent.motherName}</span></p>
                <p><span className="text-gray-500 block text-xs uppercase tracking-wider">Mobile</span><span className="font-medium">{editingStudent.mobile}</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'form') {
    return <StudentForm student={editingStudent} onCancel={() => setView('list')} onSubmit={handleSave} />;
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Student Admission Management</h2>
          <p className="text-sm text-gray-500 mt-1">Manage all student applications and existing records.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
          <button 
            onClick={handleExport}
            className="flex items-center text-gray-600 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4 mr-2" /> Export CSV
          </button>
          <button 
            onClick={() => window.print()}
            className="flex items-center text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
          >
            <Printer className="w-4 h-4 mr-2" /> Print Data
          </button>
          <button 
            onClick={handleAdd}
            className="flex items-center bg-kvn-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-kvn-primary-light whitespace-nowrap transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" /> New Admission
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row mb-6 gap-4">
        <div className="relative flex-grow">
          <label className="sr-only">Search Students</label>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Admission No. or Name..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-kvn-primary outline-none bg-gray-50 focus:bg-white transition-colors"
          />
        </div>
        
        <select 
          className="border border-gray-200 rounded-lg px-4 py-2 bg-gray-50 focus:ring-2 focus:ring-kvn-primary outline-none text-gray-700 min-w-[150px] transition-colors focus:bg-white"
          value={filterClass}
          onChange={(e) => setFilterClass(e.target.value)}
        >
          <option value="All">All Classes</option>
          {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="overflow-x-auto flex-grow">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 rounded-tl-lg font-semibold">Admin. No</th>
              <th className="px-4 py-3 font-semibold">Student Name</th>
              <th className="px-4 py-3 font-semibold">Class</th>
              <th className="px-4 py-3 font-semibold">Parent Contact</th>
              <th className="px-4 py-3 rounded-tr-lg font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-gray-500">
                  No students found matching your search.
                </td>
              </tr>
            ) : (
              filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-4 font-medium text-gray-900">{student.admissionNo}</td>
                  <td className="px-4 py-4">{student.name}</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex bg-kvn-primary/10 text-kvn-primary px-2.5 py-0.5 rounded-full text-xs font-semibold">
                      {student.currentClass}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div>{student.fatherName}</div>
                    <div className="text-gray-500 text-xs">{student.mobile}</div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex justify-end gap-2 text-gray-400">
                      <button onClick={() => setIdCardStudent(student)} className="p-1 hover:text-indigo-500 transition-colors" title="Generate ID Card"><IdCard className="w-4 h-4" /></button>
                      <button onClick={() => handleView(student)} className="p-1 hover:text-kvn-primary transition-colors" title="View Profile"><Eye className="w-4 h-4" /></button>
                      <button onClick={() => handleEdit(student)} className="p-1 hover:text-blue-500 transition-colors" title="Edit Record"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(student)} className="p-1 hover:text-red-500 transition-colors" title="Delete Record"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {studentToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 text-center transform transition-all">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Student Record</h3>
            <p className="text-gray-500 mb-6 text-sm">
              Are you sure you want to delete the record for <strong className="text-gray-800">{studentToDelete.name}</strong>? This action cannot be undone.
            </p>
            <div className="flex gap-3 w-full">
              <button 
                onClick={cancelDelete} 
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors shadow-sm"
              >
                Delete Record
              </button>
            </div>
          </div>
        </div>
      )}

      {idCardStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full overflow-hidden flex flex-col">
            <div className="flex justify-between items-center p-4 border-b border-gray-100">
              <h3 className="font-bold text-gray-800">Student ID Card</h3>
              <button onClick={() => setIdCardStudent(null)} className="text-gray-500 hover:text-gray-800">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 bg-gray-50 flex justify-center items-center">
              <div className="w-[220px] h-[340px] bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden relative flex flex-col items-center pt-5">
                {/* Header background sweep */}
                <div className="absolute top-0 left-0 w-full h-[70px] bg-kvn-primary rounded-b-[40%]"></div>
                
                <h4 className="z-10 text-white font-bold text-xs mb-3 tracking-widest">KVN SCHOOL</h4>
                
                <div className="w-20 h-20 bg-white rounded-full border-2 border-kvn-secondary p-0.5 z-10 shadow-sm mb-3">
                  {idCardStudent.photoUrl ? (
                    <img src={idCardStudent.photoUrl} alt="Student" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <div className="w-full h-full rounded-full bg-gray-100 flex items-center justify-center text-gray-300">
                       <Users className="w-8 h-8" />
                    </div>
                  )}
                </div>
                
                <div className="text-center px-3 z-10 w-full flex-grow">
                  <h4 className="font-bold text-base text-gray-800 line-clamp-1">{idCardStudent.name}</h4>
                  <p className="text-xs font-bold text-kvn-primary mt-0.5">{idCardStudent.currentClass}</p>
                  
                  <div className="mt-4 text-[10px] text-gray-600 space-y-1.5 text-left bg-gray-50 p-2.5 rounded border border-gray-100 w-full">
                    <p className="flex justify-between"><span className="font-semibold text-gray-800">ID No:</span> <span>{idCardStudent.admissionNo}</span></p>
                    <p className="flex justify-between"><span className="font-semibold text-gray-800">DOB:</span> <span>{idCardStudent.dob}</span></p>
                    <p className="flex justify-between"><span className="font-semibold text-gray-800">Blood:</span> <span>{idCardStudent.bloodGroup || 'N/A'}</span></p>
                    <p className="flex justify-between"><span className="font-semibold text-gray-800">Phone:</span> <span>{idCardStudent.mobile}</span></p>
                  </div>
                </div>
                
                <div className="mt-auto w-full bg-kvn-primary text-white text-[9px] text-center py-2 font-medium">
                  123 Knowledge Avenue, City 500001
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-100 flex justify-end gap-3 bg-white">
               <button 
                 onClick={() => window.print()} 
                 className="w-full py-2.5 bg-kvn-primary text-white text-sm font-bold rounded-lg flex items-center justify-center hover:bg-kvn-primary-light transition-colors"
               >
                  <Printer className="w-4 h-4 mr-2" /> Print ID Card
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StudentForm({ student, onCancel, onSubmit }: { student: Student | null, onCancel: () => void, onSubmit: (e: React.FormEvent<HTMLFormElement>) => void }) {
  const [selectedClass, setSelectedClass] = useState(student?.currentClass || '1st Standard');
  const [customSubjects, setCustomSubjects] = useState<string[]>([]);
  const [newSubjectText, setNewSubjectText] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string | null>(student?.photoUrl || null);
  
  const currentLevel = getSubjectLevel(selectedClass);
  const classSubjects = SUBJECTS_BY_LEVEL[currentLevel];

  const handleAddCustomSubject = () => {
    const trimmed = newSubjectText.trim();
    if (trimmed && !customSubjects.includes(trimmed) && !classSubjects.includes(trimmed)) {
      setCustomSubjects([...customSubjects, trimmed]);
      setNewSubjectText('');
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {student ? 'Edit Student Record' : 'New Student Admission'}
        </h2>
        <button type="button" onClick={onCancel} className="text-gray-500 hover:text-gray-800">
          <X className="w-6 h-6" />
        </button>
      </div>

      <form onSubmit={onSubmit} className="space-y-8">
        
        {/* Personal Details */}
        <section>
          <div className="flex items-center gap-2 mb-4 text-kvn-primary border-b border-gray-100 pb-2">
            <Users className="w-5 h-5" />
            <h3 className="text-lg font-semibold">Personal Details</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FormInput label="Student Name" name="name" defaultValue={student?.name} required />
            <FormInput label="Admission Number" name="admissionNo" defaultValue={student?.admissionNo} required />
            <FormInput label="Date of Birth" name="dob" type="date" defaultValue={student?.dob} required />
            
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-1">Gender</label>
              <select name="gender" defaultValue={student?.gender || 'Male'} className="border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-kvn-primary bg-gray-50">
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-1">Blood Group</label>
              <select name="bloodGroup" defaultValue={student?.bloodGroup || 'A+'} className="border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-kvn-primary bg-gray-50">
                <option>A+</option><option>A-</option>
                <option>B+</option><option>B-</option>
                <option>AB+</option><option>AB-</option>
                <option>O+</option><option>O-</option>
              </select>
            </div>
            
            <FormInput label="Aadhaar Number" name="aadhaar" defaultValue={student?.aadhaar} />
            
            <div className="md:col-span-full">
              <label className="text-sm font-semibold text-gray-700 mb-1">Photo Upload</label>
              <label className="border-2 border-dashed border-gray-300 rounded-lg p-6 bg-gray-50 text-center hover:bg-gray-100 transition-colors cursor-pointer block relative overflow-hidden">
                {photoPreview ? (
                  <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-white shadow-md">
                    <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <span className="text-white text-xs font-semibold">Change</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <Upload className="w-6 h-6 mx-auto text-gray-400 mb-2" />
                    <span className="text-sm text-gray-500 font-medium">Click to upload student photo</span>
                  </>
                )}
                <input type="file" name="photoUpload" className="hidden" accept="image/*" onChange={handlePhotoChange} />
              </label>
            </div>
          </div>
        </section>

        {/* Parent Details */}
        <section>
          <div className="flex items-center gap-2 mb-4 text-kvn-primary border-b border-gray-100 pb-2">
            <Users className="w-5 h-5" />
            <h3 className="text-lg font-semibold">Parent / Guardian Details</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormInput label="Father Name" name="fatherName" defaultValue={student?.fatherName} required />
            <FormInput label="Mother Name" name="motherName" defaultValue={student?.motherName} required />
            <FormInput label="Mobile Number" name="mobile" defaultValue={student?.mobile} required />
            <FormInput label="Email Address" name="email" type="email" defaultValue={student?.email} />
            <FormInput label="Occupation" name="occupation" defaultValue={student?.occupation} />
            <div className="md:col-span-2">
              <label className="text-sm font-semibold text-gray-700 mb-1">Residential Address</label>
              <textarea name="address" defaultValue={student?.address} rows={3} className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-kvn-primary bg-gray-50"></textarea>
            </div>
          </div>
        </section>

        {/* Academic Details */}
        <section>
          <div className="flex items-center gap-2 mb-4 text-kvn-primary border-b border-gray-100 pb-2">
            <FileText className="w-5 h-5" />
            <h3 className="text-lg font-semibold">Academic Details</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FormInput label="Previous School Name" name="prevSchool" defaultValue={student?.prevSchool} />
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-1">Previous Class</label>
              <select name="prevClass" defaultValue={student?.prevClass || CLASSES[0]} className="border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-kvn-primary bg-gray-50">
                <option value="">None</option>
                {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <FormInput label="TC Number" name="tcNumber" defaultValue={student?.tcNumber} />
            <FormInput label="Admission Date" name="admissionDate" type="date" defaultValue={student?.admissionDate || new Date().toISOString().split('T')[0]} required />
            
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-1">Admitting Class (Current)</label>
              <select 
                name="currentClass" 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-kvn-primary bg-gray-50 font-semibold text-kvn-primary"
              >
                {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </section>

        {/* Subjects Allocation */}
        <section className="bg-gray-50 p-6 rounded-xl border border-gray-200">
          <div className="mb-4 text-kvn-primary border-b border-gray-200 pb-2">
            <h3 className="text-lg font-semibold">Subject Allocation ({currentLevel})</h3>
            <p className="text-xs text-gray-500 font-medium">Subjects are automatically allocated based on the selected class. You can also add custom subjects below.</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
            {Array.from(new Set([...classSubjects, ...customSubjects])).map(subject => (
              <label key={subject} className="flex items-center gap-2 p-3 bg-white border border-gray-200 rounded-lg shadow-sm cursor-pointer hover:border-kvn-primary transition-colors">
                <input type="checkbox" name="subjects" value={subject} defaultChecked className="w-4 h-4 text-kvn-primary rounded border-gray-300 focus:ring-kvn-primary" />
                <span className="text-sm font-medium text-gray-800">{subject}</span>
              </label>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <input
              type="text"
              value={newSubjectText}
              onChange={(e) => setNewSubjectText(e.target.value)}
              placeholder="Enter new subject name..."
              className="border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-kvn-primary bg-white text-sm w-full sm:max-w-xs"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCustomSubject();
                }
              }}
            />
            <button
              type="button"
              onClick={handleAddCustomSubject}
              className="bg-kvn-primary/10 text-kvn-primary hover:bg-kvn-primary hover:text-white px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap"
            >
              + Add Custom Subject
            </button>
          </div>
        </section>

        {/* Documents */}
        <section>
          <div className="flex items-center gap-2 mb-4 text-kvn-primary border-b border-gray-100 pb-2">
            <FileText className="w-5 h-5" />
            <h3 className="text-lg font-semibold">Required Documents</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
             <DocumentUploader title="Birth Certificate" />
             <DocumentUploader title="Transfer Certificate (TC)" />
             <DocumentUploader title="Aadhaar Copy" />
             <DocumentUploader title="Previous Marksheet" />
          </div>
        </section>

        <div className="flex justify-end gap-4 pt-6 border-t border-gray-200 mt-8">
          <button type="button" onClick={onCancel} className="px-6 py-2.5 rounded-lg font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors">
            Cancel
          </button>
          <button type="submit" className="px-6 py-2.5 rounded-lg font-bold text-white bg-kvn-primary hover:bg-kvn-primary-light shadow-md transition-colors">
            {student ? 'Save Changes' : 'Submit Admission'}
          </button>
        </div>
      </form>
    </div>
  );
}

function FormInput({ label, name, type = 'text', defaultValue, required = false }: any) {
  return (
    <div className="flex flex-col">
      <label className="text-sm font-semibold text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        required={required}
        className="border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-kvn-primary bg-gray-50 focus:bg-white transition-colors"
      />
    </div>
  );
}

function DocumentUploader({ title }: { title: string }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white flex flex-col justify-between hover:border-kvn-primary/50 transition-colors">
       <span className="text-sm font-semibold text-gray-800 mb-3">{title}</span>
       <label className="bg-gray-50 text-gray-500 text-xs font-medium py-2 px-3 rounded border border-gray-200 cursor-pointer hover:bg-gray-100 text-center flex items-center justify-center gap-2">
         <Upload className="w-3 h-3" /> Upload File
         <input type="file" className="hidden" />
       </label>
    </div>
  );
}
