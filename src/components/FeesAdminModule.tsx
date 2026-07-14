import React, { useState, useEffect } from 'react';
import { 
  CreditCard, Search, Bell, CheckCircle, Clock, Send, AlertTriangle, 
  Plus, DollarSign, Download, Filter, Mail, MessageSquare, BarChart3, 
  User, Printer, Calendar, FileText, Check, Landmark, Trash2, ArrowRight, 
  Share2, Clipboard, Edit2, AlertCircle 
} from 'lucide-react';
import { CLASSES } from './AdmissionModule';
import { pushRealtimeNotification } from '../utils/notifications';

export interface Transaction {
  id: string;
  amount: number;
  date: string;
  method: string;
  receiptNo: string;
}

export interface FeeRecord {
  studentId: string; // STUXXX
  studentName: string;
  className: string;
  totalFee: number;
  paidFee: number;
  dueDate: string;
  parentEmail: string;
  parentPhone: string;
  emailAlertsCount: number;
  whatsappAlertsCount: number;
  transactions: Transaction[];
  admissionNo: string;
}

export const mockFeesData: FeeRecord[] = [
  {
    studentId: "STU001",
    studentName: "Rahul Kumar",
    className: "Class VII",
    totalFee: 25000,
    paidFee: 20000,
    dueDate: "2026-07-15",
    parentEmail: "parent.rahul@example.com",
    parentPhone: "9876543201",
    emailAlertsCount: 1,
    whatsappAlertsCount: 0,
    transactions: [
      { id: 'T2601', amount: 15000, date: '2026-06-01', method: 'UPI', receiptNo: 'KVN-RCPT-2601' },
      { id: 'T2602', amount: 5000, date: '2026-06-15', method: 'Cash', receiptNo: 'KVN-RCPT-2602' }
    ],
    admissionNo: "STU001"
  },
  {
    studentId: "STU002",
    studentName: "Priya Sharma",
    className: "Class VIII",
    totalFee: 55000,
    paidFee: 55000,
    dueDate: "2026-06-30",
    parentEmail: "parent.priya@example.com",
    parentPhone: "9876543211",
    emailAlertsCount: 0,
    whatsappAlertsCount: 0,
    transactions: [
      { id: 'T2603', amount: 55000, date: '2026-05-20', method: 'Bank Transfer', receiptNo: 'KVN-RCPT-2603' }
    ],
    admissionNo: "STU002"
  },
  {
    studentId: "STU003",
    studentName: "Ananya Gupta",
    className: "Class X",
    totalFee: 65000,
    paidFee: 30000,
    dueDate: "2026-07-10",
    parentEmail: "parent.ananya@example.com",
    parentPhone: "9876543212",
    emailAlertsCount: 2,
    whatsappAlertsCount: 1,
    transactions: [
      { id: 'T2604', amount: 30000, date: '2026-06-10', method: 'Credit Card', receiptNo: 'KVN-RCPT-2604' }
    ],
    admissionNo: "STU003"
  },
  {
    studentId: "STU004",
    studentName: "Karthik Reddy",
    className: "Class IX",
    totalFee: 48000,
    paidFee: 24000,
    dueDate: "2026-07-20",
    parentEmail: "parent.karthik@example.com",
    parentPhone: "9876543213",
    emailAlertsCount: 0,
    whatsappAlertsCount: 0,
    transactions: [
      { id: 'T2605', amount: 24000, date: '2026-06-12', method: 'UPI', receiptNo: 'KVN-RCPT-2605' }
    ],
    admissionNo: "STU004"
  },
  {
    studentId: "STU005",
    studentName: "Sneha Patel",
    className: "Class V",
    totalFee: 35000,
    paidFee: 10000,
    dueDate: "2026-07-25",
    parentEmail: "parent.sneha@example.com",
    parentPhone: "9876543214",
    emailAlertsCount: 1,
    whatsappAlertsCount: 1,
    transactions: [
      { id: 'T2606', amount: 10000, date: '2026-06-05', method: 'Cash', receiptNo: 'KVN-RCPT-2606' }
    ],
    admissionNo: "STU005"
  }
];

export function FeesAdminModule() {
  // Persistence state
  const [feeRecords, setFeeRecords] = useState<FeeRecord[]>(() => {
    const saved = localStorage.getItem('kvnFeeRecords');
    return saved ? JSON.parse(saved) : mockFeesData;
  });

  useEffect(() => {
    localStorage.setItem('kvnFeeRecords', JSON.stringify(feeRecords));
    window.dispatchEvent(new Event('kvnFeesUpdated'));
  }, [feeRecords]);

  // Listen for real-time fee updates from the Firebase synchronizer
  useEffect(() => {
    const handleRemoteUpdate = () => {
      const saved = localStorage.getItem('kvnFeeRecords');
      if (saved) {
        setFeeRecords(prev => {
          if (JSON.stringify(prev) === saved) {
            return prev;
          }
          try {
            return JSON.parse(saved);
          } catch {
            return prev;
          }
        });
      }
    };
    window.addEventListener('kvnFeesUpdated', handleRemoteUpdate);
    return () => {
      window.removeEventListener('kvnFeesUpdated', handleRemoteUpdate);
    };
  }, []);

  // UI Navigation states
  const [activeSubTab, setActiveSubTab] = useState<'dashboard' | 'add-fee' | 'collection' | 'pending' | 'email-alerts' | 'whatsapp-alerts' | 'receipts' | 'history-lookup'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('All');

  // Logs state for reminders activity log
  const [alertLogs, setAlertLogs] = useState<{
    id: string;
    studentName: string;
    type: 'Email' | 'WhatsApp';
    recipient: string;
    timestamp: string;
    status: 'Sent Successfully' | 'Pending';
    detail: string;
  }[]>([]);

  // Feedback notifications (temporary toasts)
  const [toastMsg, setToastMsg] = useState<{ type: 'success' | 'info' | 'error', text: string } | null>(null);

  const triggerToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMsg({ type, text });
    setTimeout(() => setToastMsg(null), 4000);
  };

  // Form states - Add Fee
  const [newStudentId, setNewStudentId] = useState('');
  const [newStudentName, setNewStudentName] = useState('');
  const [newClassName, setNewClassName] = useState(CLASSES[0]);
  const [newTotalFee, setNewTotalFee] = useState(25000);
  const [newPaidFee, setNewPaidFee] = useState(0);
  const [newDueDate, setNewDueDate] = useState('2026-07-15');
  const [newParentEmail, setNewParentEmail] = useState('');
  const [newParentPhone, setNewParentPhone] = useState('');

  // Form states - Payment collector dialog
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [selectedFeeRecord, setSelectedFeeRecord] = useState<FeeRecord | null>(null);
  const [payAmount, setPayAmount] = useState(5000);
  const [payMethod, setPayMethod] = useState('UPI');

  // Form states - Contact Editor
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [editingEmails, setEditingEmails] = useState({ id: '', email: '', phone: '' });

  // Receipt printed preview modal
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
  const [selectedReceiptTx, setSelectedReceiptTx] = useState<{ record: FeeRecord, tx: Transaction } | null>(null);

  // Fee payments history look-up state
  const [lookupStudentId, setLookupStudentId] = useState('');

  // Auto student ID helper on load/add-fee open
  useEffect(() => {
    if (activeSubTab === 'add-fee' && !newStudentId) {
      const nextId = "STU" + String(feeRecords.length + 1).padStart(3, '0');
      setNewStudentId(nextId);
    }
  }, [activeSubTab, feeRecords]);

  // Aggregate statistics calculations
  const totalCollected = feeRecords.reduce((acc, rec) => acc + rec.paidFee, 0);
  const totalDuePending = feeRecords.reduce((acc, rec) => {
    const pending = rec.totalFee - rec.paidFee;
    return acc + (pending > 0 ? pending : 0);
  }, 0);
  const grandTotalAnnual = feeRecords.reduce((acc, rec) => acc + rec.totalFee, 0);
  const collectionPercentage = grandTotalAnnual > 0 ? Math.round((totalCollected / grandTotalAnnual) * 100) : 0;

  // Filter application helper
  const getFilteredRecords = () => {
    return feeRecords.filter(rec => {
      const matchesSearch = 
        rec.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (rec.admissionNo && rec.admissionNo.toLowerCase().includes(searchQuery.toLowerCase())) ||
        rec.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.parentEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (rec.parentPhone && rec.parentPhone.includes(searchQuery));
      
      const matchesClass = classFilter === 'All' || rec.className === classFilter;
      return matchesSearch && matchesClass;
    });
  };

  // 1. Handlers - Add Student Fee Specs
  const handleAddFeeRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentId || !newStudentName || !newParentEmail || !newParentPhone) {
      triggerToast("Please fill all mandatory student fields.", "error");
      return;
    }

    if (feeRecords.some(r => r.studentId.toUpperCase() === newStudentId.toUpperCase())) {
      triggerToast(`Student ID ${newStudentId} already registered context.`, "error");
      return;
    }

    const firstTxHistory: Transaction[] = [];
    if (newPaidFee > 0) {
      firstTxHistory.push({
        id: 'T' + Math.floor(Math.random() * 90000 + 10000),
        amount: Number(newPaidFee),
        date: new Date().toISOString().split('T')[0],
        method: 'UPI',
        receiptNo: `KVN-RCPT-26` + String(feeRecords.length + 10)
      });
    }

    const newRecord: FeeRecord = {
      studentId: newStudentId.toUpperCase(),
      studentName: newStudentName,
      className: newClassName,
      totalFee: Number(newTotalFee),
      paidFee: Number(newPaidFee),
      dueDate: newDueDate,
      parentEmail: newParentEmail,
      parentPhone: newParentPhone,
      emailAlertsCount: 0,
      whatsappAlertsCount: 0,
      transactions: firstTxHistory,
      admissionNo: newStudentId.toUpperCase()
    };

    const updated = [newRecord, ...feeRecords];
    setFeeRecords(updated);
    triggerToast(`Scholar fee enrolled for ${newStudentName}!`);
    setActiveSubTab('dashboard');

    if (newPaidFee > 0 && firstTxHistory.length > 0) {
      setTimeout(() => {
        setSelectedReceiptTx({ record: newRecord, tx: firstTxHistory[0] });
        setIsReceiptModalOpen(true);
      }, 0);
    }

    // Reset controls
    setNewStudentName('');
    setNewStudentId('');
    setNewPaidFee(0);
    setNewTotalFee(25000);
    setNewParentEmail('');
    setNewParentPhone('');
  };

  // 2. Handlers - Record Installment Dues Collection
  const openPayModal = (rec: FeeRecord) => {
    setSelectedFeeRecord(rec);
    const maximumToPay = rec.totalFee - rec.paidFee;
    setPayAmount(maximumToPay > 0 ? maximumToPay : 1000);
    setIsPayModalOpen(true);
  };

  const handleCollectPayment = () => {
    if (!selectedFeeRecord) return;
    const pendingAmount = selectedFeeRecord.totalFee - selectedFeeRecord.paidFee;
    if (payAmount <= 0) {
      triggerToast("Enter a valid payment amount.", "error");
      return;
    }
    if (payAmount > pendingAmount) {
      triggerToast(`Pay limit crossed. Maximum pending is ₹${pendingAmount.toLocaleString('en-IN')}`, "error");
      return;
    }

    const generatedReceipt = `KVN-RCPT-${Math.floor(Math.random() * 89999 + 10000)}`;
    const newTx: Transaction = {
      id: 'T' + Math.floor(Math.random() * 90000 + 10000),
      amount: Number(payAmount),
      date: new Date().toISOString().split('T')[0],
      method: payMethod,
      receiptNo: generatedReceipt
    };

    const updatedRecords = feeRecords.map(rec => {
      if (rec.studentId === selectedFeeRecord.studentId) {
        return {
          ...rec,
          paidFee: rec.paidFee + Number(payAmount),
          transactions: [newTx, ...rec.transactions]
        };
      }
      return rec;
    });

    setFeeRecords(updatedRecords);
    setIsPayModalOpen(false);
    triggerToast(`Payment of ₹${payAmount.toLocaleString('en-IN')} recorded successfully for ${selectedFeeRecord.studentName}!`);
    
    // Automatically trigger receipt preview for convenience
    const matchedRecord = updatedRecords.find(r => r.studentId === selectedFeeRecord.studentId);
    if (matchedRecord) {
      setSelectedReceiptTx({ record: matchedRecord, tx: newTx });
      setIsReceiptModalOpen(true);
    }
  };

  // Delete handler
  const handleDeleteRecord = (id: string) => {
    if (window.confirm("Verify: Are you sure you want to drop this scholar tuition record from ERP database?")) {
      const updated = feeRecords.filter(r => r.studentId !== id);
      setFeeRecords(updated);
      triggerToast("Tuition ledger erased successfully.", "info");
    }
  };

  // Edit Contacts handler
  const openContactEditor = (rec: FeeRecord) => {
    setEditingEmails({ id: rec.studentId, email: rec.parentEmail, phone: rec.parentPhone });
    setIsContactModalOpen(true);
  };

  const handleSaveContacts = () => {
    const updated = feeRecords.map(rec => {
      if (rec.studentId === editingEmails.id) {
        return {
          ...rec,
          parentEmail: editingEmails.email,
          parentPhone: editingEmails.phone
        };
      }
      return rec;
    });
    setFeeRecords(updated);
    setIsContactModalOpen(false);
    triggerToast("Parent notification credentials updated.");
  };

  // 3. Handlers - Send Email Alerts Simulation
  const handleSendEmailAlert = (rec: FeeRecord) => {
    const pendingAmount = rec.totalFee - rec.paidFee;
    if (pendingAmount <= 0) {
      triggerToast(`${rec.studentName} has no pending dues.`, "info");
      return;
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newLog = {
      id: 'LOG-' + Math.floor(Math.random() * 90000 + 10000),
      studentName: rec.studentName,
      type: 'Email' as const,
      recipient: rec.parentEmail,
      timestamp,
      status: 'Sent Successfully' as const,
      detail: `Mail dispatched to ${rec.parentEmail} detailing outstanding bal representing ₹${pendingAmount.toLocaleString('en-IN')}`
    };

    setAlertLogs(prev => [newLog, ...prev]);
    
    // update reminder metrics
    setFeeRecords(prev => prev.map(r => {
      if (r.studentId === rec.studentId) {
        return { ...r, emailAlertsCount: r.emailAlertsCount + 1 };
      }
      return r;
    }));

    // Real-time parent notification dispatch
    pushRealtimeNotification({
      studentAdmissionNo: rec.admissionNo || rec.studentId,
      type: 'Email',
      title: 'Pending Fee Installment Reminder',
      content: `Dear Parent, a friendly reminder that an outstanding fee payment of ₹${pendingAmount.toLocaleString('en-IN')} for your ward ${rec.studentName} is pending. Kindly clear the dues before the deadline. Thank you!`,
    });

    triggerToast(`Sent Due Email reminder to ${rec.studentName}'s Parent: ${rec.parentEmail}!`, "success");
  };

  // Trigger Bulk Emails
  const triggerBulkEmailAlerts = () => {
    const pendingStudents = feeRecords.filter(rec => (rec.totalFee - rec.paidFee) > 0);
    if (pendingStudents.length === 0) {
      triggerToast("No pending dues found in database to remind.", "info");
      return;
    }

    pendingStudents.forEach(st => {
      handleSendEmailAlert(st);
    });
    triggerToast(`Simulated dispatch of ${pendingStudents.length} email reminders to relevant parents!`, "success");
  };

  // 4. Handlers - Send WhatsApp Alerts Simulation & Clipboard copy
  const handleSendWhatsAppAlert = (rec: FeeRecord) => {
    const pendingAmount = rec.totalFee - rec.paidFee;
    if (pendingAmount <= 0) {
      triggerToast(`${rec.studentName} has cleared their dues.`, "info");
      return;
    }

    const waText = `Dear Parent, fee payment of ₹${pendingAmount.toLocaleString('en-IN')} for ${rec.studentName} (${rec.className}) is pending. Kindly pay before the due date. - Kakatiya Vidya Niketan High School`;
    
    // Copy to clipboard simulation
    navigator.clipboard.writeText(waText).catch(() => {});

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newLog = {
      id: 'LOG-' + Math.floor(Math.random() * 90000 + 10000),
      studentName: rec.studentName,
      type: 'WhatsApp' as const,
      recipient: rec.parentPhone,
      timestamp,
      status: 'Sent Successfully' as const,
      detail: `WhatsApp payload dispatched to parent at ${rec.parentPhone}`
    };

    setAlertLogs(prev => [newLog, ...prev]);

    setFeeRecords(prev => prev.map(r => {
      if (r.studentId === rec.studentId) {
        return { ...r, whatsappAlertsCount: r.whatsappAlertsCount + 1 };
      }
      return r;
    }));

    // Real-time parent notification dispatch
    pushRealtimeNotification({
      studentAdmissionNo: rec.admissionNo || rec.studentId,
      type: 'WhatsApp',
      title: 'Fee Payment Pending Alert',
      content: `Dear Parent, fee payment of ₹${pendingAmount.toLocaleString('en-IN')} for ${rec.studentName} (${rec.className}) is pending. Kindly pay before the due date. - Kakatiya Vidya Niketan School Board.`,
    });

    // Generate real popup click URL in new tab as service link convenience
    const apiLink = `https://api.whatsapp.com/send?phone=${rec.parentPhone}&text=${encodeURIComponent(waText)}`;
    triggerToast(`WhatsApp template copied to clipboard! Opening WhatsApp context link...`);
    window.open(apiLink, '_blank');
  };

  return (
    <div className="bg-slate-50 min-h-screen rounded-2xl border border-slate-150 p-4 md:p-8 space-y-6">
      
      {/* Toast Alert popups */}
      {toastMsg && (
        <div className="fixed top-24 right-8 z-[200] max-w-sm w-full bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-700/50 p-4 animate-in slide-in-from-top-6 duration-200">
          <div className="flex items-start gap-3">
            {toastMsg.type === 'success' && <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />}
            {toastMsg.type === 'info' && <Bell className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />}
            {toastMsg.type === 'error' && <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />}
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">System Notification</p>
              <p className="text-sm mt-1 font-medium leading-relaxed">{toastMsg.text}</p>
            </div>
          </div>
        </div>
      )}

      {/* Header section panel */}
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 print:hidden">
        <div>
          <span className="bg-kvn-primary/10 text-kvn-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-block mb-2">Kakatiya ERP Ledger</span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-none flex items-center gap-2">
            💰 Tuition Fee Management
          </h1>
          <p className="text-sm text-slate-500 mt-1.5 font-medium">Add records, track dues, download receipts, and configure parents automatic warnings.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto shrink-0">
          <button 
            onClick={() => setActiveSubTab('add-fee')}
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 bg-kvn-primary hover:bg-orange-600 text-white text-xs font-black uppercase tracking-wider px-5 py-3 rounded-xl transition-all shadow-md shadow-kvn-primary/15"
          >
            <Plus className="w-4 h-4" /> Add Fee Ledger
          </button>
        </div>
      </div>



      {/* Main core multi-view system layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 print:hidden">
        
        {/* Navigation Sidebar Panel */}
        <div className="lg:col-span-1 bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-1 h-fit">
          <p className="text-[10px] font-extrabold uppercase text-slate-400 px-3 mb-2 tracking-widest hidden lg:block">💰 Fee Navigation Management</p>
          <div className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-none snap-x">
            {[
              { id: 'dashboard', label: 'Dashboard & Reports', icon: <BarChart3 className="w-4 h-4 text-slate-500" /> },
              { id: 'add-fee', label: 'Enroll student (Add Fee)', icon: <Plus className="w-4 h-4 text-slate-500" /> },
              { id: 'collection', label: 'Fee Collection Ledger', icon: <CreditCard className="w-4 h-4 text-slate-500" /> },
              { id: 'history-lookup', label: 'Payment History Look-up', icon: <Search className="w-4 h-4 text-slate-500" /> },
              { id: 'pending', label: 'Reminders & Pending lists', icon: <Clock className="w-4 h-4 text-slate-500" /> },
              { id: 'email-alerts', label: 'Email alerts deck', icon: <Mail className="w-4 h-4 text-slate-500" /> },
              { id: 'whatsapp-alerts', label: 'WhatsApp messaging deck', icon: <MessageSquare className="w-4 h-4 text-slate-500" /> },
              { id: 'receipts', label: 'Transactions & Receipts', icon: <FileText className="w-4 h-4 text-slate-500" /> },
            ].map((tab) => {
              const isActive = activeSubTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveSubTab(tab.id as any);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all text-left shrink-0 whitespace-nowrap snap-start ${
                    isActive 
                      ? 'bg-slate-900 text-white shadow-md' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 bg-slate-50/50 lg:bg-transparent'
                  }`}
                >
                  {tab.icon}
                  <span className="flex-1">{tab.label}</span>
                  {tab.id === 'pending' && feeRecords.filter(r => (r.totalFee - r.paidFee) > 0).length > 0 && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${isActive ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-700'}`}>
                      {feeRecords.filter(r => (r.totalFee - r.paidFee) > 0).length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 px-3 hidden lg:block">
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-[10px] font-extrabold text-slate-500 uppercase">Automation services</p>
              <div className="flex items-center gap-2 text-xs text-slate-600 mt-2 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                <span>Port 3000 API Online</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 mt-1 font-medium">
                <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>
                <span>WhatsApp Twilio Gateway Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Center Workstation Component */}
        <div className="lg:col-span-3 space-y-6">

          {/* Search bar inside workstation when applicable */}
          {activeSubTab !== 'dashboard' && activeSubTab !== 'add-fee' && (
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-3 items-center">
              <div className="relative flex-1 w-full">
                <button 
                  type="button"
                  onClick={() => document.getElementById('fees-search-input')?.focus()}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-kvn-primary transition-colors p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-kvn-primary/20"
                  title="Search records"
                >
                  <Search className="w-4 h-4" />
                </button>
                <input
                  id="fees-search-input"
                  type="text"
                  placeholder="Search student by ID, name or class..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-200/80 rounded-xl focus:ring-2 focus:ring-kvn-primary outline-none text-xs font-semibold text-slate-800"
                />
              </div>
              <div className="flex gap-2 w-full sm:w-auto shrink-0">
                <select
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                  className="bg-slate-50 border border-slate-200 text-xs font-bold rounded-xl px-3 py-2 outline-none text-slate-700 shadow-sm cursor-pointer w-full sm:w-auto"
                >
                  <option value="All">All Grades</option>
                  {CLASSES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {searchQuery || classFilter !== 'All' ? (
                  <button 
                    onClick={() => { setSearchQuery(''); setClassFilter('All'); }}
                    className="text-xs font-bold text-rose-500 hover:text-rose-700 px-2"
                  >
                    Clear Filter
                  </button>
                ) : null}
              </div>
            </div>
          )}

          {/* VIEW 1: DASHBOARD & MONTHLY FEE REPORTS */}
          {activeSubTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Graphical performance metrics */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 leading-tight">📊 Class-wise Fee Collections</h3>
                    <p className="text-xs text-slate-400 mt-1 font-semibold">Real-time tuition metrics comparison visual analysis</p>
                  </div>
                  <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2.5 py-1 rounded-md">ERP Automatic Calculation</span>
                </div>

                {/* Simulated clean custom SVG bars charting representing high performance efficiency without needing heavyweight recharts imports which can throw type issues */}
                <div className="py-6 space-y-4">
                  {CLASSES.map((clsName) => {
                    const classRecords = feeRecords.filter(r => r.className === clsName);
                    const classTotal = classRecords.reduce((sum, r) => sum + r.totalFee, 0);
                    const classPaid = classRecords.reduce((sum, r) => sum + r.paidFee, 0);
                    const percent = classTotal > 0 ? Math.round((classPaid / classTotal) * 100) : 0;
                    
                    return (
                      <div key={clsName} className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs font-bold">
                          <span className="text-slate-800">{clsName} Overview</span>
                          <span className="text-slate-500">
                            ₹{classPaid.toLocaleString('en-IN')} paid / ₹{classTotal.toLocaleString('en-IN')} total 
                            <span className="text-teal-600 ml-1 bg-teal-50 rounded-md px-1.5">{percent}%</span>
                          </span>
                        </div>
                        {/* Custom multi-segment visual progress range bar */}
                        <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden relative border border-slate-200/50">
                          <div 
                            style={{ width: `${percent}%` }}
                            className="bg-gradient-to-r from-teal-500 to-emerald-400 h-full rounded-full transition-all duration-500"
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-slate-100 pt-4 flex flex-wrap gap-4 text-xs font-bold text-slate-500 justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-teal-400 inline-block"></span>
                    <span>Collected Tuition Dues</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-slate-200 inline-block"></span>
                    <span>Pending Target Collections</span>
                  </div>
                  <span className="text-slate-400">Database Context: {feeRecords.length} records</span>
                </div>
              </div>

              {/* Grid of details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Pending Actions Feed reminder */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-black text-slate-900 mb-3 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-orange-500" /> Reminders Quick Actions
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Below students are near or past their default due date but still have pending outstanding tuition balance. Hit send automatically to warn parent communication interfaces.
                    </p>

                    <div className="mt-4 space-y-3 max-h-48 overflow-y-auto">
                      {feeRecords.filter(r => (r.totalFee - r.paidFee) > 0).slice(0, 3).map(st => {
                        const outstanding = st.totalFee - st.paidFee;
                        return (
                          <div key={st.studentId} className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100 hover:bg-slate-100 transition-colors">
                            <div>
                              <p className="text-xs font-bold text-slate-800">{st.studentName}</p>
                              <p className="text-[10px] text-slate-400">{st.studentId} • Dues: <span className="text-rose-500 font-bold">₹{outstanding.toLocaleString('en-IN')}</span></p>
                            </div>
                            <div className="flex gap-1">
                              <button 
                                onClick={() => handleSendEmailAlert(st)}
                                title="Compose automatic email warning"
                                className="p-1 px-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
                              >
                                <Mail className="w-3.5 h-3.5" />
                              </button>
                              <button 
                                onClick={() => handleSendWhatsAppAlert(st)}
                                title="Compose automatic WhatsApp content copy"
                                className="p-1 px-2 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-colors"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                      {feeRecords.filter(r => (r.totalFee - r.paidFee) > 0).length === 0 && (
                        <p className="text-xs text-slate-400 text-center py-6">🎉 Wonderful! All tuition records have been paid or processed.</p>
                      )}
                    </div>
                  </div>

                  <button 
                    onClick={() => setActiveSubTab('pending')}
                    className="mt-4 w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                  >
                    View All Outstanding Ledger Dues <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Simulation Alerts Log running deck */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-black text-slate-900 mb-3 flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-500" /> Alerts Sent History (Session log)
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Dispatched reminder alert history trace triggered from this dashboard session. System records email SMTP & WhatsApp business web-intents automatically.
                    </p>

                    <div className="mt-4 space-y-3.5 max-h-48 overflow-y-auto">
                      {alertLogs.map(log => (
                        <div key={log.id} className="p-2.5 bg-slate-50/70 rounded-xl border border-slate-100 flex items-start gap-3">
                          <span className={`p-1.5 rounded-lg shrink-0 ${log.type === 'Email' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'}`}>
                            {log.type === 'Email' ? <Mail className="w-3.5 h-3.5" /> : <MessageSquare className="w-3.5 h-3.5" />}
                          </span>
                          <div className="overflow-hidden">
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-bold text-slate-800">{log.studentName}</span>
                              <span className="text-[10px] text-slate-400">{log.timestamp}</span>
                            </div>
                            <p className="text-[10px] text-slate-500 truncate mt-0.5">{log.detail}</p>
                          </div>
                        </div>
                      ))}
                      {alertLogs.length === 0 && (
                        <div className="text-center py-10 text-slate-400">
                          <Bell className="w-8 h-8 text-slate-200 mx-auto mb-1.5" />
                          <p className="text-xs">No alerts dispatched during this login period yet.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <button 
                    onClick={() => setActiveSubTab('email-alerts')}
                    className="mt-4 w-full py-2 bg-slate-900 hover:bg-slate-850 text-white rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-lg shadow-slate-900/10"
                  >
                    Configure Advanced Campaign Deck <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          )}


          {/* VIEW 2: ADD STUDENT FEE FORM */}
          {activeSubTab === 'add-fee' && (
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
              <div>
                <h3 className="text-xl font-black text-slate-900">➕ Enroll New Tuition Fee Record</h3>
                <p className="text-xs text-slate-400 mt-1">Configure standard scholastic board tuition schedules and record incoming deposit if applicable.</p>
              </div>

              <form onSubmit={handleAddFeeRecord} className="space-y-6">
                
                <p className="text-xs font-black uppercase text-slate-400 tracking-widest border-b border-slate-100 pb-1">1. Student Scholastic Profile</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-500 mb-1.5">Student ID <span className="text-rose-500 font-bold">*</span></label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. STU001 or KVN202611"
                      value={newStudentId}
                      onChange={(e) => setNewStudentId(e.target.value)}
                      className="w-full border border-slate-250 rounded-xl px-3.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                    />
                    {newStudentId && (
                      <button
                        type="button"
                        onClick={() => {
                          setLookupStudentId(newStudentId);
                          setActiveSubTab('history-lookup');
                        }}
                        className="text-[10px] text-indigo-600 hover:text-indigo-800 hover:underline font-bold mt-1 text-left block"
                      >
                        🔍 Run fee history look-up on "{newStudentId}"
                      </button>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-500 mb-1.5">Full Name of Student <span className="text-rose-500 font-bold">*</span></label>
                    <input
                      type="text"
                      required
                      placeholder="Name of Scholar"
                      value={newStudentName}
                      onChange={(e) => setNewStudentName(e.target.value)}
                      className="w-full border border-slate-250 rounded-xl px-3.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-500 mb-1.5">Standard Class Allocation <span className="text-rose-500 font-bold">*</span></label>
                    <select
                      value={newClassName}
                      onChange={(e) => setNewClassName(e.target.value)}
                      className="w-full border border-slate-250 bg-white rounded-xl px-3.5 py-2 text-xs font-extrabold text-slate-700 focus:ring-2 focus:ring-kvn-primary outline-none cursor-pointer"
                    >
                      {CLASSES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <p className="text-xs font-black uppercase text-slate-400 tracking-widest border-b border-slate-100 pb-1 mt-6">2. Parents Contacts (Essential for Auto Alerts)</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-500 mb-1.5">Parent Email Address <span className="text-rose-500 font-bold">*</span></label>
                    <input
                      type="email"
                      required
                      placeholder="parent.office@example.com"
                      value={newParentEmail}
                      onChange={(e) => setNewParentEmail(e.target.value)}
                      className="w-full border border-slate-250 rounded-xl px-3.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-500 mb-1.5">WhatsApp / Phone Number <span className="text-rose-500 font-bold">*</span></label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-slate-250 bg-slate-50 text-slate-500 text-xs font-bold">+91</span>
                      <input
                        type="tel"
                        required
                        placeholder="10 digit parent number"
                        pattern="[0-9]{10}"
                        value={newParentPhone}
                        onChange={(e) => setNewParentPhone(e.target.value)}
                        className="w-full border border-slate-250 rounded-r-xl px-3.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                      />
                    </div>
                  </div>
                </div>

                <p className="text-xs font-black uppercase text-slate-400 tracking-widest border-b border-slate-100 pb-1 mt-6">3. Fee Pricing Schedule & Deposit</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-500 mb-1.5">Total Annual Fee (₹) <span className="text-rose-500 font-bold">*</span></label>
                    <input
                      type="number"
                      required
                      min="1000"
                      value={newTotalFee}
                      onChange={(e) => {
                        setNewTotalFee(Number(e.target.value));
                        if (newPaidFee > Number(e.target.value)) setNewPaidFee(Number(e.target.value));
                      }}
                      className="w-full border border-slate-250 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-kvn-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-500 mb-1.5">Paid Amount (Initial Credit) (₹)</label>
                    <input
                      type="number"
                      max={newTotalFee}
                      min="0"
                      value={newPaidFee}
                      onChange={(e) => setNewPaidFee(Number(e.target.value))}
                      className="w-full border border-slate-250 rounded-xl px-3.5 py-2 text-xs font-bold text-green-600 focus:ring-2 focus:ring-kvn-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-500 mb-1.5">Payment Due Date <span className="text-rose-500 font-bold">*</span></label>
                    <input
                      type="date"
                      required
                      value={newDueDate}
                      onChange={(e) => setNewDueDate(e.target.value)}
                      className="w-full border border-slate-250 bg-white rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-kvn-primary outline-none"
                    />
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex justify-between items-center text-xs text-slate-600 font-bold">
                  <span>Balance Pending Auto calculation:</span>
                  <span className="text-lg font-black text-orange-600">₹{(newTotalFee - newPaidFee).toLocaleString('en-IN')}</span>
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('dashboard')}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                  >
                    Cancel Action
                  </button>
                  <button
                    type="submit"
                    className="bg-kvn-primary hover:bg-orange-600 px-7 py-2.5 rounded-xl text-xs font-black uppercase text-white transition-all shadow-md shadow-kvn-primary/10"
                  >
                    Commit & Enroll Fee Record
                  </button>
                </div>

              </form>
            </div>
          )}


          {/* VIEW 3: FEE COLLECTION LEDGER */}
          {activeSubTab === 'collection' && (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h3 className="text-lg font-black text-slate-900 leading-none">💳 Fee Collection Ledger</h3>
                <p className="text-xs text-slate-400 mt-1.5">View real-time records, capture incoming payments and update parents contact information.</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700 whitespace-nowrap">
                  <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold">
                    <tr>
                      <th className="px-6 py-4">Student ID / Name</th>
                      <th className="px-6 py-4">Allocated Grade</th>
                      <th className="px-6 py-4 text-right">Fixed Annual Fee</th>
                      <th className="px-6 py-4 text-right">Deposited</th>
                      <th className="px-6 py-4 text-right">Outstanding Bal</th>
                      <th className="px-6 py-4 text-center">Status</th>
                      <th className="px-6 py-4 text-center">Quick Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {getFilteredRecords().map((rec) => {
                      const outstanding = rec.totalFee - rec.paidFee;
                      const isPaid = outstanding <= 0;

                      return (
                        <tr key={rec.studentId} className="hover:bg-slate-50/70 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-bold text-slate-950 flex items-center gap-1.5">
                              {rec.studentName}
                              <button 
                                onClick={() => openContactEditor(rec)}
                                title="Edit Parent details" 
                                className="text-slate-400 hover:text-slate-900"
                              >
                                <Edit2 className="w-3 h-3" />
                              </button>
                            </div>
                            <div className="text-[10px] text-slate-400 font-semibold">{rec.studentId} • Parent: {rec.parentPhone}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md font-bold text-[10px] tracking-wide">
                              {rec.className}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right font-semibold text-slate-900">
                            ₹{rec.totalFee.toLocaleString('en-IN')}
                          </td>
                          <td className="px-6 py-4 text-right font-bold text-emerald-600">
                            ₹{rec.paidFee.toLocaleString('en-IN')}
                          </td>
                          <td className="px-6 py-4 text-right font-extrabold text-orange-600">
                            ₹{outstanding.toLocaleString('en-IN')}
                          </td>
                          <td className="px-6 py-4 text-center">
                            {isPaid ? (
                              <span className="inline-flex items-center gap-1 bg-green-50 text-emerald-700 border border-green-100 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase">
                                <CheckCircle className="w-3 h-3" /> Paid Clear
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase">
                                <Clock className="w-3 h-3" /> Pending
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2 justify-center">
                              {!isPaid ? (
                                <button
                                  onClick={() => openPayModal(rec)}
                                  className="bg-kvn-primary hover:bg-orange-600 text-white font-extrabold text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all shadow-sm"
                                >
                                  Collect Pay
                                </button>
                              ) : (
                                <span className="text-[10px] text-slate-400 font-bold uppercase italic">No Dues</span>
                              )}
                              <button 
                                onClick={() => handleDeleteRecord(rec.studentId)}
                                title="Remove database ledger"
                                className="text-slate-300 hover:text-rose-500 p-1"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}

                    {getFilteredRecords().length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-6 py-12 text-center text-slate-500 font-bold bg-slate-50/50">
                          <AlertTriangle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                          <p>No fee records matched the search filters.</p>
                          <button 
                            onClick={() => { setSearchQuery(''); setClassFilter('All'); }}
                            className="text-xs text-kvn-primary hover:underline mt-1 block"
                          >
                            Reset filters and search query
                          </button>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}


          {/* VIEW 4: PENDING DUES ALERT CENTRAL */}
          {activeSubTab === 'pending' && (
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-50 pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 leading-none">⏳ Pending Student Fee Dues Alert Central</h3>
                  <p className="text-xs text-slate-400 mt-1 font-semibold">Identify underpaid slots and automatically warn parent notification routes.</p>
                </div>
                <button
                  onClick={triggerBulkEmailAlerts}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-black uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all shadow-md"
                >
                  📧 Dispatch Email Alert to All Pending
                </button>
              </div>

              {/* Outstanding metrics banner reminder */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-amber-50/30 p-4 rounded-2xl border border-amber-100/50">
                <div className="flex gap-2 items-center text-xs text-amber-800 font-bold">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  <span>Unpaid Ledgers: {feeRecords.filter(r => (r.totalFee - r.paidFee) > 0).length} Slots</span>
                </div>
                <div className="text-xs text-amber-800 font-bold flex gap-2 items-center">
                  <DollarSign className="w-4 h-4 text-amber-600" />
                  <span>Gross Remainder: ₹{totalDuePending.toLocaleString('en-IN')}</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-normal">
                  Reminders generate beautiful prebuilt customized warning copy. Dispatched in real time.
                </p>
              </div>

              <div className="space-y-3.5">
                {getFilteredRecords()
                  .filter(r => (r.totalFee - r.paidFee) > 0)
                  .map((rec) => {
                    const outstanding = rec.totalFee - rec.paidFee;

                    return (
                      <div key={rec.studentId} className="p-4 rounded-2xl border border-slate-100 hover:border-slate-200 bg-white shadow-sm flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-slate-900">{rec.studentName}</span>
                            <span className="bg-red-50 text-rose-700 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md">
                              ₹{outstanding.toLocaleString('en-IN')} Outstanding
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 font-semibold space-y-0.5">
                            <p>Grade Profile: {rec.className} • ID No: {rec.studentId} • Due by: <span className="font-bold text-slate-800">{rec.dueDate}</span></p>
                            <p className="text-slate-400">Parent Mail: <span className="text-slate-600">{rec.parentEmail}</span> • Phone: <span className="text-slate-600">+91 {rec.parentPhone}</span></p>
                          </div>
                        </div>

                        {/* Reminders trigger panel */}
                        <div className="flex flex-wrap gap-2 w-full md:w-auto shrink-0 border-t md:border-t-0 pt-2 md:pt-0">
                          
                          <button
                            onClick={() => handleSendEmailAlert(rec)}
                            className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl text-xs font-bold transition-all"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Remind Email ({rec.emailAlertsCount})</span>
                          </button>

                          <button
                            onClick={() => handleSendWhatsAppAlert(rec)}
                            className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-xl text-xs font-bold transition-all"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Remind WhatsApp ({rec.whatsappAlertsCount})</span>
                          </button>

                        </div>
                      </div>
                    );
                })}

                {getFilteredRecords().filter(r => (r.totalFee - r.paidFee) > 0).length === 0 && (
                  <div className="text-center py-12 text-slate-400 bg-slate-50 rounded-2xl">
                    <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-2" />
                    <p className="font-bold">Fantastic! All filtered students have 100% completed tuition fees.</p>
                  </div>
                )}
              </div>

            </div>
          )}


          {/* VIEW 5: EMAIL ALERTS DECK */}
          {activeSubTab === 'email-alerts' && (
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6 animate-in fade-in-50 duration-200">
              <div>
                <h3 className="text-xl font-black text-slate-900">📧 Parents Automated Email alerts composer</h3>
                <p className="text-xs text-slate-400 mt-1">Configurable email server interface. Sends an official formatted due notice automatically to parents inbox via SMTP proxy.</p>
              </div>

              {/* Template preview card */}
              <div className="bg-slate-100/60 p-5 rounded-2xl border border-slate-205/50">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                    <span className="w-3 h-3 rounded-full bg-green-400"></span>
                  </div>
                  <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-widest leading-none">Tuition Due Reminder template preview</span>
                </div>

                <div className="space-y-2 text-xs font-semibold text-slate-700 bg-white p-4 rounded-xl border border-slate-150 relative">
                  <div><strong className="text-slate-400">From:</strong> Kakatiya School Accounts Dept &lt;accounts@kvn-school.edu.in&gt;</div>
                  <div><strong className="text-slate-400">Subject:</strong> <span className="text-slate-900 font-bold">Fee due Reminder</span></div>
                  <div className="border-t border-slate-100 my-2 pt-2 text-slate-600 leading-normal space-y-3 font-medium whitespace-normal">
                    <p>Dear Parent,</p>
                    <p>This is a reminder that your child's fee payment of <span className="text-rose-600 font-black">₹5,000</span> is pending.</p>
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 space-y-1 text-slate-700">
                      <p><strong className="text-slate-400">Student Name:</strong> Rahul Kumar</p>
                      <p><strong className="text-slate-400">Class:</strong> VII</p>
                      <p><strong className="text-slate-400">Due Date:</strong> 15-Jul-2026</p>
                    </div>
                    <p>Please clear the dues at the earliest.</p>
                    <div>
                      <p>Regards,</p>
                      <p className="font-extrabold text-slate-800">Kakatiya Vidya Niketan High School</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bulk emails panel */}
              <div className="bg-slate-900 p-6 rounded-2xl text-white space-y-4 shadow-xl shadow-slate-900/10">
                <h4 className="font-black text-sm uppercase tracking-wider text-rose-400">🎯 Automated Batch Campaign Dispatcher</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                  Clicking the automated dispatch trigger will scan all active student records under-paid, construct parents customized payload arrays, and route them sequentially.
                </p>
                <div className="flex flex-wrap gap-4 items-center justify-between pt-2">
                  <div className="text-xs font-bold text-slate-300">
                    Outstanding ledger count: <strong className="text-white text-base ml-1">{feeRecords.filter(r => (r.totalFee - r.paidFee) > 0).length} Parents</strong>
                  </div>
                  <button
                    onClick={triggerBulkEmailAlerts}
                    className="bg-kvn-primary hover:bg-orange-600 text-white text-xs font-black uppercase tracking-wider px-5 py-3 rounded-xl transition-all"
                  >
                    🚀 Trigger Official Bulk Emails
                  </button>
                </div>
              </div>

              {/* Grid of students specifically for emails */}
              <div className="space-y-2 pt-2">
                <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">Configure Individual email compostures</h4>
                {feeRecords.filter(r => (r.totalFee - r.paidFee) > 0).map(rec => (
                  <div key={rec.studentId} className="flex justify-between items-center p-3 bg-white hover:bg-slate-50 rounded-xl border border-slate-100">
                    <div>
                      <p className="text-xs font-bold text-slate-800">{rec.studentName} ({rec.className})</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Parent Email: <strong className="text-slate-600">{rec.parentEmail}</strong> • Outstanding bal: <strong className="text-orange-600">₹{(rec.totalFee - rec.paidFee).toLocaleString('en-IN')}</strong></p>
                    </div>
                    <button
                      onClick={() => handleSendEmailAlert(rec)}
                      className="px-3.5 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                    >
                      <Send className="w-3 h-3" /> Remind Parent
                    </button>
                  </div>
                ))}
              </div>

            </div>
          )}


          {/* VIEW 6: WHATSAPP ALERTS DECK */}
          {activeSubTab === 'whatsapp-alerts' && (
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
              <div>
                <h3 className="text-xl font-black text-slate-900">💬 Parent WhatsApp warnings generator</h3>
                <p className="text-xs text-slate-400 mt-1">Directly trigger Twilio integration sandbox or official WhatsApp Cloud API templates. Below is the approved template representation.</p>
              </div>

              {/* Messaging preview template */}
              <div className="bg-emerald-500/10 p-5 rounded-2xl border border-emerald-500/20 max-w-lg">
                <div className="flex gap-2 items-center text-xs font-bold text-emerald-800 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span>Approved School Template Payload</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-emerald-100 text-xs font-semibold text-slate-700 leading-normal relative before:content-[''] before:absolute before:-left-2 before:top-4 before:border-y-8 before:border-y-transparent before:border-r-8 before:border-r-white">
                  Dear Parent, fee payment of <strong className="text-rose-600">₹5,000</strong> for <strong className="text-slate-900">Rahul Kumar</strong> (Class VII) is pending. Kindly pay before the due date. - Kakatiya Vidya Niketan High School
                </div>
              </div>

              {/* Alert list cards with quick launch triggers */}
              <div className="space-y-3.5 pt-4">
                <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">Dispense outstanding scholars WhatsApp copies</h4>
                {feeRecords.filter(r => (r.totalFee - r.paidFee) > 0).map(rec => {
                  const outstanding = rec.totalFee - rec.paidFee;
                  const customText = `Dear Parent, fee payment of ₹${outstanding.toLocaleString('en-IN')} for ${rec.studentName} (${rec.className}) is pending. Kindly pay before the due date. - Kakatiya Vidya Niketan High School`;

                  return (
                    <div key={rec.studentId} className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-800">{rec.studentName} ({rec.className})</span>
                          <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold">{rec.studentId}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1">Pending Balance: <strong className="text-orange-600">₹{outstanding.toLocaleString('en-IN')}</strong> • Parents Mobile: <strong className="text-slate-700">+91 {rec.parentPhone}</strong></p>
                        <p className="text-[10px] text-slate-400 font-semibold mt-2 border-l-2 border-slate-200 pl-2 bg-white p-1 rounded-sm italic truncate">"{customText}"</p>
                      </div>

                      <div className="flex gap-2 w-full sm:w-auto shrink-0 mt-2 sm:mt-0">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(customText);
                            triggerToast("Template copied successfully to clipboard!");
                          }}
                          className="flex-1 sm:flex-initial p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1"
                          title="Copy to clipboard layout"
                        >
                          <Clipboard className="w-3.5 h-3.5" /> Copy Text
                        </button>
                        <button
                          onClick={() => handleSendWhatsAppAlert(rec)}
                          className="flex-1 sm:flex-initial p-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/10"
                        >
                          <MessageSquare className="w-3.5 h-3.5" /> Launch Chat
                        </button>
                      </div>
                    </div>
                  );
                })}

                {feeRecords.filter(r => (r.totalFee - r.paidFee) > 0).length === 0 && (
                  <p className="text-xs text-slate-400 text-center py-10">No pending dues requiring WhatsApp reminders.</p>
                )}
              </div>

            </div>
          )}


          {/* VIEW 7: TRANSACTIONS & RECEIPTS */}
          {activeSubTab === 'receipts' && (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h3 className="text-lg font-black text-slate-900 leading-none">📄 Transaction History & Fee Receipts</h3>
                <p className="text-xs text-slate-400 mt-1.5 font-semibold">Standard printable high-resolution coupon generation registry of active school finances.</p>
              </div>

              <div className="overflow-x-auto text-xs font-semibold text-slate-700">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100 text-slate-500">
                    <tr>
                      <th className="px-6 py-4">Receipt No.</th>
                      <th className="px-6 py-4">Transaction Date</th>
                      <th className="px-6 py-4">Student Info</th>
                      <th className="px-6 py-4">Payment Method</th>
                      <th className="px-6 py-4 text-right">Credit Amount</th>
                      <th className="px-6 py-4 text-center">Receipts Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {getFilteredRecords().flatMap(rec => 
                      rec.transactions.map(tx => ({ rec, tx }))
                    ).map(({ rec, tx }) => (
                      <tr key={tx.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="px-6 py-4 font-bold text-slate-900">{tx.receiptNo}</td>
                        <td className="px-6 py-4">{tx.date}</td>
                        <td className="px-6 py-4">
                          <div className="font-bold text-slate-800">{rec.studentName}</div>
                          <div className="text-[10px] text-slate-400">{rec.studentId} • {rec.className}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md font-bold text-[10px] uppercase">
                            {tx.method}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right font-black text-emerald-600">
                          ₹{tx.amount.toLocaleString('en-IN')}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => {
                              setSelectedReceiptTx({ record: rec, tx });
                              setIsReceiptModalOpen(true);
                            }}
                            className="bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-lg transition-all"
                          >
                            Generate Receipt
                          </button>
                        </td>
                      </tr>
                    ))}
                    {getFilteredRecords().flatMap(rec => rec.transactions).length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-slate-500 font-bold bg-slate-50/50">
                          No transactions completed yet. Record student collections.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* VIEW 8: DETAILED FEE PAYMENT HISTORY LOOK-UP */}
          {activeSubTab === 'history-lookup' && (
            <div className="space-y-6 animate-in fade-in duration-200 text-left">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-left">
                <h3 className="text-lg font-black text-slate-900 leading-none mb-2">🔍 Student Fee History & Ledger Run-Search</h3>
                <p className="text-xs text-slate-400 font-semibold mb-6">Enter or select any registered Admission Number or Student ID to pull real-time cash payment registries and receipt timeline lists.</p>

                {/* Lookup controllers */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-extrabold text-slate-500 mb-1.5">Select Student from Ledger or Type ID</label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <select
                        value={lookupStudentId}
                        onChange={(e) => setLookupStudentId(e.target.value)}
                        className="flex-1 bg-slate-50 border border-slate-200 text-xs font-bold rounded-xl px-3 py-2.5 outline-none text-slate-700 shadow-sm cursor-pointer"
                      >
                        <option value="">-- Choose student --</option>
                        {feeRecords.map((rec) => (
                          <option key={rec.studentId} value={rec.studentId}>
                            {rec.studentName} ({rec.className} • {rec.studentId})
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Or search by ID e.g. STU001 or KVN..."
                        value={lookupStudentId}
                        onChange={(e) => setLookupStudentId(e.target.value)}
                        className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <button
                      onClick={() => {
                        if (!lookupStudentId) {
                          triggerToast("Please input or choose a Student ID first.", "error");
                          return;
                        }
                        const found = feeRecords.find(
                          r => r.studentId.toUpperCase() === lookupStudentId.toUpperCase() ||
                               (r.admissionNo && r.admissionNo.toUpperCase() === lookupStudentId.toUpperCase())
                        );
                        if (found) {
                          setLookupStudentId(found.studentId);
                          triggerToast(`Successfully pulled ledger of ${found.studentName}!`);
                        } else {
                          triggerToast("Student ID not found in current Fee registry.", "error");
                        }
                      }}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold uppercase tracking-wider py-3.5 px-4 rounded-xl transition-all"
                    >
                      Retrieve History
                    </button>
                  </div>
                </div>
              </div>

              {/* Display history details if a matching record is found */}
              {(() => {
                const matchedRecord = feeRecords.find(
                  r => r.studentId.toUpperCase() === lookupStudentId.toUpperCase() ||
                       (r.admissionNo && r.admissionNo.toUpperCase() === lookupStudentId.toUpperCase())
                );

                if (!matchedRecord) {
                  return (
                    <div className="bg-slate-50 border border-dashed border-slate-300 rounded-3xl p-10 text-center text-slate-500 font-bold">
                      <Search className="w-10 h-10 mx-auto text-slate-400 mb-3" />
                      <p className="text-sm text-slate-700">Enter a valid Registration ID or select a student from the drop-down list to load details.</p>
                      <p className="text-xs text-slate-400 font-normal mt-1">Hint: Try searching for "STU001", "STU002", "STU003", or match grade admission credentials.</p>
                    </div>
                  );
                }

                const outstanding = matchedRecord.totalFee - matchedRecord.paidFee;
                const isPaid = outstanding <= 0;

                return (
                  <div className="space-y-6">
                    {/* General Summary of current accounts */}
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-6 items-center text-left">
                      <div className="md:col-span-2 space-y-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${isPaid ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                          {isPaid ? "Paid Off" : "Due Balance Pending"}
                        </span>
                        <h2 className="text-2xl font-black text-slate-900">{matchedRecord.studentName}</h2>
                        <div className="text-xs text-slate-500 font-semibold space-y-1">
                          <p>Admission No / ID: <span className="text-slate-800 font-bold">{matchedRecord.studentId}</span></p>
                          <p>Grade Class: <span className="text-slate-800 font-bold">{matchedRecord.className}</span></p>
                          <p>Parent contact: <span className="text-slate-800 font-bold">{matchedRecord.parentPhone} • {matchedRecord.parentEmail}</span></p>
                        </div>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 text-center">
                        <p className="text-[10px] font-extrabold text-slate-400 uppercase">Paid Tuition</p>
                        <p className="text-xl font-bold text-emerald-600 mt-1">₹{matchedRecord.paidFee.toLocaleString('en-IN')}</p>
                        <p className="text-[9px] text-slate-400 font-bold mt-1">Of ₹{matchedRecord.totalFee.toLocaleString('en-IN')}</p>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 text-center">
                        <p className="text-[10px] font-extrabold text-slate-400 uppercase">Outstanding Balance</p>
                        <p className="text-xl font-bold text-rose-500 mt-1">₹{outstanding.toLocaleString('en-IN')}</p>
                        <p className="text-[9px] text-slate-400 font-bold mt-1">Due Date: {matchedRecord.dueDate}</p>
                      </div>
                    </div>

                    {/* Timeline of payments */}
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4 text-left">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">🗓️ Chronological Payment Ledger Timeline</h4>
                        <button
                          onClick={() => {
                            window.print();
                          }}
                          className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-all"
                        >
                          <Printer className="w-3.5 h-3.5" /> Print Statement
                        </button>
                      </div>

                      <div className="relative border-l-2 border-slate-100 pl-6 ml-3 space-y-6 py-2">
                        {matchedRecord.transactions && matchedRecord.transactions.length > 0 ? (
                          matchedRecord.transactions.map((tx) => (
                            <div key={tx.id} className="relative">
                              {/* Marker */}
                              <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow-sm flex items-center justify-center">
                                <span className="w-1.5 h-1.5 rounded-full bg-white block"></span>
                              </div>

                              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 hover:border-slate-300 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div>
                                  <div className="flex items-center gap-2 font-display">
                                    <span className="text-xs font-bold text-slate-900">{tx.receiptNo}</span>
                                    <span className="bg-emerald-50 text-emerald-700 text-[9px] font-bold px-2 py-0.5 rounded uppercase">{tx.method}</span>
                                  </div>
                                  <p className="text-[10px] text-slate-400 mt-1">Authorized deposit settled successfully on: <strong>{tx.date}</strong></p>
                                </div>
                                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
                                  <div className="text-right">
                                    <span className="text-[10px] font-extrabold text-slate-400">CREDIT</span>
                                    <p className="text-xs font-extrabold text-emerald-600">₹{tx.amount.toLocaleString('en-IN')}</p>
                                  </div>
                                  <button
                                    onClick={() => {
                                      setSelectedReceiptTx({ record: matchedRecord, tx });
                                      setIsReceiptModalOpen(true);
                                    }}
                                    className="bg-slate-900 hover:bg-slate-800 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-lg transition-all"
                                  >
                                    View Receipt
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center text-slate-400 py-6 text-xs font-semibold">
                            No payment transactions recorded yet in the digital ledger registry.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

        </div>
      </div>


      {/* MODAL WINDOW 1: RECORD NEW PAYMENT COLLECTOR */}
      {isPayModalOpen && selectedFeeRecord && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            <div className="bg-slate-900 p-6 text-white flex items-start gap-3">
              <div className="bg-white/10 p-3 rounded-full mt-1.5">
                <CreditCard className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <h3 className="text-xl font-black">Record Tuition Payment</h3>
                <p className="text-slate-400 text-xs mt-1">Configure installments for student ledger details</p>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs font-semibold text-slate-700 space-y-2">
                <p className="flex justify-between"><span>Scholar Name:</span> <strong className="text-slate-900">{selectedFeeRecord.studentName}</strong></p>
                <p className="flex justify-between"><span>Grade Stream:</span> <strong className="text-slate-800">{selectedFeeRecord.className}</strong></p>
                <p className="flex justify-between"><span>Total Annual Fixed:</span> <strong className="text-slate-800">₹{selectedFeeRecord.totalFee.toLocaleString('en-IN')}</strong></p>
                <p className="flex justify-between border-t border-slate-200 pt-2 mt-2">
                  <span>Balance Pending Bal:</span> 
                  <strong className="text-rose-600 font-extrabold">₹{(selectedFeeRecord.totalFee - selectedFeeRecord.paidFee).toLocaleString('en-IN')}</strong>
                </p>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-1.5">Amount Dispatched (₹)</label>
                <input
                  type="number"
                  max={selectedFeeRecord.totalFee - selectedFeeRecord.paidFee}
                  min="1"
                  value={payAmount}
                  onChange={(e) => setPayAmount(Number(e.target.value))}
                  className="w-full border border-slate-250 rounded-xl px-3.5 py-2.5 text-sm font-black text-slate-900 focus:ring-2 focus:ring-kvn-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-1.5">Collection Mode Channel</label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value)}
                  className="w-full border border-slate-250 bg-white rounded-xl px-3.5 py-2.5 text-xs font-extrabold text-slate-700 focus:ring-2 focus:ring-kvn-primary outline-none"
                >
                  <option value="UPI">UPI (GooglePay / PhonePe / Paytm)</option>
                  <option value="Cash">Cash Counter Deposit</option>
                  <option value="Bank Transfer">Bank Transfer (NEFT / IMPS)</option>
                  <option value="Credit Card">Credit / Debit Card swipe</option>
                </select>
              </div>

              <div className="flex gap-3 justify-end pt-3">
                <button
                  type="button"
                  onClick={() => setIsPayModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleCollectPayment}
                  className="bg-kvn-primary hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-kvn-primary/10"
                >
                  Confirm Credit Ledger
                </button>
              </div>
            </div>

          </div>
        </div>
      )}


      {/* MODAL WINDOW 2: EDIT PARENTS CONTACT INFORMATION */}
      {isContactModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden animate-in fade-in zoom-in-05 duration-200">
            <div className="bg-white p-6 border-b border-slate-100">
              <h3 className="text-base font-black text-slate-900">✏️ Update Parent Contact Profile</h3>
              <p className="text-xs text-slate-400 mt-1">Required fields to trigger immediate alerts payload correctly</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-1.5">Parent Email Address</label>
                <input
                  type="email"
                  value={editingEmails.email}
                  onChange={(e) => setEditingEmails({ ...editingEmails, email: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-1.5">WhatsApp Mobile No.</label>
                <input
                  type="tel"
                  value={editingEmails.phone}
                  onChange={(e) => setEditingEmails({ ...editingEmails, phone: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-kvn-primary outline-none"
                />
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  onClick={() => setIsContactModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveContacts}
                  className="bg-slate-900 hover:bg-slate-850 text-white px-5 py-2 rounded-xl text-xs font-bold"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* MODAL WINDOW 3: ULTRA HIGH FIDELITY TRANSACTIONS RECEIPT PREVIEW (PRINT COMPATIBLE) */}
      {isReceiptModalOpen && selectedReceiptTx && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center z-[150] p-4 overflow-y-auto print:absolute print:inset-0 print:bg-white print:p-0 print:m-0 print:w-full print:h-full print:z-[200]">
          <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl my-8 overflow-hidden animate-in fade-in zoom-in-95 duration-200 print:shadow-none print:my-0 print:w-full print:rounded-none print:border-none print:transform-none print:absolute print:inset-0 print:z-[201] print:bg-white print:p-0 print:m-0">
            
            {/* Modal control bar */}
            <div className="bg-slate-950 p-4 px-6 text-white flex justify-between items-center border-b border-slate-800 print:hidden">
              <span className="text-xs font-black uppercase tracking-widest text-teal-400">Official KVN Receipt Generator</span>
              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="p-1 px-3 bg-teal-500 hover:bg-teal-600 text-slate-950 rounded-lg text-xs font-extrabold flex items-center gap-1 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" /> Print Receipt
                </button>
                <button
                  onClick={() => setIsReceiptModalOpen(false)}
                  className="p-1 px-2.5 text-slate-400 hover:text-white rounded-lg text-xs font-bold transition-all"
                >
                  Close Window
                </button>
              </div>
            </div>

            {/* HIGH FIDELITY PRINT SURFACE (Styled beautifully as actual billing coupon) */}
            <div id="school-receipt-container" className="p-8 space-y-6 md:p-10 font-sans text-slate-700 bg-white">
              
              {/* Receipt Header */}
              <div className="text-center space-y-1.5 border-b-2 border-slate-900 pb-5">
                <h2 className="text-xl md:text-2xl font-black text-slate-950 tracking-tight uppercase leading-none">
                  Kakatiya Vidya Niketan High School
                </h2>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">
                  Affiliated to Board of Secondary Education, Andhra Pradesh • Estd: 1998
                </p>
                <p className="text-[10px] text-slate-400 font-bold">
                  Savanis, Guntur Area Corporate Administrative Block • AP, India • Ph: 0863-2234556
                </p>
              </div>

              {/* Title ribbon */}
              <div className="flex justify-between items-center bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs">
                <span className="font-extrabold text-slate-500">RECEIPT NO: <strong className="text-slate-900">{selectedReceiptTx.tx.receiptNo}</strong></span>
                <span className="font-extrabold text-slate-500">DATE: <strong className="text-slate-900">{selectedReceiptTx.tx.date}</strong></span>
              </div>

              {/* Patient/student meta profile credentials */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-1.5">
                  <p className="text-slate-400 uppercase text-[9px] font-extrabold tracking-wider">Student Profile Ledger</p>
                  <p className="text-sm font-black text-slate-900">{selectedReceiptTx.record.studentName}</p>
                  <p className="font-bold text-slate-500">Student ID Ref: <span className="text-slate-800">{selectedReceiptTx.record.studentId}</span></p>
                  <p className="font-bold text-slate-500">Admitted Standard: <span className="text-slate-800">{selectedReceiptTx.record.className}</span></p>
                </div>
                <div className="space-y-1.5 text-right">
                  <p className="text-slate-400 uppercase text-[9px] font-extrabold tracking-wider">Contact Credentials</p>
                  <p className="font-black text-slate-900">Parent / Guardian Notification</p>
                  <p className="font-bold text-slate-500">Email: <span className="text-slate-800">{selectedReceiptTx.record.parentEmail}</span></p>
                  <p className="font-bold text-slate-500">WhatsApp No: <span className="text-slate-800">+91 {selectedReceiptTx.record.parentPhone}</span></p>
                </div>
              </div>

              {/* Structured Bill table calculations */}
              <div className="border border-slate-200/80 rounded-2xl overflow-hidden mt-4 text-xs font-semibold">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                    <tr>
                      <th className="px-4 py-3">Tuition Fee Description</th>
                      <th className="px-4 py-3 text-right">Amount (INR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-4 py-3">
                        <p className="font-extrabold text-slate-900">Standard Annual Consolidated Term Fees</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 mt-0.5">Academic sessions (2026-2027) State curriculum syllabus allocation</p>
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-slate-900">₹{selectedReceiptTx.record.totalFee.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="bg-emerald-50/20 font-bold">
                      <td className="px-4 py-3">
                        <p className="text-emerald-700">Amount Deposited in this Transaction</p>
                        <p className="text-[10px] text-emerald-500">Method: <span className="font-extrabold">{selectedReceiptTx.tx.method}</span> • ID: {selectedReceiptTx.tx.id}</p>
                      </td>
                      <td className="px-4 py-3 text-right text-emerald-600 font-extrabold">₹{selectedReceiptTx.tx.amount.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="font-bold text-slate-900 bg-slate-50/50">
                      <td className="px-4 py-3">Cumulative Total Fees Deposited Outward</td>
                      <td className="px-4 py-3 text-right">₹{selectedReceiptTx.record.paidFee.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="font-bold text-orange-600 bg-amber-50/10">
                      <td className="px-4 py-3">Remaining Balance Dues Balance Outstanding</td>
                      <td className="px-4 py-3 text-right font-black">
                        ₹{(selectedReceiptTx.record.totalFee - selectedReceiptTx.record.paidFee).toLocaleString('en-IN')}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Payment conditions disclaimer and signatures layout */}
              <div className="pt-6 border-t border-slate-100 text-[10px] text-slate-400 leading-normal flex justify-between items-end gap-6">
                <div className="max-w-xs space-y-1">
                  <p className="font-extrabold text-slate-500 uppercase">General Policy conditions:</p>
                  <p>1. Academic board tuition transactions represent final settlement context.</p>
                  <p>2. Simulated printed receipt is official. Verified by standard accounting portals.</p>
                </div>
                <div className="text-center space-y-8 w-44">
                  <p className="font-extrabold text-slate-900 uppercase underline text-[9px]">Authorized Finance Seal</p>
                  <div className="border-t border-slate-350 pt-1.5 text-slate-700 font-black">
                    KVN Accounts Dept
                  </div>
                </div>
              </div>

            </div>

             {/* Close actions bottom */}
            <div className="bg-slate-50 p-4 px-6 flex justify-between items-center text-xs font-bold border-t border-slate-150 print:hidden">
              <span className="text-slate-400">PDF/PRINT Layout Preview</span>
              <button 
                onClick={() => setIsReceiptModalOpen(false)}
                className="py-2 px-5 bg-slate-200 hover:bg-slate-300 rounded-xl text-slate-800"
              >
                Done / Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
