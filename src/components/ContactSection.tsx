import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  MessageSquare,
  Building2
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [courseInterest, setCourseInterest] = useState('Java Full Stack (Spring Boot + React)');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact-section" className="py-16 sm:py-24 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full text-xs font-bold text-[#2F4DA8] uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5 text-[#F4B400]" />
            <span>Connect with Medha XL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Get in Touch with our <span className="text-[#2F4DA8]">Academic Counselors</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Have questions about upcoming batches, LMS access, customized corporate bootcamps, or internship enrollments? We are here to guide you 7 days a week.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (5 cols): Contact Coordinates & Centers */}
          <div className="lg:col-span-5 space-y-4 text-left">
            
            {/* Phone & Hotline Card */}
            <div className="bg-slate-50 border border-slate-200 p-5 sm:p-6 rounded-2xl space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-300 flex items-center justify-center text-[#F4B400]">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Direct Admission & Counseling Hotline
              </h3>
              <p className="text-xs text-slate-500">
                Speak directly with Senior Academic Mentors:
              </p>
              <div className="space-y-1 text-sm font-bold font-mono">
                <div>
                  <a href="tel:+919440012890" className="text-[#2F4DA8] hover:underline">
                    +91 94400 12890
                  </a>
                  <span className="text-xs text-slate-500 font-normal ml-2">(Admissions & Demo)</span>
                </div>
                <div>
                  <a href="tel:+919100054321" className="text-slate-800 hover:underline">
                    +91 91000 54321
                  </a>
                  <span className="text-xs text-slate-500 font-normal ml-2">(Corporate & Colleges)</span>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-slate-50 border border-slate-200 p-5 sm:p-6 rounded-2xl space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#2F4DA8]">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Official Email Inquiries
              </h3>
              <div className="space-y-1.5 text-xs text-slate-600">
                <div>General & Admissions: <a href="mailto:admissions@medhaxl.com" className="text-[#2F4DA8] font-mono font-bold hover:underline">admissions@medhaxl.com</a></div>
                <div>Corporate & College Tie-ups: <a href="mailto:corporate@medhaxl.com" className="text-[#2F4DA8] font-mono font-bold hover:underline">corporate@medhaxl.com</a></div>
                <div>Certificate Verification: <a href="mailto:verify@medhaxl.com" className="text-[#2F4DA8] font-mono font-bold hover:underline">verify@medhaxl.com</a></div>
              </div>
            </div>

            {/* Training Centers Locations */}
            <div className="bg-slate-50 border border-slate-200 p-5 sm:p-6 rounded-2xl space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-300 flex items-center justify-center text-emerald-600">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Campus & Classroom Locations
              </h3>
              
              <div className="space-y-3 text-xs text-slate-700">
                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <strong className="text-slate-900 block mb-0.5 font-bold">Hyderabad — Hitec City Tech Hub:</strong>
                  <span>Level 4, Cyber Gateway Tower, Madhapur, Hitec City, Hyderabad - 500081</span>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <strong className="text-slate-900 block mb-0.5 font-bold">Hyderabad — Ameerpet Learning Hub:</strong>
                  <span>Suite 302, Nilgiri Block, Aditya Enclave, Ameerpet, Hyderabad - 500038</span>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <strong className="text-slate-900 block mb-0.5 font-bold">Bengaluru Campus:</strong>
                  <span>Brigade Tech Gardens, Block B, ITPL Main Road, Whitefield, Bengaluru - 560066</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (7 cols): Contact & Counseling Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-md space-y-6 text-left relative">
              
              <div className="space-y-1">
                <div className="inline-flex items-center space-x-1.5 text-[10px] font-bold text-slate-900 uppercase tracking-wider bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-300">
                  <Sparkles className="w-3 h-3 text-[#F4B400]" />
                  <span>Immediate Assistance</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Send a Message to Our Academic Team
                </h3>
                <p className="text-xs text-slate-500">
                  Our counselors typically respond within 15 minutes during operating hours.
                </p>
              </div>

              {submitted ? (
                <div className="bg-white border border-emerald-500 p-8 rounded-2xl text-center space-y-3 animate-in fade-in shadow-md">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 border border-emerald-400 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-slate-900">{name}</strong>. An Academic Advisor has received your inquiry regarding <strong className="text-[#2F4DA8]">{courseInterest}</strong> and will call you on <strong className="text-slate-900">{phone}</strong> shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ankit Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3] text-xs shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3] text-xs shadow-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3] text-xs shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Course or Program of Interest *
                      </label>
                      <select
                        value={courseInterest}
                        onChange={(e) => setCourseInterest(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-slate-900 focus:outline-none focus:border-[#3050B3] text-xs shadow-xs"
                      >
                        <option value="Java Full Stack (Spring Boot + React)">Java Full Stack (Spring Boot + React)</option>
                        <option value="Core Java Masterclass">Core Java Masterclass</option>
                        <option value="Python with AI & GenAI">Python with AI & GenAI</option>
                        <option value="Playwright Test Automation">Playwright Test Automation</option>
                        <option value="Selenium WebDriver with Java">Selenium WebDriver with Java</option>
                        <option value="Python for Data Analytics">Python for Data Analytics</option>
                        <option value="Advanced Excel & Power BI">Advanced Excel & Power BI</option>
                        <option value="IT Foundation for Non-IT">IT Foundation for Non-IT</option>
                        <option value="AI Tools for IT Professionals">AI Tools for IT Professionals</option>
                        <option value="Live Project Internship (2-6 Months)">Live Project Internship (2-6 Months)</option>
                        <option value="College / Corporate Training Proposal">College / Corporate Training Proposal</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      Your Message / Questions
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your background (e.g. Non-IT, Fresher, Working Professional) and questions about course syllabus, batch timings, or demo classes..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl p-3.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3] text-xs resize-none shadow-xs"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-md shadow-[#3050B3]/25 transition-all"
                  >
                    <Send className="w-4 h-4 text-[#F4B400]" />
                    <span>Send Message to Counselors</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
