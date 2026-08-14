import React, { useState } from 'react';
import { CourseCategory, CourseItem } from '../types';
import { coursesData } from '../data/coursesData';
import { 
  Search, 
  Layers, 
  Cpu, 
  Terminal, 
  BarChart2, 
  BookOpen, 
  Zap, 
  Clock, 
  Calendar, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  Play, 
  Download, 
  Briefcase, 
  Sparkles,
  Users
} from 'lucide-react';

interface CoursesSectionProps {
  onSelectCourse: (course: CourseItem) => void;
  onOpenEnroll: (courseId: string) => void;
  onOpenDemo: (courseId: string) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({
  onSelectCourse,
  onOpenEnroll,
  onOpenDemo
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<'all' | 'Beginner' | 'Intermediate' | 'Beginner to Advanced'>('all');

  const categories: { id: CourseCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: 'All Courses', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'java', label: 'Java & Full Stack', icon: <Layers className="w-3.5 h-3.5 text-blue-400" /> },
    { id: 'python', label: 'Python & AI', icon: <Cpu className="w-3.5 h-3.5 text-emerald-400" /> },
    { id: 'testing', label: 'QA & Automation (Selenium / Playwright)', icon: <Terminal className="w-3.5 h-3.5 text-amber-400" /> },
    { id: 'data', label: 'Data Analytics & Power BI', icon: <BarChart2 className="w-3.5 h-3.5 text-purple-400" /> },
    { id: 'foundations', label: 'IT Foundation (Non-IT)', icon: <BookOpen className="w-3.5 h-3.5 text-indigo-400" /> },
    { id: 'ai', label: 'AI Tools & GenAI', icon: <Zap className="w-3.5 h-3.5 text-pink-400" /> },
  ];

  const filteredCourses = coursesData.filter((course) => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesSearch = 
      searchQuery.trim() === '' ||
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.skillsTaught.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      course.toolsCovered.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;

    return matchesCategory && matchesSearch && matchesLevel;
  });

  return (
    <section id="courses-section" className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full text-xs font-bold text-[#2F4DA8] uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 text-[#F4B400]" />
            <span>Job-Ready IT Curriculum</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Industry-Certified <span className="text-[#2F4DA8]">IT Training Programs</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Engineered by veteran Tech Leads and Principal Architects. Master real-time software development, modern test automation, data analytics, and generative AI with live classes and lifetime LMS access.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="space-y-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-thin">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 flex-shrink-0 transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#3050B3] text-white shadow-md shadow-[#3050B3]/25 border border-[#2F4DA8]'
                    : 'bg-white text-slate-700 hover:text-[#2F4DA8] hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Search and Secondary Filter Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Java, Playwright, Python, Power BI, SQL..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#3050B3] focus:bg-white transition-colors"
              />
            </div>

            {/* Level Filter & Result Count */}
            <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end text-xs">
              <span className="text-slate-500 font-medium">
                Showing <strong className="text-slate-900">{filteredCourses.length}</strong> Courses
              </span>

              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-[#3050B3]"
              >
                <option value="all">All Difficulty Levels</option>
                <option value="Beginner">Beginner Level</option>
                <option value="Intermediate">Intermediate Level</option>
                <option value="Beginner to Advanced">Beginner to Advanced</option>
              </select>
            </div>
          </div>

        </div>

        {/* Courses Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white border border-slate-200 hover:border-[#3050B3] rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 group text-left"
            >
              <div>
                {/* Card Top Header */}
                <div className="p-5 pb-4 border-b border-slate-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1.5">
                      <span className="bg-blue-50 text-[#2F4DA8] border border-blue-200 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                        {course.category}
                      </span>
                      {course.badge && (
                        <span className="bg-amber-50 text-amber-900 border border-amber-300 text-[10px] font-bold px-2 py-0.5 rounded">
                          {course.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-1 text-[#F4B400] text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-[#F4B400]" />
                      <span className="text-slate-900 font-bold">{course.rating}</span>
                      <span className="text-slate-400 font-normal">({course.reviewsCount})</span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#2F4DA8] transition-colors line-clamp-2">
                    {course.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {course.shortDescription}
                  </p>
                </div>

                {/* Duration & Live Batch Info */}
                <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-100 grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center space-x-1.5 text-slate-700 font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#2F4DA8] flex-shrink-0" />
                    <span>{course.durationWeeks} • {course.totalHours}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-slate-700 font-medium">
                    <Briefcase className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{course.projectsCount} Real Projects</span>
                  </div>
                </div>

                {/* Skills & Tools Pills */}
                <div className="p-5 pb-3 space-y-3">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Key Tools & Frameworks:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {course.toolsCovered.slice(0, 5).map((tool, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 rounded font-mono font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                    {course.toolsCovered.length > 5 && (
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                        +{course.toolsCovered.length - 5} more
                      </span>
                    )}
                  </div>

                  {/* Next Batch Ticker */}
                  <div className="pt-2 text-xs text-slate-600 flex items-center justify-between border-t border-slate-100">
                    <span className="flex items-center space-x-1 font-medium">
                      <Calendar className="w-3 h-3 text-[#2F4DA8]" />
                      <span>Next Batch:</span>
                    </span>
                    <strong className="text-slate-900 font-bold">{course.batchDetails.nextBatchDate}</strong>
                  </div>
                </div>
              </div>

              {/* Card Footer & Action Buttons */}
              <div className="p-5 pt-3 border-t border-slate-100 space-y-3 bg-slate-50/60">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-lg font-extrabold text-slate-900">
                      ₹{course.batchDetails.feeDiscounted.toLocaleString()}
                    </span>
                    <span className="text-xs text-slate-400 line-through ml-2">
                      ₹{course.batchDetails.feeOriginal.toLocaleString()}
                    </span>
                  </div>
                  <span className="text-[10px] text-emerald-800 font-bold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                    LMS + Live Access
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onSelectCourse(course)}
                    className="py-2.5 px-3 bg-white hover:bg-slate-50 text-slate-700 hover:text-[#2F4DA8] border border-slate-200 rounded-xl text-xs font-bold flex items-center justify-center space-x-1 transition-colors shadow-xs"
                  >
                    <span>Full Syllabus</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  <button
                    onClick={() => onOpenDemo(course.id)}
                    className="py-2.5 px-3 bg-amber-50 hover:bg-amber-100 text-slate-900 border border-[#F4B400] rounded-xl text-xs font-bold flex items-center justify-center space-x-1 transition-colors shadow-xs"
                  >
                    <Play className="w-3 h-3 fill-[#F4B400] text-[#F4B400]" />
                    <span>Free Demo</span>
                  </button>
                </div>

                <button
                  onClick={() => onOpenEnroll(course.id)}
                  className="w-full py-2.5 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-md shadow-[#3050B3]/20 transition-all"
                >
                  <span>Enroll in Next Live Batch</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Non-IT to IT Counseling Banner */}
        <div className="mt-16 bg-[#11182D] border border-slate-800 p-6 sm:p-8 rounded-2xl text-left flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl text-white">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2 text-[#F4B400] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Unsure Which Course to Choose?</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Get Free 1-on-1 IT Career Counseling with Senior Industry Mentors
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Whether you are from a non-IT background, a fresher preparing for campus drives, or an experienced engineer aiming for a 100%+ salary hike, our academic advisors will chart your personalized learning roadmap.
            </p>
          </div>

          <button
            onClick={() => onOpenDemo()}
            className="px-6 py-3.5 bg-[#F4B400] hover:bg-[#E0A400] text-[#11182D] font-extrabold rounded-xl text-xs sm:text-sm flex items-center space-x-2 shadow-lg shadow-[#F4B400]/20 flex-shrink-0 transition-transform transform hover:scale-105"
          >
            <span>Book Career Guidance Session</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
