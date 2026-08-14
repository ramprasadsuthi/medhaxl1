import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CoursesSection } from './components/CoursesSection';
import { CourseDetailModal } from './components/CourseDetailModal';
import { LmsPortalSection } from './components/LmsPortalSection';
import { ServicesSection } from './components/ServicesSection';
import { BatchScheduleSection } from './components/BatchScheduleSection';
import { PlacementsSection } from './components/PlacementsSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { VerificationPortal } from './components/VerificationPortal';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { EnrollModal } from './components/EnrollModal';
import { DemoBookingModal } from './components/DemoBookingModal';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';
import { NavigationPage, CourseItem } from './types';
import { coursesData } from './data/coursesData';
import { 
  ChevronRight, 
  Home as HomeIcon,
  BookOpen,
  Sparkles,
  Award,
  Video,
  Briefcase
} from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<NavigationPage>('home');
  
  // Modals state
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<CourseItem | null>(null);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [enrollInitialCourseId, setEnrollInitialCourseId] = useState<string | undefined>(undefined);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoInitialCourseId, setDemoInitialCourseId] = useState<string | undefined>(undefined);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const handleNavigate = (page: NavigationPage) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnroll = (courseIdOrName?: string) => {
    if (courseIdOrName) {
      const match = coursesData.find(c => c.id === courseIdOrName || c.title.toLowerCase().includes(courseIdOrName.toLowerCase()));
      setEnrollInitialCourseId(match ? match.id : courseIdOrName);
    } else {
      setEnrollInitialCourseId(undefined);
    }
    setEnrollModalOpen(true);
  };

  const handleOpenDemo = (courseIdOrName?: string) => {
    if (courseIdOrName) {
      const match = coursesData.find(c => c.id === courseIdOrName || c.title.toLowerCase().includes(courseIdOrName.toLowerCase()));
      setDemoInitialCourseId(match ? match.id : courseIdOrName);
    } else {
      setDemoInitialCourseId(undefined);
    }
    setDemoModalOpen(true);
  };

  const handleSelectCourse = (course: CourseItem) => {
    setSelectedCourseForModal(course);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans selection:bg-[#3050B3] selection:text-white">
      
      {/* Global Navigation Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenEnroll={handleOpenEnroll}
        onOpenDemo={handleOpenDemo}
        onOpenSearch={() => setSearchModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <HeroSection
              onNavigate={handleNavigate}
              onOpenEnroll={handleOpenEnroll}
              onOpenDemo={handleOpenDemo}
            />

            <CoursesSection
              onSelectCourse={handleSelectCourse}
              onOpenEnroll={handleOpenEnroll}
              onOpenDemo={handleOpenDemo}
            />

            <LmsPortalSection
              onOpenEnroll={handleOpenEnroll}
              onOpenDemo={handleOpenDemo}
            />

            <ServicesSection
              initialTab="internship"
              onOpenDemo={handleOpenDemo}
              onOpenEnroll={handleOpenEnroll}
            />

            <BatchScheduleSection
              onOpenEnroll={handleOpenEnroll}
              onOpenDemo={handleOpenDemo}
            />

            <PlacementsSection
              onOpenEnroll={handleOpenEnroll}
              onOpenDemo={handleOpenDemo}
            />

            <WhyChooseUs />

            <VerificationPortal />

            <FaqSection
              onOpenDemo={handleOpenDemo}
            />

            <ContactSection />
          </>
        )}

        {/* Dedicated Pages */}
        {currentPage !== 'home' && (
          <div className="pt-24 pb-16 bg-[#F8FAFC]">
            
            {/* Breadcrumbs Header */}
            <div className="bg-white border-b border-slate-200 py-3.5 px-4 sm:px-6 mb-8 shadow-xs">
              <div className="max-w-[1280px] mx-auto flex items-center space-x-2 text-xs text-slate-600">
                <button
                  onClick={() => handleNavigate('home')}
                  className="hover:text-[#2F4DA8] font-medium flex items-center space-x-1 transition-colors"
                >
                  <HomeIcon className="w-3.5 h-3.5 text-[#2F4DA8]" />
                  <span>Home</span>
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[#2F4DA8] font-bold uppercase tracking-wider">
                  {currentPage}
                </span>
              </div>
            </div>

            {/* Courses Page */}
            {currentPage === 'courses' && (
              <div className="space-y-12">
                <CoursesSection
                  onSelectCourse={handleSelectCourse}
                  onOpenEnroll={handleOpenEnroll}
                  onOpenDemo={handleOpenDemo}
                />
                <BatchScheduleSection
                  onOpenEnroll={handleOpenEnroll}
                  onOpenDemo={handleOpenDemo}
                />
                <WhyChooseUs />
              </div>
            )}

            {/* LMS Portal Page */}
            {currentPage === 'lms' && (
              <div className="space-y-12">
                <LmsPortalSection
                  onOpenEnroll={handleOpenEnroll}
                  onOpenDemo={handleOpenDemo}
                />
                <CoursesSection
                  onSelectCourse={handleSelectCourse}
                  onOpenEnroll={handleOpenEnroll}
                  onOpenDemo={handleOpenDemo}
                />
                <FaqSection onOpenDemo={handleOpenDemo} />
              </div>
            )}

            {/* Services Page */}
            {currentPage === 'services' && (
              <div className="space-y-12">
                <ServicesSection
                  initialTab="internship"
                  onOpenDemo={handleOpenDemo}
                  onOpenEnroll={handleOpenEnroll}
                />
                <WhyChooseUs />
                <PlacementsSection
                  onOpenEnroll={handleOpenEnroll}
                  onOpenDemo={handleOpenDemo}
                />
              </div>
            )}

            {/* Specific Service Subpages */}
            {currentPage === 'internships' && (
              <div className="space-y-12">
                <ServicesSection
                  initialTab="internship"
                  onOpenDemo={handleOpenDemo}
                  onOpenEnroll={handleOpenEnroll}
                />
                <PlacementsSection
                  onOpenEnroll={handleOpenEnroll}
                  onOpenDemo={handleOpenDemo}
                />
              </div>
            )}

            {currentPage === 'college' && (
              <div className="space-y-12">
                <ServicesSection
                  initialTab="college"
                  onOpenDemo={handleOpenDemo}
                  onOpenEnroll={handleOpenEnroll}
                />
                <WhyChooseUs />
              </div>
            )}

            {currentPage === 'corporate' && (
              <div className="space-y-12">
                <ServicesSection
                  initialTab="corporate"
                  onOpenDemo={handleOpenDemo}
                  onOpenEnroll={handleOpenEnroll}
                />
                <WhyChooseUs />
              </div>
            )}

            {/* Batches Page */}
            {currentPage === 'batches' && (
              <div className="space-y-12">
                <BatchScheduleSection
                  onOpenEnroll={handleOpenEnroll}
                  onOpenDemo={handleOpenDemo}
                />
                <CoursesSection
                  onSelectCourse={handleSelectCourse}
                  onOpenEnroll={handleOpenEnroll}
                  onOpenDemo={handleOpenDemo}
                />
              </div>
            )}

            {/* Placements Page */}
            {currentPage === 'placements' && (
              <div className="space-y-12">
                <PlacementsSection
                  onOpenEnroll={handleOpenEnroll}
                  onOpenDemo={handleOpenDemo}
                />
                <WhyChooseUs />
              </div>
            )}

            {/* Verify Certificate Page */}
            {currentPage === 'verify' && (
              <div className="space-y-12">
                <VerificationPortal />
                <PlacementsSection
                  onOpenEnroll={handleOpenEnroll}
                  onOpenDemo={handleOpenDemo}
                />
              </div>
            )}

            {/* Contact Page */}
            {currentPage === 'contact' && (
              <div className="space-y-12">
                <ContactSection />
                <FaqSection onOpenDemo={handleOpenDemo} />
              </div>
            )}

          </div>
        )}
      </main>

      {/* Global Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenEnroll={handleOpenEnroll}
        onOpenDemo={handleOpenDemo}
      />

      {/* Modals & Dialogs */}
      <CourseDetailModal
        course={selectedCourseForModal}
        onClose={() => setSelectedCourseForModal(null)}
        onOpenEnroll={handleOpenEnroll}
        onOpenDemo={handleOpenDemo}
      />

      {enrollModalOpen && (
        <EnrollModal
          initialCourseId={enrollInitialCourseId}
          onClose={() => setEnrollModalOpen(false)}
        />
      )}

      {demoModalOpen && (
        <DemoBookingModal
          initialCourseId={demoInitialCourseId}
          onClose={() => setDemoModalOpen(false)}
        />
      )}

      {searchModalOpen && (
        <SearchModal
          onClose={() => setSearchModalOpen(false)}
          onSelectCourse={handleSelectCourse}
          onNavigate={handleNavigate}
        />
      )}

    </div>
  );
}
