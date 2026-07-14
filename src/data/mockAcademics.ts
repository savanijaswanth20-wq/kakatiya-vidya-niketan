export interface FacultyMember {
  name: string;
  photoUrl: string;
  qualification: string;
  subject: string;
  designation: string;
}

export interface TimetableEntry {
  period: string; // e.g. "Period 1 (9:00 - 9:45 AM)"
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
}

export interface SyllabusItem {
  subject: string;
  chapters: string[];
}

export interface ExamScheduleItem {
  subject: string;
  date: string;
  time: string;
  maxMarks: number;
}

export interface StudyMaterial {
  id: string;
  title: string;
  type: 'PDF' | 'Notes' | 'Syllabus';
  size: string;
  url: string;
}

export interface AcademicAnnouncement {
  id: string;
  title: string;
  date: string;
  content: string;
}

export interface ClassAcademicData {
  id: string; // "LKG", "UKG", "Class-1"..."Class-10"
  name: string; // "LKG", "UKG", "Class 1" ... "Class 10"
  academicYear: string;
  classTeacher: FacultyMember;
  timetable: TimetableEntry[];
  subjects: {
    name: string;
    teacher: FacultyMember;
    syllabusOverview: string;
  }[];
  exams: ExamScheduleItem[];
  studyMaterials: StudyMaterial[];
  announcements: AcademicAnnouncement[];
}

// Highly professional Indian Portraits
const PORTRAITS = {
  female1: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&h=300&q=80',
  female2: 'https://images.unsplash.com/photo-1580894732444-8fecef2271ac?auto=format&fit=crop&w=300&h=300&q=80',
  female3: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=300&h=300&q=80',
  female4: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80',
  male1: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=300&h=300&q=80',
  male2: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&h=300&q=80',
  male3: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&h=300&q=80',
  male4: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&h=300&q=80'
};

// 1. Timetables
const kindergartenTimetable: TimetableEntry[] = [
  { period: "Period 1 (08:45 AM - 09:30 AM)", monday: "Phonics & Alphabets", tuesday: "Rhymes Recitation", wednesday: "Counting Blocks", thursday: "Phonics Practice", friday: "Storytelling", saturday: "Action Song" },
  { period: "Period 2 (09:30 AM - 10:15 AM)", monday: "Telugu Achulu", tuesday: "English Writing", wednesday: "Telugu Hallulu", thursday: "Number Writing", friday: "Creative Scribbling", saturday: "Clay Modeling" },
  { period: "Period 3 (10:30 AM - 11:15 AM)", monday: "Color Identification", tuesday: "Maths Counting", wednesday: "Fruit Names Game", thursday: "Telugu Slokas", friday: "Rhymes & Actions", saturday: "Drawing Sheet" },
  { period: "Period 4 (11:15 AM - 12:00 PM)", monday: "Indoor Playroom", tuesday: "Flower Stencils", wednesday: "Origami Paper Folding", thursday: "Puzzle Solving", friday: "Playground Games", saturday: "Weekly Cartoon Show" },
  { period: "Period 5 (12:45 PM - 01:30 PM)", monday: "Vegetable Crafting", tuesday: "Telugu Alphabets", wednesday: "Animal Sounds", thursday: "Alphabet Board", friday: "Sand Pit Activity", saturday: "Parent Display Meet" },
  { period: "Period 6 (01:30 PM - 02:15 PM)", monday: "Drawing & Pastel", tuesday: "Rhymes Loop", wednesday: "Toy Sorting", thursday: "Phonetics Oral", friday: "Moral Story", saturday: "Award Sticker Distribution" },
  { period: "Period 7 (02:30 PM - 03:15 PM)", monday: "Quiet Resting", tuesday: "Slokas & Mantra", wednesday: "Indoor Toys", thursday: "Rest & Nap", friday: "Rhymes Recall", saturday: "Classroom Hygiene Drill" },
  { period: "Period 8 (03:15 PM - 04:00 PM)", monday: "Home Diary Entry", tuesday: "Bag Packing Guide", wednesday: "Good Habits Chat", thursday: "Clean Desk Drill", friday: "Weekend Warm Greetings", saturday: "Home Dispatch" }
];

const primaryTimetable: TimetableEntry[] = [
  { period: "Period 1 (08:45 AM - 09:30 AM)", monday: "English Reader", tuesday: "Telugu Kavita", wednesday: "Hindi Vyakaran", thursday: "Mathematics Prep", friday: "Environmental Studies", saturday: "Moral Science" },
  { period: "Period 2 (09:30 AM - 10:15 AM)", monday: "Mathematics", tuesday: "English Spellings", wednesday: "Telugu Vachakam", thursday: "Environmental Studies", friday: "Mathematics", saturday: "Crayon Drawing" },
  { period: "Period 3 (10:30 AM - 11:15 AM)", monday: "Telugu Grammar", tuesday: "Mathematics Drill", wednesday: "English Composition", thursday: "Telugu Oral Path", friday: "Hindi Nibandh", saturday: "Library Reading Hour" },
  { period: "Period 4 (11:15 AM - 12:00 PM)", monday: "Environmental Studies", tuesday: "Environmental Studies", wednesday: "General Science Lab", thursday: "Telugu Neethi Kathalu", friday: "Arts & Crafts", saturday: "Disaster Drill" },
  { period: "Period 5 (12:45 PM - 01:30 PM)", monday: "Hindi Kavita", tuesday: "Paper Doll Folding", wednesday: "Mathematics sums", thursday: "English Grammar", friday: "Telugu Writing", saturday: "Computer Basics Lab" },
  { period: "Period 6 (01:30 PM - 02:15 PM)", monday: "Sketching Activity", tuesday: "Computer Theory", wednesday: "Computer Sandbox", thursday: "Environmental Studies", friday: "Health and Hygiene", saturday: "Physical Training Drill" },
  { period: "Period 7 (02:30 PM - 03:15 PM)", monday: "Keyboard Basics", tuesday: "Yoga Postures", wednesday: "Handmade Card Craft", thursday: "General Knowledge Quiz", friday: "Yoga Play", saturday: "Sanskrit Devotional Singing" },
  { period: "Period 8 (03:15 PM - 04:00 PM)", monday: "Games Routine", tuesday: "Quiz Contest", wednesday: "Supervised Homework", thursday: "Classroom Cleansing", friday: "Scouts and Guides", saturday: "Star Student Announcement" }
];

const seniorTimetable: TimetableEntry[] = [
  { period: "Period 1 (08:45 AM - 09:30 AM)", monday: "Mathematics (Algebra)", tuesday: "Physics (Optics)", wednesday: "Social Studies (History)", thursday: "First Lang Telugu", friday: "English Poetry", saturday: "Natural Science (Botany)" },
  { period: "Period 2 (09:30 AM - 10:15 AM)", monday: "Chemistry (Equations)", tuesday: "Mathematics (Calculus)", wednesday: "Biology (Life processes)", thursday: "Social Studies (Civics)", friday: "First Lang Telugu", saturday: "IT Programming" },
  { period: "Period 3 (10:30 AM - 11:15 AM)", monday: "First Lang Telugu", tuesday: "English prose", wednesday: "Mathematics (Geometry)", thursday: "Biology Lab", friday: "Social Studies (Geography)", saturday: "Physics Lab Experiment" },
  { period: "Period 4 (11:15 AM - 12:00 PM)", monday: "Social Studies (Economics)", tuesday: "First Lang Telugu Grammar", wednesday: "Second Lang Hindi", thursday: "Mathematics Revision", friday: "Chemistry Lab Practicals", saturday: "Natural Sciences Lab" },
  { period: "Period 5 (12:45 PM - 01:30 PM)", monday: "Second Lang Hindi", tuesday: "Social Studies Map Pointing", wednesday: "English Grammar & Writing", thursday: "Hindi Vyakaran", friday: "First Lang Telugu Nibandhalu", saturday: "Board Math Special Desk" },
  { period: "Period 6 (01:30 PM - 02:15 PM)", monday: "English Literature Core", tuesday: "Computer Theory Class", wednesday: "HTML & Web Design Lab", thursday: "Physics Core Theory", friday: "Analytical Essay Prep", saturday: "P.T. Sports Practice" },
  { period: "Period 7 (02:30 PM - 03:15 PM)", monday: "System Programming", tuesday: "Mechanics lab review", wednesday: "Salt Analysis Practice", thursday: "Physical Ed Competitions", friday: "Athletics Field Event", saturday: "Interactive GK & Debate" },
  { period: "Period 8 (03:15 PM - 04:00 PM)", monday: "P.T. Standard Drills", tuesday: "Dissection/Plant Slides", wednesday: "Class Homework Desk", thursday: "Mock Board Exam Series", friday: "Cultural Activity Team", saturday: "Weekly Progress Review" }
];

// 2. Class-specific Faculty Pairing Configurations
const facultyListBySubject = {
  englishKindergarten: { name: "Mrs. T. Anjali", photoUrl: PORTRAITS.female3, qualification: "B.A. (English), Montessori Trained", subject: "English Alphabetics", designation: "Nursery Coordinator" },
  teluguKindergarten: { name: "Mrs. P. Subbalakshmi", photoUrl: PORTRAITS.female4, qualification: "B.A. TTC", subject: "Traditional Telugu", designation: "Primary Telugu Wings Lead" },
  mathsKindergarten: { name: "Mrs. N. Lakshmi Priya", photoUrl: PORTRAITS.female1, qualification: "B.Sc., Montessori Diploma", subject: "Maths & Play Counting", designation: "Foundational Tutor" },
  craftKindergarten: { name: "Mrs. J. Sireesha", photoUrl: PORTRAITS.female2, qualification: "Fine Arts Diploma", subject: "Arts, Crafts & Clay", designation: "Creative Activity Coach" },

  englishPrimary: { name: "Mrs. K. Shanti Devi", photoUrl: PORTRAITS.female1, qualification: "M.A., B.Ed. (English Literature)", subject: "English Grammars", designation: "Primary English Coordinator" },
  teluguPrimary: { name: "Mrs. Y. Padmaja", photoUrl: PORTRAITS.female4, qualification: "M.A. (Telugu Lit), B.Ed.", subject: "Telugu State Curriculum", designation: "Senior Primary Telugu Mentor" },
  hindiPrimary: { name: "Mrs. S. Rita Kumari", photoUrl: PORTRAITS.female3, qualification: "M.A. (Hindi Language), B.Ed.", subject: "Hindi Reader", designation: "Primary Hindi Wing Advisor" },
  mathsPrimary: { name: "Mrs. G. Vasuki", photoUrl: PORTRAITS.female2, qualification: "B.Sc., B.Ed. (Mathematics)", subject: "Primary Math", designation: "Math Genius Trainer" },
  evsPrimary: { name: "Mrs. N. Lakshmi Priya", photoUrl: PORTRAITS.female1, qualification: "B.Sc. (Botany), B.Ed.", subject: "Environmental Sciences", designation: "Primary Green Science Lead" },
  computerPrimary: { name: "Mrs. D. Revathi", photoUrl: PORTRAITS.female4, qualification: "M.Tech (CSE), MCA", subject: "Computer Software", designation: "Junior IT Advisor" },
  craftPrimary: { name: "Mrs. J. Sireesha", photoUrl: PORTRAITS.female2, qualification: "Fine Arts Diploma", subject: "Art & Craftwork", designation: "Design Lab Specialist" },
  pePrimary: { name: "Mr. K. Rambabu", photoUrl: PORTRAITS.male4, qualification: "M.P.Ed. (Sports Sciences)", subject: "Active Sports Drill", designation: "Standard Physical Director" },

  englishSenior: { name: "Mrs. K. Shanti Devi", photoUrl: PORTRAITS.female1, qualification: "M.A. (English Lit), B.Ed. Senior Wing", subject: "English Prose & Plays", designation: "English Department HOD" },
  teluguSenior: { name: "Mr. P. Satyanarayana", photoUrl: PORTRAITS.male1, qualification: "M.A. (Telugu Language), Pandit Specialist", subject: "High School Telugu Curriculum", designation: "Telugu Dept. Chairperson" },
  hindiSenior: { name: "Mrs. S. Rita Kumari", photoUrl: PORTRAITS.female3, qualification: "M.A. (Hindi literature), Rashtrabhasha Vidwan", subject: "Senior Hindi Grammar", designation: "Chief Hindi Incharge" },
  mathsSenior: { name: "Mr. CH. Venkata Ramana", photoUrl: PORTRAITS.male2, qualification: "M.Sc. (Mathematics), M.Ed.", subject: "Advanced Algebra & Trigonometry", designation: "Chief Board Exam Specialist" },
  physicsSenior: { name: "Mrs. V. Rama Naidu", photoUrl: PORTRAITS.female2, qualification: "M.Sc. (Physics), B.Ed. Senior Specialist", subject: "Physical Science", designation: "Physics & Chemistry Lead" },
  biologySenior: { name: "Mrs. S. Janaki Reddy", photoUrl: PORTRAITS.female1, qualification: "M.Sc. (Botany/Zoology), B.Ed.", subject: "Natural Science", designation: "Natural Sciences Supervisor" },
  socialSenior: { name: "Mr. B. Koteswara Rao", photoUrl: PORTRAITS.male3, qualification: "M.A. (History & Civics), M.Ed.", subject: "Social Studies & Constitutions", designation: "Chief Social Coach" },
  computerSenior: { name: "Mrs. D. Revathi", photoUrl: PORTRAITS.female4, qualification: "M.Tech (Computer Science), MCA", subject: "High School Programming", designation: "Senior IT Systems Lead" },
  peSenior: { name: "Mr. K. Rambabu", photoUrl: PORTRAITS.male4, qualification: "M.P.Ed. (Sports Physiology)", subject: "Field Athletics & Gymnastics", designation: "Chief Physical Director" }
};

// 3. Subject Catalogs
const kindergartenSubjectDetails = [
  { name: "Phonics & Alphabets", teacher: facultyListBySubject.englishKindergarten, syllabusOverview: "Laying foundation of phonetic sounds, upper and lower case letters, three-letter word sound combinations, and vocal storybook cards." },
  { name: "Traditional Telugu", teacher: facultyListBySubject.teluguKindergarten, syllabusOverview: "Interactive oral play learning: Telugu Achulu, simple traditional hymns and Telugu moral nursery stories." },
  { name: "Maths & Play Counting", teacher: facultyListBySubject.mathsKindergarten, syllabusOverview: "Active counting blocks: identifying sequence 1 to 100, shape puzzle blocks, and basic math concepts (shapes, size variations)." },
  { name: "Arts, Crafts & Clay", teacher: facultyListBySubject.craftKindergarten, syllabusOverview: "Creative craftworks: paper-pin folding, safety glue coloring tasks, pastel crayon sets, and soft clay figurine models." }
];

const primarySubjectDetails = [
  { name: "English Reader", teacher: facultyListBySubject.englishPrimary, syllabusOverview: "Linguistic competency: spelling lists, prose readers, elementary nouns, parts of speech, hand coordination, and class composition." },
  { name: "Telugu State Curriculum", teacher: facultyListBySubject.teluguPrimary, syllabusOverview: "Official state board syllabus: Telugu Guninthalu letters, oral poetry recitation, simple board stories, and moral prose reading tests." },
  { name: "Hindi Reader", teacher: facultyListBySubject.hindiPrimary, syllabusOverview: "Devanagari script mapping: Swar & Vyanjan letters, identifying colors and daily utility items, small poetry reading." },
  { name: "Primary Math", teacher: facultyListBySubject.mathsPrimary, syllabusOverview: "Numerical mastery: Addition, subtraction decimals, division fundamentals, multi-step math tasks, multiplication tables 1 to 12." },
  { name: "Environmental Sciences", teacher: facultyListBySubject.evsPrimary, syllabusOverview: "Interconnected nature: My Ecosystem, family circles, health habits, native state leaves, animals traits, water hygiene, and resource preservation." },
  { name: "Computer Software", teacher: facultyListBySubject.computerPrimary, syllabusOverview: "Basic operating features: opening files, simple typing exercises inside Notepad, drawing with MS Paint tools, and general hardware." },
  { name: "Art & Craftwork", teacher: facultyListBySubject.craftPrimary, syllabusOverview: "Water coloring layouts, holiday collage creations, greeting cards design, small origami birds paper modeling." },
  { name: "Active Sports Drill", teacher: facultyListBySubject.pePrimary, syllabusOverview: "Dynamic physical drills, simple muscle stretches, yoga, field running tracks, and friendly indoor chess/carroms matches." }
];

const seniorSubjectDetails = [
  { name: "English Literature", teacher: facultyListBySubject.englishSenior, syllabusOverview: "Central state syllabus poetry and prose interpretations, essay structures, formal letters writing, syntax voice transitions, and vocabulary drills." },
  { name: "First Lang Telugu", teacher: facultyListBySubject.teluguSenior, syllabusOverview: "High-grade board syllabus: Classical literary compositions, poetry analyses, sandhi-samasa structures, Telugu historic prose models." },
  { name: "Second Lang Hindi", teacher: facultyListBySubject.hindiSenior, syllabusOverview: "State curriculum Hindi: Essay composition layouts, deep grammar exercises, Indian literature history, and translation standards." },
  { name: "Mathematics", teacher: facultyListBySubject.mathsSenior, syllabusOverview: "Critical board concepts: quadratic math equations, progressions, coordinate systems, trigonometry functions, surface areas, and statistical means." },
  { name: "Physical Science", teacher: facultyListBySubject.physicsSenior, syllabusOverview: "Physics & Chemistry core: Acids, bases, metallurgical operations, electric currents, modern chemical equations, and mirror refraction formulas." },
  { name: "Natural Science", teacher: facultyListBySubject.biologySenior, syllabusOverview: "Biological life processes: Human digestion, plant respiration systems, nerve pathways, reproductive systems, heredity, and environmental ecosystem balances." },
  { name: "Social Studies", teacher: facultyListBySubject.socialSenior, syllabusOverview: "Socio-political context: Indian National Movement and partition, world wars consequences, resource distributions, and civic constitutional systems." },
  { name: "Computer Applications", teacher: facultyListBySubject.computerSenior, syllabusOverview: "Web and software technology: HTML5 structures, CSS layouts, introduction to algorithmic logic flowcharts, spreadsheet operations and formulas." },
  { name: "Physical Education", teacher: facultyListBySubject.peSenior, syllabusOverview: "State sports directives: athletics standard rules, field layouts coaching, yoga pranayama structures, and inter-house soccer drills." }
];

// 4. Exams Schedule Templates
const kindergartenExams = [
  { subject: "Phonics & Alphabets", date: "2026-07-27", time: "09:30 AM - 11:30 AM", maxMarks: 50 },
  { subject: "Traditional Telugu", date: "2026-07-28", time: "09:30 AM - 11:30 AM", maxMarks: 50 },
  { subject: "Maths & Play Counting", date: "2026-07-29", time: "09:30 AM - 11:30 AM", maxMarks: 50 }
];

const primaryExams = [
  { subject: "Telugu State Curriculum", date: "2026-07-27", time: "09:30 AM - 12:00 PM", maxMarks: 50 },
  { subject: "English Reader", date: "2026-07-28", time: "09:30 AM - 12:00 PM", maxMarks: 50 },
  { subject: "Hindi Reader", date: "2026-07-29", time: "09:30 AM - 12:00 PM", maxMarks: 50 },
  { subject: "Primary Math", date: "2026-07-30", time: "09:30 AM - 12:00 PM", maxMarks: 50 },
  { subject: "Environmental Sciences", date: "2026-07-31", time: "09:30 AM - 12:00 PM", maxMarks: 50 }
];

const seniorExams = [
  { subject: "First Lang Telugu", date: "2026-07-27", time: "09:30 AM - 12:30 PM", maxMarks: 80 },
  { subject: "English Literature", date: "2026-07-28", time: "09:30 AM - 12:30 PM", maxMarks: 80 },
  { subject: "Second Lang Hindi", date: "2026-07-29", time: "09:30 AM - 12:30 PM", maxMarks: 80 },
  { subject: "Mathematics", date: "2026-07-30", time: "09:30 AM - 12:30 PM", maxMarks: 80 },
  { subject: "Physical Science", date: "2026-07-31", time: "09:30 AM - 12:30 PM", maxMarks: 80 },
  { subject: "Natural Science", date: "2026-08-01", time: "09:30 AM - 12:30 PM", maxMarks: 80 },
  { subject: "Social Studies", date: "2026-08-03", time: "09:30 AM - 12:30 PM", maxMarks: 80 }
];

// 5. Materials templates
const kindergartenStudyMaterials = [
  { id: "k-mat1", title: "Phonics Alphabet Sounds Audio Companion Notes", type: 'Notes' as const, size: "1.5 MB", url: "#" },
  { id: "k-mat2", title: "Printable Counting Cards & Blocks Coloring Workbook", type: 'PDF' as const, size: "2.8 MB", url: "#" },
  { id: "k-mat3", title: "Telugu Slokas and Achulu Worksheets Booklet", type: 'PDF' as const, size: "1.9 MB", url: "#" }
];

const primaryStudyMaterials = [
  { id: "p-mat1", title: "Quarterly Exam Syllabus Details & Layout Blueprint", type: 'Syllabus' as const, size: "1.2 MB", url: "#" },
  { id: "p-mat2", title: "Interactive Math Tables Practice sets (1 to 12)", type: 'Notes' as const, size: "2.1 MB", url: "#" },
  { id: "p-mat3", title: "Environmental Sciences Green Habits Printable Worksheets", type: 'PDF' as const, size: "3.4 MB", url: "#" },
  { id: "p-mat4", title: "Telugu Prose and Poetry Chapter Revision Notes", type: 'Notes' as const, size: "1.8 MB", url: "#" }
];

const seniorStudyMaterials = [
  { id: "s-mat1", title: "FA-I Exams Blueprint, Marks Allocation & Syllabus Checklist", type: 'Syllabus' as const, size: "1.9 MB", url: "#" },
  { id: "s-mat2", title: "Mathematics Trigonometry Constants & Heights Formulations Sheet", type: 'Notes' as const, size: "2.3 MB", url: "#" },
  { id: "s-mat3", title: "Physical Science Chemical Redox Equations and Refraction Bank", type: 'PDF' as const, size: "4.8 MB", url: "#" },
  { id: "s-mat4", title: "Social Geography World War Boundaries Map Marking Guide", type: 'PDF' as const, size: "3.6 MB", url: "#" },
  { id: "s-mat5", title: "Biology Class 10 Life Systems Chapter-wise Revision Booklet", type: 'PDF' as const, size: "5.1 MB", url: "#" }
];

// 6. Announcement Templates
const defaultAnnouncements = [
  { id: "ann1", title: "First Mid-Term Examinations Commencing on July 27th", date: "2026-06-20", content: "Dear Parents, the Unit Test-I examinations will commecnce on July 27th. Please ensure your child is thoroughly revised with study materials loaded on this class portal." },
  { id: "ann2", title: "Project Work Submissions for Formative Assessment (FA-1)", date: "2026-06-18", content: "All pupils must submit their working environmental models or class journals by coming Friday to the class mentor. Marks will be counted towards Formative Assessment-1." },
  { id: "ann3", title: "Academic Parent-Teacher Consultation (PTM)", date: "2026-06-15", content: "Next Saturday we invite parenthood/guardians for progress consultation with homeroom supervisors. Timing slips of specific timeframes are pinned in student diaries." }
];

export const MOCK_ACADEMICS_DATA: ClassAcademicData[] = [
  {
    id: "Nursery",
    name: "Nursery",
    academicYear: "2026-2027",
    classTeacher: { name: "Mrs. K. Radhika", photoUrl: PORTRAITS.female1, qualification: "Early Childhood Education", subject: "Homeroom Specialist", designation: "Nursery Homeroom Supervisor" },
    timetable: kindergartenTimetable,
    subjects: kindergartenSubjectDetails,
    exams: kindergartenExams,
    studyMaterials: kindergartenStudyMaterials,
    announcements: defaultAnnouncements.filter(a => a.id !== "ann2")
  },
  {
    id: "LKG",
    name: "LKG",
    academicYear: "2026-2027",
    classTeacher: { name: "Mrs. T. Anjali", photoUrl: PORTRAITS.female3, qualification: "B.A. (English), Montessori Trained", subject: "Homeroom Specialist", designation: "LKG Homeroom Supervisor" },
    timetable: kindergartenTimetable,
    subjects: kindergartenSubjectDetails,
    exams: kindergartenExams,
    studyMaterials: kindergartenStudyMaterials,
    announcements: defaultAnnouncements.filter(a => a.id !== "ann2")
  },
  {
    id: "UKG",
    name: "UKG",
    academicYear: "2026-2027",
    classTeacher: { name: "Mrs. J. Sireesha", photoUrl: PORTRAITS.female2, qualification: "Fine Arts Graduate, Trained Primary Educator", subject: "Homeroom Specialist", designation: "UKG Homeroom Supervisor" },
    timetable: kindergartenTimetable.map(row => ({
      ...row,
      monday: row.monday === "Phonics & Alphabets" ? "Reading Words" : row.monday,
      wednesday: row.wednesday === "Counting Blocks" ? "Basic Addition blocks" : row.wednesday
    })),
    subjects: kindergartenSubjectDetails.map(s => s.name === "Maths & Play Counting" ? { ...s, name: "Introductory Addition" } : s),
    exams: kindergartenExams.map(ex => ex.subject === "Maths & Play Counting" ? { ...ex, subject: "Introductory Addition" } : ex),
    studyMaterials: kindergartenStudyMaterials,
    announcements: defaultAnnouncements.filter(a => a.id !== "ann2")
  },
  ...Array.from({ length: 12 }, (_, i) => {
    const classNum = i + 1;
    const isPrimary = classNum <= 5;

    // Define individual, highly relatable class teachers based on the class index
    const primaryTeachers = [
      { name: "Mrs. N. Lakshmi Priya", photoUrl: PORTRAITS.female1, qualification: "B.Sc., Montessori Diploma", subject: "Homeroom", designation: `Class ${classNum} Homeroom Supervisor` },
      { name: "Mrs. Y. Padmaja", photoUrl: PORTRAITS.female4, qualification: "M.A. (Telugu Lit), B.Ed.", subject: "Homeroom", designation: `Class ${classNum} Homeroom Supervisor` },
      { name: "Mrs. G. Vasuki", photoUrl: PORTRAITS.female2, qualification: "B.Sc., B.Ed. (Mathematics)", subject: "Homeroom", designation: `Class ${classNum} Homeroom Supervisor` },
      { name: "Mrs. S. Rita Kumari", photoUrl: PORTRAITS.female3, qualification: "M.A. (Hindi Language), B.Ed.", subject: "Homeroom", designation: `Class ${classNum} Homeroom Supervisor` },
      { name: "Mrs. K. Shanti Devi", photoUrl: PORTRAITS.female1, qualification: "M.A., B.Ed. (English Literature)", subject: "Homeroom", designation: `Class ${classNum} Homeroom Supervisor` }
    ];

    const seniorTeachers = [
      { name: "Mrs. K. Shanti Devi", photoUrl: PORTRAITS.female1, qualification: "M.A. (English), B.Ed.", subject: "Homeroom", designation: `Class ${classNum} Homeroom Supervisor` },
      { name: "Mrs. V. Rama Naidu", photoUrl: PORTRAITS.female2, qualification: "M.Sc. (Physics), B.Ed.", subject: "Homeroom", designation: `Class ${classNum} Homeroom Supervisor` },
      { name: "Mr. G. Venkateswarlu", photoUrl: PORTRAITS.male2, qualification: "M.Sc. (Maths), B.Ed.", subject: "Homeroom", designation: `Class ${classNum} Homeroom Supervisor` },
      { name: "Mrs. S. Janaki Reddy", photoUrl: PORTRAITS.female1, qualification: "M.Sc. (Botany/Zoology), B.Ed.", subject: "Homeroom", designation: `Class ${classNum} Homeroom Supervisor` },
      { name: "Mr. CH. Venkata Ramana", photoUrl: PORTRAITS.male2, qualification: "M.Sc. (Mathematics), M.Ed.", subject: "Homeroom", designation: `Class ${classNum} Homeroom Supervisor` }
    ];

    const classTeacher = isPrimary 
      ? primaryTeachers[(classNum - 1) % primaryTeachers.length]
      : seniorTeachers[(classNum - 6) % seniorTeachers.length];

    const classTimetable = isPrimary ? primaryTimetable : seniorTimetable;
    const classSubjects = isPrimary ? primarySubjectDetails : seniorSubjectDetails;
    const classExams = isPrimary ? primaryExams : seniorExams;
    const classStudyMaterials = isPrimary ? primaryStudyMaterials : seniorStudyMaterials;
    const classAnnouncements = isPrimary 
      ? [
          { id: `c-${classNum}-ann1`, title: `Primary Unit Test-1 Schedule for Class ${classNum}`, date: "2026-06-21", content: `Attention parents of Class ${classNum}: Unit Test-1 is starting on July 27th. Revision sheets for Environment studies and arithmetic tables 1 to 12 are available on the class resources card.` },
          { id: `c-${classNum}-ann2`, title: `EVS Green Herbarium Book Submission`, date: "2026-06-18", content: `All Class ${classNum} pupils must submit their herbarium collections with 5 categorized leaves by next Friday to the class supervisor.` },
          ...defaultAnnouncements.slice(2)
        ]
      : [
          { id: `c-${classNum}-ann1`, title: `Board Examination Preparation and Guidance`, date: "2026-06-20", content: `Dear Parents of Class ${classNum}, our senior subject faculties are organizing extensive preparation classes for Physical sciences, trigonometry, and analytical prose during evening desks.` },
          { id: `c-${classNum}-ann2`, title: `Formative Assessment Science Working Models`, date: "2026-06-17", content: `High School Class ${classNum} scholars must submit their Physics/Biology working lab models by this weekend to secure FA-1 activity marks.` },
          ...defaultAnnouncements.slice(2)
        ];

    return {
      id: `Class-${classNum}`,
      name: `Class ${classNum}`,
      academicYear: "2026-2027",
      classTeacher,
      timetable: classTimetable,
      subjects: classSubjects,
      exams: classExams,
      studyMaterials: classStudyMaterials,
      announcements: classAnnouncements
    };
  })
];

