import React, { useState, useEffect } from 'react';
import { NavigationPage } from '../types';
import { coursesData } from '../data/coursesData';
import { 
  GraduationCap, 
  BookOpen, 
  Video, 
  Briefcase, 
  Calendar, 
  Award, 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Layers,
  Code,
  Cpu,
  BarChart2,
  Terminal,
  Zap,
  Building2,
  Users
} from 'lucide-react';

interface HeaderProps {
  currentPage: NavigationPage;
  onNavigate: (page: NavigationPage) => void;
  onOpenEnroll: (courseIdOrName?: string) => void;
  onOpenDemo: (courseIdOrName?: string) => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenEnroll,
  onOpenDemo,
  onOpenSearch
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coursesDropdownOpen, setCoursesDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; page: NavigationPage; icon?: React.ReactNode }[] = [
    { label: 'Home', page: 'home' },
    { label: 'All Courses', page: 'courses' },
    { label: 'LMS Classroom', page: 'lms' },
    { label: 'Services', page: 'services' },
    { label: 'Batches', page: 'batches' },
    { label: 'Placements', page: 'placements' },
    { label: 'Verify Certificate', page: 'verify' },
    { label: 'Contact', page: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans">
      {/* Top Notification Announcement Bar */}
      <div className="bg-[#11182D] text-slate-200 text-xs py-1.5 px-4 border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 truncate">
            <span className="bg-[#F4B400] text-[#11182D] font-extrabold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider animate-pulse">
              Admissions Open
            </span>
            <span className="text-slate-300 hidden sm:inline">
              New Live Batches Starting Next Week: <strong className="text-white">Java Full Stack</strong>, <strong className="text-white">Python with AI</strong>, and <strong className="text-white">Playwright Automation</strong>.
            </span>
            <span className="text-slate-300 sm:hidden">
              New Live Batches Starting Next Week!
            </span>
          </div>

          <div className="flex items-center space-x-4 flex-shrink-0 text-xs">
            <button
              onClick={() => onOpenDemo()}
              className="text-[#F4B400] hover:text-amber-300 font-semibold flex items-center space-x-1 underline decoration-[#F4B400]/50"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F4B400]" />
              <span>Book Free Demo</span>
            </button>
            <span className="text-slate-600 hidden md:inline">|</span>
            <a 
              href="tel:+919440012890" 
              className="text-slate-300 hover:text-white hidden md:flex items-center space-x-1 font-mono text-[11px]"
            >
              <Phone className="w-3 h-3 text-[#F4B400]" />
              <span>+91 94400 12890</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className={`transition-all duration-200 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 py-3 shadow-md' 
          : 'bg-white border-b border-slate-200 py-3.5 shadow-xs'
      }`}>
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo & Brand Identity */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-3 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2F4DA8] via-[#3050B3] to-[#F4B400] p-0.5 shadow-md shadow-[#3050B3]/15 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#11182D] rounded-[10px] flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-[#F4B400] group-hover:text-white transition-colors" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-[#2F4DA8] transition-colors">
                  MEDHA <span className="text-[#2F4DA8] font-black">XL</span>
                </span>
                <span className="bg-blue-50 text-[#2F4DA8] border border-blue-200 text-[10px] font-bold px-1.5 py-0.5 rounded">
                  LMS & IT
                </span>
              </div>
              <p className="text-[10px] text-[#6B7280] tracking-wider font-semibold uppercase">
                IT Trainings • LMS • Internships
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            <button
              onClick={() => onNavigate('home')}
              className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
                currentPage === 'home' 
                  ? 'text-[#2F4DA8] bg-blue-50 border border-blue-200/80 shadow-xs' 
                  : 'text-slate-700 hover:text-[#2F4DA8] hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            {/* Courses Dropdown */}
            <div className="relative" onMouseLeave={() => setCoursesDropdownOpen(false)}>
              <button
                onMouseEnter={() => setCoursesDropdownOpen(true)}
                onClick={() => onNavigate('courses')}
                className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center space-x-1 transition-colors ${
                  currentPage === 'courses' 
                    ? 'text-[#2F4DA8] bg-blue-50 border border-blue-200/80 shadow-xs' 
                    : 'text-slate-700 hover:text-[#2F4DA8] hover:bg-slate-50'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-[#2F4DA8]" />
                <span>All Courses</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {/* Mega Menu Dropdown */}
              {coursesDropdownOpen && (
                <div 
                  className="absolute top-full left-0 w-80 bg-white border border-slate-200 rounded-2xl shadow-2xl p-3.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  onMouseEnter={() => setCoursesDropdownOpen(true)}
                >
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider px-2 py-1 border-b border-slate-100 mb-2 flex items-center justify-between">
                    <span>Popular IT Tracks</span>
                    <button 
                      onClick={() => { setCoursesDropdownOpen(false); onNavigate('courses'); }}
                      className="text-[#2F4DA8] hover:underline lowercase font-semibold"
                    >
                      view all →
                    </button>
                  </div>
                  <div className="space-y-1">
                    {coursesData.slice(0, 6).map((course) => (
                      <button
                        key={course.id}
                        onClick={() => {
                          setCoursesDropdownOpen(false);
                          onNavigate('courses');
                        }}
                        className="w-full text-left p-2 rounded-xl hover:bg-slate-50 flex items-start space-x-2.5 transition-colors group"
                      >
                        <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-[#2F4DA8] group-hover:bg-[#2F4DA8] group-hover:text-white transition-colors">
                          {course.category === 'java' && <Layers className="w-3.5 h-3.5" />}
                          {course.category === 'python' && <Cpu className="w-3.5 h-3.5" />}
                          {course.category === 'testing' && <Terminal className="w-3.5 h-3.5" />}
                          {course.category === 'data' && <BarChart2 className="w-3.5 h-3.5" />}
                          {course.category === 'foundations' && <BookOpen className="w-3.5 h-3.5" />}
                          {course.category === 'ai' && <Zap className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-800 group-hover:text-[#2F4DA8] transition-colors line-clamp-1">
                            {course.title}
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {course.durationWeeks} • {course.mode}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-slate-100 text-center">
                    <button
                      onClick={() => { setCoursesDropdownOpen(false); onNavigate('courses'); }}
                      className="text-xs text-[#2F4DA8] hover:text-[#3050B3] font-bold flex items-center justify-center space-x-1 w-full"
                    >
                      <span>Explore All 10+ IT Programs</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* LMS Portal Link */}
            <button
              onClick={() => onNavigate('lms')}
              className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-colors ${
                currentPage === 'lms' 
                  ? 'text-[#2F4DA8] bg-blue-50 border border-blue-200/80 shadow-xs' 
                  : 'text-slate-700 hover:text-[#2F4DA8] hover:bg-slate-50'
              }`}
            >
              <Video className="w-3.5 h-3.5 text-[#2F4DA8]" />
              <span>LMS Classroom</span>
              <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[9px] font-extrabold px-1.5 py-0.2 rounded">
                Interactive
              </span>
            </button>

            {/* Services Dropdown */}
            <div className="relative" onMouseLeave={() => setServicesDropdownOpen(false)}>
              <button
                onMouseEnter={() => setServicesDropdownOpen(true)}
                onClick={() => onNavigate('services')}
                className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center space-x-1 transition-colors ${
                  currentPage === 'services' || currentPage === 'internships' || currentPage === 'college' || currentPage === 'corporate'
                    ? 'text-[#2F4DA8] bg-blue-50 border border-blue-200/80 shadow-xs' 
                    : 'text-slate-700 hover:text-[#2F4DA8] hover:bg-slate-50'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5 text-[#2F4DA8]" />
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {servicesDropdownOpen && (
                <div 
                  className="absolute top-full left-0 w-72 bg-white border border-slate-200 rounded-2xl shadow-2xl p-3.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  onMouseEnter={() => setServicesDropdownOpen(true)}
                >
                  <div className="space-y-1 text-left">
                    <button
                      onClick={() => { setServicesDropdownOpen(false); onNavigate('internships'); }}
                      className="w-full text-left p-2 rounded-xl hover:bg-slate-50 flex items-start space-x-2.5 transition-colors group"
                    >
                      <div className="w-7 h-7 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center flex-shrink-0 mt-0.5 text-amber-600">
                        <Award className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-800 group-hover:text-[#2F4DA8]">
                          Internship Programs
                        </div>
                        <div className="text-[10px] text-slate-500">
                          Real-time live project builds & LOR
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => { setServicesDropdownOpen(false); onNavigate('college'); }}
                      className="w-full text-left p-2 rounded-xl hover:bg-slate-50 flex items-start space-x-2.5 transition-colors group"
                    >
                      <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center flex-shrink-0 mt-0.5 text-[#2F4DA8]">
                        <GraduationCap className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-800 group-hover:text-[#2F4DA8]">
                          College Student Training
                        </div>
                        <div className="text-[10px] text-slate-500">
                          Campus-to-Corporate & TPO bootcamps
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => { setServicesDropdownOpen(false); onNavigate('corporate'); }}
                      className="w-full text-left p-2 rounded-xl hover:bg-slate-50 flex items-start space-x-2.5 transition-colors group"
                    >
                      <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center flex-shrink-0 mt-0.5 text-indigo-600">
                        <Building2 className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-800 group-hover:text-[#2F4DA8]">
                          Corporate IT Training
                        </div>
                        <div className="text-[10px] text-slate-500">
                          Enterprise workforce tech upskilling
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Upcoming Batches Link */}
            <button
              onClick={() => onNavigate('batches')}
              className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-colors ${
                currentPage === 'batches' 
                  ? 'text-[#2F4DA8] bg-blue-50 border border-blue-200/80 shadow-xs' 
                  : 'text-slate-700 hover:text-[#2F4DA8] hover:bg-slate-50'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              <span>Batches</span>
            </button>

            {/* Placements Link */}
            <button
              onClick={() => onNavigate('placements')}
              className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-colors ${
                currentPage === 'placements' 
                  ? 'text-[#2F4DA8] bg-blue-50 border border-blue-200/80 shadow-xs' 
                  : 'text-slate-700 hover:text-[#2F4DA8] hover:bg-slate-50'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-indigo-600" />
              <span>Placements</span>
            </button>

            {/* Verify Certificate */}
            <button
              onClick={() => onNavigate('verify')}
              className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-colors ${
                currentPage === 'verify' 
                  ? 'text-[#2F4DA8] bg-blue-50 border border-blue-200/80 shadow-xs' 
                  : 'text-slate-700 hover:text-[#2F4DA8] hover:bg-slate-50'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Verify</span>
            </button>
          </div>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-2.5">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-slate-200 transition-colors flex items-center space-x-1.5 text-xs font-medium"
              title="Search courses, modules, tools"
            >
              <Search className="w-4 h-4 text-slate-500" />
              <span className="hidden xl:inline text-slate-400 text-[11px] font-mono">⌘K</span>
            </button>

            {/* Book Free Demo Button */}
            <button
              onClick={() => onOpenDemo()}
              className="px-3.5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-slate-900 border border-[#F4B400] text-xs font-bold transition-all flex items-center space-x-1.5 shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F4B400]" />
              <span>Free Demo</span>
            </button>

            {/* Enroll Now Button */}
            <button
              onClick={() => onOpenEnroll()}
              className="px-4 py-2.5 rounded-xl bg-[#3050B3] hover:bg-[#2F4DA8] text-white text-xs font-bold transition-all shadow-md shadow-[#3050B3]/25 flex items-center space-x-1.5"
            >
              <span>Enroll Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={onOpenSearch}
              className="p-2 rounded-xl bg-slate-100 text-slate-700 border border-slate-200"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-100 text-slate-800 border border-slate-200"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3 shadow-xl animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenDemo(); }}
                className="py-2.5 px-3 rounded-xl bg-amber-50 border border-[#F4B400] text-slate-900 text-xs font-bold flex items-center justify-center space-x-1.5 shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-[#F4B400]" />
                <span>Book Free Demo</span>
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenEnroll(); }}
                className="py-2.5 px-3 rounded-xl bg-[#3050B3] text-white text-xs font-bold flex items-center justify-center space-x-1.5 shadow-md shadow-[#3050B3]/20"
              >
                <span>Enroll in Batch</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1 pt-2 border-t border-slate-100 text-xs">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate(item.page);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl font-bold flex items-center justify-between ${
                    currentPage === item.page
                      ? 'bg-blue-50 text-[#2F4DA8] border border-blue-200'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span>Counseling Hotline:</span>
              <a href="tel:+919440012890" className="text-[#2F4DA8] font-bold font-mono">
                +91 94400 12890
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
