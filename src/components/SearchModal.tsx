import React, { useState, useEffect } from 'react';
import { coursesData } from '../data/coursesData';
import { servicesData, internshipProgramsData } from '../data/servicesData';
import { CourseItem, NavigationPage } from '../types';
import { 
  Search, 
  X, 
  BookOpen, 
  Layers, 
  Cpu, 
  Terminal, 
  BarChart2, 
  Zap, 
  Award, 
  Briefcase, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface SearchModalProps {
  onClose: () => void;
  onSelectCourse: (course: CourseItem) => void;
  onNavigate: (page: NavigationPage) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  onClose,
  onSelectCourse,
  onNavigate
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const matchedCourses = coursesData.filter((c) => {
    if (!query.trim()) return false;
    const q = query.toLowerCase();
    return c.title.toLowerCase().includes(q) ||
           c.skillsTaught.some(s => s.toLowerCase().includes(q)) ||
           c.toolsCovered.some(t => t.toLowerCase().includes(q)) ||
           c.shortDescription.toLowerCase().includes(q);
  });

  const matchedInternships = internshipProgramsData.filter((p) => {
    if (!query.trim()) return false;
    const q = query.toLowerCase();
    return p.title.toLowerCase().includes(q) ||
           p.domain.toLowerCase().includes(q) ||
           p.technologies.some(t => t.toLowerCase().includes(q));
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full p-4 sm:p-6 space-y-4 shadow-2xl relative text-left text-slate-900">
        
        {/* Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            autoFocus
            placeholder="Search courses, LMS recordings, tools (e.g. Playwright, Spring Boot, Power BI, Python AI)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-2xl pl-12 pr-10 py-3.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3] font-medium shadow-2xs"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Search Results */}
        <div className="max-h-[60vh] overflow-y-auto space-y-4 pr-1 scrollbar-thin">
          {query.trim() === '' ? (
            <div className="py-8 text-center space-y-3">
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                Popular Quick Searches:
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  'Java Full Stack', 
                  'Playwright Automation', 
                  'Python with AI', 
                  'Power BI & Excel', 
                  'Selenium with Java', 
                  'AI Tools',
                  'IT Foundation',
                  'Internship Programs'
                ].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-[#2F4DA8] border border-slate-200 rounded-xl text-xs text-slate-700 font-medium transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Courses Results */}
              {matchedCourses.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Courses Found ({matchedCourses.length})
                  </div>
                  <div className="space-y-1.5">
                    {matchedCourses.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => {
                          onClose();
                          onSelectCourse(c);
                        }}
                        className="w-full p-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 flex items-center justify-between text-left transition-colors group shadow-xs"
                      >
                        <div className="space-y-0.5">
                          <div className="text-xs font-bold text-slate-900 group-hover:text-[#2F4DA8]">
                            {c.title}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {c.durationWeeks} • {c.mode} • Next Batch: {c.batchDetails.nextBatchDate}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#2F4DA8]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Internship Results */}
              {matchedInternships.length > 0 && (
                <div className="space-y-2 pt-2">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Internship Programs ({matchedInternships.length})
                  </div>
                  <div className="space-y-1.5">
                    {matchedInternships.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          onClose();
                          onNavigate('internships');
                        }}
                        className="w-full p-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 flex items-center justify-between text-left transition-colors group shadow-xs"
                      >
                        <div className="space-y-0.5">
                          <div className="text-xs font-bold text-slate-900 group-hover:text-[#2F4DA8]">
                            {p.title}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {p.domain} • {p.duration} • {p.openings} Openings
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#2F4DA8]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedCourses.length === 0 && matchedInternships.length === 0 && (
                <div className="py-8 text-center text-xs text-slate-500">
                  No courses or programs found for "{query}". Try searching "Java", "Python", "QA", "Internship", or "Power BI".
                </div>
              )}
            </>
          )}
        </div>

      </div>
    </div>
  );
};
