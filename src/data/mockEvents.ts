import { SchoolEvent } from '../types';

export const MOCK_EVENTS: SchoolEvent[] = [
  {
    id: 'EVT-101',
    title: 'Term-1 Parent Teacher Meeting (PTM)',
    description: 'A mandatory interactive session between parents and class teachers to discuss students\' academic progression, personal growth, and Term-1 mid-term evaluation. Progress report cards will be distributed directly, and teachers will discuss individual performance metrics.',
    date: '2026-06-27',
    time: '09:30 AM - 01:30 PM',
    venue: 'Respective Classrooms (Blocks A & B)',
    category: 'PTM',
    priority: 'Important',
    image: 'https://images.unsplash.com/photo-1544531516-a5e341265683?q=80&w=800&auto=format&fit=crop',
    isPublished: true
  },
  {
    id: 'EVT-102',
    title: 'Post-Midterm Examination Schedule',
    description: 'Official commencement of the post-midterm examination for Grades 1 through 10. Students must carry their printed admit cards and standard writing materials. Electronic devices, smartwatches, and study reference Guides are strictly prohibited in the examination halls.',
    date: '2026-07-06',
    time: '09:00 AM - 12:15 PM',
    venue: 'Examinations Hall Blocks (C & D)',
    category: 'Exams',
    priority: 'Urgent',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop',
    isPublished: true,
    pdfUrl: 'post_midterm_syllabus_2026.pdf'
  },
  {
    id: 'EVT-104',
    title: '80th Annual Independence Day Celebrations',
    description: 'Join us in honoring our nation\'s legacy at the annual Flag Hoisting ceremony, followed by patriotic standard group drills, musical choir medleys, and dynamic historical choreography presented by primary and secondary grade groups.',
    date: '2026-08-15',
    time: '08:00 AM - 11:30 AM',
    venue: 'Main School Playground',
    category: 'Cultural',
    priority: 'Important',
    image: 'https://images.unsplash.com/photo-1532375811409-d75704f469c3?q=80&w=800&auto=format&fit=crop',
    isPublished: true
  },
  {
    id: 'EVT-105',
    title: 'Inter-School District Kabaddi Championship',
    description: 'Support our senior Kakatiya sports squad as they compete against top district-level squads. Professional commentators, state coaches, and active medical personnel will be on-site to assist. Food stalls and cool juice bars will be accessible.',
    date: '2026-07-20',
    time: '03:00 PM - 06:30 PM',
    venue: 'Outdoor Sports Ground',
    category: 'Competitions',
    priority: 'General',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=800&auto=format&fit=crop',
    isPublished: true
  },
  {
    id: 'EVT-106',
    title: 'Rainy Season & Monsoon Vacation Notice',
    description: 'The school administration declares a short institutional holiday on account of the forecasted severe heavy monsoon rain downpours. Virtual homework projects and regular revision modules will be delivered over our SMS/Parent logs.',
    date: '2026-07-16',
    time: 'All Day Event',
    venue: 'Home - Online Study Mode',
    category: 'Holidays',
    priority: 'Important',
    isPublished: true
  },
  {
    id: 'EVT-107',
    title: 'Urgently Mandatory Aadhaar and TC Submission',
    description: 'All newly joined students from Nursery to 12th Standard must immediately submit physical photocopies of student Aadhaar, Birth Certificates, and previous Transfer Certificates (TC) to the central registrar counter for school roster entry validation.',
    date: '2026-06-23',
    time: '09:00 AM - 04:30 PM',
    venue: 'Registrar Registrar Office Room 102',
    category: 'Admissions',
    priority: 'Urgent',
    isPublished: true
  },
  {
    id: 'EVT-201',
    title: 'Annual Day Celebrations 2026 (Pratibha)',
    description: 'The highly anticipated Annual Day Celebration showcasing student talents. Guest performance critiques, classical standard Indian instrumental routines, dramatic theater acts, and annual academic merit gold medallions will be bestowed to standard toppers.',
    date: '2026-04-12',
    time: '04:00 PM - 08:30 PM',
    venue: 'Main Institutional Ground Auditorium',
    category: 'Annual Day',
    priority: 'Important',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
    isPublished: true
  },
  {
    id: 'EVT-202',
    title: 'Annual Spring Sports Athletics Meet',
    description: 'A grand sports festival featuring 100m, 200m sprints, high jump, shot put, relay relays, and Tug of War. Parents are warmly welcome to cheer on participants as diamonds of each house strive for physical excellence certificates and medals.',
    date: '2026-03-24',
    time: '08:30 AM - 04:30 PM',
    venue: 'Anantapur District Stadium Playground',
    category: 'Sports',
    priority: 'General',
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=800&auto=format&fit=crop',
    isPublished: true
  }
];
