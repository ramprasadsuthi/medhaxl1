import React, { useState } from 'react';
import { coursesData } from '../data/coursesData';
import { 
  X, 
  CheckCircle2, 
  Sparkles, 
  CreditCard, 
  Lock, 
  ShieldCheck, 
  ArrowRight, 
  Layers, 
  Download, 
  User, 
  Mail, 
  Phone, 
  GraduationCap
} from 'lucide-react';

interface EnrollModalProps {
  initialCourseId?: string;
  onClose: () => void;
}

export const EnrollModal: React.FC<EnrollModalProps> = ({
  initialCourseId = 'java-full-stack',
  onClose
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(initialCourseId);
  const selectedCourse = coursesData.find(c => c.id === selectedCourseId) || coursesData[0];

  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [studentCity, setStudentCity] = useState('');
  const [learningMode, setLearningMode] = useState('Live Interactive Online + LMS Recordings');
  const [paymentPlan, setPaymentPlan] = useState<'full' | 'installment'>('installment');
  const [submitted, setSubmitted] = useState(false);

  const fee = selectedCourse.batchDetails.feeDiscounted;
  const installmentAmount = Math.round(fee / 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative my-6 text-left text-slate-900">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200 pb-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-[10px] font-bold text-[#2F4DA8] uppercase tracking-wider bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
              <Sparkles className="w-3 h-3 text-[#F4B400]" />
              <span>Official Batch Enrollment</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
              Enroll in {selectedCourse.title}
            </h2>
            <p className="text-xs text-slate-600">
              Includes full live classes, daily HD LMS recordings, code repos, and 100% placement support.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-50 text-slate-400 hover:text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 border-2 border-emerald-400 p-6 sm:p-8 rounded-2xl text-center space-y-4 animate-in fade-in">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-slate-900">
              Enrollment Confirmed & LMS Activated!
            </h3>

            <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
              Congratulations <strong className="text-slate-900">{studentName}</strong>! Your seat has been reserved in <strong className="text-[#2F4DA8]">{selectedCourse.title}</strong> starting on <strong className="text-slate-900">{selectedCourse.batchDetails.nextBatchDate}</strong>.
            </p>

            <div className="bg-white p-4 rounded-xl border border-slate-200 max-w-md mx-auto text-left space-y-2 text-xs shadow-xs">
              <div className="text-slate-600">LMS Student ID: <strong className="text-slate-900 font-mono">MXL-STU-{Math.floor(100000 + Math.random() * 900000)}</strong></div>
              <div className="text-slate-600">Temporary Password sent to: <strong className="text-[#2F4DA8]">{studentEmail}</strong></div>
              <div className="text-slate-600">Live Batch Timing: <strong className="text-slate-900">{selectedCourse.batchDetails.timeSlot}</strong></div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => {
                  alert('Official enrollment invoice and LMS onboarding packet downloaded.');
                  onClose();
                }}
                className="w-full sm:w-auto px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-xs"
              >
                <Download className="w-4 h-4 text-[#F4B400]" />
                <span>Download LMS Receipt</span>
              </button>

              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-bold rounded-xl text-xs shadow-md shadow-[#3050B3]/25"
              >
                Go to LMS Classroom
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            
            {/* Course Selector Dropdown */}
            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Select Course Track *
              </label>
              <select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-[#3050B3] font-semibold"
              >
                {coursesData.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} — ₹{c.batchDetails.feeDiscounted.toLocaleString()} (Starts: {c.batchDetails.nextBatchDate})
                  </option>
                ))}
              </select>
            </div>

            {/* Candidate Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3]"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Email Address (for LMS Login) *
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@email.com"
                  value={studentEmail}
                  onChange={(e) => setStudentEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  WhatsApp / Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3]"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  City / Location
                </label>
                <input
                  type="text"
                  placeholder="e.g. Hyderabad, Bengaluru, Pune"
                  value={studentCity}
                  onChange={(e) => setStudentCity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3]"
                />
              </div>
            </div>

            {/* Payment Options */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <label className="block text-slate-700 font-semibold">
                Select Payment Mode:
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  onClick={() => setPaymentPlan('installment')}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    paymentPlan === 'installment'
                      ? 'bg-blue-50/70 border-[#3050B3] text-slate-900 shadow-sm ring-1 ring-[#3050B3]'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold text-slate-900 text-xs">
                    3-Part Easy Installments
                  </div>
                  <div className="text-[#2F4DA8] font-extrabold text-sm mt-1">
                    Pay ₹{installmentAmount.toLocaleString()} today
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Remaining 2 installments over 60 days (0% interest)
                  </div>
                </div>

                <div
                  onClick={() => setPaymentPlan('full')}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    paymentPlan === 'full'
                      ? 'bg-blue-50/70 border-[#3050B3] text-slate-900 shadow-sm ring-1 ring-[#3050B3]'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold text-slate-900 text-xs">
                    One-Time Full Payment
                  </div>
                  <div className="text-emerald-700 font-extrabold text-sm mt-1">
                    Pay ₹{fee.toLocaleString()} (Save extra 10%)
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Instant lifetime LMS pass unlocked
                  </div>
                </div>
              </div>
            </div>

            {/* Trust badge */}
            <div className="flex items-center space-x-2 text-[11px] text-slate-500 pt-2">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>256-Bit SSL Encrypted • 7-Day Money Back Guarantee • Instant LMS Activation</span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-md shadow-[#3050B3]/25 transition-all mt-2"
            >
              <span>
                Confirm Seat & Unlock LMS Classroom
              </span>
              <ArrowRight className="w-4 h-4 text-[#F4B400]" />
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
