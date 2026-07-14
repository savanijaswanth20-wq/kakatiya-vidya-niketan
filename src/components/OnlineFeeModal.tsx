import React, { useState } from 'react';
import { X, CreditCard, Landmark, CheckCircle, ChevronRight, AlertCircle, Printer } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockFeesData, FeeRecord } from './FeesAdminModule';

interface OnlineFeeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OnlineFeeModal({ isOpen, onClose }: OnlineFeeModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [studentId, setStudentId] = useState('');
  const [dob, setDob] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [foundRecord, setFoundRecord] = useState<FeeRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const getFeeRecords = (): FeeRecord[] => {
    const saved = localStorage.getItem('kvnFeeRecords');
    return saved ? JSON.parse(saved) : mockFeesData;
  };

  const handleFetchDetails = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (studentId && dob) {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        const records = getFeeRecords();
        const record = records.find(
          r => r.admissionNo.toLowerCase() === studentId.toLowerCase()
        );
        if (record) {
          setFoundRecord(record);
          setStep(2);
        } else {
          setErrorMsg('Invalid Admission Number. Try "KVN2023045" or similar standard keys.');
        }
      }, 1000);
    }
  };

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);

      try {
        const records = getFeeRecords();
        const updatedRecords = records.map(r => {
          if (r.admissionNo.toLowerCase() === studentId.toLowerCase()) {
            const amountPaid = r.totalFee - r.paidFee;
            const newPaid = r.totalFee;
            const newTransactions = [
              ...(r.transactions || []),
              {
                id: 'T' + Math.floor(Math.random() * 9000 + 1000),
                amount: amountPaid,
                date: new Date().toISOString().split('T')[0],
                method: 'Card/UPI (Online Portal)',
                receiptNo: 'KVN-ONL-' + Math.floor(Math.random() * 90000 + 10000)
              }
            ];
            
            const updatedRec = {
              ...r,
              paidFee: newPaid,
              isPaid: true,
              transactions: newTransactions
            };
            setFoundRecord(updatedRec);
            return updatedRec;
          }
          return r;
        });
        localStorage.setItem('kvnFeeRecords', JSON.stringify(updatedRecords));
        window.dispatchEvent(new Event('kvnFeesUpdated'));
      } catch (err) {
        console.error("Failed to update parent online fee payment records:", err);
      }

      setStep(3);
    }, 2000);
  };

  const resetAndClose = () => {
    setStep(1);
    setStudentId('');
    setDob('');
    setErrorMsg('');
    setFoundRecord(null);
    onClose();
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm print:hidden"
        onClick={resetAndClose}
      />
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col print:hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-kvn-primary to-blue-900 p-6 text-white relative flex justify-between items-start">
          <div className="relative z-10 w-full">
            <h2 className="text-xl md:text-2xl font-bold font-display mb-1">
              Online Fee Payment
            </h2>
            <p className="text-blue-100 text-sm">
              Kakatiya Vidya Niketan • Academic Year {currentYear}-{currentYear + 1}
            </p>
          </div>
          <button 
            onClick={resetAndClose}
            className="text-white hover:bg-white/20 p-1 rounded-full transition-colors z-10 shrink-0"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-bl-full pointer-events-none" />
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3">
                  <div className="shrink-0 mt-0.5">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-kvn-primary font-bold text-xs flex items-center justify-center">1</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-900 text-sm">Verify Student Details</h3>
                    <p className="text-xs text-blue-800 mt-1">Please enter the correct admission number and date of birth.</p>
                  </div>
                </div>

                <form onSubmit={handleFetchDetails} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">
                      Admission Number / Student ID
                    </label>
                    <input 
                      type="text" 
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="e.g. KVN2023001"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-kvn-primary focus:ring-1 focus:ring-kvn-primary outline-none transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">
                      Date of Birth
                    </label>
                    <input 
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-kvn-primary focus:ring-1 focus:ring-kvn-primary outline-none transition-all"
                      required
                    />
                  </div>
                  
                  {errorMsg && (
                    <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      {errorMsg}
                    </div>
                  )}
                  
                  <button 
                    type="submit"
                    disabled={isProcessing || !studentId || !dob}
                    className="w-full mt-4 bg-kvn-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-kvn-primary/20 hover:bg-blue-900 transition-colors flex items-center justify-center disabled:opacity-70"
                  >
                    {isProcessing ? 'Verifying...' : 'Fetch Fee Details'}
                    {!isProcessing && <ChevronRight className="w-5 h-5 ml-2" />}
                  </button>
                </form>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="bg-slate-50 border border-gray-100 rounded-2xl p-5 mb-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Student Profile</h3>
                    <button onClick={() => setStep(1)} className="text-xs font-bold text-kvn-primary hover:underline">Change</button>
                  </div>
                  {foundRecord && (
                    <div className="grid grid-cols-2 gap-y-3 text-sm">
                      <div className="text-gray-500">Name:</div><div className="font-bold text-gray-900">{foundRecord.studentName}</div>
                      <div className="text-gray-500">Class:</div><div className="font-bold text-gray-900">{foundRecord.className}</div>
                      <div className="text-gray-500">Admission No:</div><div className="font-bold text-gray-900">{foundRecord.admissionNo}</div>
                    </div>
                  )}
                </div>

                <div className="border border-gray-200 rounded-2xl overflow-hidden">
                  <div className="bg-gray-50 px-5 py-3 border-b border-gray-200">
                    <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Fee Details</h3>
                  </div>
                  {foundRecord && (
                    <div className="p-5 space-y-3">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Fixed Total Fee</span>
                        <span className="font-medium text-gray-900">₹ {foundRecord.totalFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Amount Paid</span>
                        <span className="font-medium text-green-600">₹ {foundRecord.paidFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                        <span className="font-bold text-gray-900">Pending Amount</span>
                        <span className={`font-bold text-lg ${foundRecord.totalFee - foundRecord.paidFee > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                          ₹ {(foundRecord.totalFee - foundRecord.paidFee).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {foundRecord && (foundRecord.totalFee - foundRecord.paidFee) > 0 ? (
                  <div className="pt-2 gap-3 grid grid-cols-1 sm:grid-cols-2">
                    <button 
                      onClick={handlePayment}
                      className="flex-1 bg-kvn-primary text-white font-bold py-3.5 rounded-xl shadow-lg shadow-kvn-primary/20 hover:bg-blue-900 transition-colors flex items-center justify-center group"
                    >
                      <CreditCard className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                      Pay via Card / UPI
                    </button>
                    <button 
                      onClick={handlePayment}
                      className="flex-1 bg-white border-2 border-kvn-primary text-kvn-primary font-bold py-3.5 rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-center group"
                    >
                      <Landmark className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                      Net Banking
                    </button>
                  </div>
                ) : (
                  <div className="pt-2">
                     <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 flex flex-col items-center justify-center text-center">
                       <CheckCircle className="w-8 h-8 text-green-500 mb-2" />
                       <h3 className="font-bold">No Dues Pending</h3>
                       <p className="text-sm mt-1">All fees for this term have been cleared successfully.</p>
                     </div>
                  </div>
                )}
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 flex flex-col items-center text-center space-y-4"
              >
                <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-2">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold font-display text-gray-900">Payment Successful!</h2>
                <p className="text-sm text-gray-600 max-w-sm">
                  Your transaction of <span className="font-bold text-gray-900">₹ {foundRecord ? (foundRecord.totalFee - foundRecord.paidFee).toLocaleString() : ''}</span> was completed successfully. 
                  A receipt has been sent to your registered email address and phone number.
                </p>
                <div className="bg-gray-50 rounded-xl p-4 w-full text-left mt-6 mb-6">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-gray-500">Transaction ID:</span>
                    <span className="font-mono font-bold text-gray-900">TXN{Math.floor(Math.random() * 1000000000)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Date & Time:</span>
                    <span className="font-mono font-bold text-gray-900">{new Date().toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex gap-3 w-full">
                  <button 
                    onClick={resetAndClose}
                    className="flex-1 bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    Close
                  </button>
                  <button 
                    onClick={() => window.print()}
                    className="flex-1 bg-kvn-secondary text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-all shadow-lg shadow-kvn-secondary/20 flex items-center justify-center gap-2"
                  >
                    <Printer className="w-4 h-4" /> Print Receipt
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* HIGH FIDELITY REALTIME PRINT-ONLY RECEIPT */}
      {foundRecord && (
        <div className="hidden print:block text-black bg-white p-8 font-sans max-w-4xl mx-auto text-xs">
          <div className="text-center border-b-2 border-slate-900 pb-5 mb-6">
            <h2 className="text-2xl font-black tracking-tight uppercase leading-none text-slate-950">
              Kakatiya Vidya Niketan High School
            </h2>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black mt-1">
              Affiliated to Board of Secondary Education, Andhra Pradesh • Estd: 1998
            </p>
            <p className="text-[10px] text-slate-400 mt-1">
              Savanis, Guntur Area Corporate Administrative Block • AP, India • Ph: 0863-2234556
            </p>
          </div>

          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold uppercase text-slate-800 tracking-wide">
                OFFICIAL ONLINE PAYMENT RECEIPT
              </h3>
              <p className="text-xs text-slate-400 font-medium">Real-time ERP Generated Digital Copy</p>
            </div>
            <div className="text-right text-xs space-y-1 text-gray-500 font-medium font-sans">
              <p>Receipt No: <span className="font-mono font-bold text-gray-900">KVN-ONLINE-{Math.floor(Math.random() * 89999 + 10000)}</span></p>
              <p>Academic Year: <span className="font-bold text-gray-800 font-sans">2026-2027</span></p>
              <p>Issue Date: <span className="font-bold text-gray-800 font-sans">{new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}</span></p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs mb-6 pb-6 border-b border-gray-100 text-left">
            <div className="space-y-1.5">
              <p className="text-slate-400 uppercase text-[9px] font-extrabold tracking-wider">Student Profile Ledger</p>
              <p className="text-sm font-black text-slate-900">{foundRecord.studentName}</p>
              <p className="font-bold text-slate-500">Student ID Ref: <span className="text-slate-800">{foundRecord.studentId}</span></p>
              <p className="font-bold text-slate-500">Admitted Standard: <span className="text-slate-800">{foundRecord.className}</span></p>
            </div>
            <div className="space-y-1.5 text-right">
              <p className="text-slate-400 uppercase text-[9px] font-extrabold tracking-wider">Contact Credentials</p>
              <p className="font-black text-slate-900">Parent / Guardian Notification</p>
              <p className="font-bold text-slate-500">Email: <span className="text-slate-800">{foundRecord.parentEmail}</span></p>
              <p className="font-bold text-slate-500">Phone No: <span className="text-slate-800">+91 {foundRecord.parentPhone}</span></p>
            </div>
          </div>

          <div className="border border-slate-200/80 rounded-2xl overflow-hidden mt-4 text-xs font-semibold">
            <table className="w-full text-left border-collapse">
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
                    <p className="text-[10px] text-slate-400 mt-0.5">Academic sessions (2026-2027) State curriculum syllabus allocation</p>
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900">₹{foundRecord.totalFee.toLocaleString('en-IN')}</td>
                </tr>
                <tr className="bg-emerald-50/20 font-bold">
                  <td className="px-4 py-3">
                    <p className="text-emerald-700">Amount Deposited in this Transaction (Paid Online)</p>
                    <p className="text-[10px] text-emerald-500">Method: Credit Card / UPI • ID: TXN-{Math.floor(Math.random() * 8999999 + 1000000)}</p>
                  </td>
                  <td className="px-4 py-3 text-right text-emerald-600 font-extrabold">₹{(foundRecord.totalFee - foundRecord.paidFee).toLocaleString('en-IN')}</td>
                </tr>
                <tr className="font-bold text-slate-900 bg-slate-50/50">
                  <td className="px-4 py-3">Cumulative Total Fees Deposited Outward</td>
                  <td className="px-4 py-3 text-right">₹{foundRecord.totalFee.toLocaleString('en-IN')}</td>
                </tr>
                <tr className="font-bold text-emerald-600 bg-emerald-50/10">
                  <td className="px-4 py-3">Remaining Balance Outstanding</td>
                  <td className="px-4 py-3 text-right font-black">₹0 (FULLY PAID)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-100 text-[10px] text-slate-400 leading-normal flex justify-between items-end gap-6 text-left">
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
      )}
    </div>
  );
}
