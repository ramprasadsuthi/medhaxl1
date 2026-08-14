import React, { useState } from 'react';
import { studentPlacementsData, hiringPartnersData, placementMetrics } from '../data/placementsData';
import { 
  Users, 
  Award, 
  TrendingUp, 
  Building2, 
  CheckCircle2, 
  Star, 
  ArrowRight, 
  Sparkles, 
  Briefcase, 
  Quote, 
  GraduationCap, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

interface PlacementsSectionProps {
  onOpenEnroll?: () => void;
  onOpenDemo?: () => void;
}

export const PlacementsSection: React.FC<PlacementsSectionProps> = ({
  onOpenEnroll,
  onOpenDemo
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'non-it' | 'high-hike'>('all');

  const filteredPlacements = studentPlacementsData.filter((p) => {
    if (activeFilter === 'non-it') {
      return p.previousBackground.toLowerCase().includes('non-it') || 
             p.previousBackground.toLowerCase().includes('mech') || 
             p.previousBackground.toLowerCase().includes('civil') || 
             p.previousBackground.toLowerCase().includes('commerce') ||
             p.previousBackground.toLowerCase().includes('support');
    }
    if (activeFilter === 'high-hike') {
      const hikeNum = parseInt(p.salaryHike) || 0;
      return hikeNum >= 100;
    }
    return true;
  });

  return (
    <section id="placements-section" className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-t border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full text-xs font-bold text-[#2F4DA8] uppercase tracking-wider">
            <Users className="w-3.5 h-3.5 text-[#F4B400]" />
            <span>100% Dedicated Career Support</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Medha XL <span className="text-[#2F4DA8]">Placement Success</span> & Alumni Record
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            From classroom to Top MNCs and high-growth product startups. See real journeys of students who transformed their careers with Medha XL training programs.
          </p>
        </div>

        {/* 4 Core Placement Impact Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center space-y-1 shadow-xs hover:shadow-md transition-shadow">
            <div className="text-3xl sm:text-4xl font-black text-[#2F4DA8]">
              {placementMetrics.placementRate}
            </div>
            <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Placement Success Rate
            </div>
            <div className="text-[11px] text-slate-500 font-medium">
              Across all live batch graduates
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center space-y-1 shadow-xs hover:shadow-md transition-shadow">
            <div className="text-3xl sm:text-4xl font-black text-[#3050B3]">
              {placementMetrics.totalPlaced}
            </div>
            <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Students Placed in IT
            </div>
            <div className="text-[11px] text-slate-500 font-medium">
              In Tier 1 MNCs & Product Startups
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center space-y-1 shadow-xs hover:shadow-md transition-shadow">
            <div className="text-3xl sm:text-4xl font-black text-emerald-600">
              {placementMetrics.avgPackage}
            </div>
            <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Average CTC Package
            </div>
            <div className="text-[11px] text-slate-500 font-medium">
              Highest package: <strong className="text-slate-900">{placementMetrics.highestPackage}</strong>
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center space-y-1 shadow-xs hover:shadow-md transition-shadow">
            <div className="text-3xl sm:text-4xl font-black text-[#F4B400]">
              {placementMetrics.hiringPartners}
            </div>
            <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Active Hiring Partners
            </div>
            <div className="text-[11px] text-slate-500 font-medium">
              Direct campus & corporate drives
            </div>
          </div>
        </div>

        {/* 5-Step Placement Preparation Blueprint */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 mb-16 shadow-md space-y-8">
          <div className="text-left space-y-1">
            <span className="text-xs font-bold text-[#2F4DA8] uppercase tracking-wider">
              The Placement Engine
            </span>
            <h3 className="text-2xl font-bold text-slate-900">
              5-Step Systematic Career Acceleration Framework
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-left">
            {[
              {
                step: '01',
                title: 'ATS Resume Engineering',
                desc: 'Crafting keyword-optimized resumes showcasing real-world GitHub project repositories, Docker/Cloud links, and verified skills.'
              },
              {
                step: '02',
                title: 'LinkedIn & Portfolio Optimization',
                desc: 'Structuring high-visibility professional profiles that attract organic recruiter inmails and direct hiring manager outreach.'
              },
              {
                step: '03',
                title: '1-on-1 Technical Mock Drills',
                desc: 'Rigorous live coding simulations and architecture grillings with Senior Tech Leads from Tier 1 MNCs.'
              },
              {
                step: '04',
                title: 'HR & Soft Skills Coaching',
                desc: 'Mastering situational questions, salary negotiation strategies, and impactful behavioral round answers.'
              },
              {
                step: '05',
                title: 'Exclusive Referral Pipeline',
                desc: 'Direct internal referral access into 500+ Hiring Partner organizations until guaranteed placement.'
              }
            ].map((p) => (
              <div key={p.step} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 relative shadow-xs">
                <div className="text-xl font-black text-[#F4B400] font-mono">
                  {p.step}
                </div>
                <div className="text-xs font-bold text-slate-900">
                  {p.title}
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Student Testimonials & Success Journeys */}
        <div className="space-y-6 text-left mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                Featured Alumni Success Stories
              </h3>
              <p className="text-xs text-slate-600">
                Read how our graduates transitioned into high-paying engineering roles.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeFilter === 'all' 
                    ? 'bg-[#3050B3] text-white shadow-md shadow-[#3050B3]/25' 
                    : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                All Stories
              </button>
              <button
                onClick={() => setActiveFilter('non-it')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeFilter === 'non-it' 
                    ? 'bg-[#3050B3] text-white shadow-md shadow-[#3050B3]/25' 
                    : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                Non-IT Transitions
              </button>
              <button
                onClick={() => setActiveFilter('high-hike')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeFilter === 'high-hike' 
                    ? 'bg-[#3050B3] text-white shadow-md shadow-[#3050B3]/25' 
                    : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                100%+ Salary Hikes
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlacements.map((student) => (
              <div
                key={student.id}
                className="bg-white border border-slate-200 hover:border-[#3050B3] p-6 rounded-2xl space-y-4 flex flex-col justify-between shadow-xs hover:shadow-md relative text-left transition-all"
              >
                <div className="space-y-3">
                  {/* Student Header */}
                  <div className="flex items-center space-x-3">
                    <img
                      src={student.photo}
                      alt={student.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#F4B400]"
                    />
                    <div>
                      <div className="text-sm font-bold text-slate-900 flex items-center space-x-1.5">
                        <span>{student.name}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      </div>
                      <div className="text-xs text-[#2F4DA8] font-bold">
                        {student.placedRole}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        at <strong className="text-slate-800">{student.placedCompany}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Transition Info */}
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1 text-xs">
                    <div className="text-slate-500">
                      Background: <span className="text-slate-800 font-semibold">{student.previousBackground}</span>
                    </div>
                    <div className="text-slate-500">
                      Course: <span className="text-[#2F4DA8] font-bold">{student.courseCompleted}</span>
                    </div>
                    <div className="flex items-center justify-between pt-1.5 border-t border-slate-200 text-[11px]">
                      <span className="text-slate-500">Package: <strong className="text-slate-900 font-bold">{student.packageLpa}</strong></span>
                      <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {student.salaryHike} Hike
                      </span>
                    </div>
                  </div>

                  {/* Testimonial Quote */}
                  <div className="relative">
                    <Quote className="w-5 h-5 text-slate-300 absolute -top-1 -left-1 opacity-60" />
                    <p className="text-xs text-slate-600 pl-4 leading-relaxed italic">
                      "{student.quote}"
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>Batch of {student.year}</span>
                  <span className="text-amber-600 font-semibold">Verified Placement</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hiring Partners Logo Grid */}
        <div className="space-y-6 text-center">
          <div className="space-y-1">
            <span className="text-xs font-bold text-[#2F4DA8] uppercase tracking-widest">
              Our Alumni Work At Global Giants & High-Growth Startups
            </span>
            <h3 className="text-xl font-bold text-slate-900">
              500+ Trusted Corporate Hiring Partners
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {hiringPartnersData.map((partner) => (
              <div
                key={partner.name}
                className="bg-white border border-slate-200 hover:border-[#3050B3] p-3 rounded-xl flex items-center justify-center space-x-1.5 transition-all shadow-xs"
              >
                <Building2 className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs font-bold text-slate-700">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
