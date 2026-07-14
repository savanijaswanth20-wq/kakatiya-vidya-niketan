import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit, 
  Calendar, 
  MapPin, 
  Clock, 
  AlertTriangle, 
  Upload, 
  CheckCircle, 
  X, 
  Megaphone, 
  Sparkles,
  FileText,
  Clock3,
  BellRing
} from 'lucide-react';
import { SchoolEvent } from '../types';
import { MOCK_EVENTS } from '../data/mockEvents';

export function EventsModule() {
  const [events, setEvents] = useState<SchoolEvent[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<SchoolEvent | null>(null);

  // Form Fields
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    venue: '',
    category: 'PTM' as SchoolEvent['category'],
    priority: 'General' as SchoolEvent['priority'],
    image: '',
    pdfUrl: '',
    isPublished: true,
    scheduledAt: ''
  });

  // Load initial events
  const loadEvents = () => {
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
    loadEvents();
  }, []);

  // Sync to local storage on changes
  const saveEvents = (updated: SchoolEvent[]) => {
    setEvents(updated);
    localStorage.setItem('kvnSchoolEvents', JSON.stringify(updated));
    // Dispatch local sync event
    window.dispatchEvent(new Event('kvnEventsUpdated'));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // Fake image/pdf upload preset selector for UX polish
  const handleFileUploadMock = (fieldName: string, value: string) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
  };

  const openNewForm = () => {
    setEditingEvent(null);
    setFormData({
      title: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
      time: '09:30 AM - 12:30 PM',
      venue: 'Main School Auditorium',
      category: 'PTM',
      priority: 'General',
      image: '',
      pdfUrl: '',
      isPublished: true,
      scheduledAt: ''
    });
    setIsFormOpen(true);
  };

  const openEditForm = (evt: SchoolEvent) => {
    setEditingEvent(evt);
    setFormData({
      title: evt.title,
      description: evt.description,
      date: evt.date,
      time: evt.time,
      venue: evt.venue,
      category: evt.category,
      priority: evt.priority,
      image: evt.image || '',
      pdfUrl: evt.pdfUrl || '',
      isPublished: evt.isPublished,
      scheduledAt: evt.scheduledAt || ''
    });
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you absolutely sure you want to delete this event/notice?')) {
      const updated = events.filter(e => e.id !== id);
      saveEvents(updated);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.date || !formData.time.trim()) {
      alert('Kindly fill in the Event Title, Scheduled Date, and Time parameters.');
      return;
    }

    if (editingEvent) {
      // Modify existing
      const updated = events.map(e => {
        if (e.id === editingEvent.id) {
          return {
            ...e,
            title: formData.title,
            description: formData.description,
            date: formData.date,
            time: formData.time,
            venue: formData.venue,
            category: formData.category,
            priority: formData.priority,
            image: formData.image || undefined,
            pdfUrl: formData.pdfUrl || undefined,
            isPublished: formData.isPublished,
            scheduledAt: formData.scheduledAt || undefined
          };
        }
        return e;
      });
      saveEvents(updated);
    } else {
      // Add new
      const randId = `EVT-${Math.floor(100 + Math.random() * 900)}`;
      const newEvt: SchoolEvent = {
        id: randId,
        title: formData.title,
        description: formData.description,
        date: formData.date,
        time: formData.time,
        venue: formData.venue,
        category: formData.category,
        priority: formData.priority,
        image: formData.image || undefined,
        pdfUrl: formData.pdfUrl || undefined,
        isPublished: formData.isPublished,
        scheduledAt: formData.scheduledAt || undefined
      };
      saveEvents([newEvt, ...events]);
    }

    setIsFormOpen(false);
  };

  // Filter listings
  const filteredList = events.filter(e => {
    const matchSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        e.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = filterCategory === 'All' || e.category === filterCategory;
    const matchPriority = filterPriority === 'All' || e.priority === filterPriority;
    return matchSearch && matchCategory && matchPriority;
  });

  return (
    <div className="space-y-6">
      
      {/* Overview Cards / Quick Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Events & Circular Notifications Manager</h2>
          <p className="text-xs text-gray-500">Add announcements, academic agendas, exam notice dates, and sync instantly to parent-student feeds.</p>
        </div>
        <button 
          onClick={openNewForm}
          className="bg-kvn-primary text-white hover:bg-kvn-primary-light px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Add Event Notification
        </button>
      </div>

      {/* Grid statistics highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total Notices</p>
          <p className="text-xl font-bold text-gray-800 mt-1">{events.length}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider text-red-500">Urgent Alerts</p>
          <p className="text-xl font-bold text-red-600 mt-1">{events.filter(e => e.priority === 'Urgent').length}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider text-amber-500">Upcoming Active</p>
          <p className="text-xl font-bold text-amber-600 mt-1">
            {events.filter(e => e.date >= '2026-06-21').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Draft / Scheduled</p>
          <p className="text-xl font-bold text-gray-600 mt-1">
            {events.filter(e => !e.isPublished || e.scheduledAt).length}
          </p>
        </div>
      </div>

      {/* Search and Filter Panel */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col md:flex-row gap-3">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
          <input 
            type="text"
            placeholder="Search matching notices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-xl outline-none text-xs focus:ring-1 focus:ring-[#1E3A8A]"
          />
        </div>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="border rounded-xl px-3 py-2 text-xs text-gray-700 font-semibold outline-none bg-slate-50"
        >
          <option value="All">All Categories</option>
          <option value="PTM">PTM</option>
          <option value="Exams">Exams</option>
          <option value="Cultural">Cultural</option>
          <option value="Sports">Sports</option>
          <option value="Workshops">Workshops</option>
          <option value="Holidays">Holidays</option>
          <option value="Admissions">Admissions</option>
          <option value="Circulars">Circulars</option>
        </select>

        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="border rounded-xl px-3 py-2 text-xs text-gray-700 font-semibold outline-none bg-slate-50"
        >
          <option value="All">All Priorities</option>
          <option value="Urgent">Urgent</option>
          <option value="Important">Important</option>
          <option value="General">General</option>
        </select>
      </div>

      {/* Admin Events Table */}
      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-150 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                <th className="p-4">Ref ID / Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Date / Time</th>
                <th className="p-4">Venue</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y text-xs text-gray-700">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center p-8 text-gray-400">
                    No matching events or circular announcements were found.
                  </td>
                </tr>
              ) : (
                filteredList.map((evt) => (
                  <tr key={evt.id} className="hover:bg-slate-50/50">
                    <td className="p-4">
                      <div>
                        <span className="text-[10px] bg-slate-100 text-gray-500 font-mono px-1.5 py-0.5 rounded font-bold">{evt.id}</span>
                        <h4 className="font-extrabold text-gray-900 mt-1">{evt.title}</h4>
                        <p className="text-[10px] text-gray-400 mt-0.5 line-clamp-1">{evt.description}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-gray-800">{evt.category}</span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase ${
                        evt.priority === 'Urgent' ? 'bg-red-50 text-red-600' : evt.priority === 'Important' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                      }`}>
                        {evt.priority}
                      </span>
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-gray-800">{evt.date}</p>
                      <p className="text-[10px] text-gray-400">{evt.time}</p>
                    </td>
                    <td className="p-4 text-gray-600 font-medium">
                      {evt.venue}
                    </td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold ${evt.isPublished ? 'text-emerald-600' : 'text-slate-400'}`}>
                        <span className={`w-2 h-2 rounded-full ${evt.isPublished ? 'bg-emerald-500' : 'bg-slate-350'}`} />
                        {evt.isPublished ? 'Published' : 'Archived'}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => openEditForm(evt)}
                          className="bg-sky-50 text-sky-600 hover:bg-sky-600 hover:text-white p-1.5 rounded-lg transition-all"
                          title="Edit notice details"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => handleDelete(evt.id)}
                          className="bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white p-1.5 rounded-lg transition-all"
                          title="Permanently remove event"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* NEW/EDIT MODAL DRAWER FORM */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-2xl border max-w-lg w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="bg-slate-900 text-white p-5 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-kvn-secondary" />
                <h3 className="font-bold text-sm tracking-tight">{editingEvent ? 'Modify Scheduled Announcement' : 'Compose New Event Circular'}</h3>
              </div>
              <button onClick={() => setIsFormOpen(false)} className="p-1 hover:bg-white/10 rounded-full text-gray-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Event Notice Title *</label>
                <input 
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full border p-2 rounded-lg outline-none text-xs focus:ring-1 focus:ring-[#1E3A8A]"
                  placeholder="Eg: Post-Midterm Syllabus Out"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1">Category Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded-lg outline-none text-xs"
                  >
                    <option value="PTM">PTM</option>
                    <option value="Exams">Exams</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Sports">Sports</option>
                    <option value="Annual Day">Annual Day</option>
                    <option value="Workshops">Workshops</option>
                    <option value="Competitions">Competitions</option>
                    <option value="Holidays">Holidays</option>
                    <option value="Circulars">Circulars</option>
                    <option value="Admissions">Admissions</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1">Priority Attention *</label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded-lg outline-none text-xs"
                  >
                    <option value="General">General (Low)</option>
                    <option value="Important">Important (Medium)</option>
                    <option value="Urgent">Urgent (High)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1">Event Date *</label>
                  <input 
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded-lg outline-none text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1">Timing *</label>
                  <input 
                    type="text"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded-lg outline-none text-xs"
                    placeholder="Eg: 10:00 AM - 12:30 PM"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Venue Location *</label>
                <input 
                  type="text"
                  name="venue"
                  value={formData.venue}
                  onChange={handleInputChange}
                  className="w-full border p-2 rounded-lg outline-none text-xs"
                  placeholder="Eg: Assembly Playground Hall"
                  required
                />
              </div>

              {/* Poster select */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Event Image/Poster</label>
                  <select 
                    value={formData.image} 
                    onChange={(e) => handleFileUploadMock('image', e.target.value)}
                    className="w-full border p-2 rounded-lg outline-none text-xs"
                  >
                    <option value="">No Banner Image</option>
                    <option value="https://images.unsplash.com/photo-1544531516-a5e341265683?q=80&w=800&auto=format&fit=crop">Classroom Group (PTM/Workshops)</option>
                    <option value="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop">Syllabus Exam (Tests/Circulars)</option>
                    <option value="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop">Robotics Tech Studio (Engineering)</option>
                    <option value="https://images.unsplash.com/photo-1532375811409-d75704f469c3?q=80&w=800&auto=format&fit=crop">National Indian Flag (Cultural)</option>
                    <option value="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=800&auto=format&fit=crop">Kabaddi Athletics Field (Sports/Games)</option>
                    <option value="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop">Auditorium stage microphone (Annual Day)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Attached PDF Schema</label>
                  <select
                    value={formData.pdfUrl}
                    onChange={(e) => handleFileUploadMock('pdfUrl', e.target.value)}
                    className="w-full border p-2 rounded-lg outline-none text-xs"
                  >
                    <option value="">No PDF attached</option>
                    <option value="midterm_exams_timetable.pdf">midterm_exams_timetable.pdf</option>
                    <option value="Independence_day_cultural_syllabus.pdf">Independence_day_cultural_syllabus.pdf</option>
                    <option value="school_monsoon_advisory_circular.pdf">school_monsoon_advisory_circular.pdf</option>
                    <option value="robotics_guidelines_and_fees.pdf">robotics_guidelines_and_fees.pdf</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1 font-sans">Full Notice Content / Description</label>
                <textarea 
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full border p-2 rounded-lg outline-none text-xs leading-relaxed font-sans"
                  placeholder="Draft precise advisory comments here..."
                />
              </div>

              {/* Notification Scheduler */}
              <div className="bg-slate-50 p-3 rounded-xl border border-gray-150 space-y-2">
                <div className="flex items-center gap-2">
                  <Clock3 className="w-4 h-4 text-slate-500" />
                  <span className="text-xs font-bold text-slate-700">Schedule Instant Broadcast</span>
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 font-bold mb-1 uppercase">Automated Alert SMS Delivery Date (Optional)</label>
                  <input 
                    type="datetime-local" 
                    name="scheduledAt"
                    value={formData.scheduledAt}
                    onChange={handleInputChange}
                    className="w-full border p-2 bg-white rounded-lg outline-none text-xs text-slate-600"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input 
                  type="checkbox" 
                  id="isPublished"
                  name="isPublished"
                  checked={formData.isPublished}
                  onChange={(e) => setFormData(prev => ({ ...prev, isPublished: e.target.checked }))}
                />
                <label htmlFor="isPublished" className="text-xs font-bold text-gray-700 select-none cursor-pointer">
                  Publish notices immediately on parent/student dashboard feeds
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 flex justify-end gap-2 border-t mt-4">
                <button 
                  type="button" 
                  onClick={() => setIsFormOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-gray-700 text-xs font-bold px-4 py-2 rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-kvn-primary hover:bg-kvn-primary-light text-white text-xs font-bold px-5 py-2 rounded-xl transition-all"
                >
                  {editingEvent ? 'Save Circular' : 'Broadcast Circular'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
