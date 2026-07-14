export interface Student {
  id: string;
  admissionNo: string;
  name: string;
  dob: string;
  gender: string;
  bloodGroup: string;
  aadhaar: string;
  photoUrl: string;
  
  fatherName: string;
  motherName: string;
  mobile: string;
  email: string;
  occupation: string;
  address: string;
  
  prevSchool: string;
  prevClass: string;
  tcNumber: string;
  admissionDate: string;
  currentClass: string;
  
  subjects: string[];

  // Data for Result Module
  marks?: string;
  grade?: string;
  resultStatus?: string;
  subjectMarks?: Record<string, number>;

  // Data for Attendance Module
  attendanceStatus?: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  description: string;
  date: string; // e.g. "2026-06-25"
  time: string; // e.g. "10:00 AM"
  venue: string; // e.g. "Assembly Hall"
  category: 'PTM' | 'Exams' | 'Cultural' | 'Sports' | 'Annual Day' | 'Workshops' | 'Competitions' | 'Holidays' | 'Circulars' | 'Admissions';
  priority: 'Urgent' | 'Important' | 'General';
  image?: string; // Optional image URL or base64 representation
  pdfUrl?: string; // Optional attached PDF circular
  isPublished: boolean;
  scheduledAt?: string; // Opt text for scheduled notification info
}
