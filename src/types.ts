export type MessageRole = 'user' | 'assistant' | 'system';

export type AppDivision = 'common' | 'dayee';

export type GlobalLanguage = 'bn' | 'en' | 'ar' | 'ur' | 'tr' | 'id' | 'es' | 'fr';

export type ThinkingPowerMode = 'standard' | 'deep' | 'ultra';

export interface LanguageConfig {
  code: GlobalLanguage;
  name: string;
  nativeName: string;
  flag: string;
  voiceLang: string;
  direction: 'ltr' | 'rtl';
}

export interface IslamicSpecialty {
  id: string;
  title: string;
  titleBn: string;
  arabicTitle: string;
  description: string;
  descriptionBn: string;
  iconName: string;
  category: 'foundational' | 'jurisprudential' | 'contemporary' | 'pastoral';
  classicalScholars: string[];
  contemporaryCouncils: string[];
  coreMethodology: string;
  coreMethodologyBn: string;
  sampleQueries: {
    title: string;
    titleBn: string;
    prompt: string;
  }[];
}

export interface AttachedImage {
  id: string;
  mimeType: string;
  data: string; // Base64 data without data:image/... prefix
  dataUrl: string; // Full data URL for client-side preview
  name: string;
  size: number;
}

export interface WebSearchSource {
  id: number;
  title: string;
  url: string;
  domain: string;
  snippet?: string;
  publishedAt?: string;
  sourceType?: 'web' | 'news' | 'scholar' | 'encyclopedia';
}

export type MemoryCategory = 'profile' | 'spiritual' | 'question_resolved' | 'study' | 'custom';

export interface WholeTimeMemoryItem {
  id: string;
  fact: string;
  category: MemoryCategory;
  pinned?: boolean;
  sourceSessionId?: string;
  createdAt: number;
  updatedAt: number;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
  images?: AttachedImage[];
  scenarioTag?: 'sinner' | 'doubter' | 'provocateur' | 'inquirer' | 'general';
  division?: AppDivision;
  specialtyId?: string;
  associatedQuestion?: string;
  modelUsed?: string;
  switchedDueToTraffic?: boolean;
  language?: GlobalLanguage;
  thinkingProcess?: string;
  thinkingDurationSeconds?: number;
  thinkingMode?: ThinkingPowerMode;
  isThinkingActive?: boolean;
  webSearchEnabled?: boolean;
  isSearchingWeb?: boolean;
  searchQueries?: string[];
  webSources?: WebSearchSource[];
  searchDurationSeconds?: number;
  recalledMemories?: string[];
}

export interface PromptTemplate {
  id: string;
  category: 'sinner' | 'doubter' | 'provocateur' | 'inquirer' | 'general';
  specialtyId?: string;
  title: string;
  arabicTitle?: string;
  description: string;
  prompt: string;
  iconName: string;
}

export interface ReflectionTopic {
  title: string;
  arabic: string;
  summary: string;
  coreAyah: string;
  ayahRef: string;
  scholarlyInsight: string;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  messages: ChatMessage[];
  division: AppDivision;
  specialtyId?: string | null;
  language: GlobalLanguage;
}

// -------------------------------------------------------------
// Islamic University 2-Year Fellowship & Daily Exam System Types
// -------------------------------------------------------------

export interface ExamQuestion {
  id: string;
  question: string;
  questionBn: string;
  options: string[];
  optionsBn: string[];
  correctOptionIndex: number;
  explanation: string;
  explanationBn: string;
  dalilRef: string;
  faculty: string;
  type: 'multiple_choice' | 'scenario_dawah' | 'textual_criticism';
}

export interface DailyLesson {
  dayNumber: number;
  year: 1 | 2;
  semester: 1 | 2 | 3 | 4;
  quarter: number;
  courseCode: string;
  facultyId: string;
  title: string;
  titleBn: string;
  arabicTitle: string;
  learningObjective: string;
  learningObjectiveBn: string;
  coreAyah: string;
  ayahRef: string;
  coreHadith: string;
  hadithRef: string;
  tuitionLecture: string;
  tuitionLectureBn: string;
  practicalExercise: string;
  practicalExerciseBn: string;
  suggestedQueryForAI: string;
  examQuestions: ExamQuestion[];
}

export interface ExamSubmissionResult {
  examId: string;
  dayNumber: number;
  submittedAt: number;
  scorePercent: number;
  gpaPoint: number;
  answers: number[];
  correctCount: number;
  totalCount: number;
  passed: boolean;
  faculty: string;
  aiFeedbackSummary: string;
}

export interface UniversityStudentProfile {
  studentId: string;
  studentName: string;
  enrollmentTimestamp: number;
  currentDay: number;
  currentYear: 1 | 2;
  currentSemester: 1 | 2 | 3 | 4;
  streakDays: number;
  lastCompletedDate: string; // YYYY-MM-DD
  todayAttendanceCompleted: boolean;
  examResults: Record<number, ExamSubmissionResult>; // keyed by dayNumber
  cumulativeCgpa: number;
  averageScorePercent: number;
  totalExamsTaken: number;
  academicStanding: string;
  sanadGranted: boolean;
  targetSpecialization: string;
}

export interface SemesterInfo {
  semesterNumber: 1 | 2 | 3 | 4;
  year: 1 | 2;
  name: string;
  nameBn: string;
  arabicName: string;
  description: string;
  descriptionBn: string;
  creditHours: number;
  dayRange: [number, number];
  facultiesCovered: string[];
}

