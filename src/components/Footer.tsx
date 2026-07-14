import React from 'react';
import { MapPin, Phone, Mail, Facebook, Youtube, Instagram, GraduationCap, Shield, Clock } from 'lucide-react';

interface FooterProps {
  onAdmissionsClick?: () => void;
}

export function Footer({ onAdmissionsClick }: FooterProps) {
  return (
    <footer 
      id="footer-section" 
      className="relative bg-[#0c1f54]/75 backdrop-blur-2xl text-white pt-16 pb-8 border-t border-white/15 font-sans overflow-hidden shadow-[0_-25px_60px_-12px_rgba(30,58,138,0.35)] print:hidden"
    >
      {/* Glossy top reflection highlight/shine indicator */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#1E3A8A]/60 to-transparent pointer-events-none" />
      <div className="absolute top-[1.5px] left-0 right-0 h-[0.5px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

      {/* Premium ambient light reflections behind glass */}
      <div className="absolute -top-12 left-1/3 w-[500px] h-[250px] bg-gradient-to-r from-[#1E3A8A]/20 to-indigo-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-[400px] h-[400px] bg-gradient-to-r from-[#1E3A8A]/10 to-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Socials */}
          <div className="flex flex-col space-y-6">
            <div className="flex items-center space-x-3.5">
              <div className="relative w-12 h-12 rounded-2xl border border-white/10 bg-gradient-to-tr from-[#1E3A8A]/40 to-white/10 backdrop-blur-md flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-white" />
                <div className="absolute inset-0 rounded-2xl border border-white/5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-2xl tracking-wider text-white">
                  KTVN
                </h3>
                <p className="text-[10px] uppercase tracking-widest text-[#1E3A8A] font-black bg-white/90 px-2 py-0.5 rounded-full inline-block mt-0.5 shadow-sm">
                  Institution of Excellence
                </p>
              </div>
            </div>
            
            <p className="text-gray-300 text-sm leading-relaxed font-light">
              Empowering generations with value-based education, technical prowess, and cultural integrity since inception.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center space-x-3.5 pt-2">
              <a 
                href="https://www.facebook.com/kakatiyavidyaniketan.dharmavaram" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-[#1E3A8A]/20 border border-white/10 flex items-center justify-center text-gray-200 hover:text-white hover:border-[#1E3A8A] hover:bg-[#1E3A8A]/50 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_20px_rgba(30,58,138,0.4)]" 
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://www.instagram.com/kakatiyavidyaniketan_dmm" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-[#1E3A8A]/20 border border-white/10 flex items-center justify-center text-gray-200 hover:text-white hover:border-[#1E3A8A] hover:bg-[#1E3A8A]/50 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_20px_rgba(30,58,138,0.4)]" 
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://www.youtube.com/@kakatiyavidyanikethanemsch2239" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-[#1E3A8A]/20 border border-white/10 flex items-center justify-center text-gray-200 hover:text-white hover:border-[#1E3A8A] hover:bg-[#1E3A8A]/50 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_20px_rgba(30,58,138,0.4)]" 
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Minimal Navigation */}
          <div className="flex flex-col space-y-6">
            <div>
              <h4 className="font-display font-extrabold text-xs tracking-widest text-[#93c5fd] uppercase">
                Digital Campus
              </h4>
              <div className="w-8 h-[2px] bg-[#1E3A8A] mt-2.5" />
            </div>
            <ul className="space-y-4 text-gray-300 text-sm font-medium">
              <li>
                <a href="#hero" className="hover:text-white transition-colors duration-200 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-[#1E3A8A] rounded-full mr-3 group-hover:scale-125 transition-all shadow-sm" />
                  HOME
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors duration-200 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-[#1E3A8A] rounded-full mr-3 group-hover:scale-125 transition-all shadow-sm" />
                  ABOUT
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors duration-200 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-[#1E3A8A] rounded-full mr-3 group-hover:scale-125 transition-all shadow-sm" />
                  GALLERY
                </a>
              </li>
              <li>
                <a href="#batches" className="hover:text-white transition-colors duration-200 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-[#1E3A8A] rounded-full mr-3 group-hover:scale-125 transition-all shadow-sm" />
                  BATCHES
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="flex flex-col space-y-6">
            <div>
              <h4 className="font-display font-extrabold text-xs tracking-widest text-[#93c5fd] uppercase">
                Direct Channel
              </h4>
              <div className="w-8 h-[2px] bg-[#1E3A8A] mt-2.5" />
            </div>
            <div className="space-y-5 text-sm">
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#93c5fd] shadow-sm">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-0.5">Front Desk</p>
                  <a href="tel:+919030088545" className="text-white hover:text-[#93c5fd] transition-colors font-extrabold text-base tracking-wide">
                    +91 90300 88545
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#93c5fd] shadow-sm">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-0.5">Inquiries</p>
                  <a href="mailto:kakatiyadmm@gmail.com" className="text-white hover:text-[#93c5fd] transition-colors font-semibold break-all">
                    kakatiyadmm@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Location & Frosted glass operations card */}
          <div className="flex flex-col space-y-5">
            <div className="flex items-start space-x-2 text-gray-300">
              <MapPin className="w-5 h-5 text-[#93c5fd] shrink-0 mt-0.5" />
              <p className="text-sm leading-relaxed font-normal">
                NS.Gate Road, Dharmavaram, Anantapur (Dt), AP – 515671
              </p>
            </div>

            {/* Premium Frosted Glassmorphism Operations Card */}
            <div className="bg-white/[0.02] backdrop-blur-lg border border-white/10 rounded-2xl p-5 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] relative overflow-hidden group">
              {/* Highlight shine overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#1E3A8A]/10 rounded-bl-full pointer-events-none transition-all duration-500 group-hover:bg-[#1E3A8A]/20" />
              
              <div className="flex items-center space-x-2.5 mb-2">
                <Clock className="w-4 h-4 text-[#93c5fd]" />
                <span className="text-[10px] font-black text-gray-300 tracking-widest uppercase">School Operations</span>
              </div>
              
              <p className="text-xl font-black text-white tracking-wide mb-1">
                09:00 AM – 04:30 PM
              </p>
              
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-4">
                Mon – Sat Service Hours
              </p>

              <button 
                onClick={onAdmissionsClick}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-blue-600 text-white hover:shadow-[0_0_20px_rgba(30,58,138,0.5)] font-bold text-[11px] tracking-widest text-center transition-all duration-300 uppercase active:scale-[0.98] border border-white/15 cursor-pointer"
              >
                Admissions Live
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright & badges */}
        <div className="border-t border-white/10 pt-8 mt-4 flex flex-col lg:flex-row justify-between items-center gap-6 text-xs text-gray-400">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-center md:text-left">
            <p className="font-extrabold tracking-wider text-white uppercase text-[11px]">
              © 2026 KAKATIYA VIDYANIKETAN
            </p>
            <div className="hidden md:block w-[1px] h-3 bg-white/20" />
            <p className="tracking-widest text-[10px] uppercase text-gray-500 font-bold">
              SRAMI REDDY EDUCATIONAL SOCIETY
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center px-4 py-2 rounded-xl text-[10px] font-extrabold tracking-widest bg-[#1E3A8A]/30 text-blue-300 border border-white/10 uppercase shadow-sm">
              GOVT. OF A.P RECOGNISED
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

