import React, { useState } from 'react';
import { Mail, Phone, MapPin, Menu, X, BookOpen, ShieldCheck, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  isLoggedIn: boolean;
  onFeeClick: () => void;
  onAdminClick: () => void;
  onHomeClick: () => void;
  onLinkClick?: (link: string) => void;
  activeLink?: string;
  onParentPortalClick?: () => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
}

export function Header({ 
  isLoggedIn, 
  onFeeClick, 
  onAdminClick, 
  onHomeClick, 
  onLinkClick, 
  activeLink = 'Home',
  onParentPortalClick,
  isDarkMode = false,
  onToggleDarkMode
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    'Home', 'Admissions', 'Facilities', 'Academics', 'Gallery', 'Events', 'Results', 'Contact Us'
  ];

  const handleNavClick = (link: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (onLinkClick) {
      onLinkClick(link);
    } else {
      onHomeClick();
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="w-full bg-white dark:bg-slate-900 border-b border-transparent dark:border-slate-800 shadow-md relative z-50 print:hidden transition-colors duration-300">
      {/* Top Bar */}
      <div className="bg-kvn-primary text-white py-2 px-4 md:px-8 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
          <div className="flex items-center space-x-4">
            <a href="mailto:info@kakatiyavidyaniketan.edu" className="flex items-center hover:text-kvn-secondary transition-colors">
              <Mail className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">info@kakatiyavidyaniketan.edu</span>
            </a>
            <a href="tel:+919876543210" className="flex items-center hover:text-kvn-secondary transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              <span>+91 98765 43210</span>
            </a>
          </div>
          <div className="hidden md:flex space-x-4 font-medium text-xs items-center">
            {isLoggedIn ? (
              <button onClick={onAdminClick} className="flex items-center text-kvn-secondary font-bold hover:text-white transition-colors">
                <ShieldCheck className="w-4 h-4 mr-1" /> Return to Dashboard
              </button>
            ) : (
              <button onClick={onAdminClick} className="hover:text-kvn-secondary transition-colors">
                Admin Login
              </button>
            )}
            <span>|</span>
            <button 
              onClick={(e) => { e.preventDefault(); if (onParentPortalClick) onParentPortalClick(); }} 
              className="hover:text-kvn-secondary bg-transparent border-none p-0 cursor-pointer transition-colors"
            >
              Parent Portal
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3 cursor-pointer shrink-0" onClick={onHomeClick}>
          <img 
            src="https://www.kakatiyavidyaniketan.com/assets/ktvnlogo-DAL-OIom.png" 
            alt="Kakatiya Vidya Niketan Logo" 
            className="w-12 h-12 md:w-16 md:h-16 object-contain shrink-0 hover:scale-105 transition-transform duration-300" 
            referrerPolicy="no-referrer"
          />
          <div>
            <h1 className="font-display font-bold text-xl md:text-3xl text-kvn-primary dark:text-white leading-tight">
              Kakatiya Vidya Niketan
            </h1>
            <p className="text-kvn-secondary font-semibold text-xs md:text-sm tracking-wide uppercase mt-1">
              Knowledge is the Supreme Power
            </p>
          </div>
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all border border-slate-200 dark:border-slate-700 flex items-center justify-center outline-none cursor-pointer"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all border border-slate-200 dark:border-slate-700 flex items-center justify-center outline-none cursor-pointer"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>
          {!isLoggedIn && (
            <button onClick={onAdminClick} className="text-xs font-bold bg-kvn-primary/10 text-kvn-primary px-3 py-1.5 rounded-full">
              Login
            </button>
          )}
          <button 
            className="text-kvn-primary p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className={`bg-gray-50 border-t border-gray-100 dark:bg-slate-950 dark:border-slate-800 ${isMenuOpen ? 'block' : 'hidden'} md:block transition-all`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <ul className="flex flex-col md:flex-row md:space-x-1 lg:space-x-4 py-2 md:py-0 overflow-x-auto whitespace-nowrap hide-scrollbar">
            {navLinks.map((link) => {
              const isActive = activeLink === link;
              return (
                <li key={link}>
                  <button 
                    onClick={(e) => handleNavClick(link, e)}
                    className={`block py-3 md:py-4 px-3 text-sm font-semibold transition-all border-kvn-secondary ${
                      isActive 
                        ? 'text-kvn-primary dark:text-kvn-secondary border-b-2 font-bold -mb-[2px]' 
                        : 'text-gray-700 dark:text-slate-300 hover:text-kvn-primary dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 md:hover:bg-transparent md:hover:border-b-2 hover:-mb-[2px]'
                    }`}
                  >
                    {link}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
