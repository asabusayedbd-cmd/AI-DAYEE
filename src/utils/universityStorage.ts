import { UniversityStudentProfile, ExamSubmissionResult, DailyLesson } from '../types';

const UNIVERSITY_PROFILE_STORAGE_KEY = 'the_ai_daee_university_profile_v1';

export function getTodayDateString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function initializeNewStudentProfile(name: string = 'তালিবুল ইলম (Talib al-Ilm)'): UniversityStudentProfile {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const now = Date.now();
  
  return {
    studentId: `IU-DAEE-${now.toString().slice(-4)}-${randomSuffix}`,
    studentName: name,
    enrollmentTimestamp: now,
    currentDay: 1,
    currentYear: 1,
    currentSemester: 1,
    streakDays: 0,
    lastCompletedDate: '',
    todayAttendanceCompleted: false,
    examResults: {},
    cumulativeCgpa: 0,
    averageScorePercent: 0,
    totalExamsTaken: 0,
    academicStanding: 'নবীন শিক্ষার্থী (New Scholar Candidate)',
    sanadGranted: false,
    targetSpecialization: 'উচ্চতর দাওয়াহ ও তুলনামূলক ধর্মতত্ত্ব (Higher Dawah & Comparative Apologetics)',
  };
}

export function loadStudentProfile(): UniversityStudentProfile {
  try {
    const raw = localStorage.getItem(UNIVERSITY_PROFILE_STORAGE_KEY);
    if (!raw) {
      const initial = initializeNewStudentProfile();
      saveStudentProfile(initial);
      return initial;
    }
    const profile = JSON.parse(raw) as UniversityStudentProfile;
    
    // Check daily attendance status against today's date
    const todayStr = getTodayDateString();
    if (profile.lastCompletedDate === todayStr) {
      profile.todayAttendanceCompleted = true;
    } else {
      profile.todayAttendanceCompleted = false;
    }

    return profile;
  } catch (err) {
    console.error('Failed to load university student profile:', err);
    return initializeNewStudentProfile();
  }
}

export function saveStudentProfile(profile: UniversityStudentProfile): void {
  try {
    localStorage.setItem(UNIVERSITY_PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch (err) {
    console.error('Failed to save student profile:', err);
  }
}

/**
 * Calculates GPA on standard 4.0 scale:
 * 90-100% -> 4.00 (A+)
 * 85-89%  -> 3.75 (A)
 * 80-84%  -> 3.50 (A-)
 * 75-79%  -> 3.25 (B+)
 * 70-74%  -> 3.00 (B)
 * 65-69%  -> 2.75 (B-)
 * 60-64%  -> 2.50 (C+)
 * Below 60% -> 0.00 (F)
 */
export function scoreToGpa(percent: number): number {
  if (percent >= 90) return 4.0;
  if (percent >= 85) return 3.75;
  if (percent >= 80) return 3.5;
  if (percent >= 75) return 3.25;
  if (percent >= 70) return 3.0;
  if (percent >= 65) return 2.75;
  if (percent >= 60) return 2.5;
  return 0.0;
}

export function computeAcademicStanding(cgpa: number, totalExams: number): string {
  if (totalExams === 0) return 'নবীন শিক্ষার্থী (New Scholar Candidate)';
  if (cgpa >= 3.85) return 'ممتاز مع مرتبة الشرف الأولى (Highest Distinction - 1st Class Honours)';
  if (cgpa >= 3.5) return 'ممتاز (Distinction - High Academic Standing)';
  if (cgpa >= 3.0) return 'جيد جداً (Very Good - Commendable Standing)';
  if (cgpa >= 2.5) return 'جيد (Good - Satisfactory Progress)';
  return 'تحت الملاحظة الأكاديمية (Academic Probation / Review Needed)';
}

export function submitDailyExam(
  dayNumber: number,
  answers: number[],
  lesson: DailyLesson
): { profile: UniversityStudentProfile; result: ExamSubmissionResult } {
  const profile = loadStudentProfile();
  const questions = lesson.examQuestions;
  
  let correctCount = 0;
  questions.forEach((q, idx) => {
    if (answers[idx] === q.correctOptionIndex) {
      correctCount++;
    }
  });

  const totalCount = questions.length;
  const scorePercent = Math.round((correctCount / totalCount) * 100);
  const gpaPoint = scoreToGpa(scorePercent);
  const passed = scorePercent >= 60;
  const todayStr = getTodayDateString();

  // Streak logic
  let newStreak = profile.streakDays;
  if (profile.lastCompletedDate !== todayStr) {
    if (!profile.lastCompletedDate) {
      newStreak = 1;
    } else {
      const lastDate = new Date(`${profile.lastCompletedDate}T00:00:00`);
      const today = new Date(`${todayStr}T00:00:00`);
      const diffTime = Math.abs(today.getTime() - lastDate.getTime());
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays <= 1) {
        newStreak += 1;
      } else {
        // Missed one or more days! Streak resets to 1 to enforce scholarly discipline
        newStreak = 1;
      }
    }
  }

  const result: ExamSubmissionResult = {
    examId: `exam-day-${dayNumber}-${Date.now()}`,
    dayNumber,
    submittedAt: Date.now(),
    scorePercent,
    gpaPoint,
    answers,
    correctCount,
    totalCount,
    passed,
    faculty: lesson.facultyId,
    aiFeedbackSummary: passed
      ? `মাশাআল্লাহ! আপনি ${correctCount}/${totalCount} টি সঠিক উত্তর দিয়েছেন (${scorePercent}%)। আপনার আজকের জিপিএ: ${gpaPoint.toFixed(2)}।`
      : `সতর্কতা: আপনার প্রাপ্ত নম্বর ${scorePercent}%। পাস করার জন্য ন্যূনতম ৬০% প্রয়োজন। সবকটি পুনরায় অধ্যয়ন করার উপদেশ দেওয়া হচ্ছে।`,
  };

  profile.examResults[dayNumber] = result;
  profile.lastCompletedDate = todayStr;
  profile.todayAttendanceCompleted = true;
  profile.streakDays = newStreak;

  // Re-compute 2-Year Cumulative CGPA & Average
  const allResults = Object.values(profile.examResults);
  profile.totalExamsTaken = allResults.length;
  
  if (allResults.length > 0) {
    const totalScore = allResults.reduce((acc, r) => acc + r.scorePercent, 0);
    profile.averageScorePercent = Math.round((totalScore / allResults.length) * 10) / 10;
    
    const totalGpa = allResults.reduce((acc, r) => acc + r.gpaPoint, 0);
    profile.cumulativeCgpa = Math.round((totalGpa / allResults.length) * 100) / 100;
  }

  profile.academicStanding = computeAcademicStanding(profile.cumulativeCgpa, profile.totalExamsTaken);

  // If completed at least 180 days with CGPA >= 3.0, grant Sanad eligibility
  if (profile.totalExamsTaken >= 180 && profile.cumulativeCgpa >= 3.0) {
    profile.sanadGranted = true;
  }

  // Update current day progression if passed current day
  if (dayNumber >= profile.currentDay && dayNumber < 730) {
    profile.currentDay = dayNumber + 1;
    profile.currentYear = profile.currentDay <= 365 ? 1 : 2;
    if (profile.currentDay <= 90) profile.currentSemester = 1;
    else if (profile.currentDay <= 180) profile.currentSemester = 2;
    else if (profile.currentDay <= 270) profile.currentSemester = 3;
    else profile.currentSemester = 4;
  }

  saveStudentProfile(profile);
  return { profile, result };
}

export function updateStudentName(name: string): UniversityStudentProfile {
  const profile = loadStudentProfile();
  if (name.trim()) {
    profile.studentName = name.trim();
    saveStudentProfile(profile);
  }
  return profile;
}

export function jumpToDayNumber(dayNumber: number): UniversityStudentProfile {
  const profile = loadStudentProfile();
  const bounded = Math.max(1, Math.min(730, Math.floor(dayNumber)));
  profile.currentDay = bounded;
  profile.currentYear = bounded <= 365 ? 1 : 2;
  if (bounded <= 90) profile.currentSemester = 1;
  else if (bounded <= 180) profile.currentSemester = 2;
  else if (bounded <= 270) profile.currentSemester = 3;
  else profile.currentSemester = 4;
  saveStudentProfile(profile);
  return profile;
}

export function resetStudentProfile(): UniversityStudentProfile {
  const brandNew = initializeNewStudentProfile();
  saveStudentProfile(brandNew);
  return brandNew;
}
