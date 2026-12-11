import React, { useState, useRef, useEffect, useCallback, useMemo, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { ChatMessageView } from './components/ChatMessageView';
import { ScenarioSelector } from './components/ScenarioSelector';
import { DivisionSwitcher } from './components/DivisionSwitcher';
import { InputBar } from './components/InputBar';
import { CrisisBanner } from './components/CrisisBanner';
import { ISLAMIC_SPECIALTIES } from './data/specialtiesData';
import { SavedKnowledgeBookmark, loadSavedBookmarks, addBookmark, removeBookmark } from './utils/bookmarks';
import { ChatMessage, PromptTemplate, AppDivision, GlobalLanguage, ThinkingPowerMode, AttachedImage, ChatSession, UniversityStudentProfile, WebSearchSource, WholeTimeMemoryItem } from './types';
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
  hydrateFullSessionsFromDb,
} from './utils/chatHistory';
import {
  loadWholeTimeMemories,
  loadWholeTimeMemoryEnabled,
  saveWholeTimeMemoryEnabled,
  hydrateWholeTimeMemoriesFromDb,
  distillMemoryFromExchange,
  buildWholeTimeMemoryContext,
} from './utils/wholeTimeMemory';
import { BookOpen, ShieldAlert, Sparkles, GraduationCap, Compass, Scale, Atom, BrainCircuit, Brain, FileDown, Loader2, CheckCircle2, Mic, Globe2, Layers, History, Plus, Heart, BookmarkCheck, HeartHandshake, ArrowRight } from 'lucide-react';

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
const WholeTimeMemoryModal = lazy(() => import('./components/WholeTimeMemoryModal').then((m) => ({ default: m.WholeTimeMemoryModal })));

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
  const [webSearchEnabled, setWebSearchEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('aidaee_web_search_enabled') === 'true';
    } catch {
      return false;
    }
  });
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
  const [isMemoryOpen, setIsMemoryOpen] = useState(false);
  const [wholeTimeMemories, setWholeTimeMemories] = useState<WholeTimeMemoryItem[]>(() =>
    loadWholeTimeMemories()
  );
  const [memoryEnabled, setMemoryEnabled] = useState<boolean>(() => loadWholeTimeMemoryEnabled());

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

  // Persist DeepSeek-style Web Search toggle
  useEffect(() => {
    try {
      localStorage.setItem('aidaee_web_search_enabled', String(webSearchEnabled));
    } catch {
      // ignore storage errors
    }
  }, [webSearchEnabled]);

  // Persist Whole-Time Memory enabled flag
  useEffect(() => {
    saveWholeTimeMemoryEnabled(memoryEnabled);
  }, [memoryEnabled]);

  // Hydrate initial messages from saved session & IndexedDB unlimited store if available
  useEffect(() => {
    let cancelled = false;
    const allSessions = loadChatSessions();
    const found = allSessions.find((s) => s.id === currentSessionId);
    if (found && found.messages && found.messages.length > 0 && messages.length === 0) {
      setMessages(found.messages);
      setActiveDivision(found.division || 'common');
      if (found.language) setCurrentLanguage(found.language);
      if (found.specialtyId !== undefined) setActiveSpecialtyId(found.specialtyId);
    }

    void hydrateFullSessionsFromDb().then((dbSessions) => {
      if (cancelled || !dbSessions || dbSessions.length === 0) return;
      if (dbSessions.length >= allSessions.length) {
        setSessions(dbSessions);
        const dbFound = dbSessions.find((s) => s.id === currentSessionId);
        if (dbFound && dbFound.messages?.length > (found?.messages?.length || 0)) {
          setMessages(dbFound.messages);
        }
      }
    });

    void hydrateWholeTimeMemoriesFromDb().then((dbMemories) => {
      if (!cancelled && dbMemories && dbMemories.length > 0) {
        setWholeTimeMemories(dbMemories);
      }
    });

    return () => {
      cancelled = true;
    };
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

  const handleExportFullConversation = useCallback(async () => {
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
  }, [messages, isExportingFullChat, activeDivision]);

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
    const shouldSearchWeb = Boolean(webSearchEnabled && userText.length > 0);
    const memoryRecall = memoryEnabled
      ? buildWholeTimeMemoryContext({
          queryText: userText,
          memories: wholeTimeMemories,
          sessions,
          currentSessionId,
          bookmarks,
        })
      : { promptContext: '', recalledLabels: [], matchedSessionCount: 0 };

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
      webSearchEnabled: shouldSearchWeb,
      isSearchingWeb: shouldSearchWeb,
      searchQueries: shouldSearchWeb ? [userText.slice(0, 140)] : undefined,
      recalledMemories:
        memoryRecall.recalledLabels.length > 0 ? memoryRecall.recalledLabels : undefined,
    };

    setMessages([...newHistory, initialAssistantMessage]);

    const sseWatchdogController = new AbortController();
    let answerTimeoutId: ReturnType<typeof setTimeout> | null = null;

    try {
      let receivedAnyAnswerToken = false;
      const clientWatchdogMs =
        activeThinkingMode === 'ultra' ? 50000 : activeThinkingMode === 'standard' ? 28000 : 40000;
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
          webSearch: shouldSearchWeb,
          wholeTimeMemory: memoryRecall.promptContext || undefined,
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
      let latestIsSearchingWeb = shouldSearchWeb;
      let latestSearchQueries: string[] | undefined = shouldSearchWeb ? [userText.slice(0, 140)] : undefined;
      let latestWebSources: WebSearchSource[] | undefined;
      let latestSearchDuration: number | undefined;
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
        const snapshotIsSearchingWeb = latestIsSearchingWeb;
        const snapshotSearchQueries = latestSearchQueries;
        const snapshotWebSources = latestWebSources;
        const snapshotSearchDuration = latestSearchDuration;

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
                  isSearchingWeb: snapshotIsSearchingWeb,
                  searchQueries: snapshotSearchQueries ?? msg.searchQueries,
                  webSources: snapshotWebSources ?? msg.webSources,
                  searchDurationSeconds:
                    snapshotSearchDuration !== undefined
                      ? snapshotSearchDuration
                      : msg.searchDurationSeconds,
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
          if (parsed.searchingWeb) {
            latestIsSearchingWeb = true;
            if (Array.isArray(parsed.searchQueries)) {
              latestSearchQueries = parsed.searchQueries;
            }
            scheduleStreamPatch();
          }
          if (parsed.searchDone) {
            latestIsSearchingWeb = false;
            if (Array.isArray(parsed.searchQueries)) {
              latestSearchQueries = parsed.searchQueries;
            }
            if (Array.isArray(parsed.webSources)) {
              latestWebSources = parsed.webSources;
            }
            if (parsed.searchDurationSeconds !== undefined) {
              latestSearchDuration = parsed.searchDurationSeconds;
            }
            scheduleStreamPatch();
          }
          if (parsed.thought) {
            latestIsSearchingWeb = false;
            accumulatedThought += parsed.thought;
            if (parsed.thinkingMode) latestThinkingMode = parsed.thinkingMode;
            scheduleStreamPatch();
          }
          if (parsed.thinkingDone) {
            latestIsSearchingWeb = false;
            latestThinkingDone = true;
            if (parsed.thinkingDurationSeconds !== undefined) {
              latestThinkingDuration = parsed.thinkingDurationSeconds;
            }
            if (parsed.thinkingMode) latestThinkingMode = parsed.thinkingMode;
            scheduleStreamPatch();
          }
          if (parsed.text) {
            latestIsSearchingWeb = false;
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
            latestIsSearchingWeb = false;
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

      if (memoryEnabled && userText && accumulatedText.trim()) {
        const updatedMem = distillMemoryFromExchange({
          userText,
          assistantText: accumulatedText,
          sessionId: currentSessionId,
          specialtyId: activeSpecialtyId || undefined,
          division: activeDivision,
        });
        setWholeTimeMemories(updatedMem);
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
          timeoutMs: 28000,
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
            webSearch: shouldSearchWeb,
            wholeTimeMemory: memoryRecall.promptContext || undefined,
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
                    isSearchingWeb: false,
                    searchQueries: fallbackData.searchQueries || msg.searchQueries,
                    webSources: fallbackData.webSources || msg.webSources,
                    searchDurationSeconds:
                      fallbackData.searchDurationSeconds ?? msg.searchDurationSeconds,
                    modelUsed: fallbackData.model || 'High-Availability Tier',
                    switchedDueToTraffic: true,
                  }
                : msg
            )
          );
          if (memoryEnabled && userText) {
            const updatedMem = distillMemoryFromExchange({
              userText,
              assistantText: fallbackData.text,
              sessionId: currentSessionId,
              specialtyId: activeSpecialtyId || undefined,
              division: activeDivision,
            });
            setWholeTimeMemories(updatedMem);
          }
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
                  isSearchingWeb: false,
                }
              : msg
          )
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessageRef = useRef(handleSendMessage);
  handleSendMessageRef.current = handleSendMessage;

  const handleSendInput = useCallback(() => {
    handleSendMessageRef.current();
  }, []);

  const handleSelectPrompt = useCallback((prompt: PromptTemplate) => {
    handleSendMessageRef.current(prompt.prompt);
  }, []);

  const handleExplainSimply = useCallback((topic: string) => {
    const prompt = `[💡 সহজ ভাষায় ব্যাখ্যা ও উদাহরণ মোড]:\n"${topic}"\n\n(অনুগ্রহ করে কোনো জটিল বা দুর্বোধ্য পরিভাষা ছাড়া, একদম সহজ প্রাঞ্জল বাংলা ও প্রাত্যহিক জীবনের বাস্তব উপমা দিয়ে যেকোনো সাধারণ মানুষ ও অমুসলিম যাতে সহজে বুঝতে পারে সেভাবে বুঝিয়ে বলুন)`;
    handleSendMessageRef.current(prompt);
  }, []);

  const handleFastAnswer = useCallback((question: string) => {
    handleSendMessageRef.current(question, undefined, 'standard');
  }, []);

  const handleOpenVoiceDawah = useCallback((topic?: string) => {
    setVoiceInitialTopic(topic || '');
    setIsVoiceDawahOpen(true);
  }, []);

  const handleSelectSession = useCallback((session: ChatSession) => {
    setCurrentSessionId(session.id);
    setMessages(session.messages || []);
    setActiveDivision(session.division || 'common');
    if (session.language) setCurrentLanguage(session.language);
    setActiveSpecialtyId(session.specialtyId || null);
    saveCurrentSessionId(session.id);
  }, []);

  const handleNewChat = useCallback(() => {
    const newSession = createNewSession(activeDivision, currentLanguage, activeSpecialtyId);
    setCurrentSessionId(newSession.id);
    setMessages([]);
    setInput('');
    setAttachedImages([]);
    setShowCrisisBanner(false);
    setSessions((prev) => [newSession, ...prev.filter((s) => s.id !== newSession.id)]);
  }, [activeDivision, currentLanguage, activeSpecialtyId]);

  const handleResetChat = useCallback(() => {
    handleNewChat();
  }, [handleNewChat]);

  const handleOpenMethodology = useCallback(() => setIsMethodologyOpen(true), []);
  const handleOpenSakinah = useCallback(() => setIsSakinahOpen(true), []);
  const handleOpenCrisis = useCallback(() => setIsCrisisOpen(true), []);
  const handleOpenAcademy = useCallback(() => setIsAcademyOpen(true), []);
  const handleOpenTruth = useCallback(() => setIsTruthOpen(true), []);
  const handleOpenComparative = useCallback(() => setIsComparativeOpen(true), []);
  const handleOpenScience = useCallback(() => setIsScienceOpen(true), []);
  const handleOpenHikmah = useCallback(() => setIsHikmahOpen(true), []);
  const handleOpenUniversity = useCallback(() => setIsUniversityOpen(true), []);
  const handleOpenSpecialties = useCallback(() => setIsSpecialtiesOpen(true), []);
  const handleOpenHistory = useCallback(() => setIsHistoryOpen(true), []);
  const handleOpenBookmarks = useCallback(() => setIsBookmarksOpen(true), []);
  const handleOpenMemory = useCallback(() => setIsMemoryOpen(true), []);
  const handleOpenPeaceOfIslam = useCallback(() => setIsPeaceOfIslamOpen(true), []);
  const handleOpenGlobalDawah = useCallback(() => setIsGlobalDawahOpen(true), []);

  const bookmarkByMessageId = useMemo(() => {
    const map = new Map<string, SavedKnowledgeBookmark>();
    for (const b of bookmarks) {
      map.set(b.messageId, b);
    }
    return map;
  }, [bookmarks]);

  const handleBookmarkMessage = useCallback(
    (msg: ChatMessage, fallbackQuestion?: string) => {
      const existing = bookmarkByMessageId.get(msg.id);
      const updated = existing
        ? removeBookmark(existing.id)
        : addBookmark(msg, msg.associatedQuestion || fallbackQuestion || 'ইসলামিক গবেষণা', activeDivision);
      setBookmarks(updated);
    },
    [bookmarkByMessageId, activeDivision]
  );

  // Active specialty computation
  const activeSpecialty = useMemo(
    () => ISLAMIC_SPECIALTIES.find((s) => s.id === activeSpecialtyId) || null,
    [activeSpecialtyId]
  );

  // Get last assistant message text for live voice playback if needed
  const lastAssistantMessage = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === 'assistant') {
        return messages[i].content;
      }
    }
    return undefined;
  }, [messages]);

  const userMessageCount = useMemo(
    () => messages.filter((m) => m.role === 'user').length,
    [messages]
  );
  const assistantMessageCount = useMemo(
    () => messages.filter((m) => m.role === 'assistant').length,
    [messages]
  );

  const recentSavedSessions = useMemo(
    () => sessions.filter((s) => s.messages && s.messages.length > 0).slice(0, 3),
    [sessions]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#242724]">
      {/* Top Navbar */}
      <Navbar
        onOpenMethodology={handleOpenMethodology}
        onOpenSakinah={handleOpenSakinah}
        onOpenCrisis={handleOpenCrisis}
        onOpenAcademy={handleOpenAcademy}
        onOpenTruth={handleOpenTruth}
        onOpenComparative={handleOpenComparative}
        onOpenScience={handleOpenScience}
        onOpenHikmah={handleOpenHikmah}
        onOpenUniversity={handleOpenUniversity}
        universityDay={universityProfile.currentDay}
        universityStreak={universityProfile.streakDays}
        universityCgpa={universityProfile.cumulativeCgpa}
        onOpenSpecialties={handleOpenSpecialties}
        activeSpecialtyTitle={activeSpecialty ? activeSpecialty.titleBn : null}
        onOpenHistory={handleOpenHistory}
        historyCount={sessions.length}
        onOpenBookmarks={handleOpenBookmarks}
        bookmarkCount={bookmarks.length}
        onOpenMemory={handleOpenMemory}
        memoryCount={wholeTimeMemories.length}
        memoryEnabled={memoryEnabled}
        onNewChat={handleNewChat}
        onOpenVoiceDawah={() => handleOpenVoiceDawah()}
        onOpenPeaceOfIslam={handleOpenPeaceOfIslam}
        onOpenGlobalDawah={handleOpenGlobalDawah}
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
      <main className="flex-1 max-w-6xl w-full mx-auto px-3.5 sm:px-6 py-4 sm:py-6 flex flex-col justify-between">
        {messages.length === 0 ? (
          /* App Home Screen View */
          <div className="my-auto py-1 sm:py-2 space-y-5">
            {/* Compact Native App Hero Banner */}
            <section className="rounded-3xl bg-[#14342B] text-[#FAF7F0] p-5 sm:p-7 shadow-xs border border-[#224B3E]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Left: Living Prophetic Wisdom Invitation & Primary Actions */}
                <div className="lg:col-span-8 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#C7D7CE] mb-2">
                      <span className="font-semibold text-[#E6D4B8]">The AI Da&apos;ee</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {activeDivision === 'dayee'
                          ? 'দাঈ একাডেমি ও প্রশিক্ষণ মোড'
                          : 'সার্বজনীন জিজ্ঞাসা ও হিকমাহ মোড'}
                      </span>
                      {activeSpecialty && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#E6D4B8] font-medium">
                            {activeSpecialty.titleBn}
                          </span>
                        </>
                      )}
                    </div>

                    <div
                      className="font-arabic text-xl sm:text-2xl md:text-[26px] text-[#FAF7F0] leading-relaxed mb-1.5"
                      dir="rtl"
                    >
                      ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ
                    </div>
                    <p className="font-serif italic text-xs sm:text-sm text-[#D8C7A5] mb-2.5 max-w-2xl">
                      {getTranslation('welcomeTranslation', currentLanguage)}
                    </p>
                    <p className="text-xs sm:text-sm text-[#D1DFD8] leading-relaxed max-w-2xl">
                      {getTranslation(
                        activeDivision === 'dayee' ? 'welcomeDescDayee' : 'welcomeDescCommon',
                        currentLanguage
                      )}
                    </p>
                  </div>

                  {/* Primary App Launch Actions */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => handleOpenVoiceDawah()}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#E6D4B8] hover:bg-[#DFC9A6] active:scale-[0.985] text-[#14342B] text-xs sm:text-sm font-bold transition-[background-color,transform] cursor-pointer whitespace-nowrap"
                    >
                      <Mic className="w-4 h-4 text-[#14342B] shrink-0" />
                      <span>🎙️ লাইভ ভয়েস দাওয়াহ রুম</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleOpenSpecialties}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#1E473B] hover:bg-[#255547] active:scale-[0.985] text-[#FAF7F0] border border-[#326455] text-xs sm:text-sm font-semibold transition-[background-color,transform] cursor-pointer whitespace-nowrap"
                    >
                      <Layers className="w-4 h-4 text-[#E6D4B8] shrink-0" />
                      <span>🏛️ ১৪টি শাস্ত্রীয় অনুষদ</span>
                    </button>
                  </div>
                </div>

                {/* Right: Fellowship Study & Quick Library Summary Card */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-2.5 bg-[#1B4236] border border-[#2B594B] rounded-2xl p-4">
                  <button
                    type="button"
                    onClick={handleOpenUniversity}
                    className="text-left group cursor-pointer flex-1 flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-medium text-[#D8C7A5] block">
                          ইসলামিক ইউনিভার্সিটি ফেলোশিপ
                        </span>
                        <h2 className="text-base font-bold font-serif text-[#FAF7F0] mt-0.5 group-hover:text-[#E6D4B8] transition-colors">
                          ২ বছরের উচ্চতর কারিকুলাম
                        </h2>
                      </div>
                      <GraduationCap className="w-5 h-5 text-[#E6D4B8] shrink-0" />
                    </div>

                    <div className="grid grid-cols-3 gap-2 my-3 py-2.5 border-y border-[#2B594B] tabular-nums">
                      <div>
                        <span className="text-[10px] text-[#B7CCC1] block">বর্তমান দিন</span>
                        <span className="text-sm font-bold text-[#FAF7F0]">
                          দিন {universityProfile.currentDay}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#B7CCC1] block">ধারাবাহিকতা</span>
                        <span className="text-sm font-bold text-[#E6D4B8]">
                          {universityProfile.streakDays} দিন
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#B7CCC1] block">সিজিপিএ</span>
                        <span className="text-sm font-bold text-[#FAF7F0]">
                          {universityProfile.cumulativeCgpa.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs font-semibold text-[#E6D4B8]">
                      <span>আজকের পাঠ ও পরীক্ষা শুরু করুন</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                </div>
              </div>

              {activeSpecialty && (
                <div className="mt-4 pt-3 border-t border-[#265245] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <Layers className="w-3.5 h-3.5 text-[#E6D4B8] shrink-0" />
                    <span className="font-semibold text-[#FAF7F0] truncate">
                      সক্রিয় অনুষদ: {activeSpecialty.titleBn}
                    </span>
                    <span className="font-arabic text-[#C7D7CE] hidden sm:inline" dir="rtl">
                      ({activeSpecialty.arabicTitle})
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleOpenSpecialties}
                      className="text-[11px] font-semibold text-[#E6D4B8] underline hover:text-white cursor-pointer"
                    >
                      পরিবর্তন
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSpecialtyId(null)}
                      className="text-[11px] font-semibold text-[#FCA5A5] hover:underline cursor-pointer"
                    >
                      রিসেট
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Segmented Mode Selector */}
            <DivisionSwitcher
              activeDivision={activeDivision}
              onSelectDivision={setActiveDivision}
              messageCount={messages.length}
            />

            {/* App Launcher Modules Grid (Horizontal Snap Carousel on Mobile · Balanced 4x3 Grid on Desktop) */}
            <section aria-label="App Modules">
              <div className="flex items-center justify-between mb-2.5 px-0.5">
                <h2 className="text-base sm:text-lg font-serif font-bold text-[#183B2B]">
                  অ্যাপ মডিউল ও একাডেমি কেন্দ্র
                </h2>
                <span className="text-[11px] text-[#6B6455] tabular-nums">
                  ১২টি ইন্টারেক্টিভ সেবা
                </span>
              </div>

              <div className="grid grid-flow-col auto-cols-[156px] sm:grid-flow-row sm:grid-cols-3 lg:grid-cols-4 gap-2.5 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0 snap-x scrollbar-none">
                <button
                  type="button"
                  onClick={handleOpenUniversity}
                  className="snap-start text-left p-3.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF7F0] border border-[#E3DAC6] hover:border-[#C5B69B] transition-[transform,background-color,border-color] active:scale-[0.98] flex flex-col justify-between min-h-[104px] cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#EBF3EE] text-[#14342B] flex items-center justify-center mb-2">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#14342B] truncate tabular-nums">
                      বিশ্ববিদ্যালয় · দিন {universityProfile.currentDay}
                    </div>
                    <div className="text-[11px] text-[#686255] truncate mt-0.5">
                      ফেলোশিপ ও দৈনিক পরীক্ষা
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleOpenSpecialties}
                  className="snap-start text-left p-3.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF7F0] border border-[#E3DAC6] hover:border-[#C5B69B] transition-[transform,background-color,border-color] active:scale-[0.98] flex flex-col justify-between min-h-[104px] cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#FAF2E4] text-[#855D28] flex items-center justify-center mb-2">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#14342B] truncate">
                      ১৪টি শাস্ত্রীয় অনুষদ
                    </div>
                    <div className="text-[11px] text-[#686255] truncate mt-0.5">
                      তাফসীর, হাদীস ও ফিকহ্
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleOpenHikmah}
                  className="snap-start text-left p-3.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF7F0] border border-[#E3DAC6] hover:border-[#C5B69B] transition-[transform,background-color,border-color] active:scale-[0.98] flex flex-col justify-between min-h-[104px] cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#FAF2E4] text-[#9C7029] flex items-center justify-center mb-2">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#14342B] truncate">
                      হিকমাহ দাওয়াহ মোড
                    </div>
                    <div className="text-[11px] text-[#686255] truncate mt-0.5">
                      প্রজ্ঞাপূর্ণ যুক্তি ও সহমর্মিতা
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleOpenAcademy}
                  className="snap-start text-left p-3.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF7F0] border border-[#E3DAC6] hover:border-[#C5B69B] transition-[transform,background-color,border-color] active:scale-[0.98] flex flex-col justify-between min-h-[104px] cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#EBF3EE] text-[#183B2B] flex items-center justify-center mb-2">
                    <BrainCircuit className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#14342B] truncate">
                      দাঈ একাডেমি ও প্রশিক্ষণ
                    </div>
                    <div className="text-[11px] text-[#686255] truncate mt-0.5">
                      কৌশল ও সংলাপ মেন্টরশিপ
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleOpenComparative}
                  className="snap-start text-left p-3.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF7F0] border border-[#E3DAC6] hover:border-[#C5B69B] transition-[transform,background-color,border-color] active:scale-[0.98] flex flex-col justify-between min-h-[104px] cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#EBF3EE] text-[#183B2B] flex items-center justify-center mb-2">
                    <Scale className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#14342B] truncate">
                      তুলনামূলক ধর্মতত্ত্ব
                    </div>
                    <div className="text-[11px] text-[#686255] truncate mt-0.5">
                      সত্য ধর্মের ৪টি মানদণ্ড
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleOpenScience}
                  className="snap-start text-left p-3.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF7F0] border border-[#E3DAC6] hover:border-[#C5B69B] transition-[transform,background-color,border-color] active:scale-[0.98] flex flex-col justify-between min-h-[104px] cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#EBF3EE] text-[#1E5642] flex items-center justify-center mb-2">
                    <Atom className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#14342B] truncate">
                      বিজ্ঞান, কুরআন ও যুক্তি
                    </div>
                    <div className="text-[11px] text-[#686255] truncate mt-0.5">
                      মহাবিশ্ব ও ওহির সামঞ্জস্য
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleOpenTruth}
                  className="snap-start text-left p-3.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF7F0] border border-[#E3DAC6] hover:border-[#C5B69B] transition-[transform,background-color,border-color] active:scale-[0.98] flex flex-col justify-between min-h-[104px] cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#FAF2E4] text-[#885A1D] flex items-center justify-center mb-2">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#14342B] truncate">
                      অমুসলিমদের সত্য উপলব্ধি
                    </div>
                    <div className="text-[11px] text-[#686255] truncate mt-0.5">
                      স্রষ্টার অস্তিত্ব ও যুক্তি
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleOpenGlobalDawah}
                  className="snap-start text-left p-3.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF7F0] border border-[#E3DAC6] hover:border-[#C5B69B] transition-[transform,background-color,border-color] active:scale-[0.98] flex flex-col justify-between min-h-[104px] cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#EBF3EE] text-[#183B2B] flex items-center justify-center mb-2">
                    <Globe2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#14342B] truncate">
                      আন্তর্জাতিক দাওয়াহ
                    </div>
                    <div className="text-[11px] text-[#686255] truncate mt-0.5">
                      বিশ্বব্যাপী দাওয়াহ ও শাহাদাহ্
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleOpenPeaceOfIslam}
                  className="snap-start text-left p-3.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF7F0] border border-[#E3DAC6] hover:border-[#C5B69B] transition-[transform,background-color,border-color] active:scale-[0.98] flex flex-col justify-between min-h-[104px] cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#FAF2E4] text-[#855D28] flex items-center justify-center mb-2">
                    <Heart className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#14342B] truncate">
                      ইসলাম ও শান্তির বার্তা
                    </div>
                    <div className="text-[11px] text-[#686255] truncate mt-0.5">
                      ভুল ধারণা নিরসন ও সম্প্রীতি
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleOpenMethodology}
                  className="snap-start text-left p-3.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF7F0] border border-[#E3DAC6] hover:border-[#C5B69B] transition-[transform,background-color,border-color] active:scale-[0.98] flex flex-col justify-between min-h-[104px] cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#F4EFE4] text-[#6E6350] flex items-center justify-center mb-2">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#14342B] truncate">
                      উসূলে ফিকহ্ ও ৪ মাজহাব
                    </div>
                    <div className="text-[11px] text-[#686255] truncate mt-0.5">
                      শাস্ত্রীয় দলিল ও মূলনীতি
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleOpenSakinah}
                  className="snap-start text-left p-3.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF7F0] border border-[#E3DAC6] hover:border-[#C5B69B] transition-[transform,background-color,border-color] active:scale-[0.98] flex flex-col justify-between min-h-[104px] cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#EBF3EE] text-[#306652] flex items-center justify-center mb-2">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#14342B] truncate">
                      সাকীনাহ ও প্রশান্তি
                    </div>
                    <div className="text-[11px] text-[#686255] truncate mt-0.5">
                      হতাশা দূর ও আত্মিক যিকির
                    </div>
                  </div>
                </button>

                <div className="snap-start p-3 rounded-2xl bg-[#FFFFFF] border border-[#E3DAC6] flex flex-col justify-between min-h-[104px]">
                  <button
                    type="button"
                    onClick={handleOpenHistory}
                    className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg hover:bg-[#FAF7F0] text-left cursor-pointer transition-colors"
                  >
                    <span className="flex items-center gap-2 text-xs font-bold text-[#14342B] truncate">
                      <History className="w-3.5 h-3.5 text-[#855D28] shrink-0" />
                      <span>ইতিহাস</span>
                    </span>
                    <span className="text-[11px] font-semibold text-[#686255] tabular-nums">
                      {sessions.length}
                    </span>
                  </button>
                  <div className="h-px bg-[#F0E9DA]" />
                  <button
                    type="button"
                    onClick={handleOpenBookmarks}
                    className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg hover:bg-[#FAF7F0] text-left cursor-pointer transition-colors"
                  >
                    <span className="flex items-center gap-2 text-xs font-bold text-[#14342B] truncate">
                      <BookmarkCheck className="w-3.5 h-3.5 text-[#183B2B] shrink-0" />
                      <span>বুকমার্ক</span>
                    </span>
                    <span className="text-[11px] font-semibold text-[#686255] tabular-nums">
                      {bookmarks.length}
                    </span>
                  </button>
                </div>
              </div>
            </section>

            {/* Quick Resume Recent Conversations (Shown when user has prior saved threads) */}
            {recentSavedSessions.length > 0 && (
              <section aria-label="Recent Conversations">
                <div className="flex items-center justify-between mb-2 px-0.5">
                  <h2 className="text-sm font-serif font-bold text-[#183B2B]">
                    সাম্প্রতিক আলোচনা চালিয়ে যান
                  </h2>
                  <button
                    type="button"
                    onClick={handleOpenHistory}
                    className="text-xs font-semibold text-[#7A521D] hover:underline cursor-pointer"
                  >
                    সব দেখুন ({sessions.length})
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {recentSavedSessions.map((sess) => (
                    <button
                      key={sess.id}
                      type="button"
                      onClick={() => handleSelectSession(sess)}
                      className="text-left p-3.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF7F0] border border-[#E3DAC6] hover:border-[#C5B69B] transition-colors flex items-center justify-between gap-3 min-h-[56px] cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#183B2B] truncate">
                          {sess.title}
                        </div>
                        <div className="text-[11px] text-[#7A7263] mt-0.5 tabular-nums">
                          {sess.division === 'dayee' ? 'দাঈ একাডেমি' : 'সার্বজনীন'} · {sess.messages.length} বার্তা
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#855D28] shrink-0" />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Scenario Pathways */}
            <ScenarioSelector
              onSelectPrompt={handleSelectPrompt}
              isLoading={isLoading}
              activeDivision={activeDivision}
              onSelectDivision={setActiveDivision}
            />

            {/* Mufti Boundary Explanatory Notice */}
            <div className="p-4 rounded-2xl bg-[#F4EFE5] border border-[#E3DAC6] flex items-start gap-3 text-xs text-[#635E52] leading-relaxed">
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
                <span className="font-semibold text-[#183B2B]">
                  {activeDivision === 'dayee' ? 'দাঈ একাডেমি প্রশিক্ষণ বিভাগ' : 'সার্বজনীন জিজ্ঞাসা ও হেদায়াত বিভাগ'}
                </span>
                <span className="text-[#B3A997]">·</span>
                <button
                  type="button"
                  onClick={() => setActiveDivision(activeDivision === 'common' ? 'dayee' : 'common')}
                  className="text-xs text-[#7A521D] hover:underline font-semibold cursor-pointer"
                >
                  {activeDivision === 'common' ? 'দাঈ প্রশিক্ষণে সুইচ করুন →' : 'সার্বজনীনে সুইচ করুন →'}
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleOpenVoiceDawah()}
                  className="flex items-center gap-1 text-[#14342B] font-bold bg-[#E6F0EA] px-2.5 py-1 rounded-lg border border-[#BDD6C5] hover:bg-[#D5E6DC] cursor-pointer"
                >
                  <Mic className="w-3.5 h-3.5 text-[#1D5E3C]" />
                  <span>লাইভ ভয়েস দাওয়াহ</span>
                </button>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#E5ECE7] text-[#14342B] border border-[#BFD4C6] text-[10px] font-semibold">
                  <BrainCircuit className="w-3 h-3 text-[#1E5642]" />
                  {thinkingMode === 'ultra'
                    ? 'Ultra Thinking'
                    : thinkingMode === 'deep'
                    ? 'Deep Reasoning'
                    : 'Standard Speed'}
                </span>
                <button
                  type="button"
                  onClick={handleOpenAcademy}
                  className="flex items-center gap-1 text-[#183B2B] hover:underline cursor-pointer"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>দাঈ একাডেমি</span>
                </button>
                <button
                  type="button"
                  onClick={handleOpenScience}
                  className="flex items-center gap-1 text-[#14342B] hover:underline font-medium cursor-pointer"
                >
                  <Atom className="w-3.5 h-3.5 text-[#1E5642]" />
                  <span>বিজ্ঞান ও যুক্তি</span>
                </button>
                <button
                  type="button"
                  onClick={handleOpenComparative}
                  className="flex items-center gap-1 text-[#183B2B] hover:underline cursor-pointer"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>তুলনামূলক</span>
                </button>
                <button
                  type="button"
                  onClick={handleOpenTruth}
                  className="flex items-center gap-1 text-[#654316] hover:underline cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>সত্যের আলো</span>
                </button>
                <button
                  type="button"
                  onClick={handleOpenSakinah}
                  className="flex items-center gap-1 text-[#2B5441] hover:underline cursor-pointer"
                >
                  <Compass className="w-3 h-3" />
                  <span>সাকীনাহ</span>
                </button>
              </div>
            </div>

            {/* Session Action & PDF Export Bar */}
            <div className="mb-4 p-3 bg-[#FAF7F2] border border-[#E8DFC8] rounded-xl flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs text-[#585040]">
                <div className="w-7 h-7 rounded-lg bg-[#14342B] text-[#D8C7A5] flex items-center justify-center shrink-0">
                  <BookOpen className="w-3.5 h-3.5 text-[#E6D4B8]" />
                </div>
                <div>
                  <span className="font-semibold text-[#183B2B]">
                    ইসলামিক সংলাপ ও গবেষণা সেশন
                  </span>
                  <span className="text-[#8F8574] text-[11px] ml-2 tabular-nums">
                    ({userMessageCount} টি প্রশ্ন · {assistantMessageCount} টি উত্তর)
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleNewChat}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl bg-[#EDE5D5] hover:bg-[#DDD3BF] text-[#183B2B] text-xs font-semibold transition-colors cursor-pointer"
                  title="নতুন একটি আলোচনা বা অধিবেশন শুরু করুন"
                >
                  <Plus className="w-3.5 h-3.5 text-[#183B2B]" />
                  <span>নতুন চ্যাট</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenHistory}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl bg-[#EDE5D5] hover:bg-[#DDD3BF] text-[#183B2B] text-xs font-semibold transition-colors cursor-pointer tabular-nums"
                  title="সংরক্ষিত চ্যাট ইতিহাস দেখুন"
                >
                  <History className="w-3.5 h-3.5 text-[#855D28]" />
                  <span>ইতিহাস ({sessions.length})</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenMemory}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl text-xs font-semibold transition-colors cursor-pointer tabular-nums border ${
                    memoryEnabled
                      ? 'bg-[#E8F2EC] hover:bg-[#DAE9DF] text-[#14342B] border-[#BDD6C7]'
                      : 'bg-[#EDE5D5] hover:bg-[#DDD3BF] text-[#5C5446] border-[#DDD3BF]'
                  }`}
                  title="চিরস্থায়ী হিকমাহ মেমোরি (Whole-Time Memory Vault)"
                >
                  <Brain className="w-3.5 h-3.5 text-[#184D33]" />
                  <span>মেমোরি ({wholeTimeMemories.length})</span>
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
                  className="relative overflow-hidden inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-xl bg-[#14342B] hover:bg-[#1E4D3F] text-[#FAF7F0] text-xs font-semibold shadow-2xs transition-colors cursor-pointer disabled:opacity-80"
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
                        <span className="font-mono text-[11px] tabular-nums">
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

                const existingBookmark = bookmarkByMessageId.has(msg.id);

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
                    onFastAnswer={handleFastAnswer}
                    onBookmark={(m) => handleBookmarkMessage(m, precedingQuestion)}
                    isBookmarked={existingBookmark}
                    onRetry={
                      precedingQuestion && !isLoading
                        ? () => handleSendMessageRef.current(precedingQuestion)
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
        <div className="max-w-6xl w-full mx-auto px-3.5 sm:px-6 mb-1.5 animate-fade-in">
          <div className="px-3.5 py-2 rounded-xl bg-[#14342B] text-[#FAF7F0] flex items-center justify-between text-xs border border-[#2B6654]">
            <div className="flex items-center gap-2 truncate">
              <Layers className="w-3.5 h-3.5 text-[#E6D4B8] shrink-0" />
              <span className="font-bold text-[#E6D4B8] truncate">
                সক্রিয় শাস্ত্রীয় অনুষদ: {activeSpecialty.titleBn}
              </span>
              <span className="hidden md:inline text-[11px] font-arabic text-[#C5BBAA] truncate" dir="rtl">
                ({activeSpecialty.arabicTitle})
              </span>
            </div>
            <div className="flex items-center gap-2.5 shrink-0 ml-2">
              <button
                type="button"
                onClick={handleOpenSpecialties}
                className="text-[11px] font-bold text-[#E6D4B8] hover:text-[#FFFFFF] underline cursor-pointer"
              >
                অনুষদ পরিবর্তন
              </button>
              <button
                type="button"
                onClick={() => setActiveSpecialtyId(null)}
                className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 text-[#FAF7F0] flex items-center justify-center text-[10px] cursor-pointer transition-colors"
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
        onSend={handleSendInput}
        isLoading={isLoading}
        thinkingMode={thinkingMode}
        onSelectThinkingMode={setThinkingMode}
        webSearchEnabled={webSearchEnabled}
        onToggleWebSearch={() => setWebSearchEnabled((prev) => !prev)}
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

        {isMemoryOpen && (
          <WholeTimeMemoryModal
            isOpen={isMemoryOpen}
            onClose={() => setIsMemoryOpen(false)}
            memories={wholeTimeMemories}
            onMemoriesChange={setWholeTimeMemories}
            memoryEnabled={memoryEnabled}
            onToggleMemoryEnabled={() => setMemoryEnabled((prev) => !prev)}
            sessionsCount={sessions.length}
            bookmarksCount={bookmarks.length}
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

