import React, { useState } from 'react';
import { 
  BookOpen, Plus, Trash2, Edit2, Check, X, Clock, 
  User, FileText, Award, Calendar, AlertCircle, Save
} from 'lucide-react';
import { ClassAcademicData, TimetableEntry, FacultyMember, StudyMaterial, ExamScheduleItem } from '../data/mockAcademics';

interface AcademicsAdminModuleProps {
  academicsData: ClassAcademicData[];
  setAcademicsData: React.Dispatch<React.SetStateAction<ClassAcademicData[]>>;
}

export function AcademicsAdminModule({ academicsData, setAcademicsData }: AcademicsAdminModuleProps) {
  const [selectedClassId, setSelectedClassId] = useState<string>(academicsData[0]?.id || 'Nursery');
  const selectedClass = academicsData.find(c => c.id === selectedClassId) || academicsData[0];

  const [activeTab, setActiveTab] = useState<'details' | 'timetable' | 'subjects' | 'materials' | 'exams'>('details');

  // New class modal / inputs
  const [showAddClass, setShowAddClass] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [newClassId, setNewClassId] = useState('');
  const [newClassTeacher, setNewClassTeacher] = useState({ name: '', qualification: '', designation: '' });

  // Temporary edit states
  const [editingTeacher, setEditingTeacher] = useState<FacultyMember | null>(null);
  const [editingTimetable, setEditingTimetable] = useState<TimetableEntry[] | null>(null);

  // Quick inputs for additions
  const [newMaterial, setNewMaterial] = useState({ title: '', type: 'PDF' as const, size: '1.5 MB' });
  const [newExam, setNewExam] = useState({ subject: 'English', date: '', time: '09:30 AM - 12:30 PM', maxMarks: 80 });

  const handleUpdateClassTeacher = (teacher: Partial<FacultyMember>) => {
    if (!selectedClass) return;

    const updatedClass = {
      ...selectedClass,
      classTeacher: {
        ...selectedClass.classTeacher,
        ...teacher
      }
    };

    setAcademicsData(prev => prev.map(c => c.id === selectedClass.id ? updatedClass : c));
  };

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName || !newClassId) return;

    if (academicsData.some(c => c.id.toLowerCase() === newClassId.toLowerCase())) {
      alert('Class code already exists.');
      return;
    }

    const newClassObj: ClassAcademicData = {
      id: newClassId,
      name: newClassName,
      academicYear: "2026-2027",
      classTeacher: {
        name: newClassTeacher.name || "TBD Teacher",
        photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80",
        qualification: newClassTeacher.qualification || "B.Ed.",
        subject: "Homeroom Advisor",
        designation: newClassTeacher.designation || "Primary Teacher"
      },
      timetable: selectedClass?.timetable || [],
      subjects: selectedClass?.subjects || [],
      exams: [],
      studyMaterials: [],
      announcements: [
        { id: '1', title: 'Portal Launched', date: '2026-06-21', content: 'Welcome to the newly set up online portal for this scholastic division.' }
      ]
    };

    setAcademicsData(prev => [...prev, newClassObj]);
    setSelectedClassId(newClassId);
    setShowAddClass(false);
    setNewClassName('');
    setNewClassId('');
    setNewClassTeacher({ name: '', qualification: '', designation: '' });
  };

  const handleDeleteClass = (id: string) => {
    if (academicsData.length <= 1) {
      alert("At least one class must exist in the academic ERP database.");
      return;
    }
    if (confirm(`Are you sure you want to delete ${id} classroom database?`)) {
      setAcademicsData(prev => prev.filter(c => c.id !== id));
      setSelectedClassId(academicsData.find(c => c.id !== id)?.id || '');
    }
  };

  // Timetable edits
  const startTimetableEdit = () => {
    if (selectedClass) {
      setEditingTimetable(JSON.parse(JSON.stringify(selectedClass.timetable)));
    }
  };

  const saveTimetableEdit = () => {
    if (selectedClass && editingTimetable) {
      const updatedClass = { ...selectedClass, timetable: editingTimetable };
      setAcademicsData(prev => prev.map(c => c.id === selectedClass.id ? updatedClass : c));
      setEditingTimetable(null);
    }
  };

  const updateTimetableCell = (rowIdx: number, day: keyof Omit<TimetableEntry, 'period'>, value: string) => {
    if (!editingTimetable) return;
    const copied = [...editingTimetable];
    copied[rowIdx] = {
      ...copied[rowIdx],
      [day]: value
    };
    setEditingTimetable(copied);
  };

  // Subject assignment & teacher configuration
  const handleUpdateSubjectTeacher = (subjIdx: number, field: keyof FacultyMember, value: string) => {
    if (!selectedClass) return;
    const updatedSubjects = [...selectedClass.subjects];
    const defaultTeacher: FacultyMember = {
      name: '',
      photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80",
      qualification: '',
      subject: updatedSubjects[subjIdx]?.name || '',
      designation: ''
    };
    const currentTeacher = updatedSubjects[subjIdx].teacher || defaultTeacher;
    updatedSubjects[subjIdx] = {
      ...updatedSubjects[subjIdx],
      teacher: {
        ...currentTeacher,
        [field]: value
      }
    };
    const updatedClass = { ...selectedClass, subjects: updatedSubjects };
    setAcademicsData(prev => prev.map(c => c.id === selectedClass.id ? updatedClass : c));
  };

  const handleUpdateSubjectSyllabus = (subjIdx: number, sysText: string) => {
    if (!selectedClass) return;
    const updatedSubjects = [...selectedClass.subjects];
    updatedSubjects[subjIdx] = {
      ...updatedSubjects[subjIdx],
      syllabusOverview: sysText
    };
    const updatedClass = { ...selectedClass, subjects: updatedSubjects };
    setAcademicsData(prev => prev.map(c => c.id === selectedClass.id ? updatedClass : c));
  };

  // Study Materials
  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClass || !newMaterial.title) return;

    const mat: StudyMaterial = {
      id: Date.now().toString(),
      title: newMaterial.title,
      type: newMaterial.type,
      size: newMaterial.size,
      url: '#'
    };

    const updatedClass = {
      ...selectedClass,
      studyMaterials: [...selectedClass.studyMaterials, mat]
    };
    setAcademicsData(prev => prev.map(c => c.id === selectedClass.id ? updatedClass : c));
    setNewMaterial({ title: '', type: 'PDF', size: '1.5 MB' });
  };

  const handleDeleteMaterial = (matId: string) => {
    if (!selectedClass) return;
    const updatedClass = {
      ...selectedClass,
      studyMaterials: selectedClass.studyMaterials.filter(m => m.id !== matId)
    };
    setAcademicsData(prev => prev.map(c => c.id === selectedClass.id ? updatedClass : c));
  };

  // Exam Schedule
  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClass || !newExam.date) return;

    const ex: ExamScheduleItem = {
      subject: newExam.subject,
      date: newExam.date,
      time: newExam.time,
      maxMarks: Number(newExam.maxMarks)
    };

    const updatedClass = {
      ...selectedClass,
      exams: [...selectedClass.exams, ex]
    };
    setAcademicsData(prev => prev.map(c => c.id === selectedClass.id ? updatedClass : c));
    setNewExam(prev => ({ ...prev, date: '' }));
  };

  const handleDeleteExam = (subj: string) => {
    if (!selectedClass) return;
    const updatedClass = {
      ...selectedClass,
      exams: selectedClass.exams.filter(e => e.subject !== subj)
    };
    setAcademicsData(prev => prev.map(c => c.id === selectedClass.id ? updatedClass : c));
  };

  if (!selectedClass) {
    return <div className="p-6 text-center text-slate-500">Loading Academic database...</div>;
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      
      {/* Admin Title Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-100 mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-kvn-primary" />
            Academics Administration ERP
          </h2>
          <p className="text-xs text-slate-500 mt-1">Configure classes, assign mentors, coordinate syllabus sheets & downloadables.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddClass(true)}
            className="bg-kvn-primary hover:bg-orange-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shadow-kvn-primary/20 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Class
          </button>
        </div>
      </div>

      {/* Class Selector Row with quick delete option */}
      <div className="bg-slate-50 p-3 rounded-2xl flex flex-wrap gap-2 items-center mb-6">
        <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest pl-2">Division:</span>
        {academicsData.map((cls) => (
          <div key={cls.id} className="flex items-center gap-0.5 bg-white border border-slate-200/60 rounded-xl pr-1.5 pl-3 py-1 shadow-sm">
            <button
              onClick={() => {
                setSelectedClassId(cls.id);
                setEditingTimetable(null);
              }}
              className={`text-xs font-bold transition-all mr-1.5 ${
                selectedClassId === cls.id ? 'text-kvn-primary font-black scale-102' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cls.name}
            </button>
            <button
              onClick={() => handleDeleteClass(cls.id)}
              className="text-slate-300 hover:text-rose-550 p-1 rounded-lg hover:bg-rose-50 transition-colors"
              title={`Delete ${cls.name}`}
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>

      {/* Tab select bar */}
      <div className="flex border-b border-slate-200 overflow-x-auto pb-1 gap-2 mb-6">
        {[
          { id: 'details', label: 'Class details & Advisor', icon: <User className="w-3.5 h-3.5" /> },
          { id: 'subjects', label: 'Subjects & Syllabus', icon: <BookOpen className="w-3.5 h-3.5" /> },
          { id: 'timetable', label: 'Weekly Timetable', icon: <Clock className="w-3.5 h-3.5" /> },
          { id: 'materials', label: 'Resources & Uploads', icon: <FileText className="w-3.5 h-3.5" /> },
          { id: 'exams', label: 'Exam Blueprints', icon: <Award className="w-3.5 h-3.5" /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              setEditingTimetable(null);
            }}
            className={`flex items-center gap-1.5 whitespace-nowrap px-4 py-3 border-b-2 font-bold text-xs transition-all outline-none ${
              activeTab === tab.id
                ? 'border-kvn-primary text-kvn-primary bg-kvn-primary/5 rounded-t-lg'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Details (Homeroom) Pane */}
      {activeTab === 'details' && (
        <div className="space-y-6 max-w-xl">
          <div className="bg-slate-50/50 rounded-2xl border border-slate-100 p-5">
            <h3 className="font-extrabold text-slate-800 text-sm mb-4 uppercase tracking-wider">Homeroom Counselor Assignment</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-1">Advisor Name</label>
                <input
                  type="text"
                  value={selectedClass.classTeacher?.name || ''}
                  onChange={(e) => handleUpdateClassTeacher({ name: e.target.value })}
                  className="w-full border border-slate-200/80 rounded-xl px-3.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-1">Academic Qualification</label>
                <input
                  type="text"
                  value={selectedClass.classTeacher?.qualification || ''}
                  onChange={(e) => handleUpdateClassTeacher({ qualification: e.target.value })}
                  className="w-full border border-slate-200/80 rounded-xl px-3.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-1">Council Designation / Role</label>
                <input
                  type="text"
                  value={selectedClass.classTeacher?.designation || ''}
                  onChange={(e) => handleUpdateClassTeacher({ designation: e.target.value })}
                  className="w-full border border-slate-200/80 rounded-xl px-3.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-1">Academic Year</label>
                <input
                  type="text"
                  value={selectedClass.academicYear}
                  onChange={(e) => {
                    const val = e.target.value;
                    setAcademicsData(prev => prev.map(c => c.id === selectedClass.id ? { ...c, academicYear: val } : c));
                  }}
                  className="w-full border border-slate-200/80 rounded-xl px-3.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                />
              </div>
            </div>
            
            <div className="mt-5 flex items-center gap-2 text-[11px] text-teal-700 bg-teal-50 p-2.5 rounded-lg border border-teal-100">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Homeroom changes save dynamically in client environment session states.</span>
            </div>
          </div>
        </div>
      )}

      {/* Subjects Assignments Tab */}
      {activeTab === 'subjects' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
            <span className="text-xs font-extrabold text-slate-700">Course Roster AP curriculum ({selectedClass.subjects.length} subjects)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {selectedClass.subjects.map((subj, idx) => (
              <div key={subj.name} className="p-5 border border-slate-100 bg-slate-50/20 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-extrabold bg-teal-550/10 text-teal-700 px-3 py-1 rounded-full uppercase">
                      {subj.name}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] uppercase font-extrabold text-slate-400 mb-0.5">Assigned Teacher Name</label>
                      <input
                        type="text"
                        value={subj.teacher?.name || ''}
                        onChange={(e) => handleUpdateSubjectTeacher(idx, 'name', e.target.value)}
                        className="w-full border border-slate-200/80 rounded-xl px-3 py-1.5 text-xs font-semibold focus:ring-1 focus:ring-kvn-primary outline-none text-slate-800"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] uppercase font-extrabold text-slate-400 mb-0.5">Qualification</label>
                        <input
                          type="text"
                          value={subj.teacher?.qualification || ''}
                          onChange={(e) => handleUpdateSubjectTeacher(idx, 'qualification', e.target.value)}
                          className="w-full border border-slate-200/80 rounded-xl px-3 py-1.5 text-xs font-semibold focus:ring-1 focus:ring-kvn-primary outline-none text-slate-800"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-extrabold text-slate-400 mb-0.5">Designation</label>
                        <input
                          type="text"
                          value={subj.teacher?.designation || ''}
                          onChange={(e) => handleUpdateSubjectTeacher(idx, 'designation', e.target.value)}
                          className="w-full border border-slate-200/80 rounded-xl px-3 py-1.5 text-xs font-semibold focus:ring-1 focus:ring-kvn-primary outline-none text-slate-800"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-extrabold text-slate-400 mb-0.5">Syllabus overview description</label>
                      <textarea
                        rows={2}
                        value={subj.syllabusOverview}
                        onChange={(e) => handleUpdateSubjectSyllabus(idx, e.target.value)}
                        className="w-full border border-slate-200/80 rounded-xl px-3 py-1.5 text-xs font-semibold focus:ring-1 focus:ring-kvn-primary outline-none text-slate-850"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Timetable Tab Section */}
      {activeTab === 'timetable' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
            <span className="text-xs font-extrabold text-slate-700">6-Day Clock Schedule</span>
            {!editingTimetable ? (
              <button
                onClick={startTimetableEdit}
                className="bg-kvn-primary text-white font-bold text-xs px-3 py-1.5 rounded-lg hover:bg-orange-600 transition-all flex items-center gap-1"
              >
                <Edit2 className="w-3.5 h-3.5" /> Edit Period Cards
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={saveTimetableEdit}
                  className="bg-emerald-600 text-white font-bold text-xs px-3.5 py-1.5 rounded-lg hover:bg-emerald-700 transition-all flex items-center gap-1"
                >
                  <Save className="w-3.5 h-3.5" /> Save Changes
                </button>
                <button
                  onClick={() => setEditingTimetable(null)}
                  className="bg-slate-200 text-slate-700 font-bold text-xs px-3 py-1.5 rounded-lg hover:bg-slate-300 transition-all"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="overflow-x-auto border border-slate-100 rounded-xl">
            <table className="w-full text-left text-xs whitespace-nowrap">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-bold uppercase tracking-wider">Period</th>
                  <th className="px-3 py-3 font-bold uppercase tracking-wider text-center">Mon</th>
                  <th className="px-3 py-3 font-bold uppercase tracking-wider text-center">Tue</th>
                  <th className="px-3 py-3 font-bold uppercase tracking-wider text-center">Wed</th>
                  <th className="px-3 py-3 font-bold uppercase tracking-wider text-center">Thu</th>
                  <th className="px-3 py-3 font-bold uppercase tracking-wider text-center">Fri</th>
                  <th className="px-3 py-3 font-bold uppercase tracking-wider text-center">Sat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(editingTimetable || selectedClass.timetable).map((row, idx) => (
                  <tr key={row.period} className="hover:bg-slate-50 font-medium">
                    <td className="px-4 py-3 font-bold text-slate-800 bg-slate-50/50">{row.period}</td>
                    {(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const).map((day) => (
                      <td key={day} className="px-2 py-2 text-center">
                        {editingTimetable ? (
                          <input
                            type="text"
                            value={row[day]}
                            onChange={(e) => updateTimetableCell(idx, day, e.target.value)}
                            className="w-24 text-center border border-slate-200 rounded-md px-1 py-1 text-xs font-bold bg-white focus:border-kvn-primary focus:ring-1 focus:ring-kvn-primary"
                          />
                        ) : (
                          <span className="inline-block bg-slate-100/80 px-2 py-1 rounded text-[11px] font-bold text-slate-700">
                            {row[day]}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Study Materials Tab */}
      {activeTab === 'materials' && (
        <div className="space-y-6">
          <form onSubmit={handleAddMaterial} className="bg-slate-50 p-4 rounded-xl border border-slate-100 grid md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Add Resource Document Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Maths Chapter 1 Blueprint"
                value={newMaterial.title}
                onChange={(e) => setNewMaterial(prev => ({ ...prev, title: e.target.value }))}
                className="w-full border border-slate-200/80 rounded-lg px-3 py-2 text-xs font-semibold focus:ring-1 focus:ring-kvn-primary bg-white outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">File Category</label>
              <select
                value={newMaterial.type}
                onChange={(e) => setNewMaterial(prev => ({ ...prev, type: e.target.value as any }))}
                className="w-full border border-slate-200/80 rounded-lg px-3 py-2 text-xs font-semibold focus:ring-1 focus:ring-kvn-primary bg-white outline-none cursor-pointer font-bold"
              >
                <option value="PDF">PDF Document</option>
                <option value="Notes">Revision Notes</option>
                <option value="Syllabus">Curriculum Sheet</option>
              </select>
            </div>
            <button
              type="submit"
              className="bg-kvn-primary text-white font-bold text-xs py-2.5 px-4 rounded-lg hover:bg-orange-600 transition-all flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Upload Resource
            </button>
          </form>

          {/* Materials Table list */}
          <div className="border border-slate-100 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-bold uppercase">Resource Title</th>
                  <th className="px-6 py-3 font-bold uppercase">Type</th>
                  <th className="px-6 py-3 font-bold uppercase text-right">Size</th>
                  <th className="px-6 py-3 font-bold uppercase text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {selectedClass.studyMaterials.map((mat) => (
                  <tr key={mat.id} className="hover:bg-slate-50/50">
                    <td className="px-6 py-3 font-bold text-slate-900">{mat.title}</td>
                    <td className="px-6 py-3 font-bold text-slate-500">{mat.type}</td>
                    <td className="px-6 py-3 text-right font-semibold text-slate-600">{mat.size}</td>
                    <td className="px-6 py-3 text-center">
                      <button
                        onClick={() => handleDeleteMaterial(mat.id)}
                        className="text-rose-600 hover:text-rose-800 p-1 rounded-md"
                        title="Delete material"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {selectedClass.studyMaterials.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-slate-400">
                      No document uploads currently registered.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Exam Schedule Blueprint tab */}
      {activeTab === 'exams' && (
        <div className="space-y-6">
          <form onSubmit={handleAddExam} className="bg-slate-50 p-4 rounded-xl border border-slate-100 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Subject</label>
              <select
                value={newExam.subject}
                onChange={(e) => setNewExam(prev => ({ ...prev, subject: e.target.value }))}
                className="w-full border border-slate-200/80 rounded-lg px-3 py-2 text-xs font-semibold focus:ring-1 focus:ring-kvn-primary bg-white outline-none cursor-pointer font-bold"
              >
                {selectedClass.subjects.map(s => (
                  <option key={s.name} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Exam Date</label>
              <input
                type="date"
                required
                value={newExam.date}
                onChange={(e) => setNewExam(prev => ({ ...prev, date: e.target.value }))}
                className="w-full border border-slate-200/80 rounded-lg px-3 py-2 text-xs font-semibold focus:ring-1 focus:ring-kvn-primary bg-white outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Max Marks</label>
              <input
                type="number"
                required
                min={10}
                max={150}
                value={newExam.maxMarks}
                onChange={(e) => setNewExam(prev => ({ ...prev, maxMarks: Number(e.target.value) }))}
                className="w-full border border-slate-200/80 rounded-lg px-3 py-2 text-xs font-semibold focus:ring-1 focus:ring-kvn-primary bg-white outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-kvn-primary text-white font-bold text-xs py-2.5 px-4 rounded-lg hover:bg-orange-600 transition-all flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Dispatch Exam
            </button>
          </form>

          {/* Exam Table List */}
          <div className="border border-slate-100 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-bold uppercase">Subject Name</th>
                  <th className="px-6 py-3 font-bold uppercase">Date Scheduled</th>
                  <th className="px-6 py-3 font-bold uppercase">Hours Slot</th>
                  <th className="px-6 py-3 font-bold uppercase text-right">Max Marks</th>
                  <th className="px-6 py-3 font-bold uppercase text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {selectedClass.exams.map((ex) => (
                  <tr key={ex.subject} className="hover:bg-slate-50/50">
                    <td className="px-6 py-3 font-bold text-slate-900">{ex.subject}</td>
                    <td className="px-6 py-3 font-semibold text-slate-600">{ex.date}</td>
                    <td className="px-6 py-3 font-medium text-slate-500">{ex.time}</td>
                    <td className="px-6 py-3 text-right font-bold text-emerald-600">{ex.maxMarks} Marks</td>
                    <td className="px-6 py-3 text-center">
                      <button
                        onClick={() => handleDeleteExam(ex.subject)}
                        className="text-rose-600 hover:text-rose-800 p-1 rounded-md"
                        title="Delete schedule paper"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {selectedClass.exams.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                      No examinations dispatched yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Class Overlay Modal */}
      {showAddClass && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-indigo-900 p-5 text-white flex justify-between items-center">
              <h3 className="text-lg font-black">Provision Classroom ERP</h3>
              <button
                onClick={() => setShowAddClass(false)}
                className="text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleAddClass} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-1">Class Code (Unique ID)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Class-11"
                  value={newClassId}
                  onChange={(e) => setNewClassId(e.target.value)}
                  className="w-full border border-slate-200/80 rounded-xl px-3.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-1">Display Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Class 11"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  className="w-full border border-slate-200/80 rounded-xl px-3.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                />
              </div>

              <div className="border-t border-slate-100 pt-3 space-y-3">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Initial Advisor Profile</p>
                
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Mentor Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. S. Koteswara Rao"
                    value={newClassTeacher.name}
                    onChange={(e) => setNewClassTeacher(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full border border-slate-200/80 rounded-xl px-3.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Qualification</label>
                    <input
                      type="text"
                      placeholder="M.A., Ph.D."
                      value={newClassTeacher.qualification}
                      onChange={(e) => setNewClassTeacher(prev => ({ ...prev, qualification: e.target.value }))}
                      className="w-full border border-slate-200/80 rounded-xl px-3.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Designation</label>
                    <input
                      type="text"
                      placeholder="Senior Teacher"
                      value={newClassTeacher.designation}
                      onChange={(e) => setNewClassTeacher(prev => ({ ...prev, designation: e.target.value }))}
                      className="w-full border border-slate-200/80 rounded-xl px-3.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddClass(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 text-xs font-bold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-kvn-primary text-white font-bold text-xs px-5 py-2 rounded-xl hover:bg-orange-600 shadow-lg shadow-kvn-primary/25"
                >
                  Provision Division
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
