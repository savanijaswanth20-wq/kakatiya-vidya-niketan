import React, { useState, useEffect } from 'react';
import { 
  X, 
  User, 
  Users, 
  Building, 
  MapPin, 
  Phone, 
  Mail, 
  Upload, 
  FileText, 
  Calendar, 
  ShieldCheck, 
  Bus, 
  HeartPulse, 
  Download, 
  Printer, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle, 
  RefreshCw,
  Clock,
  Fingerprint
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Student } from '../types';
import { MOCK_STUDENTS, CLASSES } from './AdmissionModule';

interface OnlineAdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ACADEMIC_YEARS = ['2026-2027', '2027-2028'];
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Don\'t Know'];
const BOARDS = ['CBSE', 'State Board (AP Board)', 'ICSE'];

export function OnlineAdmissionModal({ isOpen, onClose }: OnlineAdmissionModalProps) {
  const [step, setStep] = useState(1);
  const [appId, setAppId] = useState<string | null>(null);
  
  // Captcha state
  const [captchaQuestion, setCaptchaQuestion] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState<number>(0);
  const [userCaptcha, setUserCaptcha] = useState('');
  const [captchaError, setCaptchaError] = useState(false);

  // Auto-calculated age
  const [calculatedAge, setCalculatedAge] = useState<{ years: number; months: number } | null>(null);

  // Form Fields State
  const [formData, setFormData] = useState({
    // Student details
    studentName: '',
    gender: 'Male',
    dob: '',
    aadhaar: '',
    bloodGroup: 'O+',
    nationality: 'Indian',
    studentPhoto: null as File | null,
    studentPhotoUrl: '',

    // Admission details
    academicYear: '2026-2027',
    applyingClass: 'Nursery',
    previousSchool: '',
    previousClass: '',
    board: 'State Board (AP Board)',

    // Parent details
    fatherName: '',
    fatherQualification: '',
    fatherOccupation: '',
    motherName: '',
    motherQualification: '',
    motherOccupation: '',
    mobile: '',
    email: '',

    // Address
    address: '',
    city: 'Dharmavaram',
    district: 'Anantapur (Sri Sathya Sai)',
    state: 'Andhra Pradesh',
    pincode: '515651',

    // Medical Information
    allergies: '',
    conditions: '',
    emergencyContact: '',

    // Transport Requirement
    busRequired: 'No',
    pickupLocation: '',

    // Uploaded Documents
    birthCertificate: null as File | null,
    birthCertificateName: '',
    aadhaarCard: null as File | null,
    aadhaarCardName: '',
    parentAadhaar: null as File | null,
    parentAadhaarName: '',
    addressProof: null as File | null,
    addressProofName: '',
    tcDocument: null as File | null,
    tcDocumentName: '',
    reportCard: null as File | null,
    reportCardName: '',

    // Declaration
    declaration: false
  });

  // Verification errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Generate randomized math captcha
  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 9) + 1;
    const num2 = Math.floor(Math.random() * 9) + 1;
    const isPlus = Math.random() > 0.5;
    
    if (isPlus) {
      setCaptchaQuestion(`${num1} + ${num2}`);
      setCaptchaAnswer(num1 + num2);
    } else {
      // Ensure no negative result
      const max = Math.max(num1, num2);
      const min = Math.min(num1, num2);
      setCaptchaQuestion(`${max} - ${min}`);
      setCaptchaAnswer(max - min);
    }
    setUserCaptcha('');
    setCaptchaError(false);
  };

  // Recalculate age when DOB changes
  useEffect(() => {
    if (formData.dob) {
      const birthDate = new Date(formData.dob);
      const today = new Date();
      
      let years = today.getFullYear() - birthDate.getFullYear();
      let months = today.getMonth() - birthDate.getMonth();
      
      if (months < 0 || (months === 0 && today.getDate() < birthDate.getDate())) {
        years--;
        months = 12 + months;
      }
      
      setCalculatedAge({ years: Math.max(0, years), months: Math.max(0, months) });
    } else {
      setCalculatedAge(null);
    }
  }, [formData.dob]);

  // Initial and reset captcha
  useEffect(() => {
    if (isOpen) {
      generateCaptcha();
      setStep(1);
      setAppId(null);
      setErrors({});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Handle Input Changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
      if (errors[name]) {
        setErrors(prev => {
          const updated = { ...prev };
          delete updated[name];
          return updated;
        });
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
      if (errors[name]) {
        setErrors(prev => {
          const updated = { ...prev };
          delete updated[name];
          return updated;
        });
      }
    }
  };

  // File Upload Handlers
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const nameKey = `${fieldName}Name`;
      
      if (fieldName === 'studentPhoto') {
        const url = URL.createObjectURL(file);
        setFormData(prev => ({
          ...prev,
          studentPhoto: file,
          studentPhotoUrl: url
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [fieldName]: file,
          [nameKey]: file.name
        }));
      }

      // clear document errors
      if (errors[fieldName]) {
        setErrors(prev => {
          const updated = { ...prev };
          delete updated[fieldName];
          return updated;
        });
      }
    }
  };

  // Validate step logic
  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {};
    
    if (currentStep === 1) {
      if (!formData.studentName.trim()) newErrors.studentName = 'Student name is required';
      if (!formData.dob) newErrors.dob = 'Date of birth is required';
      if (!formData.fatherName.trim()) newErrors.fatherName = 'Father / Guardian name is required';
      if (!formData.motherName.trim()) newErrors.motherName = 'Mother / Guardian name is required';
      if (!formData.mobile.trim()) {
        newErrors.mobile = 'Mobile number is required';
      } else if (!/^\+?[0-9]{10,12}$/.test(formData.mobile.replace(/\s+/g, ''))) {
        newErrors.mobile = 'Enter a valid 10-digit mobile number';
      }
    } else if (currentStep === 2) {
      if (!formData.address.trim()) newErrors.address = 'Residential Address is required';
      if (!formData.city.trim()) newErrors.city = 'City is required';
      if (!formData. district.trim()) newErrors.district = 'District is required';
      if (!formData.pincode.trim()) {
        newErrors.pincode = 'PIN Code is required';
      } else if (!/^[0-9]{6}$/.test(formData.pincode.trim())) {
        newErrors.pincode = 'PIN Code must be a 6 digit number';
      }
    } else if (currentStep === 3) {
      if (formData.busRequired === 'Yes' && !formData.pickupLocation.trim()) {
        newErrors.pickupLocation = 'Pickup location is required if bus required is Yes';
      }
    } else if (currentStep === 4) {
      // Document requirements check if preferred
      if (!formData.studentPhoto) newErrors.studentPhoto = 'Student passport photo is required';
      if (!formData.birthCertificate) newErrors.birthCertificate = 'Birth Certificate is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  // Form final submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check CAPTCHA
    const inputAns = parseInt(userCaptcha, 10);
    if (isNaN(inputAns) || inputAns !== captchaAnswer) {
      setCaptchaError(true);
      generateCaptcha();
      return;
    }

    if (!formData.declaration) {
      setErrors(prev => ({ ...prev, declaration: 'Please check the declaration statement before submitting' }));
      return;
    }

    // Capture exact Timestamp
    const dateFormatted = new Date().toISOString().split('T')[0];
    
    // Create random 4-digit ID suffix
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const uniqueAppId = `KVN2026-APP${randomSuffix}`;

    // Map to Student schema structure to persistently add to ERP Database
    const newStudent: Student = {
      id: uniqueAppId,
      admissionNo: uniqueAppId, // use Application ID as admission number initially
      name: formData.studentName,
      dob: formData.dob,
      gender: formData.gender,
      bloodGroup: formData.bloodGroup,
      aadhaar: formData.aadhaar || 'N/A',
      photoUrl: formData.studentPhotoUrl || 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80',
      fatherName: formData.fatherName,
      motherName: formData.motherName,
      mobile: formData.mobile,
      email: formData.email || 'N/A',
      occupation: formData.fatherOccupation || 'Guardian',
      address: `${formData.address}, ${formData.city}, ${formData.district}, ${formData.state} - ${formData.pincode}`,
      prevSchool: formData.previousSchool || 'N/A',
      prevClass: formData.previousClass || 'N/A',
      tcNumber: formData.tcDocumentName || 'N/A',
      admissionDate: dateFormatted,
      currentClass: formData.applyingClass + ' Standard', // Standard layout alignment
      subjects: ['English', 'Mathematics', 'Science', 'Social Studies'], // Default mock subjects
      marks: '',
      grade: '-',
      resultStatus: 'Pending',
      attendanceStatus: 'Present'
    };

    // Save to localStorage so it persists instantly on refresh and shows up in ERP database
    const saved = localStorage.getItem('kvnGlobalStudents');
    const dbStudents: Student[] = saved ? JSON.parse(saved) : MOCK_STUDENTS;
    const updatedStudentsList = [...dbStudents, newStudent];
    localStorage.setItem('kvnGlobalStudents', JSON.stringify(updatedStudentsList));

    // Dispatch the custom event so that AdminDashboard instantly pulls newest dataset!
    window.dispatchEvent(new Event('kvnStudentsUpdated'));

    setAppId(uniqueAppId);
    setStep(6); // Success View
  };

  // Native Print Dialog Trigger
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-md overflow-y-auto px-4 py-6">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col relative print:shadow-none print:max-h-none print:static print:w-full print:rounded-none"
      >
        {/* Header (Hidden in Print) */}
        <div className="bg-kvn-primary text-white p-5 md:p-6 flex justify-between items-center print:hidden shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-kvn-secondary">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold font-display tracking-tight">Online Admission Portal</h2>
              <p className="text-xs text-blue-200 mt-0.5">Kakatiya Vidyaniketan, Dharmavaram • Admission Year 2026-2027</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-gray-200 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar (Hidden in Print and Success Screen) */}
        {step < 6 && (
          <div className="bg-gray-50 border-b border-gray-100 px-6 py-4 print:hidden shrink-0">
            <div className="max-w-xl mx-auto flex items-center justify-between relative">
              {/* Progress Line */}
              <div className="absolute left-1 right-1 top-1/2 h-0.5 bg-gray-200 -translate-y-1/2 -z-10" />
              <div 
                className="absolute left-1 top-1/2 h-0.5 bg-kvn-primary -translate-y-1/2 transition-all -z-10" 
                style={{ width: `${((step - 1) / 4) * 100}%` }}
              />

              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  disabled={i > step}
                  onClick={() => setStep(i)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    step === i 
                      ? 'bg-[#1E3A8A] text-white ring-4 ring-blue-100 scale-110' 
                      : i < step 
                        ? 'bg-emerald-500 text-white' 
                        : 'bg-white border border-gray-300 text-gray-500 hover:border-gray-400'
                  }`}
                >
                  {i < step ? '✓' : i}
                </button>
              ))}
            </div>
            <div className="flex justify-between max-w-xl mx-auto text-[10px] md:text-xs text-gray-500 font-semibold mt-1.5 text-center">
              <span className={step >= 1 ? 'text-[#1E3A8A]' : ''}>Details</span>
              <span className={step >= 2 ? 'text-[#1E3A8A]' : ''}>Contact</span>
              <span className={step >= 3 ? 'text-[#1E3A8A]' : ''}>Academic</span>
              <span className={step >= 4 ? 'text-[#1E3A8A]' : ''}>Documents</span>
              <span className={step >= 5 ? 'text-[#1E3A8A]' : ''}>Verification</span>
            </div>
          </div>
        )}

        {/* Scrollable form body content */}
        <div className="flex-grow overflow-y-auto p-6 md:p-8 print:overflow-visible print:p-0">
          <form onSubmit={handleSubmit} className="space-y-6 print:space-y-4">
            
            <AnimatePresence mode="wait">
              {/* STEP 1: Student Details */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 text-kvn-primary border-b border-gray-100 pb-2 mb-4">
                    <User className="w-5 h-5 text-kvn-secondary" />
                    <h3 className="text-lg font-bold">Student Personal Details</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Student Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="studentName"
                        value={formData.studentName}
                        onChange={handleChange}
                        placeholder="Eg: Jasmin Reddy"
                        className={`w-full border rounded-lg p-2.5 outline-none transition-colors ${
                          errors.studentName ? 'border-red-500 bg-red-50/50' : 'border-gray-300 focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]'
                        }`}
                      />
                      {errors.studentName && <p className="text-red-500 text-xs mt-1 font-medium">{errors.studentName}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Gender <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]"
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Date of Birth (DOB) <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          name="dob"
                          value={formData.dob}
                          onChange={handleChange}
                          className={`w-full border rounded-lg p-2.5 outline-none transition-colors ${
                            errors.dob ? 'border-red-500 bg-red-50/50' : 'border-gray-300 focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]'
                          }`}
                        />
                        {calculatedAge && (
                          <span className="absolute top-1/2 right-3 -translate-y-1/2 bg-[#1E3A8A]/10 text-[#1E3A8A] font-semibold text-[10px] px-2 py-1 rounded inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {calculatedAge.years} Y, {calculatedAge.months} M
                          </span>
                        )}
                      </div>
                      {errors.dob && <p className="text-red-500 text-xs mt-1 font-medium">{errors.dob}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Blood Group
                      </label>
                      <select
                        name="bloodGroup"
                        value={formData.bloodGroup}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]"
                      >
                        {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Aadhaar Number
                      </label>
                      <input
                        type="text"
                        name="aadhaar"
                        value={formData.aadhaar}
                        onChange={handleChange}
                        placeholder="XXXX XXXX XXXX"
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Nationality
                      </label>
                      <input
                        type="text"
                        name="nationality"
                        value={formData.nationality}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-kvn-primary border-b border-gray-100 pb-2 mt-6 mb-4">
                    <Users className="w-5 h-5 text-kvn-secondary" />
                    <h3 className="text-lg font-bold">Parent & Guardian Details</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Father / Guardian Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="fatherName"
                        value={formData.fatherName}
                        onChange={handleChange}
                        placeholder="Eg: Rajesh Reddy"
                        className={`w-full border rounded-lg p-2.5 outline-none transition-colors ${
                          errors.fatherName ? 'border-red-500 bg-red-50/50' : 'border-gray-300 focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]'
                        }`}
                      />
                      {errors.fatherName && <p className="text-red-500 text-xs mt-1 font-medium">{errors.fatherName}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Mother / Guardian Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="motherName"
                        value={formData.motherName}
                        onChange={handleChange}
                        placeholder="Eg: Sunitha Reddy"
                        className={`w-full border rounded-lg p-2.5 outline-none transition-colors ${
                          errors.motherName ? 'border-red-500 bg-red-50/50' : 'border-gray-300 focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]'
                        }`}
                      />
                      {errors.motherName && <p className="text-red-500 text-xs mt-1 font-medium">{errors.motherName}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                          Father Qualif.
                        </label>
                        <input
                          type="text"
                          name="fatherQualification"
                          value={formData.fatherQualification}
                          onChange={handleChange}
                          placeholder="Eg: M.Tech"
                          className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                          Father Occup.
                        </label>
                        <input
                          type="text"
                          name="fatherOccupation"
                          value={formData.fatherOccupation}
                          onChange={handleChange}
                          placeholder="Business, Agriculture..."
                          className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                          Mother Qualif.
                        </label>
                        <input
                          type="text"
                          name="motherQualification"
                          value={formData.motherQualification}
                          onChange={handleChange}
                          placeholder="Eg: B.Sc"
                          className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                          Mother Occup.
                        </label>
                        <input
                          type="text"
                          name="motherOccupation"
                          value={formData.motherOccupation}
                          onChange={handleChange}
                          placeholder="Homemaker, Teacher..."
                          className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Active Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-sm">+91</span>
                        <input
                          type="tel"
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleChange}
                          placeholder="90300 88545"
                          className={`w-full border rounded-lg pl-12 pr-4 p-2.5 outline-none transition-colors ${
                            errors.mobile ? 'border-red-500 bg-red-50/50' : 'border-gray-300 focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]'
                          }`}
                        />
                      </div>
                      {errors.mobile && <p className="text-red-500 text-xs mt-1 font-medium">{errors.mobile}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Parent Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="parent@example.com"
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: Address Profile */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 text-kvn-primary border-b border-gray-100 pb-2 mb-4">
                    <MapPin className="w-5 h-5 text-kvn-secondary" />
                    <h3 className="text-lg font-bold">Residential Address</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Full Residential Address <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="address"
                        rows={3}
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="House No, Ward/Street, Village/Colony Name..."
                        className={`w-full border rounded-lg p-3 outline-none transition-colors ${
                          errors.address ? 'border-red-500 bg-red-50/50' : 'border-gray-300 focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]'
                        }`}
                      />
                      {errors.address && <p className="text-red-500 text-xs mt-1 font-medium">{errors.address}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                          City / Town <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          className={`w-full border rounded-lg p-2.5 outline-none transition-colors ${
                            errors.city ? 'border-red-500' : 'border-gray-300 focus:ring-2 focus:ring-[#1E3A8A]/20'
                          }`}
                        />
                        {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                          District <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="district"
                          value={formData.district}
                          onChange={handleChange}
                          className={`w-full border rounded-lg p-2.5 outline-none transition-colors ${
                            errors.district ? 'border-red-500' : 'border-gray-300 focus:ring-2 focus:ring-[#1E3A8A]/20'
                          }`}
                        />
                        {errors.district && <p className="text-red-500 text-xs mt-1">{errors.district}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                          State
                        </label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                          PIN Code <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="pincode"
                          value={formData.pincode}
                          onChange={handleChange}
                          maxLength={6}
                          placeholder="515651"
                          className={`w-full border rounded-lg p-2.5 outline-none transition-colors ${
                            errors.pincode ? 'border-red-500 bg-red-50/50' : 'border-gray-300 focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]'
                          }`}
                        />
                        {errors.pincode && <p className="text-red-500 text-xs mt-1 font-medium">{errors.pincode}</p>}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Admission & Medical */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 text-kvn-primary border-b border-gray-100 pb-2 mb-4">
                    <Building className="w-5 h-5 text-kvn-secondary" />
                    <h3 className="text-lg font-bold">Admission & Academic Records (Nursery - 12)</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Academic Year <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="academicYear"
                        value={formData.academicYear}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2"
                      >
                        {ACADEMIC_YEARS.map(yr => <option key={yr} value={yr}>{yr}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Applying for Class <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="applyingClass"
                        value={formData.applyingClass}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-[#1E3A8A] font-bold text-kvn-primary"
                      >
                        {CLASSES.map((c) => (
                          <option key={c} value={c.replace(' Standard', '')}>{c.replace(' Standard', '')}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Curriculum Board Preferred
                      </label>
                      <select
                        name="board"
                        value={formData.board}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2"
                      >
                        {BOARDS.map(bd => <option key={bd} value={bd}>{bd}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Previous School Attended (If Any)
                      </label>
                      <input
                        type="text"
                        name="previousSchool"
                        value={formData.previousSchool}
                        onChange={handleChange}
                        placeholder="Eg: Sunshine Kids Academy"
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Previous Class Passed
                      </label>
                      <input
                        type="text"
                        name="previousClass"
                        value={formData.previousClass}
                        onChange={handleChange}
                        placeholder="Eg: UKG/Class-2"
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2"
                      />
                    </div>
                  </div>

                  {/* Medical section */}
                  <div className="flex items-center gap-2 text-kvn-primary border-b border-gray-100 pb-2 mt-6 mb-4">
                    <HeartPulse className="w-5 h-5 text-kvn-secondary" />
                    <h3 className="text-lg font-bold">Medical Details</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Food / Drug Allergies (If Any)
                      </label>
                      <input
                        type="text"
                        name="allergies"
                        value={formData.allergies}
                        onChange={handleChange}
                        placeholder="None, Peanut, Dust..."
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Chronic Medical Conditions
                      </label>
                      <input
                        type="text"
                        name="conditions"
                        value={formData.conditions}
                        onChange={handleChange}
                        placeholder="Asthma, Diabetes..."
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Emergency Contact Number
                      </label>
                      <input
                        type="text"
                        name="emergencyContact"
                        value={formData.emergencyContact}
                        onChange={handleChange}
                        placeholder="98765 43210"
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2"
                      />
                    </div>
                  </div>

                  {/* Transport section */}
                  <div className="flex items-center gap-2 text-kvn-primary border-b border-gray-100 pb-2 mt-6 mb-4">
                    <Bus className="w-5 h-5 text-kvn-secondary" />
                    <h3 className="text-lg font-bold">School Transport (Fleet Fleet)</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        School Bus Required? <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="busRequired"
                        value={formData.busRequired}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:border-[#1E3A8A]"
                      >
                        <option>No</option>
                        <option>Yes</option>
                      </select>
                    </div>

                    {formData.busRequired === 'Yes' && (
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                          Pickup & Drop Location Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="pickupLocation"
                          value={formData.pickupLocation}
                          onChange={handleChange}
                          placeholder="Select landmark or area in Dharmavaram"
                          className={`w-full border rounded-lg p-2.5 outline-none transition-colors ${
                            errors.pickupLocation ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:ring-2 focus:ring-[#1E3A8A]/20'
                          }`}
                        />
                        {errors.pickupLocation && <p className="text-red-500 text-xs mt-1">{errors.pickupLocation}</p>}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* STEP 4: Document Uploads */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 text-kvn-primary border-b border-gray-100 pb-2 mb-4">
                    <Upload className="w-5 h-5 text-kvn-secondary" />
                    <h3 className="text-lg font-bold">Required Documents Uploading (PDF, JPG, PNG)</h3>
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                    Kindly upload copies of the original documents. For security, files are safely encrypted.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                    {/* Passport Photo */}
                    <div className="border border-gray-200 rounded-xl p-4 bg-gray-50 flex flex-col justify-between hover:border-kvn-primary/40 transition-colors">
                      <div className="mb-3">
                        <span className="block text-sm font-bold text-gray-800">Student Photo <span className="text-red-500">*</span></span>
                        <span className="text-[10px] text-gray-400 font-mono block mt-0.5">Passport size (Max 5MB)</span>
                      </div>
                      
                      {formData.studentPhotoUrl ? (
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-gray-200 shadow-sm mb-3">
                          <img src={formData.studentPhotoUrl} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                      ) : null}

                      <label className={`bg-white text-gray-600 text-xs font-semibold py-2 px-3 rounded-lg border cursor-pointer hover:bg-gray-100 transition-colors text-center flex items-center justify-center gap-2 ${
                        errors.studentPhoto ? 'border-red-400 text-red-500 bg-red-50/20' : 'border-gray-200'
                      }`}>
                        <Upload className="w-3.5 h-3.5" /> 
                        {formData.studentPhoto ? 'Change Photo' : 'Upload photo'}
                        <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'studentPhoto')} className="hidden" />
                      </label>
                      {errors.studentPhoto && <p className="text-red-500 text-[10px] font-semibold mt-1 text-center">{errors.studentPhoto}</p>}
                    </div>

                    {/* Birth Certificate */}
                    <div className="border border-gray-200 rounded-xl p-4 bg-gray-50 flex flex-col justify-between hover:border-kvn-primary/40 transition-colors">
                      <div className="mb-3">
                        <span className="block text-sm font-bold text-gray-800">Birth Certificate <span className="text-red-500">*</span></span>
                        <span className="text-[10px] text-gray-400 font-mono block mt-0.5">PDF or Image format</span>
                      </div>

                      {formData.birthCertificateName && (
                        <p className="text-xs text-emerald-600 font-semibold mb-3 truncate max-w-full flex items-center gap-1">
                          ✓ {formData.birthCertificateName}
                        </p>
                      )}

                      <label className={`bg-white text-gray-600 text-xs font-semibold py-2 px-3 rounded-lg border cursor-pointer hover:bg-gray-100 transition-colors text-center flex items-center justify-center gap-2 ${
                        errors.birthCertificate ? 'border-red-400 text-red-500 bg-red-50/20' : 'border-gray-200'
                      }`}>
                        <Upload className="w-3.5 h-3.5" /> 
                        {formData.birthCertificate ? 'Replace File' : 'Upload Certificate'}
                        <input type="file" accept=".pdf,image/*" onChange={(e) => handleFileChange(e, 'birthCertificate')} className="hidden" />
                      </label>
                      {errors.birthCertificate && <p className="text-red-500 text-[10px] font-semibold mt-1 text-center">{errors.birthCertificate}</p>}
                    </div>

                    {/* Aadhaar Card */}
                    <div className="border border-gray-200 rounded-xl p-4 bg-gray-50 flex flex-col justify-between hover:border-kvn-primary/40 transition-colors">
                      <div className="mb-3">
                        <span className="block text-sm font-bold text-gray-800">Student Aadhaar Copy</span>
                        <span className="text-[10px] text-gray-400 font-mono block mt-0.5">Front & Back consolidated</span>
                      </div>

                      {formData.aadhaarCardName && (
                        <p className="text-xs text-emerald-600 font-semibold mb-3 truncate max-w-full flex items-center gap-1">
                          ✓ {formData.aadhaarCardName}
                        </p>
                      )}

                      <label className="bg-white text-gray-600 text-xs font-semibold py-2 px-3 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors text-center flex items-center justify-center gap-2">
                        <Upload className="w-3.5 h-3.5" /> 
                        {formData.aadhaarCard ? 'Replace File' : 'Upload Aadhaar'}
                        <input type="file" accept=".pdf,image/*" onChange={(e) => handleFileChange(e, 'aadhaarCard')} className="hidden" />
                      </label>
                    </div>

                    {/* Parent Aadhaar Card */}
                    <div className="border border-gray-200 rounded-xl p-4 bg-gray-50 flex flex-col justify-between hover:border-kvn-primary/40 transition-colors">
                      <div className="mb-3">
                        <span className="block text-sm font-bold text-gray-800">Parent Aadhaar Copy</span>
                        <span className="text-[10px] text-gray-400 font-mono block mt-0.5 font-semibold">Father/Mother Aadhaar</span>
                      </div>

                      {formData.parentAadhaarName && (
                        <p className="text-xs text-emerald-600 font-semibold mb-3 truncate max-w-full flex items-center gap-1">
                          ✓ {formData.parentAadhaarName}
                        </p>
                      )}

                      <label className="bg-white text-gray-600 text-xs font-semibold py-2 px-3 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors text-center flex items-center justify-center gap-2">
                        <Upload className="w-3.5 h-3.5" /> 
                        {formData.parentAadhaar ? 'Replace File' : 'Upload Aadhaar'}
                        <input type="file" accept=".pdf,image/*" onChange={(e) => handleFileChange(e, 'parentAadhaar')} className="hidden" />
                      </label>
                    </div>

                    {/* Address Proof */}
                    <div className="border border-gray-200 rounded-xl p-4 bg-gray-50 flex flex-col justify-between hover:border-kvn-primary/40 transition-colors">
                      <div className="mb-3">
                        <span className="block text-sm font-bold text-gray-800">Residential Address Proof</span>
                        <span className="text-[10px] text-gray-400 font-mono block mt-0.5">Electricity Bill, Voter ID, etc</span>
                      </div>

                      {formData.addressProofName && (
                        <p className="text-xs text-emerald-600 font-semibold mb-3 truncate max-w-full flex items-center gap-1">
                          ✓ {formData.addressProofName}
                        </p>
                      )}

                      <label className="bg-white text-gray-600 text-xs font-semibold py-2 px-3 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors text-center flex items-center justify-center gap-2">
                        <Upload className="w-3.5 h-3.5" /> 
                        {formData.addressProof ? 'Replace File' : 'Upload Proof'}
                        <input type="file" accept=".pdf,image/*" onChange={(e) => handleFileChange(e, 'addressProof')} className="hidden" />
                      </label>
                    </div>

                    {/* Previous TC */}
                    <div className="border border-gray-200 rounded-xl p-4 bg-gray-50 flex flex-col justify-between hover:border-kvn-primary/40 transition-colors">
                      <div className="mb-3">
                        <span className="block text-sm font-bold text-gray-800">Transfer Certificate (TC)</span>
                        <span className="text-[10px] text-gray-400 font-mono block mt-0.5 font-semibold">Required for Classes 2 to 10</span>
                      </div>

                      {formData.tcDocumentName && (
                        <p className="text-xs text-emerald-600 font-semibold mb-3 truncate max-w-full flex items-center gap-1">
                          ✓ {formData.tcDocumentName}
                        </p>
                      )}

                      <label className="bg-white text-gray-600 text-xs font-semibold py-2 px-3 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors text-center flex items-center justify-center gap-2">
                        <Upload className="w-3.5 h-3.5" /> 
                        {formData.tcDocument ? 'Replace File' : 'Upload TC'}
                        <input type="file" accept=".pdf,image/*" onChange={(e) => handleFileChange(e, 'tcDocument')} className="hidden" />
                      </label>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 5: Review & CAPTCHA */}
              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 text-kvn-primary border-b border-gray-100 pb-2 mb-4">
                    <FileText className="w-5 h-5 text-kvn-secondary" />
                    <h3 className="text-lg font-bold">Review Details & Verification</h3>
                  </div>

                  <div className="bg-[#1E3A8A]/[0.02] border border-[#1E3A8A]/10 rounded-xl p-5 space-y-4 text-sm text-gray-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-xs text-gray-400 font-bold block uppercase tracking-wider">APPLICANT NAME</span>
                        <span className="font-bold text-gray-900 text-base">{formData.studentName}</span>
                      </div>
                      <div>
                        <span className="text-xs text-gray-400 font-bold block uppercase tracking-wider">APPLYING FOR CLASS</span>
                        <span className="font-bold text-kvn-primary text-base">{formData.applyingClass} ({formData.board})</span>
                      </div>
                      <div>
                        <span className="text-xs text-gray-400 font-bold block uppercase tracking-wider">DATE OF BIRTH</span>
                        <span className="font-semibold text-gray-900">{formData.dob}</span>
                      </div>
                      <div>
                        <span className="text-xs text-gray-400 font-bold block uppercase tracking-wider">PARENT MOBILE</span>
                        <span className="font-semibold text-gray-900">+91 {formData.mobile}</span>
                      </div>
                      <div>
                        <span className="text-xs text-gray-400 font-bold block uppercase tracking-wider">RESIDENTIAL ADDRESS</span>
                        <span className="text-gray-900">{formData.address}, {formData.city}, {formData. district}</span>
                      </div>
                      <div>
                        <span className="text-xs text-gray-400 font-bold block uppercase tracking-wider">SCHOOL BUS REQUIRED?</span>
                        <span className="font-semibold text-gray-900">
                          {formData.busRequired} {formData.busRequired === 'Yes' && `(Pickup: ${formData.pickupLocation})`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Anti-spam validation */}
                  <div className="bg-amber-500/[0.04] border border-amber-500/15 rounded-xl p-5">
                    <h4 className="text-sm font-bold text-amber-800 flex items-center gap-2 mb-3">
                      <ShieldCheck className="w-4 h-4" />
                      Human Verification Test
                    </h4>
                    
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex items-center bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                        <span className="bg-sky-900 text-white font-mono font-bold tracking-widest text-lg px-5 py-2.5 shadow-inner select-none">
                          {captchaQuestion} = ?
                        </span>
                        <button 
                          type="button" 
                          onClick={generateCaptcha}
                          title="Generate new Captcha"
                          className="bg-gray-200 hover:bg-gray-300 p-3 transition-colors text-gray-600"
                        >
                          <RefreshCw className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex-1 min-w-[150px]">
                        <input
                          type="text"
                          value={userCaptcha}
                          onChange={(e) => {
                            setUserCaptcha(e.target.value.trim());
                            setCaptchaError(false);
                          }}
                          placeholder="Sum/diff result"
                          className={`w-full border rounded-lg p-2.5 outline-none font-bold text-center text-lg ${
                            captchaError ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:ring-2 focus:ring-[#1E3A8A]/20'
                          }`}
                        />
                      </div>
                    </div>
                    {captchaError && (
                      <p className="text-red-500 text-xs mt-2 font-semibold">
                        Incorrect Captcha. Please solve the updated arithmetic verification equation.
                      </p>
                    )}
                  </div>

                  {/* Declaration of consent */}
                  <div className="p-1">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="declaration"
                        checked={formData.declaration}
                        onChange={handleChange}
                        className="w-4.5 h-4.5 text-kvn-primary border-gray-300 rounded focus:ring-kvn-primary mt-0.5"
                      />
                      <span className="text-xs text-gray-500 leading-relaxed font-semibold">
                        I hereby declare that all information furnished is completely correct and valid. I agree that providing falsified details might result in cancellation of my child's admission.
                      </span>
                    </label>
                    {errors.declaration && <p className="text-red-500 text-xs mt-2 font-bold">{errors.declaration}</p>}
                  </div>
                </motion.div>
              )}

              {/* SUCCESS VIEW (Step 6) */}
              {step === 6 && (
                <motion.div
                  key="success-receipt"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-4 print:text-left print:py-0 print:space-y-4"
                >
                  <div className="max-w-md mx-auto space-y-3 print:hidden">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle className="w-10 h-10 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-bold font-display text-gray-900">Application Submitted Successfully</h3>
                    <p className="text-sm text-gray-500">
                      We have processed the registration parameters. A confirmation email and SMS with application details have been dispatched to your parents.
                    </p>
                  </div>

                  {/* Printed Receipt Design */}
                  <div className="bg-white border-2 border-dashed border-[#1E3A8A]/20 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto shadow-sm text-left relative print:border-none print:shadow-none print:p-0">
                    <div className="absolute top-0 right-0 bg-emerald-100 text-emerald-800 px-3 py-1 text-[11px] font-bold rounded-bl-xl tracking-wider uppercase font-mono print:hidden">
                      ADMISSION REGISTERED
                    </div>

                    <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-5">
                      <div>
                        <h4 className="text-xl font-bold font-display text-[#112255]">APPLICATION RECEIPT</h4>
                        <p className="text-xs text-gray-400 font-mono mt-0.5">KAKATIYA VIDYANIKETAN HIGH SCHOOL</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-400 font-bold block uppercase tracking-wider">APPLICATION NO</span>
                        <span className="font-bold text-base text-[#1E3A8A] font-mono">{appId}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs md:text-sm">
                      <div>
                        <span className="text-[10px] text-gray-400 font-bold block uppercase mb-0.5">STUDENT NAME</span>
                        <span className="font-bold text-gray-900">{formData.studentName}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 font-bold block uppercase mb-0.5">APPLYING FOR CLASS</span>
                        <span className="font-bold text-kvn-primary">{formData.applyingClass} (AY {formData.academicYear})</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 font-bold block uppercase mb-0.5">GENDER / DOB</span>
                        <span className="font-semibold text-gray-700">{formData.gender} • {formData.dob}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 font-bold block uppercase mb-0.5">PARENT REPRESENTATIVE</span>
                        <span className="font-semibold text-gray-700">F: {formData.fatherName} / M: {formData.motherName}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 font-bold block uppercase mb-0.5">PRIMARY MOBILE</span>
                        <span className="font-mono text-gray-700">+91 {formData.mobile}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 font-bold block uppercase mb-0.5">BLOOD GROUP</span>
                        <span className="font-semibold text-gray-700">{formData.bloodGroup}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-[10px] text-gray-400 font-bold block uppercase mb-0.5">RESIDENTIAL CORRESPONDENCE</span>
                        <span className="text-gray-700 leading-relaxed font-semibold">
                          {formData.address}, {formData.city}, {formData.district}, AP - {formData.pincode}
                        </span>
                      </div>
                      {formData.busRequired === 'Yes' && (
                        <div className="col-span-2">
                          <span className="text-[10px] text-gray-400 font-bold block uppercase mb-0.5">TRANSPORT ALLOCATION</span>
                          <span className="text-[#1E3A8A] font-bold">
                            ✓ School Bus Routing Assigned (Pickup Location: {formData.pickupLocation})
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center text-[10px] md:text-xs text-gray-500 font-semibold gap-3">
                      <div className="flex items-center gap-1">
                        <Fingerprint className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Receipt generated on: {new Date().toLocaleDateString('en-IN', { hour: 'numeric', minute: 'numeric', second: 'numeric' })} IST</span>
                      </div>
                      <span>Authorized Admission Cell Office</span>
                    </div>
                  </div>

                  {/* Actions (Hidden in Print) */}
                  <div className="flex flex-wrap gap-4 items-center justify-center pt-4 print:hidden">
                    <button
                      type="button"
                      onClick={handlePrint}
                      className="flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-6 py-2.5 rounded-lg text-sm font-bold transition-all"
                    >
                      <Printer className="w-4 h-4" /> Print Application
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const fileContent = JSON.stringify(formData, null, 2);
                        const blob = new Blob([fileContent], { type: 'application/json' });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement('a');
                        link.href = url;
                        link.setAttribute('download', `KVN_${formData.studentName.replace(/\s+/g, '_')}_Admission_Summary.json`);
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }}
                      className="flex items-center gap-2 bg-kvn-primary/10 hover:bg-kvn-primary/20 text-kvn-primary border border-kvn-primary/20 px-6 py-2.5 rounded-lg text-sm font-bold transition-all"
                    >
                      <Download className="w-4 h-4" /> Download Records JSON
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="bg-kvn-primary hover:bg-kvn-primary-light text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md transition-all"
                    >
                      Back to Home
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer Buttons (Hidden in Success Screen and Print) */}
            {step < 6 && (
              <div className="flex justify-between items-center pt-6 border-t border-gray-100 print:hidden shrink-0 mt-6">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={prevStep}
                  className={`flex items-center gap-1.5 px-4 md:px-5 py-2 rounded-lg text-sm font-semibold border transition-all ${
                    step === 1 
                      ? 'border-gray-200 text-gray-300 bg-gray-50 cursor-not-allowed' 
                      : 'border-gray-300 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="flex items-center gap-1.5 bg-[#1E3A8A] hover:bg-[#1E3A8A]/95 text-white px-5 md:px-6 py-2.5 rounded-lg text-sm font-bold shadow-md transition-all"
                  >
                    Next Step <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-6 md:px-8 py-2.5 rounded-lg text-sm font-bold shadow-md transition-all"
                  >
                    ✓ Complete Submission
                  </button>
                )}
              </div>
            )}

          </form>
        </div>
      </motion.div>
    </div>
  );
}
