import React, { useState, useRef, useEffect } from 'react';
import {
  BookOpen,
  HeartHandshake,
  ShieldAlert,
  Sparkles,
  RotateCcw,
  GraduationCap,
  Compass,
  Scale,
  Atom,
  FileDown,
  Loader2,
  Mic,
  Globe2,
  ChevronDown,
  Heart,
  Layers,
  History,
  Plus,
  BookmarkCheck,
  Cloud,
  RefreshCw,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { GoogleSignInButton } from './GoogleSignInButton';
import { AppDivision, GlobalLanguage, ThinkingPowerMode } from '../types';
import { PdfProgressUpdate } from '../utils/pdfExport';
import { SUPPORTED_LANGUAGES, getTranslation } from '../utils/i18n';
import { BrainCircuit, Flame, Zap } from 'lucide-react';

interface NavbarProps {
  onOpenMethodology: () => void;
  onOpenSakinah: () => void;
  onOpenCrisis: () => void;
  onOpenAcademy: () => void;
  onOpenTruth: () => void;
  onOpenComparative: () => void;
  onOpenScience: () => void;
  onOpenHikmah: () => void;
  onOpenUniversity?: () => void;
  universityDay?: number;
  universityStreak?: number;
  universityCgpa?: number;
  onOpenSpecialties?: () => void;
  activeSpecialtyTitle?: string | null;
  onOpenHistory?: () => void;
  historyCount?: number;
  onOpenBookmarks?: () => void;
  bookmarkCount?: number;
  onNewChat?: () => void;
  onOpenVoiceDawah?: () => void;
  onOpenPeaceOfIslam?: () => void;
  onOpenGlobalDawah?: () => void;
  onResetChat: () => void;
  onExportFullChat?: () => void;
  isExportingFullChat?: boolean;
  fullChatExportProgress?: PdfProgressUpdate | null;
  messageCount: number;
  activeDivision: AppDivision;
  onSelectDivision: (division: AppDivision) => void;
  currentLanguage: GlobalLanguage;
  onSelectLanguage: (lang: GlobalLanguage) => void;
  thinkingMode?: ThinkingPowerMode;
  onSelectThinkingMode?: (mode: ThinkingPowerMode) => void;
  googleUser?: User | null;
  needsGoogleAuth?: boolean;
  isGoogleSigningIn?: boolean;
  isDriveSyncing?: boolean;
  isAutoSyncEnabled?: boolean;
  onGoogleSignIn?: () => void;
  onOpenDriveSyncModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenMethodology,
  onOpenSakinah,
  onOpenCrisis,
  onOpenAcademy,
  onOpenTruth,
  onOpenComparative,
  onOpenScience,
  onOpenHikmah,
  onOpenUniversity,
  universityDay = 1,
  universityStreak = 0,
  universityCgpa = 0,
  onOpenSpecialties,
  activeSpecialtyTitle,
  onOpenHistory,
  historyCount = 0,
  onOpenBookmarks,
  bookmarkCount = 0,
  onNewChat,
  onOpenVoiceDawah,
  onOpenPeaceOfIslam,
  onOpenGlobalDawah,
  onResetChat,
  onExportFullChat,
  isExportingFullChat = false,
  fullChatExportProgress = null,
  messageCount,
  activeDivision,
  onSelectDivision,
  currentLanguage,
  onSelectLanguage,
  thinkingMode = 'deep',
  onSelectThinkingMode,
  googleUser = null,
  needsGoogleAuth = true,
  isGoogleSigningIn = false,
  isDriveSyncing = false,
  isAutoSyncEnabled = false,
  onGoogleSignIn,
  onOpenDriveSyncModal,
}) => {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const activeLangConfig =
    SUPPORTED_LANGUAGES.find((l) => l.code === currentLanguage) ||
    SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target as Node)
      ) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-[#FBF9F5]/90 backdrop-blur-md border-b border-[#E6DEC8] px-3 sm:px-6 lg:px-8 py-2.5 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        {/* Logo & Title */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#14342B] text-[#E0C9A6] flex items-center justify-center shadow-xs border border-[#234A3F] shrink-0">
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-[#E6D4B8]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <h1 className="text-base sm:text-lg font-semibold tracking-tight text-[#14342B] font-serif">
                {getTranslation('appTitle', currentLanguage)}
              </h1>
              <span className="hidden xl:inline-block text-[11px] font-arabic px-2 py-0.5 rounded-full bg-[#EAE2D2] text-[#3D3528] border border-[#D5C9B3]">
                الداعية والمربي والمعلم
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-[#5E6458] hidden sm:block">
              {getTranslation('appSubtitle', currentLanguage)}
            </p>
          </div>
        </div>

        {/* Division Switcher */}
        <div className="flex items-center p-0.5 rounded-xl bg-[#EDE6D8] border border-[#DDD1BE] shadow-2xs">
          <div
            role="button"
            tabIndex={0}
            id="nav-division-common-btn"
            onClick={() => onSelectDivision('common')}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeDivision === 'common'
                ? 'bg-[#FFFFFF] text-[#14342B] shadow-2xs'
                : 'text-[#6A6455] hover:text-[#183B2B]'
            }`}
            title={getTranslation('divisionCommon', currentLanguage)}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#9A7338]" />
            <span className="hidden sm:inline">১.</span>
            <span>{getTranslation('divisionCommon', currentLanguage)}</span>
          </div>
          <div
            role="button"
            tabIndex={0}
            id="nav-division-dayee-btn"
            onClick={() => onSelectDivision('dayee')}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeDivision === 'dayee'
                ? 'bg-[#183B2B] text-white shadow-2xs'
                : 'text-[#6A6455] hover:text-[#183B2B]'
            }`}
            title={getTranslation('divisionDayee', currentLanguage)}
          >
            <GraduationCap className="w-3.5 h-3.5 text-[#E0C9A6]" />
            <span className="hidden sm:inline">২.</span>
            <span>{getTranslation('divisionDayee', currentLanguage)}</span>
          </div>
        </div>

        {/* Thinking Power Badge / Quick Cycle */}
        {onSelectThinkingMode && (
          <div className="flex items-center gap-1">
            <div
              role="button"
              tabIndex={0}
              onClick={() => {
                const nextMode: ThinkingPowerMode =
                  thinkingMode === 'deep' ? 'ultra' : thinkingMode === 'ultra' ? 'standard' : 'deep';
                onSelectThinkingMode(nextMode);
              }}
              title="🤔 চিন্তন ক্ষমতা পরিবর্তন করুন (Standard ⟷ Deep ⟷ Ultra)"
              className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer shadow-2xs ${
                thinkingMode === 'ultra'
                  ? 'bg-[#7C2D12] text-[#FFF7ED] border-[#9A3412]'
                  : thinkingMode === 'deep'
                  ? 'bg-[#183B2B] text-[#F3EFE6] border-[#22533D]'
                  : 'bg-[#EDE6D8] text-[#554E40] border-[#D8CEBC]'
              }`}
            >
              {thinkingMode === 'ultra' ? (
                <Flame className="w-3.5 h-3.5 text-[#FB923C]" />
              ) : thinkingMode === 'deep' ? (
                <BrainCircuit className="w-3.5 h-3.5 text-[#E6D4B8]" />
              ) : (
                <Zap className="w-3.5 h-3.5 text-[#CA8A04]" />
              )}
              <span className="font-serif">
                {thinkingMode === 'ultra'
                  ? '🔥 Ultra Thinking'
                  : thinkingMode === 'deep'
                  ? '🧠 Deep Reasoning'
                  : '⚡ Standard'}
              </span>
            </div>
            {/* Quick Fast Answer Mode */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onSelectThinkingMode('standard')}
              title="⚡ দ্রুত উত্তর (Fast Answer)"
              className={`hidden md:flex items-center gap-1 px-2 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer shadow-2xs ${
                thinkingMode === 'standard'
                  ? 'bg-[#CA8A04] text-white border-[#CA8A04]'
                  : 'bg-[#FDF3D9] text-[#78350F] border-[#FCD34D]'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Fast</span>
            </div>
          </div>
        )}

        {/* Navigation & Utilities */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          {/* New Chat Button */}
          {onNewChat && (
            <div
              role="button"
              tabIndex={0}
              id="new-chat-btn"
              onClick={onNewChat}
              title="নতুন কথোপকথন শুরু করুন (Start New Chat Session)"
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold text-[#14342B] bg-[#EFE9DC] hover:bg-[#E3D9C5] border border-[#D5C9B3] transition-all shadow-2xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#14342B]" />
              <span className="hidden sm:inline font-bold">নতুন চ্যাট</span>
            </div>
          )}

          {/* Chat History Drawer Trigger */}
          {onOpenHistory && (
            <div
              role="button"
              tabIndex={0}
              id="chat-history-btn"
              onClick={onOpenHistory}
              title="সংরক্ষিত চ্যাট ইতিহাস ও পূর্ববর্তী গবেষণা অধিবেশন"
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold text-[#183B2B] bg-[#FFFFFF] hover:bg-[#F2ECE0] border border-[#DDD3BF] transition-all shadow-xs cursor-pointer relative"
            >
              <History className="w-3.5 h-3.5 text-[#855D28]" />
              <span className="hidden sm:inline font-bold">ইতিহাস</span>
              {historyCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-[#183B2B] text-[#E6D4B8] text-[9px] font-bold">
                  {historyCount}
                </span>
              )}
            </div>
          )}

          {/* Saved Knowledge Bookmarks Trigger */}
          {onOpenBookmarks && (
            <button
              id="saved-knowledge-btn"
              onClick={onOpenBookmarks}
              title="সংরক্ষিত জ্ঞান ও বুকমার্কস (Saved Knowledge Library)"
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold text-[#14342B] bg-[#FAF4E6] hover:bg-[#F2E8D2] border border-[#E0C9A6] transition-all shadow-xs cursor-pointer relative"
            >
              <BookmarkCheck className="w-3.5 h-3.5 text-[#855D28]" />
              <span className="hidden sm:inline font-bold">সংরক্ষিত জ্ঞান</span>
              <span className="sm:hidden font-bold">বুকমার্ক</span>
              {bookmarkCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-[#855D28] text-white text-[9px] font-bold">
                  {bookmarkCount}
                </span>
              )}
            </button>
          )}

          {/* Islamic University 2-Year Fellowship Trigger */}
          {onOpenUniversity && (
            <div
              role="button"
              tabIndex={0}
              id="university-fellowship-btn"
              onClick={onOpenUniversity}
              title="Global Islamic University: 2-Year Higher Da'ee Fellowship (730 Days Academic Journey)"
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-[#143B30] to-[#1E4D3E] text-[#FAF7F0] hover:from-[#1A4B3E] hover:to-[#265F4E] border border-[#2B6654] transition-all shadow-xs cursor-pointer ring-1 ring-[#D8C7A5]/40"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#E6D4B8]" />
              <span className="hidden sm:inline font-bold">২ বছরের বিশ্ববিদ্যালয়</span>
              <span className="sm:hidden font-bold">বিশ্ববিদ্যালয়</span>
              <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-[#FAF7F0] text-[9px] font-mono font-bold">
                দিন {universityDay}
              </span>
              {universityStreak > 0 && (
                <span className="hidden md:inline-flex items-center text-[9px] font-bold text-[#F59E0B]">
                  🔥{universityStreak}
                </span>
              )}
            </div>
          )}

          {/* Islamic Specialties Academy Modal Trigger */}
          {onOpenSpecialties && (
            <button
              id="specialties-hub-btn"
              onClick={onOpenSpecialties}
              title="Islamic Specialties Academy: 14 Major Disciplines"
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer border ${
                activeSpecialtyTitle
                  ? 'bg-[#14342B] text-[#E6D4B8] border-[#2B6654] ring-1 ring-[#D8C7A5]'
                  : 'bg-[#F2ECE0] text-[#183B2B] hover:bg-[#E5DDCB] border-[#DDD3BF]'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-[#B38E46]" />
              <span className="hidden sm:inline font-bold">
                {activeSpecialtyTitle ? `অনুষদ: ${activeSpecialtyTitle}` : '১৪টি অনুষদ ও বিশেষায়ন'}
              </span>
              <span className="sm:hidden font-bold">অনুষদ</span>
            </button>
          )}

          {/* Global International Dawah Hub Trigger */}
          {onOpenGlobalDawah && (
            <button
              id="global-dawah-portal-btn"
              onClick={onOpenGlobalDawah}
              title="Global Dawah & Shahada Portal: International Hikmah Outreach"
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold text-[#14342B] bg-[#E5EFEA] hover:bg-[#D5E5DC] border border-[#A7C8B6] transition-all shadow-xs cursor-pointer"
            >
              <Globe2 className="w-3.5 h-3.5 text-[#18483B]" />
              <span className="inline font-bold">
                {currentLanguage === 'bn' ? 'আন্তর্জাতিক দাওয়াহ' : currentLanguage === 'ar' ? 'الدعوة العالمية' : 'Global Dawah'}
              </span>
            </button>
          )}

          {/* Peace of Islam Global Hub Trigger */}
          {onOpenPeaceOfIslam && (
            <button
              id="peace-of-islam-btn"
              onClick={onOpenPeaceOfIslam}
              title="Peace of Islam: Spread peace and clear misconceptions internationally"
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold text-[#855D28] bg-[#FAF4E6] hover:bg-[#F2E8D2] border border-[#E0C9A6] transition-all shadow-xs cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 text-[#855D28] fill-[#855D28]/20" />
              <span className="inline font-bold">
                {getTranslation('peaceOfIslam', currentLanguage)}
              </span>
            </button>
          )}

          {/* Live Voice Dawah Modal Trigger */}
          {onOpenVoiceDawah && (
            <button
              id="live-voice-dawah-btn"
              onClick={onOpenVoiceDawah}
              title="Live Voice Dawah & Inter-faith Dialogue"
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold text-[#FFFFFF] bg-gradient-to-r from-[#14342B] via-[#1B4B3D] to-[#14342B] hover:from-[#1A4438] hover:to-[#1A4438] border border-[#2B6654] transition-all shadow-xs cursor-pointer animate-pulse"
            >
              <Mic className="w-3.5 h-3.5 text-[#E6D4B8]" />
              <span className="inline">
                {getTranslation('liveVoiceDawah', currentLanguage)}
              </span>
            </button>
          )}

          {/* International Language Switcher Dropdown */}
          <div className="relative" ref={langDropdownRef}>
            <button
              id="language-selector-btn"
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#2D281E] bg-[#FFFFFF] hover:bg-[#F4ECE0] border border-[#DCD3C1] shadow-2xs transition-colors cursor-pointer"
              title="Change Global Language"
            >
              <span className="text-sm">{activeLangConfig.flag}</span>
              <span className="hidden md:inline">{activeLangConfig.nativeName}</span>
              <ChevronDown className="w-3 h-3 text-[#786F5E]" />
            </button>

            {isLangOpen && (
              <div className="absolute right-0 mt-1.5 w-44 rounded-2xl bg-[#FFFFFF] border border-[#DECDB3] shadow-xl py-1 z-50 animate-fade-in text-xs">
                <div className="px-3 py-1.5 text-[10px] font-bold text-[#8C826E] uppercase border-b border-[#F0E6D8] bg-[#FAF7F2]">
                  Select Global Language (ভাষা)
                </div>
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      onSelectLanguage(lang.code);
                      setIsLangOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-[#FAF3E8] transition-colors cursor-pointer ${
                      currentLanguage === lang.code
                        ? 'bg-[#F4ECE0] text-[#14342B] font-bold'
                        : 'text-[#484033]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">{lang.flag}</span>
                      <span>{lang.nativeName}</span>
                    </div>
                    <span className="text-[10px] text-[#8E8574] font-mono">
                      {lang.name}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Hikmah Dawah Mode Charter Button */}
          <button
            id="hikmah-dawah-btn"
            onClick={onOpenHikmah}
            title="Hikmah Dawah Mode: Deep Wisdom, Universal Logic & Compassion"
            className="hidden lg:flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold text-[#855D28] bg-[#FAF4E6] hover:bg-[#F2E8D2] border border-[#E0C9A6] transition-colors shadow-2xs cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#B88728]" />
            <span className="inline font-semibold">
              {getTranslation('hikmahMode', currentLanguage)}
            </span>
          </button>

          {/* Dawah Academy Button */}
          <button
            id="dawah-academy-btn"
            onClick={onOpenAcademy}
            title="Dawah Academy & Mentorship"
            className="hidden xl:flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium text-[#14342B] bg-[#E2ECE5] hover:bg-[#D4E3D8] border border-[#BFD4C6] transition-colors shadow-2xs cursor-pointer"
          >
            <GraduationCap className="w-3.5 h-3.5 text-[#183B2B]" />
            <span>{getTranslation('academy', currentLanguage)}</span>
          </button>

          {/* Comparative Religion Button */}
          <button
            id="comparative-religion-btn"
            onClick={onOpenComparative}
            title="Comparative Religion & Truth Criteria"
            className="hidden 2xl:flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold text-[#183B2B] bg-[#E7EFE9] hover:bg-[#D9E6DD] border border-[#BFD5C6] transition-colors shadow-2xs cursor-pointer"
          >
            <Scale className="w-3.5 h-3.5 text-[#183B2B]" />
            <span>{getTranslation('comparative', currentLanguage)}</span>
          </button>

          {/* Science & Thinking Power Button */}
          <button
            id="science-reason-btn"
            onClick={onOpenScience}
            title="Science, Quran & Deep Thinking"
            className="hidden md:flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold text-[#14342B] bg-[#E8F0EA] hover:bg-[#D9E6DD] border border-[#BFD4C6] transition-colors shadow-2xs cursor-pointer"
          >
            <Atom className="w-3.5 h-3.5 text-[#1E5642]" />
            <span>{getTranslation('science', currentLanguage)}</span>
          </button>

          {/* Sakinah / Quiet Pause */}
          <button
            id="sakinah-pause-btn"
            onClick={onOpenSakinah}
            title="Sakinah Contemplation & Dhikr"
            className="hidden 2xl:flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium text-[#2E483D] hover:bg-[#EAE5D9] transition-colors"
          >
            <Compass className="w-3.5 h-3.5 text-[#306652]" />
            <span>{getTranslation('sakinah', currentLanguage)}</span>
          </button>

          {/* Scholarly Methodology */}
          <button
            id="methodology-btn"
            onClick={onOpenMethodology}
            title="Scholarly Methodology (Manhaj & Ilm)"
            className="hidden 2xl:flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium text-[#484033] hover:bg-[#EAE5D9] transition-colors"
          >
            <HeartHandshake className="w-3.5 h-3.5 text-[#826947]" />
            <span>{getTranslation('methodology', currentLanguage)}</span>
          </button>

          {/* Crisis / Safety Resource */}
          <button
            id="crisis-help-btn"
            onClick={onOpenCrisis}
            title="Life Safety & Crisis Helplines"
            className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium text-[#7E2D2D] bg-[#FDF2F2] hover:bg-[#FBE4E4] border border-[#F1C8C8] transition-colors"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-[#B83E3E]" />
            <span className="hidden sm:inline">
              {getTranslation('helpline', currentLanguage)}
            </span>
          </button>

          {/* Export Full Conversation PDF with progress animation */}
          {messageCount > 0 && onExportFullChat && (
            <button
              id="export-full-chat-btn"
              onClick={onExportFullChat}
              disabled={isExportingFullChat}
              title="Download Full Transcript PDF (Zero Bottom Cut-off)"
              className="relative overflow-hidden px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#14342B] bg-[#E2ECE5] hover:bg-[#D3E2D7] border border-[#BFD5C6] transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs disabled:opacity-90"
            >
              {isExportingFullChat && (
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#BFD5C6]/40 via-[#855D28]/30 to-[#BFD5C6]/40 transition-all duration-300 pointer-events-none"
                  style={{ width: `${fullChatExportProgress?.percent || 20}%` }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {isExportingFullChat ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#14342B]" />
                    <span className="font-mono text-[11px]">
                      {fullChatExportProgress?.percent || 0}%
                    </span>
                    <span className="hidden sm:inline">PDF...</span>
                  </>
                ) : (
                  <>
                    <FileDown className="w-3.5 h-3.5 text-[#14342B]" />
                    <span className="hidden sm:inline">PDF</span>
                  </>
                )}
              </span>
            </button>
          )}

          {/* Google Sign-In & Drive 5s Auto-Sync */}
          {googleUser && !needsGoogleAuth ? (
            <button
              type="button"
              id="google-drive-sync-btn"
              onClick={onOpenDriveSyncModal}
              title={`Google Drive Sync (${googleUser.email || 'Connected'})`}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all shadow-2xs cursor-pointer ${
                isAutoSyncEnabled
                  ? 'bg-[#E2ECE5] text-[#14342B] hover:bg-[#D4E3D8] border-[#A7C8B6]'
                  : 'bg-[#FAF4E6] text-[#6C5328] hover:bg-[#F2E8D2] border-[#E0C9A6]'
              }`}
            >
              {googleUser.photoURL ? (
                <img
                  src={googleUser.photoURL}
                  alt={googleUser.displayName || 'User'}
                  referrerPolicy="no-referrer"
                  className="w-4 h-4 rounded-full object-cover shrink-0"
                />
              ) : (
                <Cloud className="w-3.5 h-3.5 text-[#183B2B] shrink-0" />
              )}
              {isDriveSyncing ? (
                <RefreshCw className="w-3 h-3 animate-spin text-[#183B2B] shrink-0" />
              ) : (
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    isAutoSyncEnabled ? 'bg-[#1E6942] animate-pulse' : 'bg-[#B45309]'
                  }`}
                />
              )}
              <span className="hidden lg:inline font-bold">
                {isDriveSyncing ? 'Syncing...' : isAutoSyncEnabled ? 'Drive 5s' : 'Drive'}
              </span>
            </button>
          ) : onGoogleSignIn ? (
            <div className="shrink-0">
              <GoogleSignInButton
                onClick={onGoogleSignIn}
                isLoading={isGoogleSigningIn}
                compact
                label="Sign in with Google"
              />
            </div>
          ) : null}

          {/* Reset Dialogue */}
          {messageCount > 0 && (
            <button
              id="reset-chat-btn"
              onClick={onResetChat}
              title="Start a new reflection"
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-medium text-[#5E6458] hover:text-[#1F2922] hover:bg-[#ECE6DA] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {getTranslation('reset', currentLanguage)}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};


