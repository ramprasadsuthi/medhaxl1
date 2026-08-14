import React, { useState } from 'react';
import { faqsData } from '../data/faqsData';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Search, 
  Sparkles, 
  Phone, 
  ArrowRight,
  Video,
  BookOpen,
  Users,
  Award,
  Building2
} from 'lucide-react';

interface FaqSectionProps {
  onOpenDemo?: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenDemo }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(faqsData[0]?.id || null);

  const categories = [
    { id: 'all', label: 'All FAQs' },
    { id: 'lms', label: 'LMS & Class Recordings' },
    { id: 'courses', label: 'Courses & Non-IT Switch' },
    { id: 'placements', label: 'Placements & Referrals' },
    { id: 'internships', label: 'Internship Programs' },
    { id: 'corporate', label: 'Corporate & College' },
  ];

  const filteredFaqs = faqsData.filter((faq) => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = 
      searchQuery.trim() === '' ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setExpandedFaqId(expandedFaqId === id ? null : id);
  };

  return (
    <section id="faq-section" className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-t border-slate-200">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full text-xs font-bold text-[#2F4DA8] uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-[#F4B400]" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Frequently Asked <span className="text-[#2F4DA8]">Questions</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Everything you need to know about Medha XL IT trainings, LMS recorded classes, placement drives, and internship programs.
          </p>
        </div>

        {/* Category Filter Pills & Search */}
        <div className="space-y-4 mb-8">
          
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-thin">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex-shrink-0 transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#3050B3] text-white shadow-md shadow-[#3050B3]/25'
                    : 'bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 shadow-xs'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions (e.g. LMS recordings, non-IT, installment, placements)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#3050B3] shadow-xs"
            />
          </div>

        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isExpanded = expandedFaqId === faq.id;

            return (
              <div
                key={faq.id}
                className="bg-white border border-slate-200 hover:border-[#3050B3] rounded-2xl overflow-hidden transition-all text-left shadow-xs"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <span className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                    {faq.question}
                  </span>
                  <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center flex-shrink-0 text-slate-700">
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-[#2F4DA8]" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="p-4 sm:p-5 pt-0 border-t border-slate-100 bg-slate-50/70 text-xs sm:text-sm text-slate-700 leading-relaxed animate-in fade-in duration-150">
                    <p className="pt-3">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-12 bg-white border border-slate-200 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-left shadow-md">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900">
              Still have questions about our curriculum or live batches?
            </h4>
            <p className="text-xs text-slate-600">
              Speak directly with an Academic Senior Counselor now: <strong className="text-[#2F4DA8] font-mono">+91 94400 12890</strong>
            </p>
          </div>

          <button
            onClick={onOpenDemo}
            className="px-5 py-2.5 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 flex-shrink-0 shadow-md shadow-[#3050B3]/25 transition-all"
          >
            <span>Book Free 1-on-1 Demo</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#F4B400]" />
          </button>
        </div>

      </div>
    </section>
  );
};
