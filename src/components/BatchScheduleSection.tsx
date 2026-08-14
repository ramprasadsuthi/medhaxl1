import React, { useState } from 'react';
import { batchesData } from '../data/batchesData';
import { BatchScheduleItem } from '../types';
import { 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Play, 
  Filter,
  Layers,
  Cpu,
  Terminal,
  BarChart2,
  Zap,
  BookOpen
} from 'lucide-react';

interface BatchScheduleSectionProps {
  onOpenEnroll: (courseId?: string) => void;
  onOpenDemo: (courseId?: string) => void;
}

export const BatchScheduleSection: React.FC<BatchScheduleSectionProps> = ({
  onOpenEnroll,
  onOpenDemo
}) => {
  const [selectedTrack, setSelectedTrack] = useState<string>('all');
  const [selectedBatchType, setSelectedBatchType] = useState<string>('all');

  const filteredBatches = batchesData.filter((b) => {
    const matchesTrack = selectedTrack === 'all' || b.category === selectedTrack;
    const matchesType = selectedBatchType === 'all' || b.batchType === selectedBatchType;
    return matchesTrack && matchesType;
  });

  return (
    <section id="batches-section" className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full text-xs font-bold text-[#2F4DA8] uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5 text-[#F4B400]" />
            <span>Live Interactive Batches</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Upcoming <span className="text-[#2F4DA8]">Batch Schedule</span> & Timetable
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Reserve your seat in our upcoming live instructor-led batches. Every live batch includes full LMS classroom access with daily 1080p class recordings and mentor code reviews.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs mb-8">
          
          {/* Track Filter */}
          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-thin">
            <span className="text-xs text-slate-500 font-bold flex items-center space-x-1 flex-shrink-0">
              <Filter className="w-3.5 h-3.5 text-[#F4B400]" />
              <span>Filter Track:</span>
            </span>

            {['all', 'java', 'python', 'testing', 'data', 'foundations', 'ai'].map((trk) => (
              <button
                key={trk}
                onClick={() => setSelectedTrack(trk)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize flex-shrink-0 transition-colors ${
                  selectedTrack === trk
                    ? 'bg-[#3050B3] text-white shadow-xs border border-[#2F4DA8]'
                    : 'bg-slate-50 text-slate-700 hover:text-[#2F4DA8] hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {trk === 'all' ? 'All Batches' : trk}
              </button>
            ))}
          </div>

          {/* Schedule Type Filter */}
          <div className="flex items-center space-x-2 w-full md:w-auto justify-end text-xs">
            <span className="text-slate-500 font-medium">Batch Mode:</span>
            <select
              value={selectedBatchType}
              onChange={(e) => setSelectedBatchType(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-[#3050B3]"
            >
              <option value="all">All Timings (Weekday & Weekend)</option>
              <option value="Morning Live Batch">Morning Live Batch</option>
              <option value="Evening Live Batch">Evening Live Batch</option>
              <option value="Weekend Live Bootcamp">Weekend Live Bootcamp</option>
            </select>
          </div>

        </div>

        {/* Batches Table / Grid */}
        <div className="space-y-3.5">
          {filteredBatches.map((batch) => {
            const seatsLeft = batch.seatsTotal - batch.seatsFilled;
            const seatsRatio = batch.seatsFilled / batch.seatsTotal;

            return (
              <div
                key={batch.id}
                className="bg-white border border-slate-200 hover:border-[#3050B3] p-5 rounded-2xl transition-all shadow-xs hover:shadow-md text-left grid grid-cols-1 lg:grid-cols-12 gap-4 items-center group"
              >
                {/* Course Name & Category (4 cols) */}
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="flex items-center space-x-2">
                    <span className="bg-blue-50 text-[#2F4DA8] border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                      {batch.category}
                    </span>
                    <span className="text-[10px] text-amber-900 bg-amber-50 border border-amber-300 px-2 py-0.5 rounded font-bold">
                      {batch.batchType}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#2F4DA8] transition-colors">
                    {batch.courseTitle}
                  </h3>

                  <div className="text-xs text-slate-500 flex items-center space-x-1">
                    <span>Mentor: <strong className="text-slate-700">{batch.trainer}</strong></span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500">{batch.trainerExp}</span>
                  </div>
                </div>

                {/* Dates & Timings (3 cols) */}
                <div className="lg:col-span-3 space-y-1 text-xs">
                  <div className="flex items-center space-x-2 text-slate-700">
                    <Calendar className="w-4 h-4 text-[#2F4DA8] flex-shrink-0" />
                    <div>
                      <span className="text-slate-500">Batch Start: </span>
                      <strong className="text-slate-900 font-bold">{batch.startDate}</strong>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-slate-700">
                    <Clock className="w-4 h-4 text-[#3050B3] flex-shrink-0" />
                    <div>
                      <span className="text-slate-500">Time: </span>
                      <strong className="text-slate-900">{batch.timeSlot}</strong>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-500 pl-6 font-medium">
                    {batch.days} • {batch.mode}
                  </div>
                </div>

                {/* Seats Left & Urgency Status (2 cols) */}
                <div className="lg:col-span-2 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Seats Status:</span>
                    <span className={`font-bold ${seatsLeft <= 5 ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {seatsLeft} Left
                    </span>
                  </div>

                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200">
                    <div
                      className={`h-full rounded-full ${seatsLeft <= 5 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                      style={{ width: `${Math.round(seatsRatio * 100)}%` }}
                    ></div>
                  </div>

                  <div className="text-[10px] text-slate-500 text-right font-mono">
                    {batch.seatsFilled}/{batch.seatsTotal} Registered
                  </div>
                </div>

                {/* Actions (3 cols) */}
                <div className="lg:col-span-3 flex flex-wrap sm:flex-nowrap items-center justify-start lg:justify-end gap-2 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  <button
                    onClick={() => onOpenDemo(batch.courseId)}
                    className="px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-slate-900 border border-[#F4B400] rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors flex-1 sm:flex-initial justify-center shadow-xs"
                  >
                    <Play className="w-3.5 h-3.5 fill-[#F4B400] text-[#F4B400]" />
                    <span>Free Demo</span>
                  </button>

                  <button
                    onClick={() => onOpenEnroll(batch.courseId)}
                    className="px-4 py-2 bg-[#3050B3] hover:bg-[#2F4DA8] text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-md shadow-[#3050B3]/20 transition-all flex-1 sm:flex-initial justify-center"
                  >
                    <span>Reserve Seat</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Need Custom Timing Banner */}
        <div className="mt-8 bg-white border border-slate-200 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-left shadow-xs">
          <div className="text-xs text-slate-600 space-y-0.5">
            <span className="text-slate-900 font-bold text-sm block">
              Looking for 1-on-1 Fast Track or USA/UK Timezone Friendly Batches?
            </span>
            <span>
              We accommodate working professionals across IST, EST, CST, and PST timezones with flexible self-paced LMS recordings & weekend mentor clinics.
            </span>
          </div>
          <button
            onClick={() => onOpenDemo()}
            className="px-4 py-2.5 bg-slate-50 hover:bg-slate-100 text-[#2F4DA8] border border-slate-300 rounded-xl text-xs font-bold flex-shrink-0 transition-colors"
          >
            Request Custom Time Slot
          </button>
        </div>

      </div>
    </section>
  );
};
