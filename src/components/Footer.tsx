import React from 'react';
import { NavigationPage } from '../types';
import { 
  GraduationCap, 
  Phone, 
  Mail, 
  MapPin, 
  Award, 
  BookOpen, 
  Video, 
  Briefcase, 
  Calendar, 
  CheckCircle2, 
  ShieldCheck, 
  ExternalLink,
  Heart
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: NavigationPage) => void;
  onOpenEnroll: (courseId?: string) => void;
  onOpenDemo: (courseId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenEnroll,
  onOpenDemo
}) => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-xs font-sans">
      
      {/* Top Value Banner */}
      <div className="bg-slate-800/80 border-b border-slate-700/60 py-8 px-4 sm:px-6">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white">
              Ready to Launch Your High-Growth Career in IT?
            </h3>
            <p className="text-xs text-slate-300">
              Join upcoming live batches or start self-paced learning on the Medha XL LMS platform today.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onOpenDemo()}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-950 text-[#F4B400] border border-amber-500/40 font-bold rounded-xl text-xs flex items-center space-x-1.5 transition-colors shadow-sm"
            >
              <span>Book Free Live Demo</span>
            </button>
            <button
              onClick={() => onOpenEnroll()}
              className="px-5 py-2.5 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-[#3050B3]/30"
            >
              <span>Enroll in Next Batch</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Directory Links */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-left">
          
          {/* Col 1: Brand & Identity (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2F4DA8] via-[#3050B3] to-[#F4B400] p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-[#F4B400]" />
                </div>
              </div>
              <div>
                <span className="text-xl font-black text-white tracking-tight">
                  MEDHA <span className="text-[#F4B400]">XL</span>
                </span>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  IT Trainings • LMS • Internships
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Medha XL is a premier technology learning & LMS ecosystem dedicated to producing job-ready Software Engineers, QA Automation Leads, and Data Analytics professionals through practical live mentorship and 1080p class recordings.
            </p>

            <div className="space-y-2 text-xs text-slate-300 pt-2">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#F4B400] flex-shrink-0" />
                <a href="tel:+919440012890" className="hover:text-white font-mono">
                  +91 94400 12890 / +91 91000 54321
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href="mailto:admissions@medhaxl.com" className="hover:text-white font-mono">
                  admissions@medhaxl.com
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Hitec City Tech Park & Ameerpet Hub, Hyderabad | Whitefield, Bengaluru</span>
              </div>
            </div>
          </div>

          {/* Col 2: In-Demand IT Courses */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              IT Training Tracks
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-[#F4B400] transition-colors">
                  Java Full Stack (Spring Boot)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-[#F4B400] transition-colors">
                  Core Java Masterclass
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-[#F4B400] transition-colors">
                  Python with AI & GenAI
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-[#F4B400] transition-colors">
                  Playwright Test Automation
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-[#F4B400] transition-colors">
                  Selenium WebDriver with Java
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-[#F4B400] transition-colors">
                  Python for Data Analytics
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-[#F4B400] transition-colors">
                  Advanced Excel & Power BI
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-[#F4B400] transition-colors">
                  IT Foundation for Non-IT
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-[#F4B400] transition-colors">
                  Generative AI & LLM Tools
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services & Offerings */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Services & Programs
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('internships')} className="hover:text-[#F4B400] transition-colors">
                  Live Project Internships (2-6M)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('college')} className="hover:text-[#F4B400] transition-colors">
                  College Technical Bootcamps
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('corporate')} className="hover:text-[#F4B400] transition-colors">
                  Corporate Enterprise Training
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('lms')} className="hover:text-[#F4B400] transition-colors">
                  Student LMS Classroom Portal
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('batches')} className="hover:text-[#F4B400] transition-colors">
                  Upcoming Live Batch Schedule
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('placements')} className="hover:text-[#F4B400] transition-colors">
                  Placement Records & Drives
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('verify')} className="hover:text-[#F4B400] transition-colors">
                  Verify Student Certificate
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: LMS & Student Resources */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Student LMS Hub
            </h4>
            <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700 space-y-2.5 shadow-sm">
              <div className="flex items-center space-x-2 text-white font-bold">
                <Video className="w-4 h-4 text-[#F4B400]" />
                <span>Class Recording Player</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Stream 1080p recorded lectures, download module notes, and submit code assignments.
              </p>
              <button
                onClick={() => onNavigate('lms')}
                className="w-full py-2 bg-[#3050B3] hover:bg-[#2F4DA8] text-white rounded-lg font-bold text-[11px] transition-colors shadow-md shadow-[#3050B3]/30"
              >
                Access LMS Classroom →
              </button>
            </div>

            <div className="pt-2 text-[11px] text-slate-400">
              <span>Counseling Desk Hours:</span>
              <div className="text-white font-semibold">7:00 AM – 10:00 PM IST (All 7 Days)</div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 mt-12 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} <strong className="text-slate-300">Medha XL</strong> (medhaxl.com). All Rights Reserved. ISO 9001:2015 Certified IT Training Academy.
          </div>

          <div className="flex items-center space-x-4">
            <button onClick={() => onNavigate('verify')} className="hover:text-slate-300">
              Certificate Registry
            </button>
            <span>•</span>
            <button onClick={() => onNavigate('contact')} className="hover:text-slate-300">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => onNavigate('contact')} className="hover:text-slate-300">
              Terms of Training
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
