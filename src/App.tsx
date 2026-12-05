import React, { useState, useRef, useEffect, useCallback, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { ChatMessageView } from './components/ChatMessageView';
import { ScenarioSelector } from './components/ScenarioSelector';
import { DivisionSwitcher } from './components/DivisionSwitcher';
import { InputBar } from './components/InputBar';
import { CrisisBanner } from './components/CrisisBanner';
import { ISLAMIC_SPECIALTIES } from './data/specialtiesData';
import { SavedKnowledgeBookmark, loadSavedBookmarks, addBookmark, removeBookmark } from './utils/bookmarks';
import { ChatMessage, PromptTemplate, AppDivision, GlobalLanguage, ThinkingPowerMode, AttachedImage, ChatSession, UniversityStudentProfile } from './types';
import { loadStudentProfile } from './utils/universityStorage';
import type { PdfProgressUpdate } from './utils/pdfExport';
import { getTranslation } from './utils/i18n';
import { safeFetchJson } from './utils/safeFetch';
import { apiUrl } from './utils/apiUrl';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  loadChatSessions,
  saveOrUpdateSession,
  createNewSession,
  getCurrentSessionId,
  saveCurrentSessionId,
} from './utils/chatHistory';
import { BookOpen, ShieldAlert, Sparkles, GraduationCap, Compass, Scale, Atom, BrainCircuit, FileDown, Loader2, CheckCircle2, Mic, Globe2, Layers, History, Plus } from 'lucide-react';

const SakinahModal = lazy(() => import('./components/SakinahModal').then((m) => ({ default: m.SakinahModal })));
const ScholarlyMethodologyModal = lazy(() => import('./components/ScholarlyMethodologyModal').then((m) => ({ default: m.ScholarlyMethodologyModal })));
const CrisisHelpModal = lazy(() => import('./components/CrisisHelpModal').then((m) => ({ default: m.CrisisHelpModal })));
const DawahAcademyModal = lazy(() => import('./components/DawahAcademyModal').then((m) => ({ default: m.DawahAcademyModal })));
const TruthOfIslamModal = lazy(() => import('./components/TruthOfIslamModal').then((m) => ({ default: m.TruthOfIslamModal })));
const ComparativeReligionModal = lazy(() => import('./components/ComparativeReligionModal').then((m) => ({ default: m.ComparativeReligionModal })));
const ScienceAndReasonModal = lazy(() => import('./components/ScienceAndReasonModal').then((m) => ({ default: m.ScienceAndReasonModal })));
const HikmahDawahModal = lazy(() => import('./components/HikmahDawahModal').then((m) => ({ default: m.HikmahDawahModal })));
const LiveVoiceDawahModal = lazy(() => import('./components/LiveVoiceDawahModal').then((m) => ({ default: m.LiveVoiceDawahModal })));
const PeaceOfIslamGlobalModal = lazy(() => import('./components/PeaceOfIslamGlobalModal').then((m) => ({ default: m.PeaceOfIslamGlobalModal })));
const InternationalDawahModal = lazy(() => import('./components/InternationalDawahModal').then((m) => ({ default: m.InternationalDawahModal })));
const SpecialtiesHubModal = lazy(() => import('./components/SpecialtiesHubModal').then((m) => ({ default: m.SpecialtiesHubModal })));
const IslamicUniversityModal = lazy(() => import('./components/IslamicUniversityModal').then((m) => ({ default: m.IslamicUniversityModal })));
const ChatHistoryModal = lazy(() => import('./components/ChatHistoryModal').then((m) => ({ default: m.ChatHistoryModal })));
const SavedKnowledgeModal = lazy(() => import('./components/SavedKnowledgeModal').then((m) => ({ default: m.SavedKnowledgeModal })));

const CRISIS_TRIGGER_WORDS = [
  'suicide',
  'kill myself',
  'end my life',
  'want to die',
  'harm myself',
  'cutting myself',
  'abuse',
  'domestic violence',
];

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [attachedImages, setAttachedImages] = useState<AttachedImage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showCrisisBanner, setShowCrisisBanner] = useState(false);
  const [activeDivision, setActiveDivision] = useState<AppDivision>('common');
  const [currentLanguage, setCurrentLanguage] = useState<GlobalLanguage>('bn');
  const [thinkingMode, setThinkingMode] = useState<ThinkingPowerMode>('deep');
  const [isExportingFullChat, setIsExportingFullChat] = useState(false);
  const [fullChatExportProgress, setFullChatExportProgress] = useState<PdfProgressUpdate | null>(null);
  const [fullChatExportSuccess, setFullChatExportSuccess] = useState(false);

  // Chat History & Persistence State
  const [sessions, setSessions] = useState<ChatSession[]>(() => loadChatSessions());
  const [currentSessionId, setCurrentSessionId] = useState<string>(() => {
    const existingId = getCurrentSessionId();
    const allSessions = loadChatSessions();
    if (existingId && allSessions.some((s) => s.id === existingId)) {
      return existingId;
    }
    const initialSession = allSessions[0] || createNewSession('common', 'bn');
    return initialSession.id;
  });
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);
  const [bookmarks, setBookmarks] = useState<SavedKnowledgeBookmark[]>(() => loadSavedBookmarks());

  // Modals state
  const [isMethodologyOpen, setIsMethodologyOpen] = useState(false);
  const [isSakinahOpen, setIsSakinahOpen] = useState(false);
  const [isCrisisOpen, setIsCrisisOpen] = useState(false);
  const [isAcademyOpen, setIsAcademyOpen] = useState(false);
  const [isTruthOpen, setIsTruthOpen] = useState(false);
  const [isComparativeOpen, setIsComparativeOpen] = useState(false);
  const [isScienceOpen, setIsScienceOpen] = useState(false);
  const [isHikmahOpen, setIsHikmahOpen] = useState(false);
  const [isVoiceDawahOpen, setIsVoiceDawahOpen] = useState(false);
  const [isPeaceOfIslamOpen, setIsPeaceOfIslamOpen] = useState(false);
  const [isGlobalDawahOpen, setIsGlobalDawahOpen] = useState(false);
  const [isSpecialtiesOpen, setIsSpecialtiesOpen] = useState(false);
  const [isUniversityOpen, setIsUniversityOpen] = useState(false);
  const [activeSpecialtyId, setActiveSpecialtyId] = useState<string | null>(null);
  const [voiceInitialTopic, setVoiceInitialTopic] = useState('');
  const [universityProfile, setUniversityProfile] = useState<UniversityStudentProfile>(() => loadStudentProfile());

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollRafRef = useRef<number | null>(null);

  useEffect(() => {
    if (messages.length === 0) return;
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      messagesEndRef.current?.scrollIntoView({
        behavior: isLoading ? 'auto' : 'smooth',
        block: 'end',
      });
    });
    return () => {
      if (scrollRafRef.current !== null) {
        cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = null;
      }
    };
  }, [messages, isLoading]);

  // Sync document language and text direction for RTL languages (Arabic/Urdu)
  useEffect(() => {
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir =
      currentLanguage === 'ar' || currentLanguage === 'ur' ? 'rtl' : 'ltr';
  }, [currentLanguage]);

  // Hydrate initial messages from saved session if available
  useEffect(() => {
    const allSessions = loadChatSessions();
    const found = allSessions.find((s) => s.id === currentSessionId);
    if (found && found.messages && found.messages.length > 0 && messages.length === 0) {
      setMessages(found.messages);
      setActiveDivision(found.division || 'common');
      if (found.language) setCurrentLanguage(found.language);
      if (found.specialtyId !== undefined) setActiveSpecialtyId(found.specialtyId);
    }
  }, []);

  // Auto-save active conversation to chat history (deferred while streaming to avoid localStorage UI stalls)
  useEffect(() => {
    if (messages.length === 0) return;
    const persistSession = () => {
      const { sessions: updatedSessions } = saveOrUpdateSession(
        currentSessionId,
        messages,
        activeDivision,
        currentLanguage,
        activeSpecialtyId
      );
      setSessions(updatedSessions);
    };
    if (!isLoading) {
      persistSession();
      return;
    }
    const timer = setTimeout(persistSession, 1200);
    return () => clearTimeout(timer);
  }, [messages, activeDivision, currentLanguage, activeSpecialtyId, currentSessionId, isLoading]);

  const handleExportFullConversation = async () => {
    if (messages.length === 0 || isExportingFullChat) return;
    setIsExportingFullChat(true);
    setFullChatExportProgress({ stage: 'উদ্যোগ নেওয়া হচ্ছে...', percent: 10 });
    try {
      const { exportConversationToPdf } = await import('./utils/pdfExport');
      const firstUserMsg = messages.find((m) => m.role === 'user')?.content || '';
      const sessionTitle = firstUserMsg
        ? `ইসলামিক সংলাপ ও গবেষণা: ${firstUserMsg.slice(0, 40)}`
        : 'ইসলামিক গবেষণা ও প্রশ্নোত্তর অধিবেশন';

      await exportConversationToPdf({
        messages,
        division: activeDivision,
        sessionTitle,
        timestamp: Date.now(),
        onProgress: (progress) => {
          setFullChatExportProgress(progress);
        },
      });
      setFullChatExportSuccess(true);
      setTimeout(() => setFullChatExportSuccess(false), 3500);
    } catch (err) {
      console.error('Failed to export conversation to PDF:', err);
    } finally {
      setIsExportingFullChat(false);
      setFullChatExportProgress(null);
    }
  };

  // Check if user input has self-harm / crisis signs
  const checkForCrisisIntent = (text: string) => {
    const lower = text.toLowerCase();
    return CRISIS_TRIGGER_WORDS.some((word) => lower.includes(word));
  };

  const handleSendMessage = async (textToSend?: string, imagesToSend?: AttachedImage[], overrideThinkingMode?: ThinkingPowerMode) => {
    const userText = (textToSend || input).trim();
    const currentImages = imagesToSend || attachedImages;
    if ((!userText && currentImages.length === 0) || isLoading) return;

    if (userText && checkForCrisisIntent(userText)) {
      setShowCrisisBanner(true);
    }

    const activeThinkingMode: ThinkingPowerMode = overrideThinkingMode || thinkingMode;
    const uniqueSuffix = Math.random().toString(36).slice(2, 7);

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}-${uniqueSuffix}`,
      role: 'user',
      content: userText,
      images: currentImages.length > 0 ? [...currentImages] : undefined,
      timestamp: Date.now(),
      division: activeDivision,
      specialtyId: activeSpecialtyId || undefined,
    };

    const newHistory = [...messages, userMessage];
    setMessages(newHistory);
    setInput('');
    setAttachedImages([]);
    setIsLoading(true);

    const assistantPlaceholderId = `assistant-${Date.now()}-${uniqueSuffix}`;
    const initialAssistantMessage: ChatMessage = {
      id: assistantPlaceholderId,
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
      division: activeDivision,
      specialtyId: activeSpecialtyId || undefined,
      associatedQuestion:
        userText ||
        (currentImages.length > 0 ? 'সংযুক্ত চিত্র বা ক্যালিগ্রাফির প্রজ্ঞাপূর্ণ বিশ্লেষণ' : undefined),
      thinkingProcess: '',
      isThinkingActive: true,
      thinkingMode: activeThinkingMode,
    };

    setMessages([...newHistory, initialAssistantMessage]);

    const sseWatchdogController = new AbortController();
    let answerTimeoutId: ReturnType<typeof setTimeout> | null = null;

    try {
      let receivedAnyAnswerToken = false;
      const clientWatchdogMs =
        activeThinkingMode === 'ultra' ? 36000 : activeThinkingMode === 'standard' ? 24000 : 30000;
      answerTimeoutId = setTimeout(() => {
        if (!receivedAnyAnswerToken && !sseWatchdogController.signal.aborted) {
          sseWatchdogController.abort();
        }
      }, clientWatchdogMs);

      const response = await fetch(apiUrl('/api/chat'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: sseWatchdogController.signal,
        body: JSON.stringify({
          messages: newHistory.map((m) => ({
            role: m.role,
            content: m.content,
            images: m.images,
          })),
          division: activeDivision,
          language: currentLanguage,
          thinkingMode: activeThinkingMode,
          specialtyId: activeSpecialtyId || undefined,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || contentType.includes('text/html')) {
        throw new Error(`Server returned ${response.status} (${contentType || 'unknown content-type'})`);
      }

      if (!response.body) {
        throw new Error('No readable response stream received.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedText = '';
      let accumulatedThought = '';
      let sseBuffer = '';
      let streamFinished = false;
      let latestModel: string | undefined;
      let latestSwitched: boolean | undefined;
      let latestThinkingDone = false;
      let latestThinkingDuration: number | undefined;
      let latestThinkingMode: ThinkingPowerMode = activeThinkingMode;
      let pendingFrameId: number | null = null;
      let hasPendingPatch = false;

      const applyStreamPatch = () => {
        pendingFrameId = null;
        if (!hasPendingPatch) return;
        hasPendingPatch = false;
        const snapshotText = accumulatedText;
        const snapshotThought = accumulatedThought;
        const snapshotModel = latestModel;
        const snapshotSwitched = latestSwitched;
        const snapshotThinkingDone = latestThinkingDone;
        const snapshotThinkingDuration = latestThinkingDuration;
        const snapshotThinkingMode = latestThinkingMode;

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantPlaceholderId
              ? {
                  ...msg,
                  content: snapshotText,
                  thinkingProcess: snapshotThought,
                  modelUsed: snapshotModel || msg.modelUsed,
                  switchedDueToTraffic: snapshotSwitched ?? msg.switchedDueToTraffic,
                  isThinkingActive: !snapshotThinkingDone && !snapshotText,
                  thinkingDurationSeconds:
                    snapshotThinkingDuration !== undefined
                      ? snapshotThinkingDuration
                      : msg.thinkingDurationSeconds,
                  thinkingMode: snapshotThinkingMode || msg.thinkingMode,
                }
              : msg
          )
        );
      };

      const scheduleStreamPatch = () => {
        hasPendingPatch = true;
        if (pendingFrameId === null) {
          pendingFrameId = requestAnimationFrame(applyStreamPatch);
        }
      };

      const processSseLine = (line: string) => {
        const trimmed = line.trim();
        if (!trimmed.startsWith('data: ')) return;
        const dataStr = trimmed.slice(6);
        if (dataStr === '[DONE]') {
          streamFinished = true;
          return;
        }
        let streamFatalError: string | null = null;
        try {
          const parsed = JSON.parse(dataStr);
          if (parsed.thought) {
            accumulatedThought += parsed.thought;
            if (parsed.thinkingMode) latestThinkingMode = parsed.thinkingMode;
            scheduleStreamPatch();
          }
          if (parsed.thinkingDone) {
            latestThinkingDone = true;
            if (parsed.thinkingDurationSeconds !== undefined) {
              latestThinkingDuration = parsed.thinkingDurationSeconds;
            }
            if (parsed.thinkingMode) latestThinkingMode = parsed.thinkingMode;
            scheduleStreamPatch();
          }
          if (parsed.text) {
            if (!receivedAnyAnswerToken) {
              receivedAnyAnswerToken = true;
              if (answerTimeoutId) {
                clearTimeout(answerTimeoutId);
                answerTimeoutId = null;
              }
            }
            accumulatedText += parsed.text;
            latestThinkingDone = true;
            if (parsed.model) latestModel = parsed.model;
            if (parsed.switched !== undefined) latestSwitched = parsed.switched;
            if (parsed.thinkingMode) latestThinkingMode = parsed.thinkingMode;
            scheduleStreamPatch();
          } else if (parsed.error) {
            if (!accumulatedText.trim() && !accumulatedThought.trim()) {
              streamFatalError = parsed.error;
            } else {
              const notice = parsed.error;
              accumulatedText = `${accumulatedText}\n\n*[বিজ্ঞপ্তি: ${notice}]*`;
              latestThinkingDone = true;
              scheduleStreamPatch();
            }
          }
        } catch {
          // ignore malformed event payload
        }

        if (streamFatalError) {
          throw new Error(streamFatalError);
        }
      };

      try {
        while (!streamFinished) {
          const { value, done } = await reader.read();
          if (done) {
            sseBuffer += decoder.decode();
            if (sseBuffer.trim()) {
              processSseLine(sseBuffer);
            }
            break;
          }

          sseBuffer += decoder.decode(value, { stream: true });
          const lines = sseBuffer.split('\n');
          sseBuffer = lines.pop() ?? '';

          for (const line of lines) {
            processSseLine(line);
            if (streamFinished) break;
          }
        }
      } finally {
        if (pendingFrameId !== null) {
          cancelAnimationFrame(pendingFrameId);
          pendingFrameId = null;
        }
        applyStreamPatch();
      }

      if (answerTimeoutId) {
        clearTimeout(answerTimeoutId);
        answerTimeoutId = null;
      }

      if (!accumulatedText.trim()) {
        throw new Error('Empty stream response; attempting fast multi-tier sync recovery.');
      }
    } catch (err: unknown) {
      if (answerTimeoutId) {
        clearTimeout(answerTimeoutId);
        answerTimeoutId = null;
      }
      console.error('Error during chat stream:', err);
      try {
        const fallbackData = await safeFetchJson(apiUrl('/api/chat-sync'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          timeoutMs: 18000,
          body: JSON.stringify({
            messages: newHistory.map((m) => ({
              role: m.role,
              content: m.content,
              images: m.images,
            })),
            division: activeDivision,
            language: currentLanguage,
            thinkingMode: 'standard',
            specialtyId: activeSpecialtyId || undefined,
          }),
        });
        if (fallbackData.text) {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantPlaceholderId
                ? {
                    ...msg,
                    content: fallbackData.text,
                    thinkingProcess: fallbackData.thought || msg.thinkingProcess,
                    thinkingDurationSeconds: fallbackData.thinkingDurationSeconds || 1.2,
                    thinkingMode: fallbackData.thinkingMode || activeThinkingMode,
                    isThinkingActive: false,
                    modelUsed: fallbackData.model || 'High-Availability Tier',
                    switchedDueToTraffic: true,
                  }
                : msg
            )
          );
        } else {
          throw new Error(fallbackData.error || 'Failed to generate guidance.');
        }
      } catch (fallbackErr: unknown) {
        const rawMsg =
          fallbackErr instanceof Error
            ? fallbackErr.message
            : 'Spiritual guidance connection interrupted.';
        const userFriendly =
          rawMsg.includes('503') || rawMsg.includes('429') || rawMsg.includes('high demand') || rawMsg.includes('UNAVAILABLE')
            ? 'এআই সার্ভার বর্তমানে ব্যস্ত বা দৈনিক কোটা পূর্ণ হয়েছে (Quota exceeded or High demand). অনুগ্রহ করে আগামীকাল অথবা কয়েক ঘণ্টা পর পুনরায় চেষ্টা করুন।'
            : rawMsg;
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantPlaceholderId
              ? {
                  ...msg,
                  content: `${userFriendly}`,
                  isThinkingActive: false,
                }
              : msg
          )
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPrompt = (prompt: PromptTemplate) => {
    handleSendMessage(prompt.prompt);
  };

  const handleExplainSimply = useCallback((topic: string) => {
    const prompt = `[💡 সহজ ভাষায় ব্যাখ্যা ও উদাহরণ মোড]:\n"${topic}"\n\n(অনুগ্রহ করে কোনো জটিল বা দুর্বোধ্য পরিভাষা ছাড়া, একদম সহজ প্রাঞ্জল বাংলা ও প্রাত্যহিক জীবনের বাস্তব উপমা দিয়ে যেকোনো সাধারণ মানুষ ও অমুসলিম যাতে সহজে বুঝতে পারে সেভাবে বুঝিয়ে বলুন)`;
    handleSendMessage(prompt);
  }, [handleSendMessage]);

  const handleOpenVoiceDawah = useCallback((topic?: string) => {
    setVoiceInitialTopic(topic || '');
    setIsVoiceDawahOpen(true);
  }, []);

  const handleSelectSession = (session: ChatSession) => {
    setCurrentSessionId(session.id);
    setMessages(session.messages || []);
    setActiveDivision(session.division || 'common');
    if (session.language) setCurrentLanguage(session.language);
    setActiveSpecialtyId(session.specialtyId || null);
    saveCurrentSessionId(session.id);
  };

  const handleNewChat = () => {
    const newSession = createNewSession(activeDivision, currentLanguage, activeSpecialtyId);
    setCurrentSessionId(newSession.id);
    setMessages([]);
    setInput('');
    setAttachedImages([]);
    setShowCrisisBanner(false);
    setSessions((prev) => [newSession, ...prev.filter((s) => s.id !== newSession.id)]);
  };

  const handleResetChat = () => {
    handleNewChat();
  };

  // Active specialty computation
  const activeSpecialty =
    ISLAMIC_SPECIALTIES.find((s) => s.id === activeSpecialtyId) || null;

  // Get last assistant message text for live voice playback if needed
  const lastAssistantMessage = messages
    .filter((m) => m.role === 'assistant')
    .slice(-1)[0]?.content;

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#242724]">
      {/* Top Navbar */}
      <Navbar
        onOpenMethodology={() => setIsMethodologyOpen(true)}
        onOpenSakinah={() => setIsSakinahOpen(true)}
        onOpenCrisis={() => setIsCrisisOpen(true)}
        onOpenAcademy={() => setIsAcademyOpen(true)}
        onOpenTruth={() => setIsTruthOpen(true)}
        onOpenComparative={() => setIsComparativeOpen(true)}
        onOpenScience={() => setIsScienceOpen(true)}
        onOpenHikmah={() => setIsHikmahOpen(true)}
        onOpenUniversity={() => setIsUniversityOpen(true)}
        universityDay={universityProfile.currentDay}
        universityStreak={universityProfile.streakDays}
        universityCgpa={universityProfile.cumulativeCgpa}
        onOpenSpecialties={() => setIsSpecialtiesOpen(true)}
        activeSpecialtyTitle={activeSpecialty ? activeSpecialty.titleBn : null}
        onOpenHistory={() => setIsHistoryOpen(true)}
        historyCount={sessions.length}
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
        bookmarkCount={bookmarks.length}
        onNewChat={handleNewChat}
        onOpenVoiceDawah={() => handleOpenVoiceDawah()}
        onOpenPeaceOfIslam={() => setIsPeaceOfIslamOpen(true)}
        onOpenGlobalDawah={() => setIsGlobalDawahOpen(true)}
        onResetChat={handleResetChat}
        onExportFullChat={handleExportFullConversation}
        isExportingFullChat={isExportingFullChat}
        fullChatExportProgress={fullChatExportProgress}
        messageCount={messages.length}
        activeDivision={activeDivision}
        onSelectDivision={setActiveDivision}
        currentLanguage={currentLanguage}
        onSelectLanguage={setCurrentLanguage}
        thinkingMode={thinkingMode}
        onSelectThinkingMode={setThinkingMode}
      />

      {/* Compassionate Crisis Banner if detected */}
      {showCrisisBanner && (
        <CrisisBanner
          onOpenCrisisModal={() => setIsCrisisOpen(true)}
          onDismiss={() => setShowCrisisBanner(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col justify-between">
        {messages.length === 0 ? (
          /* Welcome View */
          <div className="my-auto py-4 sm:py-6">
            {/* Division Switcher Component */}
            <DivisionSwitcher
              activeDivision={activeDivision}
              onSelectDivision={setActiveDivision}
              messageCount={messages.length}
            />

            {/* Spiritual Invitation Calligraphy Card */}
            <div className="text-center max-w-2xl mx-auto mb-8 bg-[#FFFFFF] border border-[#EAE2D2] rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#14342B] text-[#D8C7A5] flex items-center justify-center mb-4 shadow-sm">
                <BookOpen className="w-6 h-6 text-[#E6D4B8]" />
              </div>

              <div className="font-arabic text-xl sm:text-2xl text-[#183B2B] leading-loose mb-2">
                ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ
              </div>
              <p className="font-serif italic text-xs sm:text-sm text-[#6C6353] mb-4">
                {getTranslation('welcomeTranslation', currentLanguage)}
              </p>

              <div className="h-px w-24 mx-auto bg-[#E8DEC8] mb-4" />

              <p className="text-xs sm:text-sm text-[#464A40] leading-relaxed max-w-lg mx-auto">
                {getTranslation(
                  activeDivision === 'dayee' ? 'welcomeDescDayee' : 'welcomeDescCommon',
                  currentLanguage
                )}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setIsSpecialtiesOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#14342B] via-[#1E4D3E] to-[#14342B] text-[#FAF7F0] hover:from-[#1A4438] hover:to-[#1A4438] border border-[#2B6654] font-bold transition-all cursor-pointer shadow-sm ring-1 ring-[#D8C7A5]/50 hover:scale-102"
                >
                  <Layers className="w-4 h-4 text-[#E6D4B8]" />
                  <span>🏛️ ১৪টি শাস্ত্রীয় অনুষদ ও বিশেষায়ন (Islamic Specialties Hub)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsHistoryOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF4E6] text-[#6C5328] hover:bg-[#F2E8D2] border border-[#E0C9A6] font-bold transition-all cursor-pointer shadow-xs"
                >
                  <History className="w-3.5 h-3.5 text-[#855D28]" />
                  <span>📜 সংরক্ষিত চ্যাট ইতিহাস ({sessions.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsGlobalDawahOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#14342B] text-[#E6D4B8] hover:bg-[#1C463A] border border-[#2B6654] font-bold transition-all cursor-pointer shadow-xs"
                >
                  <Globe2 className="w-3.5 h-3.5 text-[#E6D4B8]" />
                  <span>🌍 আন্তর্জাতিক দাওয়াহ ও শাহাদাহ্ কেন্দ্র (Global Dawah Hub)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenVoiceDawah()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#14342B] text-[#FAF7F0] hover:bg-[#1C463A] border border-[#2B6654] font-bold transition-all cursor-pointer shadow-xs animate-pulse"
                >
                  <Mic className="w-3.5 h-3.5 text-[#E6D4B8]" />
                  <span>🎙️ লাইভ ভয়েস দাওয়াহ রুম</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsHikmahOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF4E6] text-[#855D28] hover:bg-[#F2E8D2] border border-[#E0C9A6] font-semibold transition-colors cursor-pointer shadow-2xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#B88728]" />
                  <span>হিকমাহ দাওয়াহ মোড (Hikmah Dawah Mode)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsAcademyOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E2ECE5] text-[#14342B] hover:bg-[#D4E3D8] border border-[#BFD4C6] font-semibold transition-colors cursor-pointer shadow-2xs"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-[#183B2B]" />
                  <span>দাঈ একাডেমি ও প্রশিক্ষণ কেন্দ্র</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsComparativeOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E7EFE9] text-[#183B2B] hover:bg-[#D9E6DD] border border-[#BFD5C6] font-semibold transition-colors cursor-pointer shadow-2xs"
                >
                  <Scale className="w-3.5 h-3.5 text-[#183B2B]" />
                  <span>তুলনামূলক ধর্মতত্ত্ব ও সত্যের মানদণ্ড</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsScienceOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E8F0EA] text-[#14342B] hover:bg-[#DAE6DC] border border-[#BBD2C2] font-semibold transition-colors cursor-pointer shadow-2xs"
                >
                  <Atom className="w-3.5 h-3.5 text-[#1E5642]" />
                  <span>বিজ্ঞান, কুরআন ও গভীর চিন্তাশক্তি</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsTruthOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF2E3] text-[#654316] hover:bg-[#F2E5CE] border border-[#E8D6B7] font-semibold transition-colors cursor-pointer shadow-2xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#885A1D]" />
                  <span>অমুসলিমদের সত্য উপলব্ধি (Truth of Islam)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsMethodologyOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF6EE] text-[#554E41] hover:bg-[#F2ECE0] border border-[#DED5C5] font-medium transition-colors cursor-pointer"
                >
                  উসূলে ফিকহ্ ও ৪ মাজহাব →
                </button>
              </div>

              {activeSpecialty && (
                <div className="mt-4 pt-3 border-t border-[#EAE2D2] flex flex-wrap items-center justify-between gap-2 text-xs bg-[#FAF8F3] px-3.5 py-2 rounded-xl">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#183B2B] animate-pulse" />
                    <span className="font-bold text-[#183B2B]">
                      সক্রিয় অনুষদ: {activeSpecialty.titleBn}
                    </span>
                    <span className="font-arabic text-[#8A7963] hidden sm:inline">
                      ({activeSpecialty.arabicTitle})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsSpecialtiesOpen(true)}
                      className="text-[11px] font-semibold text-[#183B2B] underline hover:text-[#14342B] cursor-pointer"
                    >
                      পরিবর্তন
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSpecialtyId(null)}
                      className="text-[11px] font-semibold text-[#A33C3C] hover:underline cursor-pointer"
                    >
                      রিসেট
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Scenario Pathways */}
            <ScenarioSelector
              onSelectPrompt={handleSelectPrompt}
              isLoading={isLoading}
              activeDivision={activeDivision}
              onSelectDivision={setActiveDivision}
            />

            {/* Mufti Boundary Explanatory Banner */}
            <div className="mt-6 p-4 rounded-2xl bg-[#F8F5EE] border border-[#E5DEC9] flex items-start gap-3 text-xs text-[#635E52] leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-[#8C693E] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#3F3B32]">Educational Guidance &amp; Mufti Boundary:</strong>{' '}
                This platform provides general scholarly context, comparative religion training, and spiritual reflection. It does not issue binding individual legal decrees (Fatawa) for personal marriage, divorce (Talaq), inheritance, or binding judicial contracts. Please consult a qualified local scholar for personal legal determinations.
              </div>
            </div>
          </div>
        ) : (
          /* Ongoing Conversation View */
          <div className="py-2">
            {/* Quick Context & Division Bar */}
            <div className="mb-4 pb-3 border-b border-[#EDE6D8] flex flex-wrap items-center justify-between gap-2 text-xs text-[#7A7467]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2E7855] animate-pulse" />
                <span className="font-semibold text-[#183B2B]">
                  {activeDivision === 'dayee' ? 'দাঈ একাডেমি প্রশিক্ষণ বিভাগ' : 'সার্বজনীন জিজ্ঞাসা ও হেদায়াত বিভাগ'}
                </span>
                <span className="text-[#B3A997]">•</span>
                <button
                  type="button"
                  onClick={() => setActiveDivision(activeDivision === 'common' ? 'dayee' : 'common')}
                  className="text-xs text-[#7A521D] hover:underline font-semibold cursor-pointer"
                >
                  {activeDivision === 'common' ? 'দাঈ প্রশিক্ষণে সুইচ করুন →' : 'সার্বজনীনে সুইচ করুন →'}
                </button>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleOpenVoiceDawah()}
                  className="flex items-center gap-1 text-[#14342B] font-bold bg-[#E6F0EA] px-2 py-0.5 rounded-lg border border-[#BDD6C5] hover:bg-[#D5E6DC]"
                >
                  <Mic className="w-3.5 h-3.5 text-[#1D5E3C]" />
                  <span>লাইভ ভয়েস দাওয়াহ</span>
                </button>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E5ECE7] text-[#14342B] border border-[#BFD4C6] text-[10px] font-semibold">
                  <BrainCircuit className="w-3 h-3 text-[#1E5642]" />
                  {thinkingMode === 'ultra'
                    ? 'Ultra Thinking'
                    : thinkingMode === 'deep'
                    ? 'Deep Reasoning'
                    : 'Standard Speed'}
                </span>
                <button
                  type="button"
                  onClick={() => setIsAcademyOpen(true)}
                  className="flex items-center gap-1 text-[#183B2B] hover:underline"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>দাঈ একাডেমি</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsScienceOpen(true)}
                  className="flex items-center gap-1 text-[#14342B] hover:underline font-medium"
                >
                  <Atom className="w-3.5 h-3.5 text-[#1E5642]" />
                  <span>বিজ্ঞান ও যুক্তি</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsComparativeOpen(true)}
                  className="flex items-center gap-1 text-[#183B2B] hover:underline"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>তুলনামূলক</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsTruthOpen(true)}
                  className="flex items-center gap-1 text-[#654316] hover:underline"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>সত্যের আলো</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsSakinahOpen(true)}
                  className="flex items-center gap-1 text-[#2B5441] hover:underline"
                >
                  <Compass className="w-3 h-3" />
                  <span>সাকীনাহ</span>
                </button>
              </div>
            </div>

            {/* Session Action & PDF Export Bar */}
            <div className="mb-4 p-3 bg-[#FAF7F2] border border-[#E8DFC8] rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-2.5 text-xs text-[#585040]">
                <div className="w-6 h-6 rounded-lg bg-[#14342B] text-[#D8C7A5] flex items-center justify-center shrink-0">
                  <BookOpen className="w-3.5 h-3.5 text-[#E6D4B8]" />
                </div>
                <div>
                  <span className="font-semibold text-[#183B2B]">
                    ইসলামিক সংলাপ ও গবেষণা সেশন
                  </span>
                  <span className="text-[#8F8574] text-[11px] ml-2">
                    ({messages.filter((m) => m.role === 'user').length} টি প্রশ্ন • {messages.filter((m) => m.role === 'assistant').length} টি উত্তর)
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleNewChat}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EDE5D5] hover:bg-[#DDD3BF] text-[#183B2B] text-xs font-semibold transition-colors cursor-pointer"
                  title="নতুন একটি আলোচনা বা অধিবেশন শুরু করুন"
                >
                  <Plus className="w-3.5 h-3.5 text-[#183B2B]" />
                  <span>নতুন চ্যাট</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsHistoryOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EDE5D5] hover:bg-[#DDD3BF] text-[#183B2B] text-xs font-semibold transition-colors cursor-pointer"
                  title="সংরক্ষিত চ্যাট ইতিহাস দেখুন"
                >
                  <History className="w-3.5 h-3.5 text-[#855D28]" />
                  <span>ইতিহাস ({sessions.length})</span>
                </button>

                {fullChatExportSuccess && (
                  <span className="inline-flex items-center gap-1 text-xs text-[#1E6942] font-semibold animate-fade-in">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>PDF সংরক্ষিত হয়েছে!</span>
                  </span>
                )}
                <button
                  type="button"
                  id="export-conversation-pdf-btn"
                  onClick={handleExportFullConversation}
                  disabled={isExportingFullChat}
                  className="relative overflow-hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#14342B] hover:bg-[#1E4D3F] text-[#FAF7F0] text-xs font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-80"
                  title="সম্পূর্ণ কথোপকথনটি সুসজ্জিত ও প্রামাণিক A4 PDF হিসেবে সংরক্ষণ করুন (Zero Bottom Cut-off)"
                >
                  {isExportingFullChat && (
                    <div
                      className="absolute inset-0 bg-[#855D28]/30 transition-all duration-300 pointer-events-none"
                      style={{ width: `${fullChatExportProgress?.percent || 20}%` }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isExportingFullChat ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span className="font-mono text-[11px]">
                          {fullChatExportProgress?.percent || 0}%
                        </span>
                        <span>ডকুমেন্ট তৈরি হচ্ছে...</span>
                      </>
                    ) : (
                      <>
                        <FileDown className="w-3.5 h-3.5 text-[#E0C9A6]" />
                        <span>সম্পূর্ণ সেশন PDF এক্সপোর্ট</span>
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>

            {/* Messages list */}
            <div className="space-y-4">
              {messages.map((msg, index) => {
                // Find preceding user question if this is an assistant message
                const precedingQuestion =
                  msg.associatedQuestion ||
                  (msg.role === 'assistant' && index > 0 && messages[index - 1].role === 'user'
                    ? messages[index - 1].content
                    : undefined);

                const existingBookmark = bookmarks.find((b) => b.messageId === msg.id);

                return (
                  <ChatMessageView
                    key={msg.id}
                    message={msg}
                    isLatest={index === messages.length - 1}
                    questionText={precedingQuestion}
                    division={msg.division || activeDivision}
                    currentLanguage={currentLanguage}
                    onExplainSimply={handleExplainSimply}
                    onOpenVoiceDawah={handleOpenVoiceDawah}
                    onFastAnswer={(q) => handleSendMessage(q, undefined, 'standard')}
                    onBookmark={(m) => {
                      const updated = existingBookmark
                        ? removeBookmark(existingBookmark.id)
                        : addBookmark(m, precedingQuestion || 'ইসলামিক গবেষণা', activeDivision);
                      setBookmarks(updated);
                    }}
                    isBookmarked={Boolean(existingBookmark)}
                    onRetry={
                      precedingQuestion && !isLoading
                        ? () => handleSendMessage(precedingQuestion)
                        : undefined
                    }
                  />
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          </div>
        )}
      </main>

      {/* Active Specialty Floating Bar */}
      {activeSpecialty && (
        <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 mb-1.5 animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="px-3.5 py-2 rounded-2xl bg-[#14342B] text-[#FAF7F0] flex items-center justify-between text-xs shadow-md border border-[#2B6654]">
            <div className="flex items-center gap-2.5 truncate">
              <span className="w-2 h-2 rounded-full bg-[#E6D4B8] animate-pulse shrink-0" />
              <Layers className="w-3.5 h-3.5 text-[#E6D4B8] shrink-0" />
              <span className="font-bold text-[#E6D4B8] truncate">
                সক্রিয় শাস্ত্রীয় অনুষদ: {activeSpecialty.titleBn}
              </span>
              <span className="hidden md:inline text-[11px] font-arabic text-[#C5BBAA] truncate">
                ({activeSpecialty.arabicTitle})
              </span>
            </div>
            <div className="flex items-center gap-2.5 shrink-0 ml-2">
              <button
                type="button"
                onClick={() => setIsSpecialtiesOpen(true)}
                className="text-[11px] font-bold text-[#E6D4B8] hover:text-[#FFFFFF] underline cursor-pointer"
              >
                অনুষদ পরিবর্তন
              </button>
              <button
                type="button"
                onClick={() => setActiveSpecialtyId(null)}
                className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF7F0] flex items-center justify-center text-[10px] cursor-pointer transition-colors"
                title="অনুষদ রিসেট"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Input Bar Fixed at Bottom */}
      <InputBar
        input={input}
        setInput={setInput}
        attachedImages={attachedImages}
        onImagesChange={setAttachedImages}
        onSend={() => handleSendMessage()}
        isLoading={isLoading}
        thinkingMode={thinkingMode}
        onSelectThinkingMode={setThinkingMode}
      />

      {/* Lazy-Loaded Modals (mounted on demand for instant initial render & minimal memory) */}
      <Suspense fallback={null}>
        {isVoiceDawahOpen && (
          <LiveVoiceDawahModal
            isOpen={isVoiceDawahOpen}
            onClose={() => setIsVoiceDawahOpen(false)}
            onSendMessage={(text) => handleSendMessage(text)}
            initialTopic={voiceInitialTopic}
            activeDivision={activeDivision}
            isGenerating={isLoading}
            lastAssistantResponse={lastAssistantMessage}
            currentLanguage={currentLanguage}
            onSelectLanguage={setCurrentLanguage}
          />
        )}

        {isPeaceOfIslamOpen && (
          <PeaceOfIslamGlobalModal
            isOpen={isPeaceOfIslamOpen}
            onClose={() => setIsPeaceOfIslamOpen(false)}
            onSelectPrompt={(prompt) => handleSendMessage(prompt)}
            currentLanguage={currentLanguage}
            onSelectLanguage={setCurrentLanguage}
          />
        )}

        {isGlobalDawahOpen && (
          <InternationalDawahModal
            isOpen={isGlobalDawahOpen}
            onClose={() => setIsGlobalDawahOpen(false)}
            onSelectPrompt={(prompt) => handleSendMessage(prompt)}
            currentLanguage={currentLanguage}
            onSelectLanguage={setCurrentLanguage}
          />
        )}

        {isSpecialtiesOpen && (
          <SpecialtiesHubModal
            isOpen={isSpecialtiesOpen}
            onClose={() => setIsSpecialtiesOpen(false)}
            activeSpecialtyId={activeSpecialtyId}
            onSelectSpecialty={setActiveSpecialtyId}
            onSelectPrompt={(promptText) => {
              setInput(promptText);
              handleSendMessage(promptText);
            }}
          />
        )}

        {isUniversityOpen && (
          <IslamicUniversityModal
            isOpen={isUniversityOpen}
            onClose={() => setIsUniversityOpen(false)}
            onProfileChange={setUniversityProfile}
            onSelectPrompt={(promptText) => {
              setInput(promptText);
              handleSendMessage(promptText);
            }}
          />
        )}

        {isBookmarksOpen && (
          <SavedKnowledgeModal
            isOpen={isBookmarksOpen}
            onClose={() => setIsBookmarksOpen(false)}
            bookmarks={bookmarks}
            onBookmarksChange={setBookmarks}
          />
        )}

        {isHistoryOpen && (
          <ChatHistoryModal
            isOpen={isHistoryOpen}
            onClose={() => setIsHistoryOpen(false)}
            sessions={sessions}
            currentSessionId={currentSessionId}
            onSelectSession={handleSelectSession}
            onNewChat={handleNewChat}
            onSessionsChange={setSessions}
          />
        )}

        {isAcademyOpen && (
          <DawahAcademyModal
            isOpen={isAcademyOpen}
            onClose={() => setIsAcademyOpen(false)}
            onSelectPrompt={(promptText) => handleSendMessage(promptText)}
          />
        )}

        {isComparativeOpen && (
          <ComparativeReligionModal
            isOpen={isComparativeOpen}
            onClose={() => setIsComparativeOpen(false)}
            onSelectPrompt={(promptText) => handleSendMessage(promptText)}
          />
        )}

        {isScienceOpen && (
          <ScienceAndReasonModal
            isOpen={isScienceOpen}
            onClose={() => setIsScienceOpen(false)}
            onSelectPrompt={(promptText) => handleSendMessage(promptText)}
          />
        )}

        {isTruthOpen && (
          <TruthOfIslamModal
            isOpen={isTruthOpen}
            onClose={() => setIsTruthOpen(false)}
            onSelectPrompt={(promptText) => handleSendMessage(promptText)}
          />
        )}

        {isHikmahOpen && (
          <HikmahDawahModal
            isOpen={isHikmahOpen}
            onClose={() => setIsHikmahOpen(false)}
            onSelectPrompt={(promptText) => handleSendMessage(promptText)}
          />
        )}

        {isSakinahOpen && (
          <SakinahModal
            isOpen={isSakinahOpen}
            onClose={() => setIsSakinahOpen(false)}
          />
        )}

        {isMethodologyOpen && (
          <ScholarlyMethodologyModal
            isOpen={isMethodologyOpen}
            onClose={() => setIsMethodologyOpen(false)}
          />
        )}

        {isCrisisOpen && (
          <CrisisHelpModal
            isOpen={isCrisisOpen}
            onClose={() => setIsCrisisOpen(false)}
          />
        )}
      </Suspense>

      <OfflineIndicator />
    </div>
  );
}

