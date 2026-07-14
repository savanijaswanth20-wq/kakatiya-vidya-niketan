import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuickAccess } from './components/QuickAccess';
import { Gallery } from './components/Gallery';
import { Facilities } from './components/Facilities';
import { ContactUs } from './components/ContactUs';
import { Footer } from './components/Footer';
import { LoginModal } from './components/LoginModal';
import { AdminDashboard } from './components/AdminDashboard';
import { CheckResultsModal } from './components/CheckResultsModal';
import { OnlineAdmissionModal } from './components/OnlineAdmissionModal';
import { EventsNotificationsModal } from './components/EventsNotificationsModal';
import { OnlineFeeModal } from './components/OnlineFeeModal';
import { AcademicsOverview } from './components/AcademicsOverview';
import { ClassPage } from './components/ClassPage';
import { ParentPortal } from './components/ParentPortal';
import { MOCK_ACADEMICS_DATA, ClassAcademicData } from './data/mockAcademics';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showResultsModal, setShowResultsModal] = useState(false);
  const [showAdmissionModal, setShowAdmissionModal] = useState(false);
  const [showEventsModal, setShowEventsModal] = useState(false);
  const [showFeeModal, setShowFeeModal] = useState(false);
  const [view, setView] = useState<'home' | 'admin' | 'academics' | 'class-page' | 'parent-portal'>('home');
  const [activeAdminTab, setActiveAdminTab] = useState('dashboard');
  const [activeLink, setActiveLink] = useState('Home');
  const [selectedClassId, setSelectedClassId] = useState<string>('Nursery');

  const [academicsData, setAcademicsData] = useState<ClassAcademicData[]>(() => {
    const saved = localStorage.getItem('kvnAcademicsData');
    return saved ? JSON.parse(saved) : MOCK_ACADEMICS_DATA;
  });

  useEffect(() => {
    localStorage.setItem('kvnAcademicsData', JSON.stringify(academicsData));
  }, [academicsData]);

  const handleAdminClick = () => {
    if (isLoggedIn) {
      setView('admin');
    } else {
      setShowLoginModal(true);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setShowLoginModal(false);
    setView('admin');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setView('home');
    setActiveAdminTab('dashboard');
  };

  const handleActionClick = (id: string) => {
    if (id === 'check_results') {
      setShowResultsModal(true);
      return;
    }
    
    if (id === 'parent') {
      setView('parent-portal');
      setActiveLink('Parent Portal');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    if (id === 'student') return; // Ignore non-admin links for now
    
    // Auto-map the quick access action to an admin tab
    setActiveAdminTab(id);
    
    if (isLoggedIn) {
      setView('admin');
    } else {
      setShowLoginModal(true);
    }
  };

  const handleLinkClick = (link: string) => {
    setActiveLink(link);
    if (link === 'Results') {
      setShowResultsModal(true);
      return;
    }
    if (link === 'Admissions' || link === 'Admission') {
      setShowAdmissionModal(true);
      return;
    }
    if (link === 'Events') {
      setShowEventsModal(true);
      return;
    }
    if (link === 'Academics') {
      setView('academics');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setView('home');

    setTimeout(() => {
      if (link === 'Contact Us') {
        const element = document.getElementById('contact-us-section');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (link === 'Facilities') {
        const element = document.getElementById('facilities');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (link === 'Gallery') {
        const element = document.getElementById('gallery');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col relative overflow-hidden transition-colors duration-300">
      <Header 
        isLoggedIn={isLoggedIn} 
        onFeeClick={() => setShowFeeModal(true)}
        onAdminClick={handleAdminClick} 
        onHomeClick={() => { setView('home'); setActiveLink('Home'); }} 
        onLinkClick={handleLinkClick}
        activeLink={activeLink}
        onParentPortalClick={() => { setView('parent-portal'); setActiveLink('Parent Portal'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />
      
      <main className="flex-grow">
        {view === 'home' && (
          <div>
            <Hero />
            <QuickAccess onActionClick={handleActionClick} />
            <Facilities />
            <Gallery />
            <ContactUs />
          </div>
        )}
        {view === 'parent-portal' && (
          <ParentPortal 
            academicsData={academicsData}
            onBackToHome={() => { setView('home'); setActiveLink('Home'); }}
          />
        )}
        {view === 'admin' && (
          <AdminDashboard 
            onLogout={handleLogout} 
            activeTab={activeAdminTab} 
            setActiveTab={setActiveAdminTab} 
            academicsData={academicsData}
            setAcademicsData={setAcademicsData}
          />
        )}
        {view === 'academics' && (
          <AcademicsOverview 
            academicsData={academicsData} 
            onClassSelect={(classId) => {
              setSelectedClassId(classId);
              setView('class-page');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
        {view === 'class-page' && academicsData.find(c => c.id === selectedClassId) && (
          <ClassPage 
            classData={academicsData.find(c => c.id === selectedClassId)!} 
            onBack={() => {
              setView('academics');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            classesList={academicsData}
            onClassChange={(classId) => {
              setSelectedClassId(classId);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>
      
      {view !== 'admin' && <Footer onAdmissionsClick={() => setShowAdmissionModal(true)} />}

      <AnimatePresence>
        {showLoginModal && (
          <LoginModal 
            onLogin={handleLogin} 
            onClose={() => setShowLoginModal(false)} 
          />
        )}
        {showResultsModal && (
          <CheckResultsModal onClose={() => setShowResultsModal(false)} />
        )}
        {showAdmissionModal && (
          <OnlineAdmissionModal isOpen={showAdmissionModal} onClose={() => setShowAdmissionModal(false)} />
        )}
        {showEventsModal && (
          <EventsNotificationsModal isOpen={showEventsModal} onClose={() => setShowEventsModal(false)} />
        )}
        {showFeeModal && (
          <OnlineFeeModal isOpen={showFeeModal} onClose={() => setShowFeeModal(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

