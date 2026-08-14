import React, { useState } from 'react';
import { coursesData } from '../data/coursesData';
import { CourseItem, LmsRecordingLesson } from '../types';
import { 
  Play, 
  Pause, 
  CheckCircle2, 
  Circle, 
  FileText, 
  Code, 
  Download, 
  Award, 
  Sparkles, 
  Volume2, 
  Maximize2, 
  SkipForward, 
  RotateCcw, 
  BookOpen, 
  HelpCircle, 
  Layers, 
  Cpu, 
  Terminal, 
  BarChart2, 
  Zap, 
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Check
} from 'lucide-react';

interface LmsPortalSectionProps {
  onOpenEnroll?: (courseId?: string) => void;
  onOpenDemo?: (courseId?: string) => void;
}

export const LmsPortalSection: React.FC<LmsPortalSectionProps> = ({
  onOpenEnroll,
  onOpenDemo
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState<string>('java-full-stack');
  const activeCourse = coursesData.find(c => c.id === selectedCourseId) || coursesData[0];
  
  const [activeLessonIndex, setActiveLessonIndex] = useState<number>(0);
  const lessons = activeCourse.lmsRecordings || [];
  const currentLesson: LmsRecordingLesson = lessons[activeLessonIndex] || {
    id: 'sample',
    moduleNumber: 1,
    title: 'Class 01: Course Orientation & Environment Setup',
    durationMinutes: 75,
    videoThumb: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
    isFreePreview: true,
    summary: 'Comprehensive orientation class walking through environment setup, prerequisites, and roadmap.',
    codeSnippet: `// Medha XL Interactive LMS Platform\nconsole.log("Welcome to Medha XL Classroom");`
  };

  // Video player interactive state
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [progressSec, setProgressSec] = useState<number>(35);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(['rec-jfs-101']);
  const [activeTab, setActiveTab] = useState<'summary' | 'code' | 'notes' | 'quiz'>('summary');
  
  // Interactive Quiz state
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Certificate Modal state
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleLessonSelect = (index: number) => {
    setActiveLessonIndex(index);
    setIsPlaying(false);
    setProgressSec(0);
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
  };

  const handleMarkComplete = (lessonId: string) => {
    if (!completedLessonIds.includes(lessonId)) {
      setCompletedLessonIds([...completedLessonIds, lessonId]);
    }
  };

  const progressPercentage = Math.round(
    ((completedLessonIds.length) / Math.max(lessons.length, 1)) * 100
  );

  return (
    <section id="lms-portal" className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-t border-slate-200 relative">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full text-xs font-bold text-[#2F4DA8] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#F4B400]" />
            <span>Interactive Student LMS Classroom</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Experience the Medha XL <span className="text-[#2F4DA8]">LMS Recording Player</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Every enrolled student gets lifetime access to our high-definition recorded classes, class notes, source code repositories, and interactive chapter quizzes. Try the live interactive player below!
          </p>
        </div>

        {/* Course Selector Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-8 scrollbar-thin">
          {coursesData.map((course) => (
            <button
              key={course.id}
              onClick={() => {
                setSelectedCourseId(course.id);
                setActiveLessonIndex(0);
                setIsPlaying(false);
              }}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 flex-shrink-0 transition-all ${
                selectedCourseId === course.id
                  ? 'bg-[#3050B3] text-white shadow-md shadow-[#3050B3]/25'
                  : 'bg-white text-slate-700 hover:text-slate-950 hover:bg-slate-100 border border-slate-200 shadow-xs'
              }`}
            >
              {course.category === 'java' && <Layers className="w-3.5 h-3.5 text-blue-500" />}
              {course.category === 'python' && <Cpu className="w-3.5 h-3.5 text-emerald-600" />}
              {course.category === 'testing' && <Terminal className="w-3.5 h-3.5 text-[#F4B400]" />}
              {course.category === 'data' && <BarChart2 className="w-3.5 h-3.5 text-purple-600" />}
              {course.category === 'foundations' && <BookOpen className="w-3.5 h-3.5 text-indigo-600" />}
              {course.category === 'ai' && <Zap className="w-3.5 h-3.5 text-pink-600" />}
              <span>{course.title.split(' ')[0]} {course.title.split(' ')[1]}</span>
            </button>
          ))}
        </div>

        {/* LMS Dashboard Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Column (8 cols): Video Player & Tabs */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Player Container */}
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg">
              
              {/* Video Display Screen */}
              <div className="relative aspect-video bg-slate-950 flex items-center justify-center overflow-hidden group">
                <img 
                  src={currentLesson.videoThumb} 
                  alt={currentLesson.title}
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    isPlaying ? 'scale-105 opacity-85' : 'opacity-60'
                  }`}
                />

                {/* Video Play Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 flex flex-col justify-between p-4 sm:p-6">
                  {/* Top Bar inside player */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wider flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                        <span>HD LMS RECORDING</span>
                      </span>
                      <span className="bg-slate-900/90 text-slate-200 text-xs px-2.5 py-0.5 rounded border border-slate-700 font-mono">
                        {activeCourse.title}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      {currentLesson.isFreePreview && (
                        <span className="bg-[#F4B400] text-slate-900 text-[10px] font-extrabold px-2 py-0.5 rounded">
                          FREE DEMO CLASS
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Center Play/Pause Trigger */}
                  <div className="text-center">
                    <button
                      onClick={togglePlay}
                      className="w-16 h-16 sm:w-20 sm:h-20 bg-[#F4B400] hover:bg-[#E0A400] text-slate-900 rounded-full flex items-center justify-center mx-auto shadow-2xl transition-transform transform hover:scale-110 active:scale-95"
                    >
                      {isPlaying ? (
                        <Pause className="w-8 h-8 fill-slate-900" />
                      ) : (
                        <Play className="w-8 h-8 fill-slate-900 ml-1" />
                      )}
                    </button>
                    <p className="text-xs text-white/90 font-medium mt-2 drop-shadow">
                      {isPlaying ? 'Streaming Class Recording (Simulated)...' : 'Click to Play Class Recording'}
                    </p>
                  </div>

                  {/* Bottom Video Controls Overlay */}
                  <div className="space-y-2 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-slate-700">
                    {/* Progress Scrubber */}
                    <div className="flex items-center space-x-3 text-xs font-mono text-slate-300">
                      <span>{isPlaying ? '24:18' : '00:00'}</span>
                      <div className="flex-1 bg-slate-800 h-2 rounded-full overflow-hidden relative cursor-pointer">
                        <div 
                          className="bg-gradient-to-r from-[#3050B3] to-[#F4B400] h-full rounded-full transition-all duration-300"
                          style={{ width: isPlaying ? '45%' : '15%' }}
                        ></div>
                      </div>
                      <span>{currentLesson.durationMinutes}:00</span>
                    </div>

                    {/* Controls Row */}
                    <div className="flex items-center justify-between pt-1 text-xs text-slate-300">
                      <div className="flex items-center space-x-3">
                        <button onClick={togglePlay} className="hover:text-[#F4B400]">
                          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </button>
                        <button onClick={() => setProgressSec(0)} className="hover:text-[#F4B400]" title="Replay">
                          <RotateCcw className="w-4 h-4" />
                        </button>
                        <div className="flex items-center space-x-1">
                          <Volume2 className="w-4 h-4" />
                          <div className="w-12 bg-slate-700 h-1 rounded-full">
                            <div className="bg-[#F4B400] w-3/4 h-full rounded-full"></div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        {/* Playback speed selector */}
                        <div className="flex items-center space-x-1 bg-slate-800 px-2 py-0.5 rounded border border-slate-700 text-[11px] font-mono">
                          <span>Speed:</span>
                          {[1, 1.25, 1.5, 2].map((s) => (
                            <button
                              key={s}
                              onClick={() => setPlaybackSpeed(s)}
                              className={`px-1 rounded ${playbackSpeed === s ? 'text-[#F4B400] font-bold bg-slate-900' : 'text-slate-400 hover:text-white'}`}
                            >
                              {s}x
                            </button>
                          ))}
                        </div>

                        <button 
                          onClick={() => handleMarkComplete(currentLesson.id)}
                          className={`px-2.5 py-1 rounded text-[11px] font-bold flex items-center space-x-1 ${
                            completedLessonIds.includes(currentLesson.id)
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[#3050B3] hover:bg-[#2F4DA8] text-white'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                          <span>{completedLessonIds.includes(currentLesson.id) ? 'Completed' : 'Mark as Complete'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lesson Title & Quick Info */}
              <div className="p-4 sm:p-6 border-b border-slate-100 bg-white">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {currentLesson.title}
                  </h3>
                  <span className="text-xs text-[#2F4DA8] font-bold font-mono bg-blue-50 px-2.5 py-1 rounded border border-blue-200 self-start sm:self-auto">
                    Module {currentLesson.moduleNumber} • {currentLesson.durationMinutes} Minutes
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {currentLesson.summary}
                </p>
              </div>

              {/* Interactive Tabs (Summary, Code Snippet, Lesson Notes, Chapter Quiz) */}
              <div className="p-4 sm:p-6 bg-slate-50">
                <div className="flex items-center space-x-2 border-b border-slate-200 pb-3 mb-4 text-xs font-semibold overflow-x-auto scrollbar-thin">
                  <button
                    onClick={() => setActiveTab('summary')}
                    className={`px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-colors flex-shrink-0 ${
                      activeTab === 'summary' 
                        ? 'bg-[#3050B3] text-white font-bold' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Lecture Highlights</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('code')}
                    className={`px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-colors flex-shrink-0 ${
                      activeTab === 'code' 
                        ? 'bg-[#3050B3] text-white font-bold' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                    }`}
                  >
                    <Code className="w-3.5 h-3.5" />
                    <span>Source Code Repo</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('notes')}
                    className={`px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-colors flex-shrink-0 ${
                      activeTab === 'notes' 
                        ? 'bg-[#3050B3] text-white font-bold' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Download Notes (PDF)</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('quiz')}
                    className={`px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-colors flex-shrink-0 ${
                      activeTab === 'quiz' 
                        ? 'bg-[#3050B3] text-white font-bold' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-[#F4B400]" />
                    <span>Mini Quiz</span>
                  </button>
                </div>

                {/* Tab 1: Lecture Highlights */}
                {activeTab === 'summary' && (
                  <div className="space-y-3 text-xs text-slate-600">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1 shadow-xs">
                        <div className="font-bold text-slate-900 text-xs flex items-center space-x-1.5 text-[#2F4DA8]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Core Takeaways</span>
                        </div>
                        <p className="text-[11px] text-slate-600">
                          Mastered foundational concepts, step-by-step setup in IDE, debugging techniques, and best practices.
                        </p>
                      </div>

                      <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1 shadow-xs">
                        <div className="font-bold text-slate-900 text-xs flex items-center space-x-1.5 text-[#F4B400]">
                          <Award className="w-3.5 h-3.5" />
                          <span>Hands-on Lab Assignment</span>
                        </div>
                        <p className="text-[11px] text-slate-600">
                          Implement the project exercise specified in class and push your Git branch for mentor review.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 2: Source Code */}
                {activeTab === 'code' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                      <span>Live Classroom Snippet ({currentLesson.language || 'code'})</span>
                      <button 
                        onClick={() => alert('Code copied to clipboard!')}
                        className="text-[#2F4DA8] font-bold hover:underline"
                      >
                        Copy Code
                      </button>
                    </div>
                    <pre className="bg-slate-900 p-4 rounded-xl text-xs font-mono text-emerald-400 overflow-x-auto border border-slate-800">
                      <code>{currentLesson.codeSnippet || '// Source code available for enrolled batch students.'}</code>
                    </pre>
                  </div>
                )}

                {/* Tab 3: Notes & Downloads */}
                {activeTab === 'notes' && (
                  <div className="p-4 bg-white rounded-xl border border-slate-200 flex items-center justify-between shadow-xs">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">
                          {currentLesson.notesTitle || 'MedhaXL-Official-Class-Notes.pdf'}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          Authorized Medha XL Student Material • 2.4 MB PDF
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => alert('Downloading official class notes PDF...')}
                      className="px-3.5 py-2 bg-[#3050B3] hover:bg-[#2F4DA8] text-white rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-colors shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </button>
                  </div>
                )}

                {/* Tab 4: Interactive Quiz */}
                {activeTab === 'quiz' && (
                  <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-4 shadow-xs">
                    {currentLesson.quiz ? (
                      <div>
                        <div className="text-xs font-bold text-[#2F4DA8] mb-2">
                          Chapter Knowledge Check:
                        </div>
                        <p className="text-xs text-slate-900 font-bold mb-3">
                          {currentLesson.quiz.question}
                        </p>

                        <div className="space-y-2">
                          {currentLesson.quiz.options.map((opt, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setSelectedQuizOption(idx);
                                setQuizSubmitted(true);
                              }}
                              className={`w-full text-left p-2.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                                quizSubmitted
                                  ? idx === currentLesson.quiz?.correctIndex
                                    ? 'bg-emerald-50 border border-emerald-500 text-emerald-800 font-bold'
                                    : selectedQuizOption === idx
                                      ? 'bg-rose-50 border border-rose-500 text-rose-800'
                                      : 'bg-slate-50 text-slate-600 border border-slate-200'
                                  : selectedQuizOption === idx
                                    ? 'bg-blue-50 border border-[#3050B3] text-slate-900 font-bold'
                                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                              }`}
                            >
                              <span>{String.fromCharCode(65 + idx)}. {opt}</span>
                              {quizSubmitted && idx === currentLesson.quiz?.correctIndex && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              )}
                            </button>
                          ))}
                        </div>

                        {quizSubmitted && (
                          <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-700">
                            <strong className="text-slate-900 font-bold">Explanation: </strong>
                            {currentLesson.quiz.explanation}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500 text-center py-4">
                        Quiz for this lesson will be unlocked after watching 80% of the recording.
                      </div>
                    )}
                  </div>
                )}

              </div>
            </div>

          </div>

          {/* Right Column (4 cols): Course Playlist & Progress Tracker */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Student LMS Progress Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-md space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Course Completion Progress
                </span>
                <span className="text-xs font-extrabold text-[#2F4DA8] font-mono">
                  {progressPercentage}%
                </span>
              </div>

              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
                <div 
                  className="bg-gradient-to-r from-[#2F4DA8] via-[#3050B3] to-[#F4B400] h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                <span>{completedLessonIds.length} of {lessons.length} Classes Completed</span>
                <span className="text-emerald-600 font-bold">Active Student</span>
              </div>

              {/* Certificate CTA */}
              <button
                onClick={() => setShowCertificateModal(true)}
                className="w-full py-2.5 px-3 bg-amber-50 hover:bg-amber-100 text-slate-900 border border-amber-300 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all shadow-xs"
              >
                <Award className="w-4 h-4 text-[#F4B400]" />
                <span>Preview Course Certificate</span>
              </button>
            </div>

            {/* Recorded Classes Playlist */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-md space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center space-x-1.5">
                  <Play className="w-3.5 h-3.5 text-[#F4B400] fill-[#F4B400]" />
                  <span>Class Recordings ({lessons.length})</span>
                </h4>
                <span className="text-[10px] text-slate-500 font-mono">1080p HD</span>
              </div>

              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                {lessons.map((lesson, idx) => {
                  const isSelected = idx === activeLessonIndex;
                  const isCompleted = completedLessonIds.includes(lesson.id);

                  return (
                    <button
                      key={lesson.id}
                      onClick={() => handleLessonSelect(idx)}
                      className={`w-full text-left p-3 rounded-xl transition-all flex items-start space-x-3 ${
                        isSelected 
                          ? 'bg-blue-50 border-2 border-[#3050B3] shadow-xs' 
                          : 'bg-slate-50 hover:bg-slate-100 border border-slate-200'
                      }`}
                    >
                      {/* Checkmark or Status */}
                      <div className="mt-0.5 flex-shrink-0">
                        {isCompleted ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : isSelected ? (
                          <div className="w-4 h-4 rounded-full border-2 border-[#3050B3] flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#3050B3]"></div>
                          </div>
                        ) : (
                          <Circle className="w-4 h-4 text-slate-400" />
                        )}
                      </div>

                      {/* Lesson Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className={`text-[10px] font-mono ${isSelected ? 'text-[#2F4DA8] font-bold' : 'text-slate-500'}`}>
                            Class {idx + 1}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {lesson.durationMinutes} min
                          </span>
                        </div>
                        <div className={`text-xs font-bold line-clamp-1 ${isSelected ? 'text-slate-900' : 'text-slate-700'}`}>
                          {lesson.title.replace(/^Class \d+:\s*/, '')}
                        </div>
                        {lesson.isFreePreview && (
                          <span className="inline-block mt-1 bg-amber-100 text-amber-900 text-[9px] font-bold px-1.5 py-0.2 rounded border border-amber-300">
                            Free Preview
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* LMS Enrollment Banner */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 p-5 rounded-3xl text-xs space-y-2.5 shadow-sm">
              <div className="text-slate-900 font-bold flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-[#F4B400]" />
                <span>Want Full LMS & Live Batch Access?</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Enroll today to unlock all 120+ hours of class recordings, 4 capstone projects, daily mentor code reviews, and placement mock rounds.
              </p>
              <button
                onClick={() => onOpenEnroll && onOpenEnroll(activeCourse.id)}
                className="w-full py-2.5 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-bold rounded-xl transition-all text-xs shadow-md shadow-[#3050B3]/25"
              >
                Enroll in {activeCourse.title.split(' ')[0]} {activeCourse.title.split(' ')[1]}
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Certificate Modal */}
      {showCertificateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-[#F4B400]" />
                <h3 className="text-base font-bold text-slate-900">
                  Medha XL Verified Course Completion Certificate
                </h3>
              </div>
              <button
                onClick={() => setShowCertificateModal(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-mono"
              >
                ✕ Close
              </button>
            </div>

            {/* Certificate Preview Frame */}
            <div className="border-4 border-amber-300 bg-amber-50/30 p-6 rounded-2xl text-center space-y-4 relative shadow-xs">
              <div className="text-[#2F4DA8] font-bold text-sm tracking-widest uppercase">
                MEDHA XL IT LEARNING ACADEMY
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif">
                Certificate of Technical Mastery
              </div>
              <p className="text-xs text-slate-600">
                This is proudly presented to verify that
              </p>
              <div className="text-xl font-bold text-[#2F4DA8] font-sans tracking-wide border-b border-slate-300 pb-2 max-w-md mx-auto">
                K. Venkata Sai Ram
              </div>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                has successfully completed all live lecture modules, laboratory assignments, and capstone projects in <strong className="text-slate-900">{activeCourse.title}</strong> with Grade A+ Distinction.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200 text-left text-[11px] text-slate-600">
                <div>
                  <div>Certificate ID: <strong className="text-slate-900 font-mono">MXL-2026-JFS-8924</strong></div>
                  <div>Issued: <strong className="text-slate-900">February 2026</strong></div>
                </div>
                <div className="text-right">
                  <div className="text-[#2F4DA8] font-bold">Authorized Signatory</div>
                  <div className="text-slate-700 font-medium">Head of Academic Engineering</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                onClick={() => setShowCertificateModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold border border-slate-300"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  alert('Certificate downloaded! You can verify certificates anytime in the Verification Portal.');
                  setShowCertificateModal(false);
                }}
                className="px-5 py-2 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-md shadow-[#3050B3]/25"
              >
                <Download className="w-3.5 h-3.5 text-[#F4B400]" />
                <span>Download Verified PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
