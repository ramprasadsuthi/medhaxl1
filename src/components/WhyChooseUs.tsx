import React from 'react';
import { 
  Video, 
  Code2, 
  Users2, 
  Award, 
  HelpCircle, 
  Briefcase, 
  CheckCircle2, 
  Sparkles, 
  Layers,
  Terminal,
  ShieldCheck
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: <Video className="w-6 h-6 text-amber-400" />,
      title: '1080p HD LMS Class Recordings',
      desc: 'Never miss a single lecture. Every live class is recorded and uploaded to your personal student LMS portal within 2 hours, featuring lifetime unlimited access on web and mobile.'
    },
    {
      icon: <Code2 className="w-6 h-6 text-blue-400" />,
      title: '100% Practical & Real Projects',
      desc: 'Zero boring theoretical slide presentations. Build production-grade enterprise software, create GitHub pull requests, and receive 1-on-1 code reviews from Senior MNC Tech Leads.'
    },
    {
      icon: <Users2 className="w-6 h-6 text-emerald-400" />,
      title: 'Specialized Non-IT Transition Path',
      desc: 'Over 45% of our successful alumni transitioned from Mechanical, Civil, Commerce, and Non-IT backgrounds. We start with IT Foundation & step-by-step logic drills.'
    },
    {
      icon: <Award className="w-6 h-6 text-indigo-400" />,
      title: 'Real-Time Project Internships',
      desc: 'Work on actual sprint backlog items in JIRA, participate in daily standups, write clean code, and receive verifiable Internship Experience Letters & Letters of Recommendation.'
    },
    {
      icon: <Briefcase className="w-6 h-6 text-pink-400" />,
      title: '100% Dedicated Placement Wing',
      desc: 'Comprehensive ATS resume engineering, rigorous technical mock interview drills, soft skill conditioning, and direct referrals into our network of 500+ Hiring Partners.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-amber-300" />,
      title: 'Industry-Recognized Certification',
      desc: 'Earn QR-verifiable course completion and internship credentials that stand out on LinkedIn and validate your hands-on competencies to top recruiters.'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full text-xs font-bold text-[#2F4DA8] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#F4B400]" />
            <span>The Medha XL Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Why 15,000+ Students & Professionals <span className="text-[#2F4DA8]">Choose Medha XL</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            We bridge the critical gap between academic theory and real-world tech industry demands with a rigorous, practical, and mentor-driven learning ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-slate-50 border border-slate-200 hover:border-[#3050B3] p-6 sm:p-7 rounded-2xl space-y-4 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-md group"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center group-hover:scale-110 group-hover:border-[#3050B3] transition-all shadow-xs">
                {pillar.icon}
              </div>

              <h3 className="text-base font-bold text-slate-900 group-hover:text-[#2F4DA8] transition-colors">
                {pillar.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
