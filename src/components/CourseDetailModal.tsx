import React, { useState } from 'react';
import { CourseItem } from '../types';
import { 
  X, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  Terminal, 
  BarChart2, 
  BookOpen, 
  Zap, 
  Calendar, 
  Clock, 
  Award, 
  Star, 
  Download, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  Briefcase, 
  Users,
  ShieldCheck,
  Play
} from 'lucide-react';

interface CourseDetailModalProps {
  course: CourseItem | null;
  onClose: () => void;
  onOpenEnroll: (courseId: string) => void;
  onOpenDemo: (courseId: string) => void;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  onClose,
  onOpenEnroll,
  onOpenDemo
}) => {
  if (!course) return null;

  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(course.modules[0]?.id || null);

  const toggleModule = (id: string) => {
    setExpandedModuleId(expandedModuleId === id ? null : id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl relative my-6 text-slate-900">
        
        {/* Modal Header */}
        <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-start justify-between">
          <div className="space-y-2 pr-6">
            <div className="flex items-center space-x-2 flex-wrap gap-1">
              <span className="bg-blue-50 text-[#2F4DA8] border border-blue-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {course.category.toUpperCase()} MASTERCLASS
              </span>
              <span className="bg-amber-50 text-amber-900 border border-amber-300 text-[10px] font-bold px-2 py-0.5 rounded">
                {course.level}
              </span>
              <span className="text-xs text-slate-500 font-mono">
                {course.durationWeeks} ({course.totalHours})
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {course.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {course.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white text-slate-400 hover:text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - Scrollable */}
        <div className="p-6 overflow-y-auto space-y-8 text-left text-slate-700">
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
            <div>
              <div className="text-xs text-slate-500">Rating</div>
              <div className="text-base font-bold text-[#F4B400] flex items-center justify-center space-x-1">
                <Star className="w-4 h-4 fill-[#F4B400]" />
                <span className="text-slate-900">{course.rating} / 5</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Total Enrolled</div>
              <div className="text-base font-bold text-slate-900">{course.studentsEnrolled.toLocaleString()}+</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Live Projects</div>
              <div className="text-base font-bold text-emerald-600">{course.projectsCount} Capstones</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Learning Mode</div>
              <div className="text-xs font-bold text-[#2F4DA8] mt-1">{course.mode}</div>
            </div>
          </div>

          {/* Overview */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-[#2F4DA8]">
              Program Overview
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {course.fullOverview}
            </p>
          </div>

          {/* Key Program Highlights */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-[#2F4DA8]">
              What You Will Achieve
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {course.highlights.map((h, i) => (
                <div key={i} className="flex items-start space-x-2 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools Covered */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-[#2F4DA8]">
              Industry Tools & Frameworks Mastered
            </h3>
            <div className="flex flex-wrap gap-2">
              {course.toolsCovered.map((tool, i) => (
                <span key={i} className="px-3 py-1.5 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl text-xs font-mono font-medium shadow-2xs">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Module-by-Module Detailed Curriculum */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-[#2F4DA8]">
                Detailed Curriculum ({course.modules.length} Modules)
              </h3>
              <span className="text-xs text-slate-500">Click to expand topics</span>
            </div>

            <div className="space-y-2.5">
              {course.modules.map((mod) => {
                const isExpanded = expandedModuleId === mod.id;
                return (
                  <div 
                    key={mod.id}
                    className="border border-slate-200 rounded-2xl bg-white overflow-hidden transition-all shadow-xs"
                  >
                    <button
                      onClick={() => toggleModule(mod.id)}
                      className="w-full p-3.5 sm:p-4 text-left flex items-center justify-between hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-200 text-[#2F4DA8] text-xs font-bold flex items-center justify-center font-mono">
                          {mod.moduleNumber}
                        </span>
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-slate-900">
                            {mod.title}
                          </div>
                          <div className="text-[11px] text-slate-500 font-mono">
                            {mod.durationHours} Hours • {mod.topics.length} Key Topics
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        {mod.hasLiveProject && (
                          <span className="hidden sm:inline bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-300">
                            Live Project
                          </span>
                        )}
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-[#2F4DA8]" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="p-4 pt-0 border-t border-slate-100 bg-slate-50/70 space-y-3">
                        <ul className="space-y-1.5 text-xs text-slate-600 list-disc list-inside pt-3">
                          {mod.topics.map((t, idx) => (
                            <li key={idx} className="leading-relaxed text-slate-600">
                              {t}
                            </li>
                          ))}
                        </ul>

                        {mod.projectTitle && (
                          <div className="mt-2 p-3 bg-white border border-blue-200 rounded-xl text-xs text-slate-700 shadow-xs">
                            <strong className="text-[#2F4DA8]">Module Project: </strong> {mod.projectTitle}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Real-Time Capstone Projects */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-[#2F4DA8]">
              Live Industry Capstone Projects
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {course.realProjects.map((p, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2 shadow-xs">
                  <div className="text-xs font-bold text-slate-900 flex items-center space-x-1.5 text-[#2F4DA8]">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>{p.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {p.techStack.map((tech, idx) => (
                      <span key={idx} className="text-[9px] bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 rounded font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trainer Details & Next Batch Schedule */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider font-bold">
                  Lead Instructor
                </div>
                <div className="text-sm font-bold text-slate-900">
                  {course.batchDetails.instructor}
                </div>
                <div className="text-xs text-[#2F4DA8] font-semibold">
                  {course.batchDetails.instructorExp}
                </div>
              </div>

              <div className="text-left sm:text-right">
                <div className="text-xs text-slate-500">Course Fee</div>
                <div className="flex items-baseline sm:justify-end space-x-2">
                  <span className="text-xl font-extrabold text-slate-900">
                    ₹{course.batchDetails.feeDiscounted.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-400 line-through">
                    ₹{course.batchDetails.feeOriginal.toLocaleString()}
                  </span>
                </div>
                <span className="text-[10px] text-emerald-600 font-bold">
                  Easy 3-Part Installments Available
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 pt-2 border-t border-slate-200">
              <div>
                <span className="text-slate-500">Next Live Batch: </span>
                <strong className="text-slate-900">{course.batchDetails.nextBatchDate}</strong>
              </div>
              <div>
                <span className="text-slate-500">Live Timing: </span>
                <strong className="text-slate-900">{course.batchDetails.timeSlot}</strong>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              onOpenDemo(course.id);
            }}
            className="px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-slate-900 border border-amber-300 rounded-xl text-xs font-bold flex items-center space-x-2 transition-colors shadow-xs"
          >
            <Play className="w-3.5 h-3.5 fill-[#F4B400] text-[#F4B400]" />
            <span>Book Free Live Demo Class</span>
          </button>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => alert(`Official syllabus PDF for ${course.title} has been downloaded!`)}
              className="px-3.5 py-2.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Syllabus PDF</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenEnroll(course.id);
              }}
              className="px-6 py-2.5 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-md shadow-[#3050B3]/25"
            >
              <span>Enroll in Batch</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#F4B400]" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
