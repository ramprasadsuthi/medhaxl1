import React, { useState } from 'react';
import { servicesData, internshipProgramsData } from '../data/servicesData';
import { 
  Award, 
  BookOpen, 
  Briefcase, 
  CheckCircle2, 
  ArrowRight, 
  Users, 
  Building2, 
  Send, 
  Sparkles, 
  Calendar, 
  Clock, 
  FileText,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

interface ServicesSectionProps {
  initialTab?: 'internship' | 'college' | 'corporate';
  onOpenDemo?: () => void;
  onOpenEnroll?: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  initialTab = 'internship',
  onOpenDemo,
  onOpenEnroll
}) => {
  const [activeServiceTab, setActiveServiceTab] = useState<'internship' | 'college' | 'corporate'>(initialTab);
  
  // Proposal Inquiry form state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryOrg, setInquiryOrg] = useState('');
  const [inquiryDomain, setInquiryDomain] = useState('Java Full Stack & Microservices');
  const [inquiryParticipants, setInquiryParticipants] = useState('10 - 25 Candidates');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const currentService = servicesData.find(s => s.serviceType === activeServiceTab) || servicesData[0];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySubmitted(true);
  };

  return (
    <section id="services-section" className="py-16 sm:py-24 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full text-xs font-bold text-[#2F4DA8] uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5 text-[#F4B400]" />
            <span>Academic & Corporate Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Transformational <span className="text-[#2F4DA8]">IT Solutions</span> for Students, Colleges & Enterprises
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            From hands-on project internships for freshers to institutional college campus readiness and customized enterprise workforce upskilling.
          </p>
        </div>

        {/* Top Service Switcher Navigation */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-100 p-1.5 rounded-2xl border border-slate-200 flex flex-wrap justify-center gap-1 shadow-xs">
            <button
              onClick={() => { setActiveServiceTab('internship'); setInquirySubmitted(false); }}
              className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all ${
                activeServiceTab === 'internship'
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Internship Programs</span>
            </button>

            <button
              onClick={() => { setActiveServiceTab('college'); setInquirySubmitted(false); }}
              className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all ${
                activeServiceTab === 'college'
                  ? 'bg-[#3050B3] text-white shadow-md shadow-[#3050B3]/25'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>College Technical Trainings</span>
            </button>

            <button
              onClick={() => { setActiveServiceTab('corporate'); setInquirySubmitted(false); }}
              className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all ${
                activeServiceTab === 'corporate'
                  ? 'bg-[#2F4DA8] text-white shadow-md shadow-[#2F4DA8]/25'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Corporate IT Trainings</span>
            </button>
          </div>
        </div>

        {/* Active Service Deep Dive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column (7 cols): Detailed Description, Highlights & Deliverables */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
              
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#2F4DA8] uppercase tracking-widest">
                  {currentService.duration}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {currentService.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {currentService.fullDesc}
                </p>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-slate-200 text-center shadow-xs">
                {currentService.stats.map((st, i) => (
                  <div key={i}>
                    <div className="text-lg sm:text-xl font-extrabold text-[#2F4DA8]">{st.value}</div>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">{st.label}</div>
                  </div>
                ))}
              </div>

              {/* What You Get / Deliverables */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Key Deliverables & Value
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentService.deliverables.map((del, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700 bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process Step by Step */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Delivery Process & Workflow
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentService.processSteps.map((ps) => (
                    <div key={ps.step} className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-1 shadow-xs">
                      <div className="flex items-center space-x-2">
                        <span className="w-5 h-5 rounded-full bg-[#3050B3] text-white text-[10px] font-bold flex items-center justify-center font-mono">
                          {ps.step}
                        </span>
                        <span className="text-xs font-bold text-slate-900">{ps.title}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 pl-7 leading-relaxed">
                        {ps.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right Column (5 cols): Dynamic Inquiry / Registration Form */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-md space-y-5 text-left relative overflow-hidden">
              
              <div className="space-y-1">
                <div className="inline-flex items-center space-x-1.5 text-[10px] font-bold text-slate-900 uppercase tracking-wider bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-300">
                  <Sparkles className="w-3 h-3 text-[#F4B400]" />
                  <span>Request Custom Proposal / Register</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {activeServiceTab === 'internship' && 'Apply for Live Project Internship'}
                  {activeServiceTab === 'college' && 'Request Institutional College Proposal'}
                  {activeServiceTab === 'corporate' && 'Request Corporate Training Quotation'}
                </h3>
                <p className="text-xs text-slate-500">
                  Fill in your details below and our Program Director will respond within 2 hours.
                </p>
              </div>

              {inquirySubmitted ? (
                <div className="bg-emerald-50 border border-emerald-300 p-6 rounded-xl text-center space-y-3 animate-in fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900">
                    Inquiry Received Successfully!
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Thank you, <strong className="text-slate-900">{inquiryName}</strong>. Our Lead Training Director has received your request for <strong className="text-[#2F4DA8]">{inquiryDomain}</strong>. We will reach out to <strong className="text-slate-900">{inquiryEmail}</strong> shortly.
                  </p>
                  <button
                    onClick={() => setInquirySubmitted(false)}
                    className="mt-2 px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-xs font-bold"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      {activeServiceTab === 'internship' ? 'Candidate Full Name *' : 'Contact Person / Representative Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@domain.com"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={inquiryPhone}
                        onChange={(e) => setInquiryPhone(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      {activeServiceTab === 'internship' ? 'College / University / Current Company' : 'College Name / Corporate Organization *'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. JNTU Hyderabad / Tech Mahindra"
                      value={inquiryOrg}
                      onChange={(e) => setInquiryOrg(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Technology Track *
                      </label>
                      <select
                        value={inquiryDomain}
                        onChange={(e) => setInquiryDomain(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900 focus:outline-none focus:border-[#3050B3] focus:bg-white"
                      >
                        <option value="Java Full Stack & Microservices">Java Full Stack (Spring + React)</option>
                        <option value="Python with AI & Generative AI">Python with AI & GenAI</option>
                        <option value="Playwright & Selenium Automation">Playwright & Selenium Automation</option>
                        <option value="Advanced Excel & Power BI">Advanced Excel & Power BI</option>
                        <option value="Manual Testing & QA">Manual Testing & JIRA</option>
                        <option value="AI Tools for Workforce">AI Tools for Workforce</option>
                        <option value="Custom Multi-Tech Bootcamp">Custom Multi-Tech Bootcamp</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Batch Size / Participants
                      </label>
                      <select
                        value={inquiryParticipants}
                        onChange={(e) => setInquiryParticipants(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900 focus:outline-none focus:border-[#3050B3] focus:bg-white"
                      >
                        <option value="Individual / 1 Candidate">Individual / 1 Candidate</option>
                        <option value="5 - 15 Candidates">5 - 15 Candidates</option>
                        <option value="20 - 50 Candidates">20 - 50 Candidates</option>
                        <option value="50 - 100+ Candidates">50 - 100+ Candidates (College / Corp)</option>
                        <option value="Whole College Department">Whole College Department</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-md shadow-[#3050B3]/25 transition-all mt-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {activeServiceTab === 'internship' ? 'Submit Internship Application' : 'Request Official Proposal & Quote'}
                    </span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

        {/* Available Live Internship Tracks Cards (when internship selected) */}
        {activeServiceTab === 'internship' && (
          <div className="space-y-6 pt-6 border-t border-slate-200">
            <div className="text-left">
              <h3 className="text-xl font-bold text-slate-900">
                Featured Live Project Internship Openings
              </h3>
              <p className="text-xs text-slate-600">
                Apply directly for ongoing project sprint cohorts with live GitHub repositories and mentor code reviews.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {internshipProgramsData.map((prog) => (
                <div 
                  key={prog.id}
                  className="bg-white border border-slate-200 hover:border-[#3050B3] p-5 rounded-2xl space-y-4 text-left transition-all shadow-xs hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="bg-blue-50 text-[#2F4DA8] border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                        {prog.duration} • {prog.mode}
                      </span>
                      <h4 className="text-base font-bold text-slate-900 mt-1.5">
                        {prog.title}
                      </h4>
                      <p className="text-xs text-[#2F4DA8] font-bold">
                        {prog.domain}
                      </p>
                    </div>
                    <span className="bg-amber-50 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-300">
                      {prog.openings} Openings
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="text-slate-500 font-bold">Live Project Highlights:</div>
                    <ul className="space-y-1">
                      {prog.liveProjects.map((lp, i) => (
                        <li key={i} className="text-slate-700 flex items-center space-x-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0"></span>
                          <span>{lp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {prog.technologies.slice(0, 4).map((tech, i) => (
                        <span key={i} className="text-[9px] bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded font-mono font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        setInquiryDomain(prog.title);
                        window.scrollTo({ top: document.getElementById('services-section')?.offsetTop || 0, behavior: 'smooth' });
                      }}
                      className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-slate-900 border border-[#F4B400] rounded-lg text-xs font-bold flex items-center space-x-1 shadow-xs"
                    >
                      <span>Apply Now</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
