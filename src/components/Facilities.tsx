import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Monitor, FlaskConical, Presentation, Calculator, Cpu, 
  Tv, Music, Trophy, Bus, ShieldCheck, HeartPulse, Droplet, Utensils, 
  Smile, Leaf, X, Eye, Sparkles
} from 'lucide-react';
import { IndianSchoolBus } from './IndianSchoolBus';
import { IndianSmartClassroom } from './IndianSmartClassroom';

// Define the categories for easy navigation
const CATEGORIES = [
  { id: 'all', label: 'All Facilities' },
  { id: 'academics', label: 'Academics & STEM' },
  { id: 'creative-sports', label: 'Arts & Athletics' },
  { id: 'infrastructure', label: 'Campus & Care' }
];

// 16 school facilities matching requested list exactly
export const facilitiesData = [
  {
    id: 'classrooms',
    category: 'academics',
    title: 'Smart Classrooms',
    subtitle: 'Interactive & Audiovisual Learning',
    description: 'Equipped with digital high-definition interactive panels, ambient acoustics, and ergonomic seating. Students in neat cream shirts, striped ties, and brown trousers participate actively in digital smart sessions.',
    icon: Presentation,
    image: 'https://storage.ghost.io/c/de/14/de1414ac-ae5c-4849-b0b9-ceffc0adfbf8/content/images/2026/01/Gemini_Generated_Image_nynvqhnynvqhnynv.png',
    tags: ['HD Display', 'Ergonomic', 'E-Learning']
  },
  {
    id: 'comp-lab',
    category: 'academics',
    title: 'Computer Lab',
    subtitle: 'Digital Literacy & Coding Hub',
    description: 'Modern high-speed computing network where students master coding, software development, and digital arts. Clean rows of workspace showing happy, motivated students learning digital logic.',
    icon: Monitor,
    image: [
    
      'https://media.ahmedabadmirror.com/am/uploads/mediaGallery/image/1719342516243.jpg-org'
    ],
    tags: ['Coding', '1:1 Ratio', 'Gigabit Net']
  },
  {
    id: 'science-labs',
    category: 'academics',
    title: 'Science Labs',
    subtitle: 'Physics, Chemistry & Biology',
    description: 'Advanced laboratories fully equipped with safe chemical reagent stations, microscopic examination tools, and practical kits. Students in school uniforms and protective gear safely explore the worlds of science.',
    icon: FlaskConical,
    image: 'https://www.dpssurat.net/images/infrastructure/general-science2.png?q=80&w=1600&auto=format&fit=crop',
    tags: ['Fully Equipped', 'Safe Science', 'Practical Rigor']
  },
  {
    id: 'library',
    category: 'academics',
    title: 'Library',
    subtitle: 'The Ocean of Knowledge',
    description: 'Spacious, silent reading hall and library stacking thousands of academic reference journals, literature, and digital library kiosks. Students silently immerse themselves in self-guided study.',
    icon: BookOpen,
    image: 'https://media.assettype.com/deccanherald%2Fimport%2Fsites%2Fdh%2Ffiles%2Farticle_images%2F2019%2F03%2F22%2F665606-1553268006.jpg?w=undefined&auto=format%2Ccompress&fit=crop',
    tags: ['15,000+ Books', 'Digital Catalog', 'Reading Hub']
  },

  {
    id: 'music-dance-art',
    category: 'creative-sports',
    title: 'Music, Dance & Art Rooms',
    subtitle: 'Aesthetic & Cultural Expression',
    description: 'Creative spaces celebrating classical Indian arts, vocal and percussion instruments, classical dance forms, painting canvases, and craft workshops. Designed to unleash emotional intelligence and creative potential.',
    icon: Music,
    image: 'https://vidyavalleyschoolmohali.com/wp-content/uploads/2021/07/music-room.jpg?q=80&w=1600&auto=format&fit=crop',
    tags: ['Classical Instruments', 'Art Studio', 'Indian Dance']
  },
  {
    id: 'sports-ground',
    category: 'creative-sports',
    title: 'Sports Fields',
    subtitle: 'Cricket, Volleyball & Basketball',
    description: 'Wide premium athletics grounds with dedicated pitch areas for tournament Cricket, professional sand courts for Volleyball, concrete multi-ring Basketball courts, and traditional Kabaddi & Kho-Kho grids.',
    icon: Trophy,
    image: 'https://www.openminds-hyderabad.com/img/sport.jpg?q=80&w=1600&auto=format&fit=crop',
    tags: ['Cricket & Volleyball', 'Basketball Court', 'Kabaddi Grid']
  },
  {
    id: 'play-area',
    category: 'creative-sports',
    title: "Children's Play Area",
    subtitle: 'Safe Soft-Play Primary Campus',
    description: 'Vibrant outdoor area tailored for primary section kids. Styled with safe plastic slides, swings, balancing bridges, and continuous padded turf surfaces preventing injuries during high-energy school breaks.',
    icon: Smile,
    image: 'https://www.mkmedu.in/media/76_KG_03.jpg?q=80&w=1600&auto=format&fit=crop',
    tags: ['Soft Turf', 'Slides & Swings', 'Fully Closed']
  },
  {
    id: 'transports',
    category: 'infrastructure',
    title: 'School Transport',
    subtitle: 'Safe, Monitored Commute',
    description: 'An immaculate fleet of yellow school buses operating across Dharmavaram and suburban villages. Each bus houses GPS tracker feeds, on-board assistants, first aid, and strict transit protocols.',
    icon: Bus,
    image: 'https://images.cdn-files-a.com/uploads/2234093/800_5cef803e6af9d.jpg?q=80&w=1600&auto=format&fit=crop',
    tags: ['GPS Tracked', 'Speed Governors', 'On-bus Assistant']
  },
  {
    id: 'security',
    category: 'infrastructure',
    title: 'CCTV-Secured Campus',
    subtitle: 'Safety First Philosophy',
    description: 'Continuous digital coverage of entrance points, stairwells, and primary zones. Monitored by a central school security office to ensure a complete, distraction-free environment for kids.',
    icon: ShieldCheck,
    image: 'https://educationtechnologysolutions.com/wp-content/uploads/2019/04/cctv-schools.jpg',
    tags: ['24/7 CCTV Monitoring', 'Secured Gates', 'Student Logs']
  },
  {
    id: 'medical-room',
    category: 'infrastructure',
    title: 'Medical Room',
    subtitle: 'On-Campus Sickbay & First Aid',
    description: 'A clean, calm medical room operated by structured nurse shifts. Features pediatric care materials, physical injury packs, primary checkup tools, and rapid emergency hospital contact channels.',
    icon: HeartPulse,
    image: 'https://standrewsmatricschool.com/images/medical.jpg',
    tags: ['Certified Nurse', 'First Aid Base', 'Annual Checkup']
  },
  
];

interface SafeImageProps {
  src: string | string[];
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className }: SafeImageProps) {
  const sources = Array.isArray(src) ? src : [src];
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleError = () => {
    if (currentIndex < sources.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <img
      src={sources[currentIndex]}
      alt={alt}
      onError={handleError}
      referrerPolicy="no-referrer"
      className={className}
    />
  );
}

export function Facilities() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedFacility, setSelectedFacility] = useState<typeof facilitiesData[0] | null>(null);
  const [customImages, setCustomImages] = useState<Record<string, string>>({});

  React.useEffect(() => {
    const handleStorageChange = () => {
      const images: Record<string, string> = {};
      facilitiesData.forEach(f => {
        const customImg = localStorage.getItem(`kvnCustomFacilityImage_${f.id}`);
        if (customImg) {
          images[f.id] = customImg;
        }
      });
      setCustomImages(images);
    };

    handleStorageChange(); // Initial load
    window.addEventListener('storage', handleStorageChange);
    // Add custom event listener for same-window updates
    window.addEventListener('kvnFacilityImageUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('kvnFacilityImageUpdated', handleStorageChange);
    };
  }, []);

  // Filter facilities based on category selection
  const filteredFacilities = activeCategory === 'all'
    ? facilitiesData
    : facilitiesData.filter(facility => facility.category === activeCategory);

  return (
    <section 
      id="facilities" 
      className="relative bg-white dark:bg-slate-950 text-gray-800 dark:text-slate-100 py-24 px-4 md:px-8 font-sans overflow-hidden border-t border-b border-gray-100 dark:border-slate-900 shadow-sm transition-colors duration-300"
    >
      {/* Visual background details in the style of high-end educational brochures */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#d4af37]/5 blur-[200px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-blue-50 dark:bg-blue-950/10 blur-[180px] rounded-full pointer-events-none" />
      
      {/* Subtle modern grid lines overlay (dark blue with extremely low opacity) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(30,58,138,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,58,138,0.015)_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block / Crest signature */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gray-50 dark:bg-slate-900 border border-[#d4af37]/35 dark:border-slate-800 rounded-full mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500 animate-pulse" />
            <span className="text-amber-700 dark:text-amber-400 text-[10px] font-bold tracking-widest uppercase font-mono">
              PREMIER CAMPUS INFRASTRUCTURE
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#112255] via-[#1E3A8A] to-[#112255] dark:from-white dark:via-slate-200 dark:to-white mb-4 tracking-tight uppercase">
            OUR FACILITIES
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 dark:text-slate-300 text-sm md:text-base leading-relaxed tracking-wide font-sans">
            Empowering students through knowledge, discipline, innovation, and excellence. Explore our modern school ecosystems in Dharmavaram.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-6 rounded-full" />
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2 rounded-full text-xs font-bold font-mono uppercase tracking-wider transition-all border ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-[#d4af37] to-amber-500 text-white border-[#d4af37] shadow-lg shadow-amber-500/10 scale-105'
                  : 'bg-gray-55/80 dark:bg-slate-800 text-gray-600 dark:text-slate-300 border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredFacilities.map((facility, index) => {
            const FacilityIcon = facility.icon;
            return (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                key={facility.id}
                onClick={() => setSelectedFacility(facility)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl border border-gray-100 dark:border-slate-800 bg-[#1E3A8A]/[0.015] hover:bg-white dark:hover:bg-slate-900 transition-all duration-300 flex flex-col justify-between h-[360px]"
              >
                {/* 16:9 Image segment */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  {facility.id === 'transport' ? (
                    <IndianSchoolBus />
                  ) : facility.id === 'classroom' ? (
                    <IndianSmartClassroom />
                  ) : (
                    <SafeImage
                      src={customImages[facility.id] || facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter saturate-[1.05] contrast-[1.02]"
                    />
                  )}
                  {/* Luxury glass layer tag on image */}
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full flex items-center gap-1.5 z-10 shadow-md">
                    <FacilityIcon className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span className="text-[10px] font-bold tracking-wider font-mono uppercase text-gray-150">
                      {facility.title}
                    </span>
                  </div>

                  {/* Dark gradient overlay so tags at the bottom are readable and clean */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-75 pointer-events-none" />
                </div>

                {/* Content segment */}
                <div className="p-6 flex-grow flex flex-col justify-between relative bg-white dark:bg-slate-900 transition-colors duration-300">
                  <div>
                    <span className="text-[10px] font-bold font-mono tracking-widest text-amber-600 dark:text-amber-500 uppercase block mb-1">
                      {facility.subtitle}
                    </span>
                    <h3 className="text-xl font-display font-semibold text-[#112255] dark:text-slate-100 group-hover:text-[#1E3A8A] dark:group-hover:text-amber-400 transition-colors mb-2">
                       {facility.title}
                    </h3>
                    <p className="text-gray-500 dark:text-slate-400 text-xs line-clamp-3 leading-relaxed font-sans mb-4">
                      {facility.description}
                    </p>
                  </div>
 
                   {/* Footer metadata details */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-slate-800 text-gray-500">
                    <div className="flex flex-wrap gap-1.5">
                      {facility.tags.slice(0, 2).map((tag, tagIdx) => (
                        <span key={tagIdx} className="text-[9px] font-semibold font-mono uppercase bg-[#1E3A8A]/5 dark:bg-slate-950 border border-[#1E3A8A]/10 dark:border-slate-800 px-2.5 py-0.5 rounded text-[#1E3A8A] dark:text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-amber-600 dark:text-amber-500 group-hover:text-amber-700 dark:group-hover:text-amber-400 group-hover:underline font-mono">
                      <span>Explore</span>
                      <Eye className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Detail Showcase Lightbox Modal */}
      <AnimatePresence>
        {selectedFacility && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#040A1A]/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl overflow-hidden w-full max-w-4xl max-h-[90vh] overflow-y-auto relative shadow-2xl text-gray-800 dark:text-slate-100"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedFacility(null)}
                className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-[#1E3A8A] text-white p-2 rounded-full transition-all border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* 16:9 Image Box */}
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                {selectedFacility.id === 'transport' ? (
                  <IndianSchoolBus isHovered={true} />
                ) : selectedFacility.id === 'classroom' ? (
                  <IndianSmartClassroom isHovered={true} />
                ) : (
                  <SafeImage
                    src={customImages[selectedFacility.id] || selectedFacility.image}
                    alt={selectedFacility.title}
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-2 bg-[#d4af37]/25 border border-[#d4af37]/50 rounded-xl">
                      {React.createElement(selectedFacility.icon, { className: 'w-5 h-5 text-[#d4af37]' })}
                    </div>
                    <span className="text-xs font-bold font-mono bg-black/40 backdrop-blur-sm border border-white/15 px-3 py-1 rounded-full text-gray-200">
                      CAMPUS INFRASTRUCTURE
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight uppercase">
                    {selectedFacility.title}
                  </h3>
                </div>
              </div>

              {/* Desc and specs block */}
              <div className="p-8 space-y-6">
                <div>
                  <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                    {selectedFacility.subtitle}
                  </h4>
                  <p className="text-gray-600 dark:text-slate-300 text-sm md:text-base leading-relaxed font-sans">
                    {selectedFacility.description}
                  </p>
                </div>

                {/* Technical Uniform & Discipline visual guide detail notes */}
                <div className="bg-[#1E3A8A]/[0.03] dark:bg-slate-950 border border-[#1E3A8A]/10 dark:border-slate-800 rounded-xl p-5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#1E3A8A]/5 blur-xl rounded-full" />
                  <h5 className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#1E3A8A] dark:text-slate-200 mb-2 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                    Student Protocol & uniform standard
                  </h5>
                  <p className="text-gray-600 dark:text-slate-400 text-xs leading-relaxed font-sans">
                    Students using this facility strictly adhere to the professional Kakatiya Vidyaniketan dress code (cream/beige uniforms, brown bottoms, striped institution ties, and identity badges) emphasizing neatness, personal discipline, and academic posture.
                  </p>
                </div>

                {/* Highlights tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {selectedFacility.tags.map((tag, idx) => (
                    <span key={idx} className="text-xs font-semibold font-mono tracking-wider uppercase bg-[#1E3A8A]/5 dark:bg-slate-950 border border-[#1E3A8A]/10 dark:border-slate-800 px-3 py-1.5 rounded-full text-[#1E3A8A] dark:text-slate-300">
                      ✦ {tag}
                    </span>
                  ))}
                </div>

                {/* Call to close */}
                <div className="pt-4 border-t border-gray-100 dark:border-slate-800 flex justify-end">
                  <button
                    onClick={() => setSelectedFacility(null)}
                    className="px-6 py-2.5 bg-[#1E3A8A]/10 dark:bg-slate-800 hover:bg-[#1E3A8A] text-[#1E3A8A] dark:text-slate-300 hover:text-white font-bold font-mono text-xs uppercase tracking-wider rounded-lg transition-all border border-[#1E3A8A]/20 dark:border-slate-700"
                  >
                    Close Showcase
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
