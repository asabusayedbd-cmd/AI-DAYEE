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
  LayoutGrid,
  BrainCircuit,
  Brain,
  Flame,
  Zap,
  X,
} from 'lucide-react';
import { AppDivision, GlobalLanguage, ThinkingPowerMode } from '../types';
import { PdfProgressUpdate } from '../utils/pdfExport';
import { SUPPORTED_LANGUAGES, getTranslation } from '../utils/i18n';
import { PWAInstallButton } from './PWAInstallButton';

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
  onOpenMemory?: () => void;
  memoryCount?: number;
  memoryEnabled?: boolean;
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
}

export const Navbar: React.FC<NavbarProps> = React.memo(({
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
  onOpenSpecialties,
  activeSpecialtyTitle,
  onOpenHistory,
  historyCount = 0,
  onOpenBookmarks,
  bookmarkCount = 0,
  onOpenMemory,
  memoryCount = 0,
  memoryEnabled = true,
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
}) => {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isHubsOpen, setIsHubsOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const hubsDropdownRef = useRef<HTMLDivElement>(null);

  const activeLangConfig =
    SUPPORTED_LANGUAGES.find((l) => l.code === currentLanguage) ||
    SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (langDropdownRef.current && !langDropdownRef.current.contains(target)) {
        setIsLangOpen(false);
      }
      if (hubsDropdownRef.current && !hubsDropdownRef.current.contains(target)) {
        setIsHubsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLangOpen(false);
        setIsHubsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const openFromHub = (fn?: () => void) => {
    setIsHubsOpen(false);
    fn?.();
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#E5DEC9] px-3 sm:px-5 lg:px-8 py-2 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
        {/* Zone 1: Clean Brand Lockup */}
        <div className="flex items-center gap-2.5 min-w-0 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-[#14342B] text-[#E6D4B8] flex items-center justify-center border border-[#234A3F] shrink-0">
            <BookOpen className="w-4 h-4 text-[#E6D4B8]" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-[#14342B] font-serif whitespace-nowrap">
                {getTranslation('appTitle', currentLanguage)}
              </h1>
              <span className="hidden 2xl:inline text-xs font-arabic text-[#6E6452] whitespace-nowrap">
                · الداعية والمربي
              </span>
            </div>
            <p className="text-[11px] text-[#5E6458] hidden xl:block truncate max-w-[230px]">
              {getTranslation('appSubtitle', currentLanguage)}
            </p>
          </div>
        </div>

        {/* Zone 2: Core Segmented Division & Reasoning Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center p-0.5 rounded-xl bg-[#EDE6D8] border border-[#DDD1BE]">
            <button
              type="button"
              id="nav-division-common-btn"
              onClick={() => onSelectDivision('common')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 min-h-[34px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeDivision === 'common'
                  ? 'bg-[#FFFFFF] text-[#14342B] shadow-2xs'
                  : 'text-[#6A6455] hover:text-[#183B2B]'
              }`}
              title={getTranslation('divisionCommon', currentLanguage)}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#9A7338] shrink-0" />
              <span className="hidden sm:inline">১.</span>
              <span>{getTranslation('divisionCommon', currentLanguage)}</span>
            </button>
            <button
              type="button"
              id="nav-division-dayee-btn"
              onClick={() => onSelectDivision('dayee')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 min-h-[34px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeDivision === 'dayee'
                  ? 'bg-[#183B2B] text-white shadow-2xs'
                  : 'text-[#6A6455] hover:text-[#183B2B]'
              }`}
              title={getTranslation('divisionDayee', currentLanguage)}
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#E0C9A6] shrink-0" />
              <span className="hidden sm:inline">২.</span>
              <span>{getTranslation('divisionDayee', currentLanguage)}</span>
            </button>
          </div>

          {onSelectThinkingMode && (
            <div className="hidden lg:flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  const nextMode: ThinkingPowerMode =
                    thinkingMode === 'deep'
                      ? 'ultra'
                      : thinkingMode === 'ultra'
                      ? 'standard'
                      : 'deep';
                  onSelectThinkingMode(nextMode);
                }}
                title="চিন্তন ক্ষমতা পরিবর্তন করুন (Standard ⟷ Deep ⟷ Ultra)"
                className={`flex items-center gap-1.5 px-2.5 min-h-[36px] rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                <span>
                  {thinkingMode === 'ultra'
                    ? 'Ultra Thinking'
                    : thinkingMode === 'deep'
                    ? 'Deep Reasoning'
                    : 'Standard'}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Zone 3: Workspace Utilities & Unified Academies Drawer */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {onNewChat && (
            <button
              type="button"
              id="new-chat-btn"
              onClick={onNewChat}
              title="নতুন কথোপকথন শুরু করুন (Start New Chat Session)"
              className="flex items-center gap-1.5 px-2.5 sm:px-3 min-h-[36px] rounded-lg text-xs font-semibold text-[#14342B] bg-[#EFE9DC] hover:bg-[#E4DAC6] border border-[#D5C9B3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#14342B]" />
              <span className="hidden sm:inline">নতুন চ্যাট</span>
            </button>
          )}

          {onOpenHistory && (
            <button
              type="button"
              id="chat-history-btn"
              onClick={onOpenHistory}
              title="সংরক্ষিত চ্যাট ইতিহাস ও পূর্ববর্তী গবেষণা অধিবেশন"
              className="hidden md:flex items-center gap-1.5 px-2.5 min-h-[36px] rounded-lg text-xs font-semibold text-[#183B2B] bg-[#FFFFFF] hover:bg-[#F2ECE0] border border-[#DDD3BF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <History className="w-3.5 h-3.5 text-[#855D28]" />
              <span className="hidden xl:inline">ইতিহাস</span>
              {historyCount > 0 && (
                <span className="tabular-nums text-[11px] font-bold text-[#6E5329]">
                  · {historyCount}
                </span>
              )}
            </button>
          )}

          {onOpenBookmarks && (
            <button
              type="button"
              id="saved-knowledge-btn"
              onClick={onOpenBookmarks}
              title="সংরক্ষিত জ্ঞান ও বুকমার্কস (Saved Knowledge Library)"
              className="hidden lg:flex items-center gap-1.5 px-2.5 min-h-[36px] rounded-lg text-xs font-semibold text-[#14342B] bg-[#FAF4E6] hover:bg-[#F2E8D2] border border-[#E0C9A6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookmarkCheck className="w-3.5 h-3.5 text-[#855D28]" />
              <span className="hidden xl:inline">বুকমার্ক</span>
              {bookmarkCount > 0 && (
                <span className="tabular-nums text-[11px] font-bold text-[#855D28]">
                  · {bookmarkCount}
                </span>
              )}
            </button>
          )}

          {onOpenMemory && (
            <button
              type="button"
              id="whole-time-memory-btn"
              onClick={onOpenMemory}
              title="চিরস্থায়ী হিকমাহ মেমোরি (Whole-Time Memory Vault)"
              className={`hidden md:flex items-center gap-1.5 px-2.5 min-h-[36px] rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                memoryEnabled
                  ? 'text-[#14342B] bg-[#E8F2EC] hover:bg-[#DAE9DF] border-[#BDD6C7]'
                  : 'text-[#696150] bg-[#EFE9DC] hover:bg-[#E5DEC9] border-[#DDD3BF]'
              }`}
            >
              <Brain className={`w-3.5 h-3.5 ${memoryEnabled ? 'text-[#184D33]' : 'text-[#8C8472]'}`} />
              <span className="hidden xl:inline">মেমোরি</span>
              {memoryCount > 0 && (
                <span className="tabular-nums text-[11px] font-bold text-[#184D33]">
                  · {memoryCount}
                </span>
              )}
            </button>
          )}

          {onOpenUniversity && (
            <button
              type="button"
              id="university-fellowship-btn"
              onClick={onOpenUniversity}
              title="Global Islamic University: 2-Year Higher Da'ee Fellowship (730 Days)"
              className="hidden sm:flex items-center gap-1.5 px-2.5 sm:px-3 min-h-[36px] rounded-lg text-xs font-semibold bg-[#14342B] hover:bg-[#1B473B] text-[#FAF7F0] border border-[#2B6654] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#E6D4B8]" />
              <span className="hidden xl:inline">বিশ্ববিদ্যালয়</span>
              <span className="tabular-nums text-[11px] text-[#E6D4B8]">
                দিন {universityDay}
              </span>
              {universityStreak > 0 && (
                <span className="tabular-nums hidden 2xl:inline text-[11px] text-[#F59E0B]">
                  · 🔥{universityStreak}
                </span>
              )}
            </button>
          )}

          {onOpenVoiceDawah && (
            <button
              type="button"
              id="live-voice-dawah-btn"
              onClick={onOpenVoiceDawah}
              title="Live Voice Dawah & Inter-faith Dialogue"
              className="flex items-center gap-1.5 px-2.5 sm:px-3 min-h-[36px] rounded-lg text-xs font-semibold text-[#FFFFFF] bg-[#183B2B] hover:bg-[#1E4A37] border border-[#2B6654] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Mic className="w-3.5 h-3.5 text-[#E6D4B8]" />
              <span className="hidden sm:inline">
                {getTranslation('liveVoiceDawah', currentLanguage)}
              </span>
            </button>
          )}

          {/* Unified Academies, Specialties & Tools Menu */}
          <div className="relative" ref={hubsDropdownRef}>
            <button
              type="button"
              id="academies-menu-btn"
              onClick={() => {
                setIsHubsOpen((prev) => !prev);
                setIsLangOpen(false);
              }}
              aria-expanded={isHubsOpen}
              title="সকল অনুষদ, একাডেমি ও ইসলামিক টুলস (All Academies & Tools)"
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 min-h-[36px] rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isHubsOpen || activeSpecialtyTitle
                  ? 'bg-[#14342B] text-[#FAF7F0] border-[#2B6654]'
                  : 'bg-[#FFFFFF] text-[#14342B] hover:bg-[#F2ECE0] border-[#DDD3BF]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {activeSpecialtyTitle ? activeSpecialtyTitle : 'একাডেমি ও টুলস'}
              </span>
              <ChevronDown
                className={`w-3 h-3 transition-transform duration-150 ${
                  isHubsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isHubsOpen && (
              <div className="absolute right-0 mt-2 w-[310px] sm:w-[440px] max-h-[82vh] overflow-y-auto rounded-2xl bg-[#FFFFFF] border border-[#DDD2BE] shadow-xl p-3 z-50 animate-fade-in">
                <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-[#EFE6D6]">
                  <div>
                    <h2 className="text-xs font-bold text-[#14342B] font-serif">
                      ইসলামিক প্রজ্ঞা ও একাডেমি সমূহ
                    </h2>
                    <p className="text-[11px] text-[#7A7263]">
                      সকল শাস্ত্রীয় বিভাগ, গবেষণা ও সহায়ক কেন্দ্র
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsHubsOpen(false)}
                    className="p-1.5 rounded-lg text-[#786F5E] hover:text-[#14342B] hover:bg-[#F4EFE6] cursor-pointer"
                    aria-label="Close menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Mobile Thinking Mode Controls inside drawer */}
                {onSelectThinkingMode && (
                  <div className="lg:hidden mb-3 p-2 rounded-xl bg-[#F8F5EE] border border-[#E6DEC8]">
                    <div className="text-[11px] font-semibold text-[#5C5547] mb-1.5">
                      চিন্তন ক্ষমতা (Thinking Power)
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      {(['standard', 'deep', 'ultra'] as ThinkingPowerMode[]).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => onSelectThinkingMode(mode)}
                          className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                            thinkingMode === mode
                              ? 'bg-[#14342B] text-[#FAF7F0]'
                              : 'bg-[#FFFFFF] text-[#4E4739] border border-[#DFD5C2]'
                          }`}
                        >
                          {mode === 'standard' ? 'স্ট্যান্ডার্ড' : mode === 'deep' ? 'গভীর' : 'সর্বোচ্চ'}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                  {onOpenSpecialties && (
                    <button
                      type="button"
                      id="specialties-hub-btn"
                      onClick={() => openFromHub(onOpenSpecialties)}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#FAF7F0] hover:bg-[#F0E9DA] border border-[#E6DEC8] transition-colors cursor-pointer"
                    >
                      <Layers className="w-4 h-4 text-[#855D28] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-[#14342B] truncate">
                          {activeSpecialtyTitle
                            ? `অনুষদ: ${activeSpecialtyTitle}`
                            : '১৪টি অনুষদ ও বিশেষায়ন'}
                        </div>
                        <div className="text-[10px] text-[#7A7263] truncate">
                          শাস্ত্রীয় বিশেষায়ন কেন্দ্র
                        </div>
                      </div>
                    </button>
                  )}

                  {onOpenUniversity && (
                    <button
                      type="button"
                      onClick={() => openFromHub(onOpenUniversity)}
                      className="sm:hidden flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#FAF7F0] hover:bg-[#F0E9DA] border border-[#E6DEC8] transition-colors cursor-pointer"
                    >
                      <GraduationCap className="w-4 h-4 text-[#14342B] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-[#14342B] truncate">
                          ২ বছরের বিশ্ববিদ্যালয় · দিন {universityDay}
                        </div>
                        <div className="text-[10px] text-[#7A7263] truncate">
                          ফেলোশিপ ও দৈনিক পরীক্ষা
                        </div>
                      </div>
                    </button>
                  )}

                  {onOpenHistory && (
                    <button
                      type="button"
                      onClick={() => openFromHub(onOpenHistory)}
                      className="md:hidden flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#FAF7F0] hover:bg-[#F0E9DA] border border-[#E6DEC8] transition-colors cursor-pointer"
                    >
                      <History className="w-4 h-4 text-[#855D28] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-[#14342B] truncate">
                          চ্যাট ইতিহাস · {historyCount}
                        </div>
                        <div className="text-[10px] text-[#7A7263] truncate">
                          পূর্ববর্তী সংরক্ষিত আলোচনা
                        </div>
                      </div>
                    </button>
                  )}

                  {onOpenBookmarks && (
                    <button
                      type="button"
                      onClick={() => openFromHub(onOpenBookmarks)}
                      className="lg:hidden flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#FAF7F0] hover:bg-[#F0E9DA] border border-[#E6DEC8] transition-colors cursor-pointer"
                    >
                      <BookmarkCheck className="w-4 h-4 text-[#855D28] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-[#14342B] truncate">
                          সংরক্ষিত জ্ঞান · {bookmarkCount}
                        </div>
                        <div className="text-[10px] text-[#7A7263] truncate">
                          বুকমার্ক করা দলিলসমূহ
                        </div>
                      </div>
                    </button>
                  )}

                  {onOpenMemory && (
                    <button
                      type="button"
                      onClick={() => openFromHub(onOpenMemory)}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#EFF7F2] hover:bg-[#E2EFE7] border border-[#C7DBD0] transition-colors cursor-pointer"
                    >
                      <Brain className="w-4 h-4 text-[#184D33] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-[#14342B] truncate">
                          চিরস্থায়ী মেমোরি · {memoryCount}
                        </div>
                        <div className="text-[10px] text-[#4E6B5B] truncate">
                          {memoryEnabled ? 'সব সময়ের স্মৃতি চালু' : 'স্মৃতি বন্ধ'}
                        </div>
                      </div>
                    </button>
                  )}

                  {onOpenGlobalDawah && (
                    <button
                      type="button"
                      id="global-dawah-portal-btn"
                      onClick={() => openFromHub(onOpenGlobalDawah)}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#F7FAF8] hover:bg-[#EAF2ED] border border-[#D4E3D9] transition-colors cursor-pointer"
                    >
                      <Globe2 className="w-4 h-4 text-[#18483B] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-[#14342B] truncate">
                          {currentLanguage === 'bn'
                            ? 'আন্তর্জাতিক দাওয়াহ'
                            : currentLanguage === 'ar'
                            ? 'الدعوة العالمية'
                            : 'Global Dawah'}
                        </div>
                        <div className="text-[10px] text-[#607368] truncate">
                          Global Outreach &amp; Shahada
                        </div>
                      </div>
                    </button>
                  )}

                  {onOpenPeaceOfIslam && (
                    <button
                      type="button"
                      id="peace-of-islam-btn"
                      onClick={() => openFromHub(onOpenPeaceOfIslam)}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#FAF6EE] hover:bg-[#F2E9D8] border border-[#E6D9C0] transition-colors cursor-pointer"
                    >
                      <Heart className="w-4 h-4 text-[#855D28] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-[#6F4C1E] truncate">
                          {getTranslation('peaceOfIslam', currentLanguage)}
                        </div>
                        <div className="text-[10px] text-[#7F6E56] truncate">
                          ভুল ধারণা নিরসন ও শান্তি
                        </div>
                      </div>
                    </button>
                  )}

                  <button
                    type="button"
                    id="hikmah-dawah-btn"
                    onClick={() => openFromHub(onOpenHikmah)}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#FAF6EE] hover:bg-[#F2E9D8] border border-[#E6D9C0] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#B88728] shrink-0" />
                    <div className="min-w-0">
                      <div className="font-semibold text-[#6F4C1E] truncate">
                        {getTranslation('hikmahMode', currentLanguage)}
                      </div>
                      <div className="text-[10px] text-[#7F6E56] truncate">
                        প্রজ্ঞাপূর্ণ যুক্তি ও সহমর্মিতা
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    id="dawah-academy-btn"
                    onClick={() => openFromHub(onOpenAcademy)}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#F7FAF8] hover:bg-[#EAF2ED] border border-[#D4E3D9] transition-colors cursor-pointer"
                  >
                    <GraduationCap className="w-4 h-4 text-[#183B2B] shrink-0" />
                    <div className="min-w-0">
                      <div className="font-semibold text-[#14342B] truncate">
                        {getTranslation('academy', currentLanguage)}
                      </div>
                      <div className="text-[10px] text-[#607368] truncate">
                        দাঈ প্রশিক্ষণ ও মেন্টরশিপ
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    id="comparative-religion-btn"
                    onClick={() => openFromHub(onOpenComparative)}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#F7FAF8] hover:bg-[#EAF2ED] border border-[#D4E3D9] transition-colors cursor-pointer"
                  >
                    <Scale className="w-4 h-4 text-[#183B2B] shrink-0" />
                    <div className="min-w-0">
                      <div className="font-semibold text-[#14342B] truncate">
                        {getTranslation('comparative', currentLanguage)}
                      </div>
                      <div className="text-[10px] text-[#607368] truncate">
                        তুলনামূলক ধর্মতত্ত্ব ও মানদণ্ড
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    id="science-reason-btn"
                    onClick={() => openFromHub(onOpenScience)}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#F7FAF8] hover:bg-[#EAF2ED] border border-[#D4E3D9] transition-colors cursor-pointer"
                  >
                    <Atom className="w-4 h-4 text-[#1E5642] shrink-0" />
                    <div className="min-w-0">
                      <div className="font-semibold text-[#14342B] truncate">
                        {getTranslation('science', currentLanguage)}
                      </div>
                      <div className="text-[10px] text-[#607368] truncate">
                        বিজ্ঞান, কুরআন ও যুক্তি
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    id="truth-of-islam-nav-btn"
                    onClick={() => openFromHub(onOpenTruth)}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#FAF6EE] hover:bg-[#F2E9D8] border border-[#E6D9C0] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-[#855D28] shrink-0" />
                    <div className="min-w-0">
                      <div className="font-semibold text-[#6F4C1E] truncate">
                        সত্য উপলব্ধি (Truth)
                      </div>
                      <div className="text-[10px] text-[#7F6E56] truncate">
                        অমুসলিমদের জন্য সত্যের দিশা
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    id="sakinah-pause-btn"
                    onClick={() => openFromHub(onOpenSakinah)}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#F8F6F0] hover:bg-[#EFEAE0] border border-[#E2DAC9] transition-colors cursor-pointer"
                  >
                    <Compass className="w-4 h-4 text-[#306652] shrink-0" />
                    <div className="min-w-0">
                      <div className="font-semibold text-[#14342B] truncate">
                        {getTranslation('sakinah', currentLanguage)}
                      </div>
                      <div className="text-[10px] text-[#6E6758] truncate">
                        আত্মিক প্রশান্তি ও যিকির
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    id="methodology-btn"
                    onClick={() => openFromHub(onOpenMethodology)}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl text-left bg-[#F8F6F0] hover:bg-[#EFEAE0] border border-[#E2DAC9] transition-colors cursor-pointer"
                  >
                    <HeartHandshake className="w-4 h-4 text-[#826947] shrink-0" />
                    <div className="min-w-0">
                      <div className="font-semibold text-[#14342B] truncate">
                        {getTranslation('methodology', currentLanguage)}
                      </div>
                      <div className="text-[10px] text-[#6E6758] truncate">
                        উসূলে ফিকহ্ ও ৪ মাজহাব
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => openFromHub(onOpenCrisis)}
                    className="sm:col-span-2 flex items-center justify-between gap-2.5 p-2.5 rounded-xl text-left bg-[#FDF2F2] hover:bg-[#FBE4E4] border border-[#F1C8C8] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ShieldAlert className="w-4 h-4 text-[#B83E3E] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-[#7E2D2D] truncate">
                          {getTranslation('helpline', currentLanguage)} · জরুরি মানসিক ও জীবন সহায়তা
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-[#9F3232] shrink-0">
                      ২৪/৭ হেল্পলাইন →
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Global Language Switcher */}
          <div className="relative" ref={langDropdownRef}>
            <button
              type="button"
              id="language-selector-btn"
              onClick={() => {
                setIsLangOpen((prev) => !prev);
                setIsHubsOpen(false);
              }}
              aria-expanded={isLangOpen}
              className="flex items-center gap-1 px-2.5 min-h-[36px] rounded-lg text-xs font-semibold text-[#2D281E] bg-[#FFFFFF] hover:bg-[#F4ECE0] border border-[#DCD3C1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Change Global Language"
            >
              <span className="text-sm">{activeLangConfig.flag}</span>
              <span className="hidden 2xl:inline">{activeLangConfig.nativeName}</span>
              <ChevronDown className="w-3 h-3 text-[#786F5E]" />
            </button>

            {isLangOpen && (
              <div className="absolute right-0 mt-1.5 w-44 rounded-2xl bg-[#FFFFFF] border border-[#DECDB3] shadow-xl py-1 z-50 animate-fade-in text-xs">
                <div className="px-3 py-1.5 text-[10px] font-bold text-[#8C826E] uppercase border-b border-[#F0E6D8] bg-[#FAF7F2]">
                  Select Language (ভাষা)
                </div>
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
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

          {/* Crisis Helpline Quick Access (Desktop) */}
          <button
            type="button"
            id="crisis-help-btn"
            onClick={onOpenCrisis}
            title="Life Safety & Crisis Helplines"
            className="hidden sm:flex items-center gap-1.5 px-2.5 min-h-[36px] rounded-lg text-xs font-medium text-[#7E2D2D] bg-[#FDF2F2] hover:bg-[#FBE4E4] border border-[#F1C8C8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-[#B83E3E]" />
            <span className="hidden 2xl:inline">
              {getTranslation('helpline', currentLanguage)}
            </span>
          </button>

          {/* Export Full Conversation PDF */}
          {messageCount > 0 && onExportFullChat && (
            <button
              type="button"
              id="export-full-chat-btn"
              onClick={onExportFullChat}
              disabled={isExportingFullChat}
              title="Download Full Transcript PDF (Zero Cut-off)"
              className="relative overflow-hidden px-2.5 min-h-[36px] rounded-lg text-xs font-semibold text-[#14342B] bg-[#E2ECE5] hover:bg-[#D3E2D7] border border-[#BFD5C6] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-90"
            >
              {isExportingFullChat && (
                <div
                  className="absolute inset-0 bg-[#855D28]/20 transition-all duration-300 pointer-events-none"
                  style={{ width: `${fullChatExportProgress?.percent || 20}%` }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {isExportingFullChat ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#14342B]" />
                    <span className="tabular-nums font-mono text-[11px]">
                      {fullChatExportProgress?.percent || 0}%
                    </span>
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

          {/* In-App PWA Install Button */}
          <PWAInstallButton />

          {/* Reset Dialogue */}
          {messageCount > 0 && (
            <button
              type="button"
              id="reset-chat-btn"
              onClick={onResetChat}
              title="Start a new reflection"
              className="px-2 sm:px-2.5 min-h-[36px] rounded-lg text-xs font-medium text-[#5E6458] hover:text-[#1F2922] hover:bg-[#ECE6DA] transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden 2xl:inline">
                {getTranslation('reset', currentLanguage)}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
});
