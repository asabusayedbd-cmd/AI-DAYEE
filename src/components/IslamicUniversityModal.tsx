import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  GraduationCap,
  BookOpen,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  Flame,
  AlertCircle,
  FileText,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ShieldCheck,
  Send,
  Printer,
  Download,
  HelpCircle,
  Check,
  BrainCircuit,
  Compass,
} from 'lucide-react';
import {
  UniversityStudentProfile,
  DailyLesson,
  ExamQuestion,
  ExamSubmissionResult,
} from '../types';
import { safeFetchJson } from '../utils/safeFetch';
import { apiUrl } from '../utils/apiUrl';
import {
  UNIVERSITY_SEMESTERS,
  getDailyLesson,
} from '../data/universityCurriculum';
import { SEVEN_DAY_INTENSIVE_COURSES, ShortIntensiveCourse } from '../data/sevenDayCourse';
import {
  loadStudentProfile,
  saveStudentProfile,
  submitDailyExam,
  updateStudentName,
  jumpToDayNumber,
  resetStudentProfile,
} from '../utils/universityStorage';
import { exportConversationToPdf } from '../utils/pdfExport';

interface IslamicUniversityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPrompt: (promptText: string) => void;
  onProfileChange?: (profile: UniversityStudentProfile) => void;
}

export const IslamicUniversityModal: React.FC<IslamicUniversityModalProps> = ({
  isOpen,
  onClose,
  onSelectPrompt,
  onProfileChange,
}) => {
  const [profile, setProfile] = useState<UniversityStudentProfile>(() => loadStudentProfile());
  const [activeTab, setActiveTab] = useState<'tuition' | 'exam' | 'shortCourse' | 'curriculum' | 'transcript' | 'sanad'>('tuition');
  const [selectedShortDay, setSelectedShortDay] = useState<number>(1);
  const [selectedDay, setSelectedDay] = useState<number>(profile.currentDay || 1);
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(profile.studentName || 'তালিবুল ইলম (Talib al-Ilm)');

  // Exam state
  const [examAnswers, setExamAnswers] = useState<Record<number, number>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [lastResult, setLastResult] = useState<ExamSubmissionResult | null>(null);
  const [isGeneratingAiExam, setIsGeneratingAiExam] = useState(false);
  const [aiExamQuestions, setAiExamQuestions] = useState<ExamQuestion[] | null>(null);

  // Load fresh profile on modal open
  useEffect(() => {
    if (isOpen) {
      const p = loadStudentProfile();
      setProfile(p);
      setSelectedDay(p.currentDay);
      setNameInput(p.studentName);
      setExamAnswers({});
      setExamSubmitted(false);
      setLastResult(p.examResults[p.currentDay] || null);
      setAiExamQuestions(null);
      onProfileChange?.(p);
    }
  }, [isOpen]);

  // Reset exam state and sync saved result only when switching days
  useEffect(() => {
    const freshProfile = loadStudentProfile();
    setExamAnswers({});
    setExamSubmitted(false);
    setAiExamQuestions(null);
    setLastResult(freshProfile.examResults[selectedDay] || null);
  }, [selectedDay]);

  const currentLesson: DailyLesson = useMemo(() => {
    const lesson = getDailyLesson(selectedDay);
    if (aiExamQuestions && aiExamQuestions.length > 0) {
      return { ...lesson, examQuestions: aiExamQuestions };
    }
    return lesson;
  }, [selectedDay, aiExamQuestions]);

  if (!isOpen) return null;

  const handleSaveName = () => {
    if (nameInput.trim()) {
      const updated = updateStudentName(nameInput.trim());
      setProfile(updated);
      onProfileChange?.(updated);
    }
    setIsEditingName(false);
  };

  const handleAnswerSelect = (questionIndex: number, optionIndex: number) => {
    if (examSubmitted) return;
    setExamAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionIndex,
    }));
  };

  const handleSubmitExam = () => {
    const questions = currentLesson.examQuestions;
    const answersArray: number[] = questions.map((_, idx) =>
      examAnswers[idx] !== undefined ? examAnswers[idx] : -1
    );

    const { profile: updatedProfile, result } = submitDailyExam(
      selectedDay,
      answersArray,
      currentLesson
    );

    setProfile(updatedProfile);
    onProfileChange?.(updatedProfile);
    setLastResult(result);
    setExamSubmitted(true);
  };

  const handleGenerateAiExam = async () => {
    setIsGeneratingAiExam(true);
    try {
      const data = await safeFetchJson(apiUrl('/api/university/generate-daily-exam'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        timeoutMs: 20000,
        body: JSON.stringify({
          dayNumber: selectedDay,
          topic: currentLesson.title,
          faculty: currentLesson.facultyId,
          language: 'bn',
        }),
      });
      if (data.success && Array.isArray(data.questions) && data.questions.length > 0) {
        setAiExamQuestions(data.questions);
        setExamAnswers({});
        setExamSubmitted(false);
        setLastResult(null);
      }
    } catch (err) {
      console.warn('AI exam generation network error, utilizing curated questions:', err);
    } finally {
      setIsGeneratingAiExam(false);
    }
  };

  const handleProceedToNextDay = () => {
    const nextDay = Math.min(730, selectedDay + 1);
    setSelectedDay(nextDay);
    const updated = jumpToDayNumber(nextDay);
    setProfile(updated);
    onProfileChange?.(updated);
    setActiveTab('tuition');
  };

  const handlePrintSanadOrTranscript = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        role="dialog"
        aria-modal="true"
        className="bg-[#FBF9F4] border border-[#DFCFA8] rounded-2xl sm:rounded-3xl max-w-5xl w-full max-h-[94vh] flex flex-col shadow-2xl overflow-hidden text-[#1E2922]"
      >
        {/* University Official Header */}
        <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-[#0E2820] via-[#143B30] to-[#0E2820] text-[#FFFFFF] relative border-b border-[#2C5E4E]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-[#205243] to-[#12362C] border border-[#D5C29B]/40 flex items-center justify-center text-[#E6D4B8] shadow-md shrink-0">
                <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] tracking-widest uppercase font-bold text-[#D8C7A5] bg-white/10 px-2 py-0.5 rounded-full border border-white/10">
                    2-Year Higher Fellowship Program • ৭৩০ দিনের একাডেমিক পাঠক্রম
                  </span>
                </div>
                <h2 className="text-base sm:text-xl font-serif font-bold text-[#FDFBF7] tracking-tight">
                  جامعة الدعوة والعلوم الإسلامية — The Global Islamic University
                </h2>
                <p className="text-xs text-[#B9CEBF] hidden sm:block">
                  উচ্চতর দাওয়াহ ও শাস্ত্রীয় জ্ঞানতত্ত্ব অনুষদ • প্রতিদিনের পাঠ, এআই পরীক্ষা ও ২ বছরের সমন্বিত ফলাফল
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-xl text-[#C4D5CB] hover:text-[#FFFFFF] hover:bg-white/10 transition-colors cursor-pointer"
              title="Close University Portal"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Student Status & Scholarly Discipline Bar */}
          <div className="mt-3.5 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5 text-xs">
            {/* Student ID & Name */}
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] bg-[#0A1F18] text-[#D8C7A5] px-2 py-0.5 rounded border border-[#2B5445]">
                {profile.studentId}
              </span>
              {isEditingName ? (
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="bg-black/30 border border-white/30 rounded px-2 py-0.5 text-xs text-white focus:outline-hidden"
                  />
                  <button
                    onClick={handleSaveName}
                    className="px-2 py-0.5 bg-[#205243] rounded text-white text-[11px] font-bold"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => setIsEditingName(true)}
                  className="font-semibold text-[#F7F3E9] hover:underline cursor-pointer flex items-center gap-1"
                  title="Click to edit name"
                >
                  <span>{profile.studentName}</span>
                  <span className="text-[10px] text-[#A6C0B0]">✎</span>
                </div>
              )}
            </div>

            {/* Daily Streak & Anti-Sloth Commitment */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1C4638] border border-[#3C7B65] text-[#FAF7F0] font-semibold text-[11px]"
                title="Continuous Daily Attendance Streak"
              >
                <Flame className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>অবিচ্ছিন্ন পাঠ: {profile.streakDays} দিন</span>
              </div>

              {/* Day & Semester Badge */}
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2E2818] border border-[#6D5A2E] text-[#F3E5C3] font-semibold text-[11px]">
                <Calendar className="w-3.5 h-3.5 text-[#EAB308]" />
                <span>দিন {selectedDay} / ৭৩০ • সেমিস্টার {profile.currentSemester}</span>
              </div>

              {/* Cumulative 2-Year CGPA Badge */}
              <div
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#112F24] border border-[#498D74] text-[#E6D4B8] font-bold text-[11px]"
                title="Cumulative 2-Year GPA on 4.00 Scale"
              >
                <Award className="w-3.5 h-3.5 text-[#E6D4B8]" />
                <span>CGPA: {profile.cumulativeCgpa.toFixed(2)} ({profile.averageScorePercent}%)</span>
              </div>
            </div>
          </div>

          {/* Strict Discipline Notice */}
          <div className="mt-2.5 flex items-center gap-2 bg-[#231A0F] text-[#FCD34D] px-3 py-1.5 rounded-xl border border-[#785E23] text-[11px]">
            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-[#F59E0B]" />
            <span className="font-arabic font-bold text-[12px] shrink-0">طَلَبُ الْعِلْمِ فَرِيضَةٌ</span>
            <span className="text-[11px] truncate">
              {profile.todayAttendanceCompleted
                ? 'আলহামদুলিল্লাহ! আজকের দিনের পাঠ ও মূল্যায়ন সম্পন্ন হয়েছে। নিয়মিত অধ্যয়ন অব্যাহত রাখুন।'
                : 'জ্ঞানার্জনের শৃঙ্খলায় কোনো দিন অবহেলা বা অলসতা চলবে না। আজকের সবক গ্রহণ এবং দৈনিক এআই পরীক্ষা বাধ্যতামূলক!'}
            </span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#E3D9C3] bg-[#EFE9DC] px-4 pt-2 gap-1.5 overflow-x-auto scrollbar-none text-xs font-semibold">
          <button
            onClick={() => setActiveTab('tuition')}
            className={`flex items-center gap-1.5 pb-2.5 px-3.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'tuition'
                ? 'border-[#143B30] text-[#143B30] font-bold'
                : 'border-transparent text-[#665F50] hover:text-[#143B30]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>১. আজকের সবক ও টিউটোরিয়াল</span>
          </button>

          <button
            onClick={() => setActiveTab('exam')}
            className={`flex items-center gap-1.5 pb-2.5 px-3.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'exam'
                ? 'border-[#143B30] text-[#143B30] font-bold'
                : 'border-transparent text-[#665F50] hover:text-[#143B30]'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>২. প্রতিদিনের এআই পরীক্ষা</span>
            {lastResult && (
              <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-bold ${
                lastResult.passed ? 'bg-[#184838] text-white' : 'bg-red-700 text-white'
              }`}>
                {lastResult.scorePercent}%
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('shortCourse')}
            className={`flex items-center gap-1.5 pb-2.5 px-3.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'shortCourse'
                ? 'border-[#143B30] text-[#143B30] font-bold'
                : 'border-transparent text-[#665F50] hover:text-[#143B30]'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#B88728]" />
            <span>৩. ৭ দিনের শর্ট ও ডিপ কোর্স</span>
          </button>

          <button
            onClick={() => setActiveTab('curriculum')}
            className={`flex items-center gap-1.5 pb-2.5 px-3.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'curriculum'
                ? 'border-[#143B30] text-[#143B30] font-bold'
                : 'border-transparent text-[#665F50] hover:text-[#143B30]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>৪. ২ বছরের সিলেবাস ও সেমিস্টার</span>
          </button>

          <button
            onClick={() => setActiveTab('transcript')}
            className={`flex items-center gap-1.5 pb-2.5 px-3.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'transcript'
                ? 'border-[#143B30] text-[#143B30] font-bold'
                : 'border-transparent text-[#665F50] hover:text-[#143B30]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>৫. ২ বছরের ফলাফল ও ট্রান্সক্রিপ্ট</span>
          </button>

          <button
            onClick={() => setActiveTab('sanad')}
            className={`flex items-center gap-1.5 pb-2.5 px-3.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'sanad'
                ? 'border-[#143B30] text-[#143B30] font-bold'
                : 'border-transparent text-[#665F50] hover:text-[#143B30]'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>৬. গ্র্যাজুয়েশন সনদ ও ইজাযাহ</span>
            {profile.sanadGranted && (
              <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-[#E6D4B8] text-[#143B30]">
                যোগ্য
              </span>
            )}
          </button>
        </div>

        {/* Modal Body Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* TAB 1: DAILY TUITION & LECTURE */}
          {activeTab === 'tuition' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Day Controller */}
              <div className="bg-[#FFFFFF] border border-[#E3D9C3] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedDay((prev) => Math.max(1, prev - 1))}
                    disabled={selectedDay <= 1}
                    className="p-1.5 rounded-xl border border-[#D5C9B3] hover:bg-[#F2ECE0] disabled:opacity-30 cursor-pointer"
                    title="Previous Day"
                  >
                    <ChevronLeft className="w-4 h-4 text-[#143B30]" />
                  </button>
                  <div className="text-center px-3">
                    <span className="text-[10px] text-[#7C7566] uppercase font-bold tracking-wider block">
                      Active Lesson
                    </span>
                    <span className="font-bold text-[#143B30] text-sm">
                      দিন {selectedDay} / ৭৩০ (Day {selectedDay})
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedDay((prev) => Math.min(730, prev + 1))}
                    disabled={selectedDay >= 730}
                    className="p-1.5 rounded-xl border border-[#D5C9B3] hover:bg-[#F2ECE0] disabled:opacity-30 cursor-pointer"
                    title="Next Day"
                  >
                    <ChevronRight className="w-4 h-4 text-[#143B30]" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#6B6353] font-medium hidden sm:inline">দ্রুত জাম্প করুন:</span>
                  {[1, 2, 91, 181, 271, 365, 730].map((dayNum) => (
                    <button
                      key={dayNum}
                      onClick={() => setSelectedDay(dayNum)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        selectedDay === dayNum
                          ? 'bg-[#143B30] text-white shadow-xs'
                          : 'bg-[#F4EFE6] text-[#4A4335] hover:bg-[#E5DDCF]'
                      }`}
                    >
                      দিন {dayNum}
                    </button>
                  ))}
                </div>
              </div>

              {/* Lecture Overview Card */}
              <div className="bg-[#FFFFFF] border border-[#E3D9C3] rounded-3xl p-6 shadow-sm relative overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#143B30] text-[#E6D4B8] text-xs font-mono font-bold tracking-wide">
                    {currentLesson.courseCode} • অনুষদ: {currentLesson.facultyId.toUpperCase()}
                  </span>
                  <span className="text-xs text-[#7A7260] font-medium">
                    বর্ষ {currentLesson.year} • সেমিস্টার {currentLesson.semester} • কোয়ার্টার {currentLesson.quarter}
                  </span>
                </div>

                <h3 className="text-lg sm:text-2xl font-serif font-bold text-[#143B30] mb-1">
                  {currentLesson.titleBn}
                </h3>
                <div className="font-arabic text-sm sm:text-base text-[#806B44] mb-3">
                  {currentLesson.arabicTitle}
                </div>
                <p className="text-xs sm:text-sm text-[#4E483C] leading-relaxed mb-4">
                  {currentLesson.title}
                </p>

                {/* Learning Objective Box */}
                <div className="p-4 rounded-2xl bg-[#F7F3E9] border border-[#E5DEC9] mb-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#143B30] mb-1">
                    <Compass className="w-4 h-4 text-[#8A6A2C]" />
                    <span>আজকের পাঠের শিক্ষণীয় উদ্দেশ্য (Core Learning Objective):</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#3E382E] leading-relaxed">
                    {currentLesson.learningObjectiveBn}
                  </p>
                </div>

                {/* Primary Scripture Evidence (Daleel) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  {/* Core Ayah */}
                  <div className="p-4 rounded-2xl bg-[#FAF8F2] border border-[#E8DFC8]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A6A2C] block mb-1">
                      📖 মূল দলিল ১: আল-কুরআনুল কারীম
                    </span>
                    <div className="font-arabic text-base sm:text-lg text-[#143B30] leading-loose mb-2 text-right">
                      {currentLesson.coreAyah}
                    </div>
                    <div className="text-xs font-semibold text-[#665D4C]">
                      রেফারেন্স: {currentLesson.ayahRef}
                    </div>
                  </div>

                  {/* Core Hadith */}
                  <div className="p-4 rounded-2xl bg-[#FAF8F2] border border-[#E8DFC8]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A6A2C] block mb-1">
                      📜 মূল দলিল ২: সহীহ হাদিস শাস্ত্র
                    </span>
                    <div className="font-arabic text-base sm:text-lg text-[#143B30] leading-loose mb-2 text-right">
                      {currentLesson.coreHadith}
                    </div>
                    <div className="text-xs font-semibold text-[#665D4C]">
                      রেফারেন্স: {currentLesson.hadithRef}
                    </div>
                  </div>
                </div>

                {/* In-Depth Lecture Notes */}
                <div className="p-5 rounded-2xl bg-[#FAF8F2] border border-[#E8DFC8] mb-5">
                  <h4 className="text-sm font-bold text-[#143B30] flex items-center gap-2 mb-3">
                    <BookOpen className="w-4 h-4 text-[#8A6A2C]" />
                    <span>প্রফেসরের বিশদ লেকচার ও তত্ত্বীয় বিশ্লেষণ (Scholarly Tuition):</span>
                  </h4>
                  <div className="text-xs sm:text-sm text-[#383329] leading-relaxed whitespace-pre-line font-serif">
                    {currentLesson.tuitionLectureBn}
                  </div>
                </div>

                {/* Practical Da'ee Field Scenario */}
                <div className="p-4 rounded-2xl bg-[#E8F0EA] border border-[#BDD9C6] mb-6">
                  <h4 className="text-xs font-bold text-[#143B30] flex items-center gap-2 mb-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#1C593E]" />
                    <span>বাস্তব দাওয়াহ্ ও মাঠপর্যায়ের কেস স্টাডি (Practical Dawah Assignment):</span>
                  </h4>
                  <p className="text-xs text-[#284E3C] leading-relaxed">
                    {currentLesson.practicalExerciseBn}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E3D9C3]">
                  <button
                    onClick={() => {
                      onClose();
                      onSelectPrompt(
                        `[🏛️ জামিয়া বিশ্ববিদ্যালয় টিউটোরিয়াল সেশন - দিন ${selectedDay}]:\n"${currentLesson.suggestedQueryForAI}"\n\n(অনুগ্রহ করে উচ্চতর ইসলামি বিশ্ববিদ্যালয়ের একজন প্রাজ্ঞ প্রফেসরের মতো পূর্ণাঙ্গ দলিল, ক্লাসিক্যাল কিতাবের হাওয়ালা ও যৌক্তিক বিশ্লেষণে বুঝিয়ে দিন)`
                      );
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EDE5D5] hover:bg-[#DDD2BE] text-[#143B30] text-xs font-bold transition-all cursor-pointer shadow-2xs"
                  >
                    <BrainCircuit className="w-4 h-4 text-[#8A6A2C]" />
                    <span>💬 এই বিষয়ে এআই প্রফেসরকে জিজ্ঞাসা করুন</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('exam')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#143B30] to-[#205243] hover:from-[#1A4B3E] hover:to-[#265F4E] text-[#FAF7F0] text-xs font-bold transition-all cursor-pointer shadow-sm hover:scale-102"
                  >
                    <Award className="w-4 h-4 text-[#E6D4B8]" />
                    <span>📝 আজকের পরীক্ষায় অংশ নিন (Start Day {selectedDay} Exam) →</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DAILY AI EXAM HALL */}
          {activeTab === 'exam' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Exam Header Banner */}
              <div className="bg-[#FFFFFF] border border-[#E3D9C3] rounded-3xl p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A6A2C] block">
                      Daily AI Formal Assessment • প্রতিদিনের পরীক্ষা ও ফলাফল
                    </span>
                    <h3 className="text-base sm:text-xl font-serif font-bold text-[#143B30]">
                      দিন {selectedDay}-এর প্রাতিষ্ঠানিক পরীক্ষা: {currentLesson.titleBn}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleGenerateAiExam}
                      disabled={isGeneratingAiExam}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF4E6] hover:bg-[#F0E4CA] text-[#7A571E] border border-[#E0C9A6] text-xs font-bold transition-all cursor-pointer disabled:opacity-50"
                      title="Generate fresh live exam using Gemini AI"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#B88728]" />
                      <span>{isGeneratingAiExam ? 'প্রশ্নপত্র তৈরি হচ্ছে...' : 'এআই নতুন প্রশ্নপত্র তৈরি করুন'}</span>
                    </button>
                  </div>
                </div>

                {/* Score Alert if already taken */}
                {lastResult && (
                  <div
                    className={`p-4 rounded-2xl mb-6 border flex flex-wrap items-center justify-between gap-3 ${
                      lastResult.passed
                        ? 'bg-[#EBF5EE] border-[#B5DEC0] text-[#14482B]'
                        : 'bg-[#FDF2F2] border-[#F8C4C4] text-[#842020]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                        lastResult.passed ? 'bg-[#184838] text-white' : 'bg-red-700 text-white'
                      }`}>
                        {lastResult.scorePercent}%
                      </div>
                      <div>
                        <div className="font-bold text-xs sm:text-sm">
                          {lastResult.passed
                            ? 'আলহামদুলিল্লাহ! আপনি উত্তীর্ণ হয়েছেন (Passed with Distinction)'
                            : 'পাস নম্বর পাওয়া যায়নি (Retake Recommended)'}
                        </div>
                        <div className="text-xs opacity-90">
                          সঠিক উত্তর: {lastResult.correctCount} / {lastResult.totalCount} টি • আজকের অর্জিত জিপিএ: {lastResult.gpaPoint.toFixed(2)} / 4.00
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setExamSubmitted(false);
                          setExamAnswers({});
                          setLastResult(null);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-white text-[#183B2B] border border-black/10 text-xs font-bold hover:bg-gray-50 cursor-pointer"
                      >
                        পুনরায় পরীক্ষা দিন (Retake)
                      </button>
                      {lastResult.passed && selectedDay < 730 && (
                        <button
                          type="button"
                          onClick={handleProceedToNextDay}
                          className="px-3.5 py-1.5 rounded-xl bg-[#143B30] text-white text-xs font-bold hover:bg-[#1C4E40] cursor-pointer shadow-xs"
                        >
                          পরবর্তী দিন {selectedDay + 1} →
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Questions Suite */}
                <div className="space-y-6">
                  {currentLesson.examQuestions.map((q, qIndex) => {
                    const selectedOption = examAnswers[qIndex];
                    const showFeedback = examSubmitted || lastResult !== null;

                    return (
                      <div
                        key={q.id || qIndex}
                        className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F3] border border-[#EAE2D2] transition-all"
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <span className="font-mono text-xs font-bold text-[#8A6A2C]">
                            প্রশ্ন {qIndex + 1} / {currentLesson.examQuestions.length}:
                          </span>
                          <span className="text-[10px] uppercase font-bold text-[#7A7260] bg-white px-2 py-0.5 rounded border border-[#E0D8C6]">
                            {q.type.replace('_', ' ')}
                          </span>
                        </div>

                        <h4 className="text-sm sm:text-base font-bold text-[#143B30] mb-3">
                          {q.questionBn || q.question}
                        </h4>

                        <div className="space-y-2">
                          {(q.optionsBn && q.optionsBn.length > 0 ? q.optionsBn : q.options).map((opt, optIndex) => {
                            const isChosen = selectedOption === optIndex;
                            const isOptionCorrect = optIndex === q.correctOptionIndex;

                            let optClasses =
                              'p-3 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-start gap-2.5 cursor-pointer text-left ';

                            if (showFeedback) {
                              if (isOptionCorrect) {
                                optClasses += 'bg-[#E3F2E7] border-[#81C794] text-[#134D25] font-bold';
                              } else if (isChosen && !isOptionCorrect) {
                                optClasses += 'bg-[#FBEAEA] border-[#E89E9E] text-[#862525] line-through';
                              } else {
                                optClasses += 'bg-white border-[#E5DEC9] text-[#706857] opacity-60';
                              }
                            } else {
                              if (isChosen) {
                                optClasses += 'bg-[#143B30] border-[#143B30] text-[#FFFFFF] shadow-2xs font-semibold';
                              } else {
                                optClasses += 'bg-white border-[#E5DEC9] text-[#332E24] hover:bg-[#F2ECE0]';
                              }
                            }

                            return (
                              <button
                                key={optIndex}
                                type="button"
                                disabled={showFeedback}
                                onClick={() => handleAnswerSelect(qIndex, optIndex)}
                                className={optClasses}
                              >
                                <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                                  isChosen ? 'bg-white text-[#143B30]' : 'bg-[#EAE4D5] text-[#554D3D]'
                                }`}>
                                  {['ক', 'খ', 'গ', 'ঘ'][optIndex] || optIndex + 1}
                                </span>
                                <span className="flex-1">{opt}</span>
                                {showFeedback && isOptionCorrect && (
                                  <CheckCircle2 className="w-4 h-4 text-[#1E7E34] shrink-0 mt-0.5" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Explanation Box on Feedback */}
                        {showFeedback && (
                          <div className="mt-3.5 pt-3 border-t border-[#E5DEC9] text-xs text-[#443D30]">
                            <div className="font-bold text-[#143B30] flex items-center gap-1.5 mb-1">
                              <HelpCircle className="w-3.5 h-3.5 text-[#8A6A2C]" />
                              <span>শাস্ত্রীয় ব্যাখ্যা ও সঠিক সমাধান:</span>
                            </div>
                            <p className="leading-relaxed mb-1">{q.explanationBn || q.explanation}</p>
                            <div className="text-[11px] font-semibold text-[#8A6A2C]">
                              দলিল রেফারেন্স: {q.dalilRef}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Submit Controls */}
                {!examSubmitted && !lastResult && (
                  <div className="mt-6 pt-4 border-t border-[#E3D9C3] flex items-center justify-between gap-3">
                    <span className="text-xs text-[#706857]">
                      উত্তর দেওয়া হয়েছে: {Object.keys(examAnswers).length} / {currentLesson.examQuestions.length} টি
                    </span>

                    <button
                      onClick={handleSubmitExam}
                      disabled={Object.keys(examAnswers).length === 0}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#143B30] to-[#205243] hover:from-[#1A4B3E] hover:to-[#265F4E] text-[#FAF7F0] text-sm font-bold shadow-md transition-all cursor-pointer disabled:opacity-40"
                    >
                      জমা দিন ও মূল্যায়ন দেখুন (Submit for AI Grading) →
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: 7-DAY SHORT & DEEP INTENSIVE COURSE */}
          {activeTab === 'shortCourse' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {(() => {
                const course = SEVEN_DAY_INTENSIVE_COURSES[0];
                const dayLesson = course.lessons[selectedShortDay] || course.lessons[1];

                return (
                  <div className="space-y-6">
                    {/* Course Banner */}
                    <div className="bg-[#FFFFFF] border border-[#E3D9C3] rounded-3xl p-6 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <span className="px-3 py-1 rounded-full bg-[#143B30] text-[#E6D4B8] text-xs font-mono font-bold">
                          ⚡ ৭ দিনের ক্র্যাশ কোর্স • স্ট্রিট দাওয়াহ ও সংশয় খণ্ডন মাস্টারক্লাস
                        </span>
                        <span className="text-xs text-[#7A7260] font-semibold font-arabic">
                          {course.arabicTitle}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-2xl font-serif font-bold text-[#143B30] mb-1">
                        {course.titleBn}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4E483C] leading-relaxed mb-4">
                        {course.subtitleBn}
                      </p>

                      {/* Day Selector Buttons */}
                      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E3D9C3]">
                        <span className="text-xs font-bold text-[#143B30]">দিনের পাঠ নির্বাচন:</span>
                        {[1, 2, 3, 4, 5, 6, 7].map((dNum) => (
                          <button
                            key={dNum}
                            onClick={() => setSelectedShortDay(dNum)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              selectedShortDay === dNum
                                ? 'bg-[#143B30] text-white shadow-xs'
                                : 'bg-[#FAF4E6] text-[#4A4335] hover:bg-[#EFE4CB] border border-[#E0C9A6]'
                            }`}
                          >
                            দিন {dNum}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Active Short Course Day Lesson Card */}
                    <div className="bg-[#FFFFFF] border border-[#E3D9C3] rounded-3xl p-6 shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-[#8A6A2C]">
                          {dayLesson.courseCode} • দিন {selectedShortDay} অব ৭
                        </span>
                        <span className="font-arabic text-sm text-[#8A6A2C]">
                          {dayLesson.arabicTitle}
                        </span>
                      </div>

                      <h4 className="text-base sm:text-xl font-serif font-bold text-[#143B30] mb-3">
                        {dayLesson.titleBn}
                      </h4>

                      {/* Objective */}
                      <div className="p-3.5 rounded-2xl bg-[#F7F3E9] border border-[#E5DEC9] mb-4 text-xs sm:text-sm text-[#3E382E]">
                        <strong className="text-[#143B30]">মূল লক্ষ্য:</strong> {dayLesson.learningObjectiveBn}
                      </div>

                      {/* Ayah & Hadith */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                        <div className="p-3.5 rounded-2xl bg-[#FAF8F2] border border-[#E8DFC8]">
                          <span className="text-[10px] font-bold text-[#8A6A2C] block mb-1">📖 আল-কুরআনের দলীল</span>
                          <div className="font-arabic text-sm text-[#143B30] text-right mb-1">{dayLesson.coreAyah}</div>
                          <span className="text-[11px] text-[#665D4C]">{dayLesson.ayahRef}</span>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-[#FAF8F2] border border-[#E8DFC8]">
                          <span className="text-[10px] font-bold text-[#8A6A2C] block mb-1">📜 সহীহ হাদিস</span>
                          <div className="font-arabic text-sm text-[#143B30] text-right mb-1">{dayLesson.coreHadith}</div>
                          <span className="text-[11px] text-[#665D4C]">{dayLesson.hadithRef}</span>
                        </div>
                      </div>

                      {/* Lecture */}
                      <div className="p-4 rounded-2xl bg-[#FAF8F2] border border-[#E8DFC8] mb-4">
                        <h5 className="text-xs font-bold text-[#143B30] mb-2">🧠 বিশেষ লেকচার ও উত্তর প্রস্তুতকরণ:</h5>
                        <div className="text-xs sm:text-sm text-[#383329] leading-relaxed whitespace-pre-line font-serif">
                          {dayLesson.tuitionLectureBn}
                        </div>
                      </div>

                      {/* Mini Quiz for Short Course */}
                      <div className="p-5 rounded-2xl bg-[#F4EFE6] border border-[#E3D8C2]">
                        <h5 className="text-sm font-bold text-[#143B30] mb-3">📝 আজকের শর্ট কোর্স প্র্যাকটিস কুইজ:</h5>
                        <div className="space-y-4">
                          {dayLesson.examQuestions.map((q, qIdx) => (
                            <div key={q.id || qIdx} className="bg-white p-4 rounded-xl border border-[#E5DEC9]">
                              <p className="text-xs font-bold text-[#143B30] mb-2">
                                প্রশ্ন {qIdx + 1}: {q.questionBn}
                              </p>
                              <div className="space-y-1.5">
                                {(q.optionsBn || q.options).map((opt, oIdx) => (
                                  <div
                                    key={oIdx}
                                    className={`p-2 rounded-lg text-xs font-medium flex items-center gap-2 ${
                                      oIdx === q.correctOptionIndex
                                        ? 'bg-[#E3F2E7] text-[#134D25] font-bold border border-[#81C794]'
                                        : 'bg-[#FAF8F5] text-[#4A4335] border border-[#EAE2CE]'
                                    }`}
                                  >
                                    <span className="w-4 h-4 rounded-full bg-[#EAE4D5] text-[#554D3D] flex items-center justify-center text-[10px] font-bold">
                                      {['ক', 'খ', 'গ', 'ঘ'][oIdx]}
                                    </span>
                                    <span>{opt}</span>
                                    {oIdx === q.correctOptionIndex && <CheckCircle2 className="w-3.5 h-3.5 text-[#1E7E34] ml-auto" />}
                                  </div>
                                ))}
                              </div>
                              <p className="mt-2 text-[11px] text-[#6E6452] bg-[#FAF7F0] p-2 rounded">
                                <strong>ব্যাখ্যা:</strong> {q.explanationBn}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-[#E3D9C3] flex items-center justify-between">
                        <button
                          onClick={() => {
                            onClose();
                            onSelectPrompt(`[৭ দিনের শর্ট কোর্স - দিন ${selectedShortDay}]:\n"${dayLesson.suggestedQueryForAI}"\n\n(অনুগ্রহ করে একজন অভিজ্ঞ দাঈর মতো এর সহজ, অকাট্য ও যৌক্তিক জবাব বুঝিয়ে দিন)`);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#143B30] text-white text-xs font-bold cursor-pointer hover:bg-[#1A4B3E]"
                        >
                          <BrainCircuit className="w-3.5 h-3.5 text-[#E6D4B8]" />
                          <span>💬 এআই প্রফেসরকে এই বিষয়ে আরও প্রশ্ন করুন</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* TAB 4: 2-YEAR CURRICULUM ROADMAP */}
          {activeTab === 'curriculum' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="bg-[#FFFFFF] border border-[#E3D9C3] rounded-3xl p-6 shadow-sm">
                <div className="max-w-2xl mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A6A2C]">
                    Higher 2-Year Fellowship Syllabus • ৭৩০ দিনের পূর্ণাঙ্গ সিলেবাস
                  </span>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#143B30]">
                    উচ্চতর দাওয়াহ ও ইসলামিক স্টাডিজ (২ বছর মেয়াদী ৪টি সেমিস্টার)
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C5546] leading-relaxed mt-1">
                    মোট ৯০ ক্রেডিট আওয়ার্স, ১৪টি শাস্ত্রীয় অনুষদ, প্রতিদিনের পরীক্ষা ও ফিল্ড ওয়ার্ক ভিত্তিক পূর্ণাঙ্গ পাঠক্রম।
                  </p>
                </div>

                {/* Progress bar across 730 days */}
                <div className="mb-6 p-4 rounded-2xl bg-[#F8F5EE] border border-[#E5DEC9]">
                  <div className="flex items-center justify-between text-xs font-bold text-[#143B30] mb-2">
                    <span>২ বছরের সামগ্রিক অগ্রগতি (Overall Progress):</span>
                    <span>{profile.totalExamsTaken} / ৭৩০ দিন সম্পন্ন ({Math.round((profile.totalExamsTaken / 730) * 100)}%)</span>
                  </div>
                  <div className="w-full h-3 bg-[#E3D8C2] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#143B30] to-[#25634F] transition-all duration-500 rounded-full"
                      style={{ width: `${Math.max(2, (profile.totalExamsTaken / 730) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* 4 Semesters Breakdown */}
                <div className="space-y-4">
                  {UNIVERSITY_SEMESTERS.map((sem) => {
                    const isCurrent = profile.currentSemester === sem.semesterNumber;
                    return (
                      <div
                        key={sem.semesterNumber}
                        className={`p-5 rounded-2xl border transition-all ${
                          isCurrent
                            ? 'bg-[#FAF7F0] border-[#143B30] ring-1 ring-[#143B30]/30 shadow-xs'
                            : 'bg-[#FFFFFF] border-[#E5DEC9]'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#143B30] text-[#E6D4B8] font-mono text-xs font-bold">
                              সেমিস্টার {sem.semesterNumber}
                            </span>
                            <span className="text-xs font-semibold text-[#8A6A2C]">
                              দিন {sem.dayRange[0]} থেকে {sem.dayRange[1]} ({sem.creditHours} ক্রেডিট)
                            </span>
                          </div>
                          {isCurrent && (
                            <span className="px-2 py-0.5 rounded-full bg-[#1C593E] text-white text-[10px] font-bold animate-pulse">
                              চলমান সেমিস্টার (Current)
                            </span>
                          )}
                        </div>

                        <h4 className="text-base font-bold text-[#143B30] mb-1">
                          {sem.nameBn}
                        </h4>
                        <div className="font-arabic text-xs text-[#8A6A2C] mb-2">
                          {sem.arabicName}
                        </div>
                        <p className="text-xs text-[#524B3D] leading-relaxed mb-3">
                          {sem.descriptionBn}
                        </p>

                        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#EAE2CE]">
                          <span className="text-[11px] font-bold text-[#706857]">অন্তর্ভুক্ত অনুষদসমূহ:</span>
                          {sem.facultiesCovered.map((f) => (
                            <span
                              key={f}
                              className="px-2 py-0.5 rounded-md bg-[#EDE5D5] text-[#143B30] text-[10px] font-bold uppercase"
                            >
                              {f.replace('_', ' ')}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: 2-YEAR CUMULATIVE TRANSCRIPT & GPA */}
          {activeTab === 'transcript' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="bg-[#FFFFFF] border border-[#E3D9C3] rounded-3xl p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3D9C3] pb-5 mb-5">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A6A2C]">
                      Official Academic Transcript • ২ বছরের গ্রেডশিট
                    </span>
                    <h3 className="text-lg sm:text-2xl font-serif font-bold text-[#143B30]">
                      একাডেমিক গ্রেড রেকর্ড ও সমন্বিত মূল্যায়ন
                    </h3>
                    <p className="text-xs text-[#6B6353]">
                      শিক্ষার্থী আইডি: <span className="font-mono font-bold text-[#143B30]">{profile.studentId}</span> • নাম: <span className="font-bold text-[#143B30]">{profile.studentName}</span>
                    </p>
                  </div>

                  <button
                    onClick={handlePrintSanadOrTranscript}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EDE5D5] hover:bg-[#DDD2BE] text-[#143B30] text-xs font-bold transition-all cursor-pointer shadow-2xs"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#8A6A2C]" />
                    <span>প্রিন্ট / PDF হিসেবে সংরক্ষণ করুন</span>
                  </button>
                </div>

                {/* Score Summary Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E5DEC9] text-center">
                    <span className="text-[10px] font-bold uppercase text-[#8A6A2C] block mb-1">
                      Cumulative CGPA
                    </span>
                    <div className="text-2xl sm:text-3xl font-bold text-[#143B30]">
                      {profile.cumulativeCgpa.toFixed(2)}
                    </div>
                    <span className="text-[10px] text-[#706857]">স্কেল: ৪.০০</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E5DEC9] text-center">
                    <span className="text-[10px] font-bold uppercase text-[#8A6A2C] block mb-1">
                      গড় শতাংশ নম্বর
                    </span>
                    <div className="text-2xl sm:text-3xl font-bold text-[#143B30]">
                      {profile.averageScorePercent}%
                    </div>
                    <span className="text-[10px] text-[#706857]">সর্বমোট পরীক্ষার গড়</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E5DEC9] text-center">
                    <span className="text-[10px] font-bold uppercase text-[#8A6A2C] block mb-1">
                      সম্পন্ন পরীক্ষা
                    </span>
                    <div className="text-2xl sm:text-3xl font-bold text-[#143B30]">
                      {profile.totalExamsTaken}
                    </div>
                    <span className="text-[10px] text-[#706857]">৭৩০ দিনের মধ্যে</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E5DEC9] text-center">
                    <span className="text-[10px] font-bold uppercase text-[#8A6A2C] block mb-1">
                      বর্তমান স্ট্যাটাস
                    </span>
                    <div className="text-xs sm:text-sm font-bold text-[#143B30] truncate mt-1">
                      {profile.academicStanding.split('(')[0]}
                    </div>
                    <span className="text-[10px] text-[#1C593E] font-bold">অধ্যয়নরত</span>
                  </div>
                </div>

                {/* Detailed Exam Records Ledger */}
                <div>
                  <h4 className="text-sm font-bold text-[#143B30] mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#8A6A2C]" />
                    <span>সম্পন্ন পরীক্ষাসমূহের বিস্তারিত লগ (Daily Assessment Ledger):</span>
                  </h4>

                  {Object.keys(profile.examResults).length === 0 ? (
                    <div className="p-8 text-center bg-[#FAF8F4] border border-[#EAE2D2] rounded-2xl text-xs text-[#706857]">
                      এখনো কোনো পরীক্ষা সম্পন্ন হয়নি। &ldquo;প্রতিদিনের এআই পরীক্ষা&rdquo; ট্যাবে গিয়ে আজকের পরীক্ষাটি সম্পন্ন করুন।
                    </div>
                  ) : (
                    <div className="overflow-x-auto border border-[#E3D9C3] rounded-2xl">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#EFE9DC] text-[#4A4335] uppercase text-[10px] font-bold border-b border-[#E3D9C3]">
                          <tr>
                            <th className="px-4 py-3">দিন</th>
                            <th className="px-4 py-3">অনুষদ</th>
                            <th className="px-4 py-3">প্রাপ্ত নম্বর</th>
                            <th className="px-4 py-3">জিপিএ পয়েন্ট</th>
                            <th className="px-4 py-3">ফলাফল</th>
                            <th className="px-4 py-3">তারিখ</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EAE2CE] bg-white">
                          {Object.values(profile.examResults)
                            .sort((a, b) => b.dayNumber - a.dayNumber)
                            .map((res) => (
                              <tr key={res.examId} className="hover:bg-[#FAF7F0] transition-colors">
                                <td className="px-4 py-3 font-bold text-[#143B30]">
                                  দিন {res.dayNumber}
                                </td>
                                <td className="px-4 py-3 uppercase text-[11px] font-mono font-semibold text-[#8A6A2C]">
                                  {res.faculty}
                                </td>
                                <td className="px-4 py-3 font-bold text-[#143B30]">
                                  {res.scorePercent}% ({res.correctCount}/{res.totalCount})
                                </td>
                                <td className="px-4 py-3 font-mono font-bold text-[#143B30]">
                                  {res.gpaPoint.toFixed(2)}
                                </td>
                                <td className="px-4 py-3">
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                      res.passed
                                        ? 'bg-[#E3F2E7] text-[#134D25]'
                                        : 'bg-[#FBEAEA] text-[#862525]'
                                    }`}
                                  >
                                    {res.passed ? 'উত্তীর্ণ (Passed)' : 'অনুত্তীর্ণ (Failed)'}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-[#706857] text-[11px]">
                                  {new Date(res.submittedAt).toLocaleDateString()}
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: OFFICIAL SANAD & GRADUATION DIPLOMA */}
          {activeTab === 'sanad' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="bg-[#FFFFFF] border-4 border-[#C7B58B] rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden bg-radial from-[#FFFEFC] to-[#FBF8F0]">
                {/* Traditional Decorative Islamic Corner Accents */}
                <div className="absolute top-3 left-3 text-[#C7B58B] text-2xl font-serif">❖</div>
                <div className="absolute top-3 right-3 text-[#C7B58B] text-2xl font-serif">❖</div>
                <div className="absolute bottom-3 left-3 text-[#C7B58B] text-2xl font-serif">❖</div>
                <div className="absolute bottom-3 right-3 text-[#C7B58B] text-2xl font-serif">❖</div>

                {/* Certificate Content */}
                <div className="text-center max-w-2xl mx-auto space-y-4">
                  <div className="font-arabic text-xl sm:text-2xl text-[#143B30] font-bold leading-relaxed">
                    بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                  </div>

                  <div className="w-16 h-16 mx-auto rounded-full bg-[#143B30] border-2 border-[#D5C29B] flex items-center justify-center text-[#E6D4B8] shadow-md">
                    <GraduationCap className="w-8 h-8" />
                  </div>

                  <div>
                    <h3 className="font-arabic text-xl sm:text-2xl text-[#143B30] font-bold">
                      شهادة التخرج والإجازة العلمية في الدعوة الإسلامية
                    </h3>
                    <h4 className="text-base sm:text-lg font-serif font-bold text-[#8A6A2C] uppercase tracking-wider mt-1">
                      Official Sanad &amp; Higher Da&apos;ee Fellowship Diploma
                    </h4>
                    <p className="text-xs text-[#706857] italic">
                      جامعة الدعوة والعلوم الإسلامية — The Global Islamic University
                    </p>
                  </div>

                  <div className="h-px w-32 mx-auto bg-[#D5C29B]" />

                  <p className="text-xs sm:text-sm text-[#3E382E] leading-relaxed">
                    এই মর্মে প্রত্যয়ন করা যাচ্ছে যে, তালেবে ইলম{' '}
                    <span className="font-bold text-[#143B30] underline decoration-[#8A6A2C] decoration-2">
                      {profile.studentName}
                    </span>{' '}
                    (আইডি: <span className="font-mono font-bold text-[#143B30]">{profile.studentId}</span>)
                    উচ্চতর দাওয়াহ ও ইসলামিক স্টাডিজের ২-বছর মেয়াদী প্রাতিষ্ঠানিক পাঠক্রম, দৈনিক পরীক্ষা ও গবেষণায় সফলতার সাথে অংশ নিয়েছেন।
                  </p>

                  {/* Academic Merits Card */}
                  <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E0D4BA] max-w-md mx-auto grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[#7A7260] block">সমন্বিত ফলাফল (CGPA):</span>
                      <span className="font-bold text-base text-[#143B30]">
                        {profile.cumulativeCgpa.toFixed(2)} / ৪.০০
                      </span>
                    </div>
                    <div>
                      <span className="text-[#7A7260] block">গড় অর্জিত নম্বর:</span>
                      <span className="font-bold text-base text-[#143B30]">
                        {profile.averageScorePercent}%
                      </span>
                    </div>
                    <div className="col-span-2 pt-2 border-t border-[#EAE2CE]">
                      <span className="text-[#7A7260] block">একাডেমিক সম্মাননা:</span>
                      <span className="font-bold text-xs text-[#8A6A2C]">
                        {profile.academicStanding}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#524B3D] leading-relaxed italic">
                    &ldquo;তাঁকে হিকমাহ ও সুন্দর উপদেশের মাধ্যমে আল্লাহর দ্বীন প্রচার এবং সত্যের সাক্ষ্য দেওয়ার অনুমতি ও ইজাযাহ প্রদান করা হলো।&rdquo;
                  </p>

                  {/* Signatures */}
                  <div className="pt-6 grid grid-cols-2 gap-6 text-xs text-[#143B30]">
                    <div className="border-t border-[#8A6A2C]/40 pt-2 text-center">
                      <div className="font-arabic font-bold text-sm text-[#8A6A2C]">عميد كلية الدعوة</div>
                      <div className="font-bold">ডিন, দাওয়াহ অনুষদ</div>
                      <div className="text-[10px] text-[#7A7260]">Faculty of Higher Dawah</div>
                    </div>
                    <div className="border-t border-[#8A6A2C]/40 pt-2 text-center">
                      <div className="font-arabic font-bold text-sm text-[#8A6A2C]">رئيس المجلس الأكاديمي</div>
                      <div className="font-bold">চেয়ারম্যান, একাডেমিক কাউন্সিল</div>
                      <div className="text-[10px] text-[#7A7260]">Islamic University Board</div>
                    </div>
                  </div>
                </div>

                {/* Print Sanad Trigger */}
                <div className="mt-8 text-center pt-4 border-t border-[#D5C29B]/40">
                  <button
                    onClick={handlePrintSanadOrTranscript}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#143B30] hover:bg-[#1C4E40] text-white text-xs font-bold transition-all cursor-pointer shadow-sm"
                  >
                    <Printer className="w-4 h-4 text-[#E6D4B8]" />
                    <span>সনদপত্র প্রিন্ট বা A4 PDF ডাউনলোড করুন</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
