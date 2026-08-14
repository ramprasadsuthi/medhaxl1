import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  XCircle, 
  Award, 
  Calendar, 
  User, 
  Building2, 
  FileText, 
  Download, 
  ExternalLink,
  Sparkles
} from 'lucide-react';

interface VerifiedRecord {
  id: string;
  studentName: string;
  type: 'Course Completion' | 'Internship Experience' | 'Corporate Training';
  programTitle: string;
  grade: string;
  issueDate: string;
  verifiedBy: string;
  status: 'Verified & Active' | 'Revoked';
  techStack: string[];
}

export const VerificationPortal: React.FC = () => {
  const [searchCode, setSearchCode] = useState('');
  const [result, setResult] = useState<VerifiedRecord | null>(null);
  const [searched, setSearched] = useState(false);
  const [notFound, setNotFound] = useState(false);

  // Simulated Database of Verified Student Certificates & Internships
  const sampleDatabase: Record<string, VerifiedRecord> = {
    'MXL-2026-JFS-8924': {
      id: 'MXL-2026-JFS-8924',
      studentName: 'K. Venkata Sai Ram',
      type: 'Course Completion',
      programTitle: 'Java Full Stack & Microservices Development Masterclass',
      grade: 'Distinction (Grade A+)',
      issueDate: 'February 10, 2026',
      verifiedBy: 'Medha XL Academic Evaluation Board',
      status: 'Verified & Active',
      techStack: ['Java 21', 'Spring Boot', 'React 19', 'Microservices', 'Docker', 'PostgreSQL']
    },
    'MXL-INT-2026-7712': {
      id: 'MXL-INT-2026-7712',
      studentName: 'Ananya Deshmukh',
      type: 'Internship Experience',
      programTitle: 'Full Stack Web Engineering Live Project Internship (3 Months)',
      grade: 'Outstanding Performance',
      issueDate: 'January 28, 2026',
      verifiedBy: 'Medha XL Software Development Division',
      status: 'Verified & Active',
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'AWS EC2', 'GitHub Actions']
    },
    'MXL-2025-PY-4410': {
      id: 'MXL-2025-PY-4410',
      studentName: 'Rohan Verma',
      type: 'Course Completion',
      programTitle: 'Python with AI & Generative AI Engineering Program',
      grade: 'Grade A',
      issueDate: 'December 18, 2025',
      verifiedBy: 'Medha XL AI & Data Science Center of Excellence',
      status: 'Verified & Active',
      techStack: ['Python', 'LangChain', 'OpenAI API', 'Vector DB', 'FastAPI']
    },
    'MXL-2026-PLW-3309': {
      id: 'MXL-2026-PLW-3309',
      studentName: 'Pooja Reddy',
      type: 'Course Completion',
      programTitle: 'Test Automation Engineering with Playwright & Selenium',
      grade: 'Distinction (Grade A+)',
      issueDate: 'February 02, 2026',
      verifiedBy: 'Medha XL QA & Test Automation COE',
      status: 'Verified & Active',
      techStack: ['Playwright', 'Selenium WebDriver', 'TypeScript', 'Cucumber BDD', 'Jenkins CI/CD']
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = searchCode.trim().toUpperCase();
    if (!cleanCode) return;

    setSearched(true);
    if (sampleDatabase[cleanCode]) {
      setResult(sampleDatabase[cleanCode]);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };

  const handleQuickTry = (code: string) => {
    setSearchCode(code);
    setSearched(true);
    setResult(sampleDatabase[code]);
    setNotFound(false);
  };

  return (
    <section id="verification-section" className="py-16 sm:py-24 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full text-xs font-bold text-[#2F4DA8] uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#F4B400]" />
            <span>Official Credential Registry</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Medha XL <span className="text-[#2F4DA8]">Credential Verification</span> Portal
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Verify the authenticity of Course Completion Certificates, Project Internship Letters, and Corporate Badges issued by Medha XL.
          </p>
        </div>

        {/* Verification Form Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-md space-y-6">
          
          <form onSubmit={handleVerify} className="space-y-4">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 text-left">
              Enter Certificate ID / Internship Reg Number:
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g. MXL-2026-JFS-8924 or MXL-INT-2026-7712"
                  value={searchCode}
                  onChange={(e) => setSearchCode(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl pl-12 pr-4 py-3.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3] font-mono shadow-xs"
                />
              </div>

              <button
                type="submit"
                className="px-8 py-3.5 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-extrabold rounded-xl text-sm shadow-md shadow-[#3050B3]/25 flex items-center justify-center space-x-2 transition-transform transform active:scale-95 border border-[#2F4DA8]"
              >
                <ShieldCheck className="w-4 h-4 text-[#F4B400]" />
                <span>Verify Credential</span>
              </button>
            </div>
          </form>

          {/* Quick Try Sample IDs */}
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-left">
            <span className="text-slate-500 font-bold">Try sample IDs:</span>
            {Object.keys(sampleDatabase).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleQuickTry(code)}
                className="px-2.5 py-1 rounded bg-white hover:bg-slate-100 border border-slate-200 text-[#2F4DA8] font-mono text-[11px] font-semibold transition-colors shadow-xs"
              >
                {code}
              </button>
            ))}
          </div>

          {/* Verification Result Card */}
          {searched && result && (
            <div className="mt-8 bg-white border-2 border-emerald-500 rounded-2xl p-6 sm:p-8 space-y-6 text-left shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-400 text-emerald-700 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300">
                      AUTHENTICATED & RECORDED
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mt-1">
                      {result.studentName}
                    </h3>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-xs text-slate-500 font-mono">ID: {result.id}</div>
                  <div className="text-xs text-emerald-700 font-bold">{result.status}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 block mb-0.5 font-medium">Program Track:</span>
                  <strong className="text-slate-900 text-sm font-bold">{result.programTitle}</strong>
                </div>

                <div>
                  <span className="text-slate-500 block mb-0.5 font-medium">Credential Category:</span>
                  <strong className="text-[#2F4DA8] text-sm font-bold">{result.type}</strong>
                </div>

                <div>
                  <span className="text-slate-500 block mb-0.5 font-medium">Performance / Grade:</span>
                  <strong className="text-emerald-700 font-bold">{result.grade}</strong>
                </div>

                <div>
                  <span className="text-slate-500 block mb-0.5 font-medium">Date of Issue:</span>
                  <strong className="text-slate-900 font-bold">{result.issueDate}</strong>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200">
                <span className="text-xs text-slate-600 block mb-2 font-bold">
                  Competencies & Hands-On Tools Evaluated:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {result.techStack.map((tech, i) => (
                    <span key={i} className="text-xs bg-slate-100 text-slate-800 border border-slate-200 px-2.5 py-1 rounded font-mono font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                <div>
                  Authorized Authority: <strong className="text-slate-800 font-bold">{result.verifiedBy}</strong>
                </div>
                <button
                  onClick={() => alert(`Official transcript for ${result.id} verified and downloaded.`)}
                  className="px-3.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-slate-900 border border-amber-300 rounded-lg font-bold flex items-center space-x-1.5 transition-colors shadow-xs"
                >
                  <Download className="w-3.5 h-3.5 text-[#F4B400]" />
                  <span>Download Verified Transcript</span>
                </button>
              </div>

            </div>
          )}

          {/* Not Found State */}
          {searched && notFound && (
            <div className="mt-8 bg-rose-50 border border-rose-300 p-6 rounded-2xl text-center space-y-3 text-rose-900 animate-in fade-in">
              <div className="w-10 h-10 rounded-full bg-rose-100 border border-rose-400 text-rose-600 flex items-center justify-center mx-auto">
                <XCircle className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-slate-900">
                No Record Found for "{searchCode}"
              </h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Please double check the ID entered on your certificate. For manual verification queries or older archival records, contact our Academic Registrar at <strong className="text-[#2F4DA8] font-mono">academics@medhaxl.com</strong>.
              </p>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
