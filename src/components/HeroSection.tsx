import React, { useState } from 'react';
import { NavigationPage } from '../types';
import { coursesData } from '../data/coursesData';
import { 
  Sparkles, 
  ArrowRight, 
  Play, 
  CheckCircle2, 
  Code, 
  Layers, 
  Cpu, 
  Terminal, 
  BarChart2, 
  ShieldCheck, 
  Users, 
  Award, 
  Calendar, 
  Download, 
  Briefcase,
  Star,
  Zap,
  BookOpen
} from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (page: NavigationPage) => void;
  onOpenEnroll: (courseIdOrName?: string) => void;
  onOpenDemo: (courseIdOrName?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenEnroll,
  onOpenDemo
}) => {
  const [selectedTrack, setSelectedTrack] = useState<'all' | 'dev' | 'ai' | 'qa' | 'data' | 'nonit'>('all');

  return (
    <div className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden bg-[#F8FAFC]">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-60"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-100/40 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-amber-100/40 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Trust Pill */}
            <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-800 shadow-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F4B400] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F4B400]"></span>
              </span>
              <span>Premier IT Training & LMS Platform</span>
              <span className="text-slate-400">•</span>
              <span className="text-[#2F4DA8] font-bold">100% Practical & Placement-Driven</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              Master In-Demand <span className="text-[#2F4DA8]">IT Skills</span> with Live Mentorship & <span className="underline decoration-[#F4B400] decoration-wavy">LMS Recordings</span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Industry-aligned training programs in <strong className="text-slate-900 font-semibold">Java Full Stack</strong>, <strong className="text-slate-900 font-semibold">Python with AI</strong>, <strong className="text-slate-900 font-semibold">Playwright & Selenium Automation</strong>, <strong className="text-slate-900 font-semibold">Power BI</strong>, and <strong className="text-slate-900 font-semibold">Generative AI Tools</strong>. Complete classes live and access lifetime recordings, code repos, and assignments on our LMS.
            </p>

            {/* Key Value Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700 pt-1">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#2F4DA8] flex-shrink-0" />
                <span>Live Interactive Batches + HD LMS Recordings</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#2F4DA8] flex-shrink-0" />
                <span>Real-Time Industry Projects & GitHub Reviews</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#2F4DA8] flex-shrink-0" />
                <span>College Internships & Corporate Programs</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#2F4DA8] flex-shrink-0" />
                <span>500+ Hiring Partners & 100% Placement Support</span>
              </div>
            </div>

            {/* CTA Button Array */}
            <div className="pt-4 flex flex-wrap gap-3.5 items-center">
              <button
                onClick={() => onNavigate('courses')}
                className="px-6 py-3.5 rounded-xl bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-bold text-sm shadow-md shadow-[#3050B3]/25 flex items-center space-x-2 transition-all hover:scale-[1.02]"
              >
                <span>Explore All IT Courses</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('lms')}
                className="px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-bold text-sm flex items-center space-x-2 transition-all shadow-xs"
              >
                <Play className="w-4 h-4 fill-[#F4B400] text-[#F4B400]" />
                <span>Try LMS Classroom Demo</span>
              </button>

              <button
                onClick={() => onOpenDemo()}
                className="px-4 py-3.5 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-white text-sm font-semibold flex items-center space-x-1.5 transition-colors border border-transparent hover:border-slate-200"
              >
                <Sparkles className="w-4 h-4 text-[#F4B400]" />
                <span>Book Free 1-on-1 Demo</span>
              </button>
            </div>

            {/* Social Proof Mini Bar */}
            <div className="pt-4 border-t border-slate-200 flex items-center space-x-6 text-xs text-slate-600">
              <div className="flex items-center space-x-1">
                <div className="flex text-[#F4B400]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#F4B400]" />
                  ))}
                </div>
                <span className="font-bold text-slate-900 ml-1">4.9/5</span>
                <span className="text-slate-500">(3,200+ Reviews)</span>
              </div>
              <span className="text-slate-300">|</span>
              <div>
                <strong className="text-slate-900 font-bold">15,000+</strong> Students Trained
              </div>
              <span className="text-slate-300 hidden sm:inline">|</span>
              <div className="hidden sm:block">
                <strong className="text-slate-900 font-bold">88%</strong> Avg Salary Hike
              </div>
            </div>
          </div>

          {/* Right Column: Interactive LMS Portal Teaser & Quick Track Finder */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-lg relative overflow-hidden">
              
              {/* Header of Interactive Card */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  <span className="text-xs font-mono text-slate-500 ml-2">medhaxl-lms://classroom/demo</span>
                </div>
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  LIVE LMS PLAYER
                </span>
              </div>

              {/* Video Mock Player Card */}
              <div className="relative rounded-xl overflow-hidden bg-slate-900 border border-slate-200 mb-4 group cursor-pointer" onClick={() => onNavigate('lms')}>
                <img 
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=700&q=80" 
                  alt="Medha XL Live Class" 
                  className="w-full h-44 sm:h-48 object-cover opacity-60 group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-between p-4">
                  <div className="flex items-center justify-between">
                    <span className="bg-[#3050B3] text-white text-[10px] font-bold px-2.5 py-1 rounded">
                      CLASS RECORDING #01
                    </span>
                    <span className="bg-slate-900/90 text-[#F4B400] text-[10px] font-mono px-2 py-1 rounded border border-slate-700">
                      78:00 Min HD
                    </span>
                  </div>

                  <div className="text-left space-y-1">
                    <div className="w-10 h-10 bg-[#F4B400] hover:bg-[#E0A400] text-slate-900 rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-slate-900 ml-0.5" />
                    </div>
                    <div className="text-xs font-bold text-white">
                      Java Full Stack & Microservices: Spring Boot Architecture
                    </div>
                    <div className="text-[10px] text-slate-300">
                      Taught by S. Ramakrishna (14+ Yrs Exp) • Notes & Code Attached
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Track Switcher Widget */}
              <div className="space-y-2.5 text-left">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center justify-between">
                  <span>Fast Track Explorer</span>
                  <span className="text-[10px] text-[#2F4DA8] font-semibold">Click to preview</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onNavigate('courses')}
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-[#3050B3] text-left transition-colors flex items-center space-x-2 group shadow-xs"
                  >
                    <Layers className="w-4 h-4 text-[#2F4DA8] group-hover:text-[#F4B400] flex-shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-slate-900 group-hover:text-[#2F4DA8]">Java Full Stack</div>
                      <div className="text-[10px] text-slate-500">Spring Boot & React</div>
                    </div>
                  </button>

                  <button
                    onClick={() => onNavigate('courses')}
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-500 text-left transition-colors flex items-center space-x-2 group shadow-xs"
                  >
                    <Cpu className="w-4 h-4 text-emerald-600 group-hover:text-[#F4B400] flex-shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-700">Python with AI</div>
                      <div className="text-[10px] text-slate-500">LLMs & GenAI RAG</div>
                    </div>
                  </button>

                  <button
                    onClick={() => onNavigate('courses')}
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-cyan-50 border border-slate-200 hover:border-cyan-500 text-left transition-colors flex items-center space-x-2 group shadow-xs"
                  >
                    <Zap className="w-4 h-4 text-cyan-600 group-hover:text-[#F4B400] flex-shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-slate-900 group-hover:text-cyan-700">Playwright & QA</div>
                      <div className="text-[10px] text-slate-500">Selenium + TypeScript</div>
                    </div>
                  </button>

                  <button
                    onClick={() => onNavigate('courses')}
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-purple-500 text-left transition-colors flex items-center space-x-2 group shadow-xs"
                  >
                    <BarChart2 className="w-4 h-4 text-purple-600 group-hover:text-[#F4B400] flex-shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-slate-900 group-hover:text-purple-700">Power BI & Excel</div>
                      <div className="text-[10px] text-slate-500">DAX & Analytics</div>
                    </div>
                  </button>
                </div>

                {/* Instant LMS Demo Action */}
                <div className="pt-2">
                  <button
                    onClick={() => onNavigate('lms')}
                    className="w-full py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#2F4DA8] border border-blue-200 text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <span>Launch Interactive LMS Student Classroom</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* 3 Core Services Highlight Banner */}
        <div className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <div 
            onClick={() => onNavigate('internships')}
            className="bg-white hover:bg-amber-50/50 border border-slate-200 hover:border-amber-400 p-5 rounded-2xl text-left transition-all cursor-pointer group shadow-xs"
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-300 flex items-center justify-center text-[#F4B400] group-hover:scale-110 transition-transform">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#2F4DA8]">
                  Internship Programs
                </h4>
                <span className="text-[10px] text-slate-500 font-semibold">2-6 Months Live Projects</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 line-clamp-2">
              Real-time sprint execution, GitHub pull requests, mentor code reviews, and verified internship credentials.
            </p>
          </div>

          <div 
            onClick={() => onNavigate('college')}
            className="bg-white hover:bg-blue-50/50 border border-slate-200 hover:border-blue-400 p-5 rounded-2xl text-left transition-all cursor-pointer group shadow-xs"
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#2F4DA8] group-hover:scale-110 transition-transform">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#2F4DA8]">
                  College Student Training
                </h4>
                <span className="text-[10px] text-slate-500 font-semibold">Campus-to-Corporate</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 line-clamp-2">
              Institutional bootcamps, TPO tie-ups, coding hackathons, and placement enhancement modules for colleges.
            </p>
          </div>

          <div 
            onClick={() => onNavigate('corporate')}
            className="bg-white hover:bg-indigo-50/50 border border-slate-200 hover:border-indigo-400 p-5 rounded-2xl text-left transition-all cursor-pointer group shadow-xs"
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#2F4DA8]">
                  Corporate IT Training
                </h4>
                <span className="text-[10px] text-slate-500 font-semibold">Workforce Tech Upskilling</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 line-clamp-2">
              Tailored enterprise programs for corporate engineering teams in Java Microservices, Cloud, AI, and Automation.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
