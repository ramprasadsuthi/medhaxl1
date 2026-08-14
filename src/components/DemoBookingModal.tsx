import React, { useState } from 'react';
import { coursesData } from '../data/coursesData';
import { 
  X, 
  Sparkles, 
  Play, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Video, 
  ArrowRight,
  User,
  Mail,
  Phone
} from 'lucide-react';

interface DemoBookingModalProps {
  initialCourseId?: string;
  onClose: () => void;
}

export const DemoBookingModal: React.FC<DemoBookingModalProps> = ({
  initialCourseId = 'java-full-stack',
  onClose
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(initialCourseId);
  const selectedCourse = coursesData.find(c => c.id === selectedCourseId) || coursesData[0];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('Tomorrow 7:30 PM IST');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative my-6 text-left text-slate-900">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200 pb-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-[10px] font-bold text-[#2F4DA8] uppercase tracking-wider bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
              <Sparkles className="w-3 h-3 text-[#F4B400]" />
              <span>100% Free Live Interactive Session</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
              Book Free Live Demo Class
            </h2>
            <p className="text-xs text-slate-600">
              Interact directly with the Lead Trainer, see live coding demos, and ask your questions.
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
              Free Demo Seat Confirmed!
            </h3>

            <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
              Hi <strong className="text-slate-900">{name}</strong>, your seat for the <strong className="text-[#2F4DA8]">{selectedCourse.title}</strong> Free Live Demo has been reserved for <strong className="text-slate-900">{preferredSlot}</strong>.
            </p>

            <div className="bg-white p-4 rounded-xl border border-slate-200 max-w-md mx-auto text-left space-y-2 text-xs shadow-xs">
              <div className="text-slate-600">Meeting Platform: <strong className="text-emerald-700 font-bold">Google Meet / Zoom Live</strong></div>
              <div className="text-slate-600">Join Link sent to: <strong className="text-[#2F4DA8]">{email}</strong></div>
              <div className="text-slate-600">WhatsApp Reminder: <strong className="text-slate-900">{phone}</strong></div>
            </div>

            <div className="pt-2">
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-bold rounded-xl text-xs shadow-md shadow-[#3050B3]/25"
              >
                Done & Return to Site
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            
            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Select Course for Demo Class *
              </label>
              <select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-[#3050B3] font-semibold"
              >
                {coursesData.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} (Trainer: {c.batchDetails.instructor})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Priya Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3]"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3]"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Preferred Demo Time Slot *
              </label>
              <select
                value={preferredSlot}
                onChange={(e) => setPreferredSlot(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-[#3050B3]"
              >
                <option value="Tomorrow 7:30 PM IST (Evening Slot)">Tomorrow 7:30 PM IST (Evening Slot)</option>
                <option value="This Saturday 10:00 AM IST (Weekend Morning)">This Saturday 10:00 AM IST (Weekend Morning)</option>
                <option value="This Sunday 11:30 AM IST (Weekend Special)">This Sunday 11:30 AM IST (Weekend Special)</option>
                <option value="Next Monday 8:00 AM IST (Morning Regular)">Next Monday 8:00 AM IST (Morning Regular)</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-extrabold rounded-xl text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-md shadow-[#3050B3]/25 transition-transform transform active:scale-95"
              >
                <Play className="w-4 h-4 fill-white text-[#F4B400]" />
                <span>Confirm Free Demo Class Seat</span>
              </button>
            </div>

            <p className="text-[11px] text-slate-500 text-center">
              No credit card required. Instant meeting link sent to your WhatsApp & Email.
            </p>
          </form>
        )}

      </div>
    </div>
  );
};
