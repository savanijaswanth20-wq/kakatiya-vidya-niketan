import React, { useState, useRef, useEffect } from 'react';
import { 
  IdCard, 
  Printer, 
  Upload, 
  X, 
  Search, 
  Check, 
  RotateCw, 
  School, 
  Hash, 
  Calendar, 
  Droplet, 
  Phone, 
  MapPin, 
  Users, 
  Plus, 
  Trash2, 
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { Student } from '../types';

interface StudentIdGeneratorProps {
  students: Student[];
}

type CardTheme = 'navy' | 'emerald' | 'burgundy' | 'slate' | 'gold';
type CardOrientation = 'portrait' | 'landscape';
type CardType = 'Student ID' | 'Transport Card' | 'Library Pass' | 'Visitor Pass';

export function StudentIdGenerator({ students }: StudentIdGeneratorProps) {
  // Selection state
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  // Form customization states (pre-populated when student changes)
  const [cardName, setCardName] = useState('John Doe');
  const [admissionNo, setAdmissionNo] = useState('KVN2026-000');
  const [currentClass, setCurrentClass] = useState('Nursery');
  const [dob, setDob] = useState('2018-01-01');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [guardianContact, setGuardianContact] = useState('9876543210');
  const [address, setAddress] = useState('Dharmavaram, Andhra Pradesh - 515651');
  const [photoUrl, setPhotoUrl] = useState<string>('');
  const [role, setRole] = useState<CardType>('Student ID');
  const [validUntil, setValidUntil] = useState('June 2027');
  const [emergencyPhone, setEmergencyPhone] = useState('08559-224411');
  
  // Custom design states
  const [theme, setTheme] = useState<CardTheme>('navy');
  const [orientation, setOrientation] = useState<CardOrientation>('portrait');
  const [isFlipped, setIsFlipped] = useState(false); // Back or Front
  const [isBatchPrinting, setIsBatchPrinting] = useState(false);
  const [printBatch, setPrintBatch] = useState<Student[]>([]);

  // File Upload Ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync state with selected student
  useEffect(() => {
    if (selectedStudent) {
      setCardName(selectedStudent.name);
      setAdmissionNo(selectedStudent.admissionNo);
      setCurrentClass(selectedStudent.currentClass);
      setDob(selectedStudent.dob);
      setBloodGroup(selectedStudent.bloodGroup || 'O+');
      setGuardianContact(selectedStudent.mobile);
      setAddress(selectedStudent.address || 'Opposite Kethireddy Colony, Dharmavaram');
      setPhotoUrl(selectedStudent.photoUrl || '');
    } else if (students.length > 0) {
      // Set to first student as initial default if available
      const first = students[0];
      setSelectedStudent(first);
      setCardName(first.name);
      setAdmissionNo(first.admissionNo);
      setCurrentClass(first.currentClass);
      setDob(first.dob);
      setBloodGroup(first.bloodGroup || 'O+');
      setGuardianContact(first.mobile);
      setAddress(first.address || 'Opposite Kethireddy Colony, Dharmavaram');
      setPhotoUrl(first.photoUrl || '');
    }
  }, [selectedStudent, students]);

  // Handle Photo Upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const objectUrl = URL.createObjectURL(file);
      setPhotoUrl(objectUrl);
    }
  };

  // Filter students based on search
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.admissionNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Add to batch list
  const addToBatch = (student: Student) => {
    if (!printBatch.some(s => s.id === student.id)) {
      setPrintBatch([...printBatch, student]);
    }
  };

  const addAllToBatch = () => {
    const unadded = students.filter(s => !printBatch.some(pb => pb.id === s.id));
    setPrintBatch([...printBatch, ...unadded]);
  };

  const removeFromBatch = (id: string) => {
    setPrintBatch(printBatch.filter(s => s.id !== id));
  };

  const clearBatch = () => {
    setPrintBatch([]);
  };

  // Trigger Native Print Dialog
  const handlePrintSingle = () => {
    const printContent = document.getElementById('printable-card-front-back');
    if (!printContent) return;

    // Create printable iframe to isolate styling
    const frame = document.createElement('iframe');
    frame.style.position = 'fixed';
    frame.style.right = '0';
    frame.style.bottom = '0';
    frame.style.width = '0';
    frame.style.height = '0';
    frame.style.border = '0';
    document.body.appendChild(frame);

    const frameDoc = frame.contentWindow?.document || frame.contentDocument;
    if (!frameDoc) return;

    // Get color stylesheets or construct standalone HTML containing print design
    const styles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
      .map(node => node.outerHTML)
      .join('\n');

    const themeColors = getThemeCSS(theme);
    const cardDimensions = orientation === 'portrait' 
      ? 'width: 250px; height: 380px;' 
      : 'width: 380px; height: 250px;';

    frameDoc.write(`
      <html>
        <head>
          <title>${cardName} - ID Card</title>
          ${styles}
          <style>
            @media print {
              body {
                background: white !important;
                margin: 0;
                padding: 20px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 30px;
              }
              .no-print { display: none !important; }
            }
            .id-card-print {
              border: 1px solid #e2e8f0;
              border-radius: 12px;
              box-shadow: none !important;
              page-break-inside: avoid;
              break-inside: avoid;
              ${cardDimensions}
            }
          </style>
        </head>
        <body onload="window.print(); setTimeout(() => { window.parent.document.body.removeChild(window.frameElement); }, 100)">
          <div style="display: flex; gap: 40px; justify-content: center; align-items: center; flex-wrap: wrap;">
            <!-- Front Card -->
            <div className="id-card-print">
              ${renderFrontRawHTML()}
            </div>
            <!-- Back Card -->
            <div className="id-card-print">
              ${renderBackRawHTML()}
            </div>
          </div>
        </body>
      </html>
    `);
    frameDoc.close();
  };

  // Trigger Native Batch Print Flow
  const handlePrintBatch = () => {
    if (printBatch.length === 0) return;

    const frame = document.createElement('iframe');
    frame.style.position = 'fixed';
    frame.style.right = '0';
    frame.style.bottom = '0';
    frame.style.width = '0';
    frame.style.height = '0';
    frame.style.border = '0';
    document.body.appendChild(frame);

    const frameDoc = frame.contentWindow?.document || frame.contentDocument;
    if (!frameDoc) return;

    const styles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
      .map(node => node.outerHTML)
      .join('\n');

    const cardDimensions = orientation === 'portrait' 
      ? 'width: 240px; height: 370px;' 
      : 'width: 370px; height: 240px;';

    // Build the sheet containing front & back in grid layout
    let cardsHTML = '';
    printBatch.forEach(student => {
      cardsHTML += `
        <div style="display: flex; flex-direction: column; gap: 10px; padding: 12px; border: 1px dashed #cbd5e1; border-radius: 14px; page-break-inside: avoid; break-inside: avoid; align-items: center; background: #fafafa;">
          <div style="display: flex; flex-direction: row; gap: 15px; align-items: center; justify-content: center; flex-wrap: wrap;">
            <!-- Front -->
            <div style="border: 1px solid #94a3b8; border-radius: 12px; overflow: hidden; box-shadow: none; ${cardDimensions}">
              ${renderFrontRawHTML(student)}
            </div>
            <!-- Back -->
            <div style="border: 1px solid #94a3b8; border-radius: 12px; overflow: hidden; box-shadow: none; ${cardDimensions}">
              ${renderBackRawHTML(student)}
            </div>
          </div>
          <div style="font-size: 10px; font-weight: bold; color: #64748b; font-family: sans-serif; text-transform: uppercase; tracking: 0.05em">
            CUT LINE ✦ ${student.name} (${student.admissionNo})
          </div>
        </div>
      `;
    });

    frameDoc.write(`
      <html>
        <head>
          <title>Batch ID Card Print (${printBatch.length} Students)</title>
          ${styles}
          <style>
            @media print {
              body {
                background: white !important;
                margin: 0;
                padding: 10px;
              }
              .page-grid {
                display: grid !important;
                grid-template-columns: 1fr;
                gap: 25px;
                justify-items: center;
              }
              @page {
                size: A4 portrait;
                margin: 1.5cm;
              }
            }
            body {
              font-family: 'Inter', sans-serif;
            }
          </style>
        </head>
        <body onload="window.print(); setTimeout(() => { window.parent.document.body.removeChild(window.frameElement); }, 100)">
          <div style="text-align: center; margin-bottom: 20px;" class="no-print">
            <h1 style="font-size: 18px; margin: 0; color: #1e293b;">A4 Sheet Print Preview</h1>
            <p style="font-size: 12px; margin: 5px 0 15px 0; color: #64748b;">Ready for ${printBatch.length} student ID cards. Print double-sided or fold on layout cut marks.</p>
          </div>
          <div class="page-grid" style="display: grid; grid-template-columns: 1fr; gap: 30px; justify-content: center; max-width: 900px; margin: 0 auto;">
            ${cardsHTML}
          </div>
        </body>
      </html>
    `);
    frameDoc.close();
  };

  // Fetch color accents based on theme selection
  const getThemeCSS = (curTheme: CardTheme) => {
    switch (curTheme) {
      case 'emerald':
        return {
          bannerBg: 'bg-emerald-950',
          bannerText: 'text-white',
          accentBorder: 'border-emerald-600',
          badgeBg: 'bg-emerald-100 text-emerald-800',
          gradientBg: 'from-emerald-900 via-emerald-800 to-emerald-950',
          primaryText: 'text-emerald-900',
          accentText: 'text-emerald-600',
          sidebarPill: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400',
          accentFill: '#059669',
        };
      case 'burgundy':
        return {
          bannerBg: 'bg-rose-950',
          bannerText: 'text-white',
          accentBorder: 'border-rose-700',
          badgeBg: 'bg-rose-100 text-rose-800',
          gradientBg: 'from-rose-900 via-rose-800 to-rose-950',
          primaryText: 'text-rose-900',
          accentText: 'text-rose-600',
          sidebarPill: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400',
          accentFill: '#be123c',
        };
      case 'slate':
        return {
          bannerBg: 'bg-slate-900',
          bannerText: 'text-slate-100',
          accentBorder: 'border-slate-700',
          badgeBg: 'bg-slate-100 text-slate-800',
          gradientBg: 'from-slate-800 via-slate-700 to-slate-900',
          primaryText: 'text-slate-900',
          accentText: 'text-slate-500',
          sidebarPill: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
          accentFill: '#334155',
        };
      case 'gold':
        return {
          bannerBg: 'bg-amber-950',
          bannerText: 'text-amber-100',
          accentBorder: 'border-[#d4af37]',
          badgeBg: 'bg-amber-100 text-amber-800',
          gradientBg: 'from-amber-900 via-amber-800 to-amber-950',
          primaryText: 'text-amber-900',
          accentText: 'text-amber-600',
          sidebarPill: 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400',
          accentFill: '#b45309',
        };
      case 'navy':
      default:
        return {
          bannerBg: 'bg-[#1E3A8A]',
          bannerText: 'text-white',
          accentBorder: 'border-[#F59E0B]',
          badgeBg: 'bg-blue-50 text-[#1E3A8A]',
          gradientBg: 'from-[#1E3A8A] via-[#152e72] to-[#0f2152]',
          primaryText: 'text-[#1E3A8A]',
          accentText: 'text-[#F59E0B]',
          sidebarPill: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400',
          accentFill: '#1E3A8A',
        };
    }
  };

  const style = getThemeCSS(theme);

  // Raw HTML helpers for standardizing isolated printable layout
  function renderFrontRawHTML(specStudent?: Student) {
    const sName = specStudent ? specStudent.name : cardName;
    const sAdm = specStudent ? specStudent.admissionNo : admissionNo;
    const sCls = specStudent ? specStudent.currentClass : currentClass;
    const sDob = specStudent ? specStudent.dob : dob;
    const sBlood = specStudent ? (specStudent.bloodGroup || 'O+') : bloodGroup;
    const sMob = specStudent ? specStudent.mobile : guardianContact;
    const sPhoto = specStudent ? specStudent.photoUrl : photoUrl;

    const bannerClr = theme === 'navy' ? '#1E3A8A' : theme === 'emerald' ? '#064e3b' : theme === 'burgundy' ? '#4c0519' : theme === 'slate' ? '#0f172a' : '#451a03';
    const borderClr = theme === 'navy' ? '#F59E0B' : theme === 'emerald' ? '#059669' : theme === 'burgundy' ? '#be123c' : theme === 'slate' ? '#475569' : '#d4af37';
    const textClr = theme === 'slate' ? '#64748b' : theme === 'gold' ? '#b45309' : bannerClr;
    
    // Portrait and Landscape structural variance
    if (orientation === 'portrait') {
      return `
        <div style="width: 240px; height: 370px; background: white; font-family: system-ui, -apple-system, sans-serif; position: relative; display: flex; flex-direction: column; overflow: hidden; box-sizing: border-box; border-radius: 12px;">
          <!-- Top Accent Headers -->
          <div style="background: ${bannerClr}; padding: 12px 6px; text-align: center; position: relative; box-sizing: border-box;">
            <div style="font-size: 11px; font-weight: 800; color: white; letter-spacing: 0.08em; text-transform: uppercase;">KAKATIYA VIDYA NIKETAN</div>
            <div style="font-size: 7px; color: rgba(255,255,255,0.78); margin-top: 2px;">DHARMAVARAM ✦ ANDHRA PRADESH</div>
          </div>
          
          <!-- Colored divider bar -->
          <div style="height: 3px; background: ${borderClr};"></div>
          
          <!-- Category Shield Badge -->
          <div style="text-align: center; margin-top: 10px;">
            <span style="background: rgb(241, 245, 249); color: ${textClr}; font-weight: 8s00; font-size: 7.5px; border: 1px solid #e2e8f0; border-radius: 20px; padding: 1.5px 8px; text-transform: uppercase; letter-spacing: 0.1em; font-family: monospace;">
              ${role}
            </span>
          </div>

          <!-- Photo Container -->
          <div style="display: flex; justify-content: center; margin-top: 10px; position: relative;">
            <div style="width: 82px; height: 96px; border: 2px solid ${borderClr}; border-radius: 6px; background: #f1f5f9; display: flex; justify-content: center; align-items: center; overflow: hidden; padding: 1.5px; box-sizing: border-box; background-color: #fafafa;">
              ${sPhoto ? `<img src="${sPhoto}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 4px;" />` : `
                <svg viewBox="0 0 24 24" style="width: 32px; height: 32px; fill: none; stroke: #cbd5e1; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              `}
            </div>
          </div>

          <!-- Name & Class Title -->
          <div style="text-align: center; margin-top: 8px; padding: 0 10px; box-sizing: border-box;">
            <div style="font-size: 13.5px; font-weight: 800; color: #1e293b; text-transform: uppercase; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${sName}</div>
            <div style="font-size: 9.5px; font-weight: 700; color: ${textClr}; margin-top: 1px; text-transform: uppercase;">${sCls} (2026-27)</div>
          </div>

          <!-- Technical Details List -->
          <div style="margin: 8px 14px 0 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 8px; font-size: 8px; display: flex; flex-direction: column; gap: 3.5px; flex-grow: 1; box-sizing: border-box; justify-content: center;">
            <div style="display: flex; justify-content: space-between;"><span style="font-weight: 700; color: #64748b;">ADMISSION:</span><span style="font-weight: 700; color: #334155;">${sAdm}</span></div>
            <div style="display: flex; justify-content: space-between;"><span style="font-weight: 700; color: #64748b;">D.O.B:</span><span style="font-weight: 600; color: #334155;">${sDob}</span></div>
            <div style="display: flex; justify-content: space-between;"><span style="font-weight: 700; color: #64748b;">BLOOD GROUP:</span><span style="font-weight: 700; color: ${borderClr};">${sBlood}</span></div>
            <div style="display: flex; justify-content: space-between;"><span style="font-weight: 700; color: #64748b;">CONTACT:</span><span style="font-weight: 650; color: #334155;">+91 ${sMob}</span></div>
          </div>

          <!-- Static Barcode Simulation and Valid Indicator -->
          <div style="display: flex; align-items: center; justify-content: space-between; padding: 4px 14px 6px 14px; box-sizing: border-box;">
            <div style="display: flex; flex-direction: column; gap: 0.5px; opacity: 0.85;">
              <div style="display: flex; height: 11px;">
                <!-- Simulated barcode strips -->
                <div style="width: 1px; height: 100%; background: black; margin-right: 0.5px;"></div>
                <div style="width: 2px; height: 100%; background: black; margin-right: 1px;"></div>
                <div style="width: 1px; height: 100%; background: black; margin-right: 0.5px;"></div>
                <div style="width: 3px; height: 100%; background: black; margin-right: 0.5px;"></div>
                <div style="width: 1px; height: 100%; background: black; margin-right: 1.5px;"></div>
                <div style="width: 2px; height: 100%; background: black; margin-right: 0.5px;"></div>
                <div style="width: 4px; height: 100%; background: black; margin-right: 0.5px;"></div>
                <div style="width: 1px; height: 100%; background: black; margin-right: 1px;"></div>
                <div style="width: 2px; height: 100%; background: black; margin-right: 0.5px;"></div>
                <div style="width: 1px; height: 100%; background: black; margin-right: 1px;"></div>
                <div style="width: 3px; height: 100%; background: black;"></div>
              </div>
              <div style="font-size: 4px; font-family: monospace; letter-spacing: 0.1em; color: #64748b; text-align: center;">${sAdm}</div>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 5px; color: #64748b; font-weight: 800; text-transform: uppercase;">VALID UNTIL</div>
              <div style="font-size: 7px; color: #1e293b; font-weight: bold;">${validUntil}</div>
            </div>
          </div>

          <!-- Bottom bar -->
          <div style="background: ${bannerClr}; padding: 3px; font-size: 5px; text-align: center; color: rgba(255,255,255,0.7);">
            IF FOUND, PLEASE RETURN TO SCHOOL OFFICE
          </div>
        </div>
      `;
    } else {
      // Landscape Design
      return `
        <div style="width: 370px; height: 240px; background: white; font-family: system-ui, -apple-system, sans-serif; position: relative; display: flex; flex-direction: column; overflow: hidden; box-sizing: border-box; border-radius: 12px;">
          <!-- Top Row Header -->
          <div style="background: ${bannerClr}; padding: 8px 14px; display: flex; justify-content: space-between; align-items: center; box-sizing: border-box;">
            <div>
              <div style="font-size: 12px; font-weight: 800; color: white; letter-spacing: 0.05em; text-transform: uppercase; text-align: left;">KAKATIYA VIDYA NIKETAN</div>
              <div style="font-size: 6.5px; color: rgba(255,255,255,0.8); margin-top: 1px; text-align: left;">DHARMAVARAM ✦ OP SITE KETHIREDDY COLONY</div>
            </div>
            <div style="background: white; color: ${bannerClr}; font-weight: 800; font-size: 7.5px; border-radius: 4px; padding: 2px 7px; text-transform: uppercase; letter-spacing: 0.05em; font-family: monospace;">
              ${role}
            </div>
          </div>
          
          <!-- Colored divider bar -->
          <div style="height: 3px; background: ${borderClr};"></div>
          
          <!-- Main Content Split layout -->
          <div style="display: flex; flex-grow: 1; padding: 10px 14px 6px 14px; box-sizing: border-box; gap: 14px; align-items: center;">
            <!-- Left Profile Section -->
            <div style="display: flex; flex-direction: column; align-items: center; flex-shrink: 0;">
              <div style="width: 76px; height: 88px; border: 2px solid ${borderClr}; border-radius: 6px; background: #fafafa; display: flex; justify-content: center; align-items: center; overflow: hidden; padding: 1.5px; box-sizing: border-box;">
                ${sPhoto ? `<img src="${sPhoto}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 4px;" />` : `
                  <svg viewBox="0 0 24 24" style="width: 28px; height: 28px; fill: none; stroke: #cbd5e1; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                `}
              </div>
              <div style="font-size: 7.5px; font-weight: bold; color: #475569; margin-top: 4px; letter-spacing: 0.02em;">VALID: ${validUntil}</div>
            </div>
            
            <!-- Right Details Section -->
            <div style="flex-grow: 1; display: flex; flex-direction: column;">
              <div>
                <div style="font-size: 15px; font-weight: 800; color: #0f172a; text-transform: uppercase; text-align: left; line-height: 1.2;">${sName}</div>
                <div style="font-size: 10px; font-weight: 700; color: ${textClr}; margin-top: 1px; text-transform: uppercase; text-align: left;">${sCls} ✦ 2026-2027</div>
              </div>
              
              <!-- Core specs grid -->
              <div style="margin-top: 6px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 5px 8px; font-size: 8px; display: grid; grid-template-columns: 1fr 1fr; gap: 4px; box-sizing: border-box;">
                <div style="text-align: left;"><span style="color: #64748b; font-weight: 600;">ADM ID:</span> <span style="font-weight: 700; color: #334155;">${sAdm}</span></div>
                <div style="text-align: left;"><span style="color: #64748b; font-weight: 600;">BLOOD:</span> <span style="font-weight: 700; color: ${borderClr};">${sBlood}</span></div>
                <div style="text-align: left;"><span style="color: #64748b; font-weight: 600;">D.O.B:</span> <span style="font-weight: 600; color: #334155;">${sDob}</span></div>
                <div style="text-align: left;"><span style="color: #64748b; font-weight: 600;">GUARDIAN:</span> <span style="font-weight: 650; color: #334155;">+91 ${sMob}</span></div>
              </div>

              <!-- Barcode + Emergency Row -->
              <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 5px;">
                <div style="display: flex; flex-direction: column; opacity: 0.8;">
                  <div style="display: flex; height: 9px;">
                    <div style="width: 1px; height: 100%; background: black; margin-right: 0.5px;"></div>
                    <div style="width: 2px; height: 100%; background: black; margin-right: 1px;"></div>
                    <div style="width: 1px; height: 100%; background: black; margin-right: 0.5px;"></div>
                    <div style="width: 3px; height: 100%; background: black; margin-right: 0.5px;"></div>
                    <div style="width: 1px; height: 100%; background: black; margin-right: 1.5px;"></div>
                    <div style="width: 2px; height: 100%; background: black; margin-right: 0.5px;"></div>
                    <div style="width: 4px; height: 100%; background: black; margin-right: 0.5px;"></div>
                    <div style="width: 2px; height: 100%; background: black;"></div>
                  </div>
                </div>
                <div style="font-size: 7px; color: #64748b; font-weight: bold; text-align: right; text-transform: uppercase;">
                  Kakatiya Vidyaniketan ERP
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Footer Info -->
          <div style="background: ${bannerClr}; padding: 3px 14px; font-size: 5px; text-align: center; color: rgba(255,255,255,0.7); display: flex; justify-content: space-between; box-sizing: border-box;">
            <span>PRINCIPAL SIGNATURE UNDER REVERSE</span>
            <span>OPPOSITE KETHIREDDY COLONY DHARMAVARAM</span>
          </div>
        </div>
      `;
    }
  }

  function renderBackRawHTML(specStudent?: Student) {
    const sAddr = specStudent ? (specStudent.address || address) : address;
    const sMob = specStudent ? specStudent.mobile : guardianContact;

    const bannerClr = theme === 'navy' ? '#1E3A8A' : theme === 'emerald' ? '#064e3b' : theme === 'burgundy' ? '#4c0519' : theme === 'slate' ? '#0f172a' : '#451a03';
    const borderClr = theme === 'navy' ? '#F59E0B' : theme === 'emerald' ? '#059669' : theme === 'burgundy' ? '#be123c' : theme === 'slate' ? '#475569' : '#d4af37';
    
    // Vertical reverse side
    if (orientation === 'portrait') {
      return `
        <div style="width: 240px; height: 370px; background: white; font-family: system-ui, -apple-system, sans-serif; position: relative; display: flex; flex-direction: column; overflow: hidden; box-sizing: border-box; border-radius: 12px; border: 1px solid #cbd5e1; padding: 12px 14px; text-align: left;">
          <!-- Top Branding and crest watermark -->
          <div style="text-align: center; border-bottom: 1.5px solid #e2e8f0; padding-bottom: 6px; margin-bottom: 8px;">
            <div style="font-weight: 850; font-size: 9.5px; color: ${bannerClr};">INSTITUTIONAL PROTOCOLS</div>
            <div style="font-size: 5.5px; color: #64748b; margin-top: 1px;">REGULATED ERP SECURITY FRAMEWORK</div>
          </div>

          <!-- Rules / Instructions List -->
          <div style="flex-grow: 1; font-size: 6.8px; color: #475569; display: flex; flex-direction: column; gap: 5px; font-family: sans-serif; justify-content: flex-start; line-height: 1.3;">
            <div style="font-weight: bold; font-size: 7.5px; color: #1e293b; margin-bottom: 1px; text-align: center;">KEY INSTRUCTIONS:</div>
            <div style="display: flex; gap: 4px;"><span style="color: ${borderClr}; font-weight: bold;">01.</span><span>This ID card must be worn visibly on school grounds and during transportation.</span></div>
            <div style="display: flex; gap: 4px;"><span style="color: ${borderClr}; font-weight: bold;">02.</span><span>Any damage, loss, or unauthorized tampering must be reported immediately to the Administrative Officer.</span></div>
            <div style="display: flex; gap: 4px;"><span style="color: ${borderClr}; font-weight: bold;">03.</span><span>This smart card grants access to the school library, laboratories, computer centers, and student bus lines.</span></div>
            <div style="display: flex; gap: 4px;"><span style="color: ${borderClr}; font-weight: bold;">04.</span><span>Transferring or lending this credential is strictly prohibited and subject to institutional discipline.</span></div>
            <div style="display: flex; gap: 4px;"><span style="color: ${borderClr}; font-weight: bold;">05.</span><span>Parents must present this card's identifier during pickup or parent portal inquiries.</span></div>
          </div>

          <!-- Bottom block representing institution coordinates, seal, and signature -->
          <div style="border-top: 1.5px solid #cbd5e1; margin-top: 6px; padding-top: 8px; display: flex; align-items: flex-end; justify-content: space-between;">
            <div style="width: 50%;">
              <div style="font-size: 5px; color: #64748b; font-weight: 700; text-transform: uppercase;">REGISTERED ADDRESS</div>
              <div style="font-size: 6px; color: #1e293b; font-weight: bold; margin-top: 1px; line-height: 1.2;">Opposite Kethireddy Colony, N.S. Gate Rd, Dharmavaram, AP - 515651</div>
              <div style="font-size: 6px; color: #1e293b; font-weight: bold; margin-top: 2.5px;">Tel: +91 ${sMob}</div>
            </div>
            
            <!-- Principal Sign Stamp -->
            <div style="text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; width: 45%;">
              <div style="position: relative; width: 50px; height: 20px; margin-bottom: 2px;">
                <!-- Elegant principal signature script simulation -->
                <svg viewBox="0 0 100 40" style="width: 100%; height: 100%; fill: none; stroke: #1e3a8a; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; opacity: 0.9;">
                  <path d="M10,25 Q30,15 45,28 T75,18 T90,24" />
                  <path d="M25,25 Q45,35 60,10" />
                  <circle cx="82" cy="18" r="4" fill="#ef4444" opacity="0.15" />
                </svg>
                <div style="position: absolute; inset: 0; display: flex; items-center; justify-content: center; transform: rotate(-8deg); z-index: -1;">
                  <div style="border: 0.8px solid #be123c; border-radius: 50%; width: 26px; height: 15px; font-size: 3px; font-weight: bold; color: #be123c; display: flex; align-items: center; justify-content: center; transform: scale(0.9); opacity: 0.65;">KVN ADMIN</div>
                </div>
              </div>
              <div style="height: 1px; width: 100%; background: #94a3b8; margin-bottom: 1.5px;"></div>
              <div style="font-size: 5px; color: #475569; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase;">PRINCIPAL AUTHORITY</div>
            </div>
          </div>
        </div>
      `;
    } else {
      // Landscape reverse side
      return `
        <div style="width: 370px; height: 240px; background: white; font-family: system-ui, -apple-system, sans-serif; position: relative; display: flex; flex-direction: column; overflow: hidden; box-sizing: border-box; border-radius: 12px; border: 1px solid #cbd5e1; padding: 12px 16px; text-align: left;">
          <!-- Header and Split Section for Landscape Details -->
          <div style="display: flex; justify-content: space-between; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 5px; margin-bottom: 8px;">
            <div>
              <div style="font-weight: 850; font-size: 10.5px; color: ${bannerClr}; text-transform: uppercase;">Institutional Protocols</div>
              <div style="font-size: 5.5px; color: #64748b; margin-top: 1px;">OFFICIAL INSTRUCTIONS & COMPLIANCE STATEMENTS</div>
            </div>
            <div style="font-size: 5.5px; color: #475569; text-align: right; font-weight: bold;">
              REGISTRATION ID NO: AP-DVM/KVN-2026/78
            </div>
          </div>

          <!-- Key rules layout -->
          <div style="display: flex; flex-grow: 1; gap: 14px;">
            <!-- Left instructions box -->
            <div style="flex-grow: 1; font-size: 7px; color: #475569; display: flex; flex-direction: column; gap: 4px; line-height: 1.35; width: 60%;">
              <div style="display: flex; gap: 3.5px;"><span style="color: ${borderClr}; font-weight: bold;">1.</span><span>This ID card must be worn visibly during all school operational hours.</span></div>
              <div style="display: flex; gap: 3.5px;"><span style="color: ${borderClr}; font-weight: bold;">2.</span><span>Transferring, copying, or tampering with this pass is strictly forbidden.</span></div>
              <div style="display: flex; gap: 3.5px;"><span style="color: ${borderClr}; font-weight: bold;">3.</span><span>Provides authorization for school laboratories, computing terminals, library checkouts, and student transport.</span></div>
              <div style="display: flex; gap: 3.5px;"><span style="color: ${borderClr}; font-weight: bold;">4.</span><span>Found cards should be dropped off at the school office immediately. Emergency Line: ${emergencyPhone}</span></div>
            </div>

            <!-- Right block for stamp and registration coordinates -->
            <div style="width: 35%; flex-shrink: 0; display: flex; flex-direction: column; justify-content: space-between; border-left: 1px solid #e2e8f0; padding-left: 12px; box-sizing: border-box;">
              <div>
                <div style="font-size: 5px; color: #64748b; font-weight: 700; text-transform: uppercase;">REGISTERED CAMPUS</div>
                <div style="font-size: 6px; color: #1e293b; font-weight: bold; margin-top: 1px; line-height: 1.25;">N.S. Gate Rd, Opposite Kethireddy Colony, Dharmavaram, AP - 515651</div>
              </div>

              <!-- Signature Area -->
              <div style="text-align: center; display: flex; flex-direction: column; align-items: center; margin-top: 4px;">
                <div style="position: relative; width: 50px; height: 16px;">
                  <svg viewBox="0 0 100 40" style="width: 100%; height: 100%; fill: none; stroke: #1e3a8a; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; opacity: 0.95;">
                    <path d="M10,25 Q30,15 45,28 T75,18 T90,24" />
                    <path d="M25,25 Q45,35 60,10" />
                  </svg>
                </div>
                <div style="height: 1px; width: 100%; background: #94a3b8; margin-top: 1.5px; margin-bottom: 2px;"></div>
                <div style="font-size: 5px; color: #475569; font-weight: bold; text-transform: uppercase; tracking: 0.05em">PRINCIPAL</div>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm transition-colors duration-300">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8 pb-4 border-b border-gray-100 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-50 dark:bg-amber-950/40 rounded-xl">
              <IdCard className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Student ID Card Generator</h2>
              <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">Generate, customize, and print official student ID cards for Kakatiya Vidya Niketan</p>
            </div>
          </div>
        </div>

        {/* Top actions */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => {
              setIsBatchPrinting(!isBatchPrinting);
              if (!isBatchPrinting) {
                // Prepopulate batch with some students initially
                setPrintBatch(students.slice(0, 5));
              }
            }}
            className={`flex-1 sm:flex-initial text-xs uppercase tracking-wider font-bold px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-2 border ${
              isBatchPrinting
                ? 'bg-amber-100 border-amber-200 text-amber-900 dark:bg-amber-950/40 dark:border-amber-900/60 dark:text-amber-300'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            <Users className="w-4 h-4" />
            {isBatchPrinting ? "Simple Printing" : "Batch Print (A4)"}
          </button>

          {!isBatchPrinting && (
            <button
              onClick={handlePrintSingle}
              className="flex-1 sm:flex-initial text-xs uppercase tracking-wider font-bold px-5 py-3 bg-kvn-primary hover:bg-kvn-primary-light text-white rounded-xl shadow-lg shadow-blue-500/10 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Print Card
            </button>
          )}

          {isBatchPrinting && printBatch.length > 0 && (
            <button
              onClick={handlePrintBatch}
              className="flex-1 sm:flex-initial text-xs uppercase tracking-wider font-bold px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-500/10 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Print Batch ({printBatch.length})
            </button>
          )}
        </div>
      </div>

      {!isBatchPrinting ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left panel: Customizer Form */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Student Search & Select Box */}
            <div className="bg-slate-50 dark:bg-slate-950 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 relative z-30">
              <label className="block text-xs font-bold text-gray-400 dark:text-slate-400 uppercase tracking-widest mb-2.5">
                Quick Select Student Profile
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setShowDropdown(true);
                  }}
                  onFocus={() => setShowDropdown(true)}
                  placeholder="Type student name or admission number..."
                  className="w-full pl-10 pr-10 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-medium text-sm text-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors"
                />
                {searchTerm && (
                  <button 
                    onClick={() => { setSearchTerm(''); setSelectedStudent(null); }}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Responsive Dropdown Selector */}
              {showDropdown && filteredStudents.length > 0 && (
                <div className="absolute left-5 right-5 mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl max-h-56 overflow-y-auto z-40">
                  {filteredStudents.map((st) => (
                    <button
                      key={st.id}
                      onClick={() => {
                        setSelectedStudent(st);
                        setSearchTerm('');
                        setShowDropdown(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 flex justify-between items-center border-b border-slate-100 dark:border-slate-800 last:border-0"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{st.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{st.admissionNo} ✦ {st.currentClass}</p>
                      </div>
                      {selectedStudent?.id === st.id && (
                        <Check className="w-5 h-5 text-amber-500" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Customizer Tabs / Details Box */}
            <div className="border border-slate-100 dark:border-slate-800 rounded-2xl p-6 bg-slate-50/50 dark:bg-slate-900/40 space-y-6">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500" /> Card Information details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Roll No / Admission ID */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <Hash className="w-3 h-3 text-slate-400" /> Admission ID No.
                  </label>
                  <input
                    type="text"
                    value={admissionNo}
                    onChange={(e) => setAdmissionNo(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-amber-500 dark:text-white"
                  />
                </div>

                {/* Name */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest">
                    FullName of Student
                  </label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-amber-500 dark:text-white"
                  />
                </div>

                {/* Class */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest">
                    Class level / Stream
                  </label>
                  <input
                    type="text"
                    value={currentClass}
                    onChange={(e) => setCurrentClass(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-amber-500 dark:text-white"
                  />
                </div>

                {/* DOB */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" /> Date of Birth (D.O.B)
                  </label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-amber-500 dark:text-white"
                  />
                </div>

                {/* Blood Group */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <Droplet className="w-3 h-3 text-red-500" /> Blood Group
                  </label>
                  <input
                    type="text"
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-amber-500 dark:text-white"
                  />
                </div>

                {/* Contact */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <Phone className="w-3 h-3 text-slate-400" /> Guardian Mobile
                  </label>
                  <input
                    type="text"
                    value={guardianContact}
                    onChange={(e) => setGuardianContact(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-amber-500 dark:text-white"
                  />
                </div>

                {/* Emergency Contact */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest">
                    Emergency Hotline / Landline
                  </label>
                  <input
                    type="text"
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-amber-500 dark:text-white"
                  />
                </div>

                {/* Valid until limit */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest">
                    Credential Validity Limit
                  </label>
                  <input
                    type="text"
                    value={validUntil}
                    onChange={(e) => setValidUntil(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-amber-500 dark:text-white"
                  />
                </div>
              </div>

              {/* Photo Upload & address */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3">
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <Upload className="w-3 h-3 text-slate-400" /> Photo Upload (.jpg/.png)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handlePhotoUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" /> Choose Passport Photo
                    </button>
                    {photoUrl && (
                      <button
                        type="button"
                        onClick={() => setPhotoUrl('')}
                        className="p-2.5 bg-red-50 hover:bg-red-100 dark:bg-red-950/40 text-red-500 hover:text-red-700 rounded-xl border border-red-200 dark:border-red-900 flex items-center justify-center"
                        title="Clear photo"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" /> Registered Address
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-amber-500 dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* Design & Options */}
            <div className="border border-slate-100 dark:border-slate-800 rounded-2xl p-6 bg-slate-50/50 dark:bg-slate-900/40 space-y-5">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider pb-1 flex items-center gap-2">
                Card Design Preferences
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Theme Selector */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Corporate Colors
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {/* Navy */}
                    <button
                      onClick={() => setTheme('navy')}
                      className={`w-7 h-7 rounded-full bg-[#1E3A8A] border-2 transition-transform hover:scale-110 cursor-pointer ${theme === 'navy' ? 'border-amber-500 scale-110 shadow-md' : 'border-transparent'}`}
                      title="Navy Institutions"
                    />
                    {/* Emerald */}
                    <button
                      onClick={() => setTheme('emerald')}
                      className={`w-7 h-7 rounded-full bg-emerald-800 border-2 transition-transform hover:scale-110 cursor-pointer ${theme === 'emerald' ? 'border-amber-500 scale-110 shadow-md' : 'border-transparent'}`}
                      title="Emerald House"
                    />
                    {/* Burgundy */}
                    <button
                      onClick={() => setTheme('burgundy')}
                      className={`w-7 h-7 rounded-full bg-rose-900 border-2 transition-transform hover:scale-110 cursor-pointer ${theme === 'burgundy' ? 'border-amber-500 scale-110 shadow-md' : 'border-transparent'}`}
                      title="Burgundy Elite"
                    />
                    {/* Slate */}
                    <button
                      onClick={() => setTheme('slate')}
                      className={`w-7 h-7 rounded-full bg-slate-700 border-2 transition-transform hover:scale-110 cursor-pointer ${theme === 'slate' ? 'border-amber-500 scale-110 shadow-md' : 'border-transparent'}`}
                      title="Modern Slate"
                    />
                    {/* Gold */}
                    <button
                      onClick={() => setTheme('gold')}
                      className={`w-7 h-7 rounded-full bg-amber-600 border-2 transition-transform hover:scale-110 cursor-pointer ${theme === 'gold' ? 'border-amber-500 scale-110 shadow-md' : 'border-transparent'}`}
                      title="Warm Amber"
                    />
                  </div>
                </div>

                {/* Orientation Selector */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Orientation
                  </label>
                  <div className="flex bg-white dark:bg-slate-950 p-1 border border-slate-200 dark:border-slate-800 rounded-xl max-w-[170px]">
                    <button
                      onClick={() => setOrientation('portrait')}
                      className={`flex-1 text-[10px] uppercase font-bold py-1 px-2.5 rounded-lg transition-all ${orientation === 'portrait' ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
                    >
                      Vertical
                    </button>
                    <button
                      onClick={() => setOrientation('landscape')}
                      className={`flex-1 text-[10px] uppercase font-bold py-1 px-2.5 rounded-lg transition-all ${orientation === 'landscape' ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
                    >
                      Horiz
                    </button>
                  </div>
                </div>

                {/* Role Pass Category */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    ID Category Type
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as CardType)}
                    className="w-full bg-white dark:bg-slate-950 p-1.5 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 rounded-xl"
                  >
                    <option value="Student ID">Student ID</option>
                    <option value="Transport Card">Transport Card</option>
                    <option value="Library Pass">Library Pass</option>
                    <option value="Visitor Pass">Visitor Pass</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Real-time 3D Card Live Preview */}
          <div className="lg:col-span-5 flex flex-col items-center justify-start py-4">
            <span className="block text-xs font-bold text-gray-400 dark:text-slate-400 uppercase tracking-widest mb-4">
              Live Card Preview ({isFlipped ? "Back Side" : "Front Side"})
            </span>

            {/* Simulated 3D Plastic Card container */}
            <div className="relative mb-6 flex justify-center items-center w-full min-h-[390px] h-full flex-grow">
              <div 
                id="printable-card-front-back"
                className="shadow-2xl rounded-2xl relative transition-all duration-500"
                style={{
                  perspective: '1000px',
                }}
              >
                {/* Port / Land sizing wrapper */}
                <div 
                  className="transition-all duration-300 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl bg-white"
                  style={{
                    width: orientation === 'portrait' ? '250px' : '380px',
                    height: orientation === 'portrait' ? '380px' : '250px',
                  }}
                  dangerouslySetInnerHTML={{
                    __html: isFlipped ? renderBackRawHTML() : renderFrontRawHTML()
                  }}
                />
              </div>
            </div>

            {/* Flip action control */}
            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-full text-xs font-bold text-slate-700 dark:text-slate-300 transition-all flex items-center justify-center gap-1.5 shadow-sm max-w-[150px] cursor-pointer"
            >
              <RotateCw className="w-4 h-4 animate-swing" />
              Flip Card Side
            </button>
          </div>
        </div>
      ) : (
        /* Batch Printing Control Section */
        <div className="space-y-6">
          <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <h3 className="text-base font-bold text-slate-800 dark:text-white">Batch Print Sheet Configuration</h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">Quickly construct multi-record print sets for sheet-by-sheet classroom handouts or whole class badge runs.</p>
            </div>
            
            <div className="flex gap-2.5 w-full md:w-auto">
              <button
                onClick={addAllToBatch}
                className="flex-grow md:flex-initial text-xs uppercase tracking-wider font-bold py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Add All ({students.length})
              </button>
              <button
                onClick={clearBatch}
                className="flex-grow md:flex-initial text-xs uppercase tracking-wider font-bold py-2.5 px-4 rounded-xl border border-red-200 dark:border-red-900/50 text-red-650 dark:text-red-400 bg-red-50/50 dark:bg-red-950/20 hover:bg-red-100 dark:hover:bg-red-950/40"
              >
                Clear Set
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left side: Available students table layout */}
            <div className="md:col-span-6 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter student list..."
                  className="w-full bg-slate-55 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-700 dark:text-white focus:outline-none"
                />
              </div>

              <div className="overflow-y-auto max-h-[460px] divide-y divide-slate-100 dark:divide-slate-800">
                {students.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map((st) => {
                  const isAdded = printBatch.some(pb => pb.id === st.id);
                  return (
                    <div key={st.id} className="py-3 flex justify-between items-center bg-white dark:bg-transparent">
                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{st.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{st.admissionNo} ✦ {st.currentClass}</p>
                      </div>
                      <button
                        onClick={() => isAdded ? removeFromBatch(st.id) : addToBatch(st)}
                        className={`p-2 rounded-xl border transition-all ${
                          isAdded
                            ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60'
                            : 'bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right side: Print Batch List Queue & preview sheet layout */}
            <div className="md:col-span-6 bg-slate-50/50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/60 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
                <h4 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                  Bulk Print Queue ({printBatch.length} Cards)
                </h4>
                <div className="flex gap-2.5">
                  <span className="text-[10px] font-bold text-slate-550 bg-slate-150 px-2 py-1 rounded dark:text-slate-400 dark:bg-slate-800">
                    A4 Portrait Sheet
                  </span>
                </div>
              </div>

              {printBatch.length === 0 ? (
                <div className="py-20 text-center text-slate-400 dark:text-slate-500 flex flex-col justify-center items-center">
                  <IdCard className="w-12 h-12 mb-3 stroke-[1.25] text-slate-300 dark:text-slate-700" />
                  <p className="font-semibold text-sm">Print batch queue is empty</p>
                  <p className="text-xs max-w-xs mt-1.5 leading-relaxed">Add students from the left panel list or click "Add All" to prepare cards in bulk.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[460px] overflow-y-auto">
                  {printBatch.map((st) => (
                    <div key={st.id} className="p-3 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-slate-100 dark:bg-slate-900 overflow-hidden flex items-center justify-center">
                          {st.photoUrl ? (
                            <img src={st.photoUrl} className="w-full h-full object-cover" alt="" />
                          ) : (
                            <IdCard className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{st.name}</p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400">{st.admissionNo}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromBatch(st.id)}
                        className="p-1.5 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 text-red-550 border border-red-100 dark:border-red-900/40 rounded-lg transition-colors"
                        title="Remove from batch"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
