import React, { useState, useEffect, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import {
  Copy,
  Check,
  Volume2,
  VolumeX,
  BookOpen,
  User,
  FileDown,
  Loader2,
  Sparkles,
  GraduationCap,
  CheckCircle2,
  RotateCw,
  AlertCircle,
  Lightbulb,
  Mic,
  Zap,
  Headphones,
  Image as ImageIcon,
  ZoomIn,
  X,
  Layers,
  Bookmark,
  BookmarkCheck,
  Brain,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { ChatMessage, AppDivision, AttachedImage, GlobalLanguage } from '../types';
import type { PdfProgressUpdate } from '../utils/pdfExport';
import { playRealisticDaeeAudio, stopCurrentAudio } from '../utils/audioPlayer';
import { safeFetchJson } from '../utils/safeFetch';
import { apiUrl } from '../utils/apiUrl';
import { ThinkingProcessCard } from './ThinkingProcessCard';
import { WebSearchCard } from './WebSearchCard';

const MARKDOWN_COMPONENTS: React.ComponentProps<typeof ReactMarkdown>['components'] = {
  blockquote: ({ children }) => (
    <blockquote className="my-3 pl-4 border-l-3 border-[#C99C54] bg-[#FAF7F0] py-2 pr-3 rounded-r-lg text-[#3C3830] italic font-serif">
      {children}
    </blockquote>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-[#163527]">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="italic text-[#3C3E37]">{children}</em>
  ),
  h1: ({ children }) => (
    <h2 className="text-lg font-bold text-[#14342B] font-serif mt-3 mb-2">{children}</h2>
  ),
  h2: ({ children }) => (
    <h3 className="text-base font-bold text-[#14342B] font-serif mt-3 mb-2">{children}</h3>
  ),
  h3: ({ children }) => (
    <h4 className="text-sm font-bold text-[#14342B] mt-2 mb-1">{children}</h4>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-5 space-y-1 my-2 text-[#333630]">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-5 space-y-1 my-2 text-[#333630]">{children}</ol>
  ),
  p: ({ children }) => (
    <p className="mb-2.5 last:mb-0 leading-relaxed">{children}</p>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#184D33] underline decoration-[#98C4AC] underline-offset-2 hover:text-[#0F3523] font-medium"
    >
      {children}
    </a>
  ),
};

const DRILL_FILTER_REGEX =
  /(###\s*🎓\s*(?:Training Module & Da'i Drill|Training Module|দাঈ প্রশিক্ষণ ড্রিল)|📌\s*(?:\*\*Key Points:\*\*|Key Points:)|🛡️\s*(?:\*\*Dawah Skill:\*\*|Dawah Skill:)|💬\s*(?:\*\*Practice Question:\*\*|Practice Question:)|✏️\s*(?:\*\*Mini Test:\*\*|Mini Test:))[\s\S]*$/i;

interface ChatMessageViewProps {
  message: ChatMessage;
  isLatest?: boolean;
  questionText?: string;
  division?: AppDivision;
  currentLanguage?: GlobalLanguage;
  onRetry?: () => void;
  onExplainSimply?: (contextQuestion: string) => void;
  onOpenVoiceDawah?: (topic: string) => void;
  onFastAnswer?: (contextQuestion: string) => void;
  onBookmark?: (message: ChatMessage) => void;
  isBookmarked?: boolean;
}

const ChatMessageViewInner: React.FC<ChatMessageViewProps> = ({
  message,
  questionText,
  division = 'common',
  currentLanguage,
  onRetry,
  onExplainSimply,
  onOpenVoiceDawah,
  onFastAnswer,
  onBookmark,
  isBookmarked = false,
}) => {
  const isUser = message.role === 'user';
  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfProgress, setPdfProgress] = useState<PdfProgressUpdate | null>(null);
  const [pdfSuccess, setPdfSuccess] = useState(false);
  const [previewingImage, setPreviewingImage] = useState<AttachedImage | null>(null);
  const [memoryExpanded, setMemoryExpanded] = useState(false);

  useEffect(() => {
    return () => {
      stopCurrentAudio();
    };
  }, []);

  const isDayeeDivision = (message.division || division) === 'dayee';
  const isHighDemandNotice =
    message.content.includes('উচ্চ ট্রাফিকের সম্মুখীন') ||
    message.content.includes('High demand spike') ||
    message.content.includes('অনুরোধের সীমা');

  // For common inquiry division, ensure any training drills are cleanly filtered out
  const processedContent = useMemo(() => {
    if (isDayeeDivision) return message.content;
    return message.content.replace(DRILL_FILTER_REGEX, '').trimEnd();
  }, [message.content, isDayeeDivision]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(processedContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleDownloadPdf = async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    setPdfProgress({ percent: 5, stage: 'পিডিএফ রেন্ডারিং শুরু হচ্ছে...' });
    try {
      const { exportQnAToPdf } = await import('../utils/pdfExport');
      const q =
        message.associatedQuestion ||
        questionText ||
        'ইসলামী জিজ্ঞাসা ও গবেষণা (Islamic Inquiry)';
      await exportQnAToPdf({
        question: q,
        answer: processedContent,
        division: message.division || division,
        timestamp: message.timestamp,
        onProgress: (progress) => {
          setPdfProgress(progress);
        },
      });
      setPdfSuccess(true);
      setTimeout(() => {
        setPdfSuccess(false);
        setPdfProgress(null);
      }, 3500);
    } catch (err) {
      console.error('PDF export error:', err);
    } finally {
      setIsExportingPdf(false);
    }
  };

  const fallbackBrowserSpeak = (cleanText: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(cleanText.slice(0, 1000));
    const hasBengali = /[\u0980-\u09FF]/.test(cleanText);

    if (hasBengali) {
      utterance.lang = 'bn-BD';
      const voices = window.speechSynthesis.getVoices();
      const bnVoice = voices.find((v) => v.lang.startsWith('bn'));
      if (bnVoice) {
        utterance.voice = bnVoice;
      }
      utterance.rate = 0.95;
    } else {
      utterance.rate = 0.92;
    }
    utterance.pitch = 0.98;

    utterance.onend = () => {
      setSpeaking(false);
      setIsSynthesizing(false);
    };
    utterance.onerror = () => {
      setSpeaking(false);
      setIsSynthesizing(false);
    };

    setSpeaking(true);
    setIsSynthesizing(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleSpeak = async () => {
    if (speaking || isSynthesizing) {
      stopCurrentAudio();
      setSpeaking(false);
      setIsSynthesizing(false);
      return;
    }

    stopCurrentAudio();
    setIsSynthesizing(true);

    const cleanText = processedContent
      .replace(/[*_#`~]/g, '')
      .replace(/\[(.*?)\]\(.*?\)/g, '$1')
      .replace(/###\s*📖[\s\S]*$/i, '')
      .trim();

    if (!cleanText) {
      setIsSynthesizing(false);
      return;
    }

    const ttsLang =
      currentLanguage ||
      (/[\u0980-\u09FF]/.test(cleanText)
        ? 'bn'
        : /[\u0600-\u06FF]/.test(cleanText)
        ? 'ar'
        : 'en');

    try {
      const data = await safeFetchJson(apiUrl('/api/tts'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        timeoutMs: 13000,
        body: JSON.stringify({
          text: cleanText.slice(0, 800),
          voiceName: 'Charon',
          tone: 'compassionate',
          language: ttsLang,
        }),
      });

      if (!data.audioBase64) {
        throw new Error('No audio');
      }

      await playRealisticDaeeAudio(
        data.audioBase64,
        data.mimeType || 'audio/wav',
        data.sampleRate || 24000,
        () => {
          setIsSynthesizing(false);
          setSpeaking(true);
        },
        () => {
          setSpeaking(false);
          setIsSynthesizing(false);
        },
        () => {
          fallbackBrowserSpeak(cleanText);
        }
      );
    } catch {
      fallbackBrowserSpeak(cleanText);
    }
  };

  if (isUser) {
    return (
      <div className="chat-message-item flex justify-end mb-5">
        <div className="max-w-2xl bg-[#EBE4D5] text-[#2C3028] px-4 py-3 rounded-2xl rounded-tr-xs border border-[#DFD5C2] shadow-2xs space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#665D4D]">
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              <span>Seeker&apos;s Inquiry</span>
            </div>
            {message.images && message.images.length > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#E0D7C4] text-[#4A4335] text-[10px] font-medium border border-[#D5C9B3] tabular-nums">
                <ImageIcon className="w-3 h-3 text-[#183B2B]" />
                <span>{message.images.length}টি চিত্র সংযুক্ত</span>
              </span>
            )}
          </div>

          {/* Render Attached Images Grid if present */}
          {message.images && message.images.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {message.images.map((img) => (
                <div
                  key={img.id}
                  onClick={() => setPreviewingImage(img)}
                  className="relative group cursor-pointer overflow-hidden rounded-xl border border-[#D8CCB7] bg-[#FAF7F0] shadow-2xs hover:shadow-xs transition-all"
                >
                  <img
                    src={img.dataUrl}
                    alt={img.name}
                    className="w-full h-36 object-cover rounded-xl transition-transform duration-300 group-hover:scale-102"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                    <span className="p-1.5 rounded-full bg-white/90 text-[#183B2B] shadow-xs flex items-center gap-1 text-[11px] font-medium">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>বড় করে দেখুন</span>
                    </span>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-1.5 bg-gradient-to-t from-black/60 to-transparent text-white text-[10px] truncate px-2 rounded-b-xl">
                    {img.name}
                  </div>
                </div>
              ))}
            </div>
          )}

          {message.content && (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
          )}
        </div>

        {/* High-Resolution Image Lightbox Modal */}
        {previewingImage && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setPreviewingImage(null)}
          >
            <div
              className="relative max-w-4xl max-h-[90vh] bg-[#1E201E] rounded-2xl p-3 shadow-2xl flex flex-col items-center border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex items-center justify-between pb-2 px-1 text-white/90 border-b border-white/10 text-xs font-medium">
                <span className="flex items-center gap-1.5 truncate max-w-md">
                  <ImageIcon className="w-4 h-4 text-[#C99C54]" />
                  <span>{previewingImage.name}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewingImage(null)}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  title="বন্ধ করুন (Close)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-2 max-h-[75vh] overflow-auto flex items-center justify-center">
                <img
                  src={previewingImage.dataUrl}
                  alt={previewingImage.name}
                  className="max-h-[72vh] max-w-full object-contain rounded-lg shadow-lg"
                />
              </div>
              <div className="w-full pt-2 px-2 text-center text-[11px] text-white/60">
                {(previewingImage.size / 1024).toFixed(0)} KB • ক্লিক করে বন্ধ করতে বাইরে ট্যাপ করুন
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="chat-message-item flex justify-start mb-6 w-full">
      <div className="w-full bg-[#FFFFFF] border border-[#E6DFCE] rounded-2xl rounded-tl-xs p-5 sm:p-6 shadow-xs relative group transition-colors">
        {/* Header of AI Da'ee Message */}
        <div className="flex flex-wrap items-center justify-between pb-3 mb-4 border-b border-[#F0EAE0] gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#183B2B] text-[#D8C7A5] flex items-center justify-center shrink-0">
              <BookOpen className="w-3.5 h-3.5 text-[#E6D4B8]" />
            </div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="text-sm font-semibold text-[#183B2B] font-serif">
                The AI Da&apos;ee
              </span>
              <span className="text-[#CBC1AF] text-xs hidden sm:inline">·</span>
              {(message.division || division) === 'dayee' ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#E7EFEA] text-[#14342B] border border-[#BFD5C6]">
                  <GraduationCap className="w-3 h-3 text-[#14342B]" />
                  <span>দাঈ প্রশিক্ষণ</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#FAF3E6] text-[#78511E] border border-[#E9D8BD]">
                  <Sparkles className="w-3 h-3 text-[#78511E]" />
                  <span>সার্বজনীন</span>
                </span>
              )}
              {message.specialtyId && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#14342B] text-[#E6D4B8] border border-[#2B6654]">
                  <Layers className="w-3 h-3 text-[#E6D4B8]" />
                  <span className="capitalize">{message.specialtyId.replace('_', ' ')}</span>
                </span>
              )}
              {message.switchedDueToTraffic && (
                <span
                  title={`উচ্চ ট্রাফিকের কারণে নিরবচ্ছিন্ন সার্ভিসের জন্য স্বয়ংক্রিয়ভাবে বিকল্প মডেলে (${message.modelUsed || 'High-Availability'}) স্থানান্তর করা হয়েছে`}
                  className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#E8F2EC] text-[#1D5E3C] border border-[#BFDBC9]"
                >
                  <CheckCircle2 className="w-3 h-3 text-[#1D5E3C]" />
                  <span>বিকল্প মডেলে অটো-সুইচ</span>
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Download PDF Button with animated progress feedback */}
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isExportingPdf}
              title="প্রশ্ন ও উত্তর সম্বলিত A4 ফরম্যাটের নিখুঁত PDF ডাউনলোড করুন (দলিল ও রেফারেন্সসহ)"
              className={`relative overflow-hidden flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all shadow-2xs cursor-pointer disabled:opacity-90 ${
                pdfSuccess
                  ? 'bg-[#E7F5ED] text-[#1E6942] border border-[#B1DEC4]'
                  : isExportingPdf
                    ? 'bg-[#FAF6EF] text-[#855D28] border border-[#D5C29E]'
                    : 'text-[#183B2B] bg-[#EFE9DC] hover:bg-[#E3D9C5] active:bg-[#DACFBA] border border-[#D0C4AF]'
              }`}
            >
              {isExportingPdf && (
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#D8C29D]/30 via-[#C2A370]/40 to-[#D8C29D]/30 transition-all duration-300 pointer-events-none"
                  style={{ width: `${pdfProgress?.percent || 20}%` }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {isExportingPdf ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#855D28]" />
                    <span className="text-[11px] font-mono font-bold text-[#855D28]">
                      {pdfProgress?.percent || 0}%
                    </span>
                    <span className="text-[11px] hidden sm:inline">তৈরি হচ্ছে...</span>
                  </>
                ) : pdfSuccess ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1E6942]" />
                    <span className="text-[11px] font-medium">ডাউনলোড সম্পন্ন!</span>
                  </>
                ) : (
                  <>
                    <FileDown className="w-3.5 h-3.5 text-[#855D28]" />
                    <span className="text-[11px] font-medium">PDF ডাউনলোড</span>
                  </>
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={handleSpeak}
              title={
                speaking
                  ? 'ভয়েস বন্ধ করুন (Stop voice)'
                  : isSynthesizing
                  ? 'বাস্তবধর্মী দাঈ ভয়েস তৈরি হচ্ছে...'
                  : 'বাস্তবধর্মী দাঈ কণ্ঠে অডিও শুনুন (Realistic AI Da\'ee Voice)'
              }
              className={`p-1.5 rounded-md transition-colors cursor-pointer flex items-center gap-1.5 text-xs ${
                speaking
                  ? 'bg-[#FBEBEB] text-[#A84242] border border-[#F0C2C2]'
                  : isSynthesizing
                  ? 'bg-[#EBF3EE] text-[#14342B] border border-[#BFD5C6]'
                  : 'text-[#736C5D] hover:text-[#183B2B] hover:bg-[#F3EDE2]'
              }`}
            >
              {isSynthesizing ? (
                <>
                  <Loader2 className="w-4 h-4 text-[#14342B] animate-spin" />
                  <span className="text-[11px] font-semibold text-[#14342B] hidden sm:inline">
                    ভয়েস লোড হচ্ছে...
                  </span>
                </>
              ) : speaking ? (
                <>
                  <VolumeX className="w-4 h-4 text-[#A84242] animate-pulse" />
                  <span className="text-[11px] font-semibold text-[#A84242] hidden sm:inline">
                    শুনছেন...
                  </span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-[#14342B]"/>
                  <span className="text-[11px] font-medium hidden sm:inline">বাস্তব কণ্ঠ</span>
                </>
              )}
            </button>
            {onBookmark && (
              <button
                type="button"
                onClick={() => onBookmark(message)}
                title={isBookmarked ? 'বুকমার্ক করা হয়েছে (Saved)' : 'এই উত্তরটি সংরক্ষিত জ্ঞানে বুকমার্ক করুন'}
                className={`p-1.5 rounded-md transition-colors cursor-pointer flex items-center gap-1 ${
                  isBookmarked
                    ? 'bg-[#14342B] text-[#E6D4B8] border border-[#2B6654]'
                    : 'text-[#736C5D] hover:text-[#183B2B] hover:bg-[#F3EDE2]'
                }`}
              >
                {isBookmarked ? <BookmarkCheck className="w-4 h-4 text-[#E6D4B8]" /> : <Bookmark className="w-4 h-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={handleCopy}
              title="লেখাটি কপি করুন"
              className="p-1.5 text-[#736C5D] hover:text-[#183B2B] hover:bg-[#F3EDE2] rounded-md transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#2E7855]" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* High Demand Warning Alert Banner if active */}
        {isHighDemandNotice && onRetry && (
          <div className="mb-4 p-3 bg-[#FAF3E8] border border-[#ECDCC2] rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs text-[#78511E]">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#855D28] shrink-0" />
              <span>মুহূর্তের জন্য সার্ভারে ট্রাফিক বেশি। এক ক্লিকেই পুনরায় জেনারেট করুন:</span>
            </div>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#14342B] hover:bg-[#1C463A] text-[#FAF7F0] font-semibold rounded-lg shadow-2xs transition-colors cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>পুনরায় উত্তর তৈরি করুন</span>
            </button>
          </div>
        )}

        {/* Whole-Time Memory Continuity Indicator */}
        {message.recalledMemories && message.recalledMemories.length > 0 && (
          <div className="mb-3 rounded-xl border border-[#DCE5DE] bg-[#F7FAF8] overflow-hidden">
            <button
              type="button"
              onClick={() => setMemoryExpanded((prev) => !prev)}
              className="w-full px-3.5 py-2 flex items-center justify-between gap-2 text-left text-xs text-[#184D33] hover:bg-[#EFF6F2] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 min-w-0 font-semibold">
                <Brain className="w-3.5 h-3.5 text-[#184D33] shrink-0" />
                <span className="truncate">
                  পূর্ববর্তী স্মৃতি থেকে সংযুক্ত · {message.recalledMemories.length}টি প্রেক্ষাপট (Whole-Time Memory)
                </span>
              </span>
              {memoryExpanded ? (
                <ChevronUp className="w-3.5 h-3.5 shrink-0 text-[#4B6B5A]" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 shrink-0 text-[#4B6B5A]" />
              )}
            </button>
            {memoryExpanded && (
              <ul className="px-4 pb-2.5 pt-1 border-t border-[#E4EDE7] space-y-1 text-[11px] text-[#354E41] list-disc pl-6">
                {message.recalledMemories.map((mem, idx) => (
                  <li key={idx} className="leading-snug">
                    {mem}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* DeepSeek-style Live Web Search Card */}
        <WebSearchCard
          isSearchingWeb={message.isSearchingWeb}
          searchQueries={message.searchQueries}
          webSources={message.webSources}
          searchDurationSeconds={message.searchDurationSeconds}
        />

        {/* Thinking Process Deliberation Card */}
        <ThinkingProcessCard
          thinkingProcess={message.thinkingProcess}
          isThinkingActive={message.isThinkingActive}
          thinkingDurationSeconds={message.thinkingDurationSeconds}
          thinkingMode={message.thinkingMode}
        />

        {/* Content body rendered with Markdown */}
        <div className="text-sm sm:text-base leading-relaxed text-[#2C2E2A] space-y-3 prose prose-stone max-w-none">
          <ReactMarkdown components={MARKDOWN_COMPONENTS}>
            {processedContent}
          </ReactMarkdown>
        </div>

        {/* Interactive Easy Explain & Live Dawah Dialogue Bar */}
        <div className="mt-4 pt-3 border-t border-[#F2ECE2] flex flex-wrap items-center gap-2">
          {onExplainSimply && (
            <button
              type="button"
              onClick={() => {
                const targetQ =
                  message.associatedQuestion || questionText || processedContent.slice(0, 80);
                onExplainSimply(targetQ);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF5E8] hover:bg-[#F3EAD3] text-[#7A5418] border border-[#E8D9BA] text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
              title="কঠিন বিষয়বস্তু একদম সহজ বাস্তব উদাহরণ ও সহজ বাংলায় বুঝিয়ে বলুন"
            >
              <Lightbulb className="w-3.5 h-3.5 text-[#B88728]" />
              <span>💡 সহজ বাংলায় সংক্ষেপ ও উদাহরণ</span>
            </button>
          )}

          {onFastAnswer && (
            <button
              type="button"
              onClick={() => {
                const targetQ =
                  message.associatedQuestion || questionText || processedContent.slice(0, 80);
                onFastAnswer(targetQ);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
              title="এই বিষয়ে দ্রুত ও সংক্ষিপ্ত উত্তর পান"
            >
              <Zap className="w-3.5 h-3.5 text-[#D97706]" />
              <span>⚡ দ্রুত উত্তর (Fast Answer)</span>
            </button>
          )}

          {onOpenVoiceDawah && (
            <button
              type="button"
              onClick={() => {
                const targetQ =
                  message.associatedQuestion || questionText || processedContent.slice(0, 80);
                onOpenVoiceDawah(targetQ);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E6F0EA] hover:bg-[#D5E6DC] text-[#14342B] border border-[#BDD6C5] text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
              title="এই বিষয়ে অমুসলিম বা অনুসন্ধানকারীর সাথে লাইভ বাংলা ভয়েস দাওয়াহ অনুশীলন করুন"
            >
              <Mic className="w-3.5 h-3.5 text-[#1D5E3C]" />
              <span>🎙️ লাইভ ভয়েস দাওয়াহ সংলাপ</span>
            </button>
          )}
        </div>

        {/* Comprehensive Progress Bar Card during PDF Export */}
        {isExportingPdf && pdfProgress && (
          <div className="mt-3 p-3.5 bg-[#FAF6EE] border border-[#DFD1B9] rounded-xl shadow-2xs animate-fade-in">
            <div className="flex items-center justify-between gap-2 mb-2 text-xs">
              <div className="flex items-center gap-2 text-[#855D28] font-semibold">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#855D28]" />
                <span>{pdfProgress.stage || 'পিডিএফ তৈরি হচ্ছে...'}</span>
              </div>
              <span className="font-mono font-bold text-xs text-[#14342B] bg-[#E8DEC9] px-2 py-0.5 rounded-md">
                {pdfProgress.percent}%
              </span>
            </div>

            {/* Track and Animated Bar */}
            <div className="w-full bg-[#E5DBC7] h-2 rounded-full overflow-hidden relative">
              <div
                className="bg-gradient-to-r from-[#14342B] via-[#855D28] to-[#1E5642] h-full rounded-full transition-all duration-300 ease-out shadow-xs"
                style={{ width: `${pdfProgress.percent}%` }}
              />
            </div>
            <div className="flex justify-between items-center mt-1.5 text-[10px] text-[#827866]">
              <span>জিরো বটম কাট-অফ ও একাডেমিক ফরম্যাটিং</span>
              <span>
                {pdfProgress.currentPage && pdfProgress.totalPages
                  ? `পৃষ্ঠা ${pdfProgress.currentPage} / ${pdfProgress.totalPages}`
                  : 'A4 লেআউট প্রসেসিং'}
              </span>
            </div>
          </div>
        )}

        {/* Subtle Footer Reminder & PDF Bar */}
        <div className="mt-3 pt-3 border-t border-[#F2ECE2] flex flex-wrap items-center justify-between gap-3 text-xs text-[#7F796E]">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isExportingPdf}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-2xs transition-colors cursor-pointer disabled:opacity-60 ${
              pdfSuccess
                ? 'bg-[#E7F5ED] text-[#1E6942] border border-[#B1DEC4]'
                : 'text-[#14342B] bg-[#F7F2E9] hover:bg-[#EFE7D8] border border-[#DED4C3]'
            }`}
          >
            {isExportingPdf ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#855D28]" />
                <span>পিডিএফ প্রস্তুত হচ্ছে ({pdfProgress?.percent || 0}%)...</span>
              </>
            ) : pdfSuccess ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#1E6942]" />
                <span>PDF সফলভাবে ডাউনলোড হয়েছে!</span>
              </>
            ) : (
              <>
                <FileDown className="w-3.5 h-3.5 text-[#855D28]" />
                <span>প্রশ্নোত্তরটি PDF হিসেবে সেভ করুন (দলিলসহ)</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2">
            <span className="italic font-serif text-[#183B2B]">وَاللَّهُ أَعْلَمُ</span>
            <span className="text-[11px] text-[#8C8477]">
              • Educational counsel • Not a binding personal Fatwa
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ChatMessageView = React.memo(
  ChatMessageViewInner,
  (prev, next) =>
    prev.message === next.message &&
    prev.isLatest === next.isLatest &&
    prev.questionText === next.questionText &&
    prev.division === next.division &&
    prev.currentLanguage === next.currentLanguage &&
    prev.isBookmarked === next.isBookmarked &&
    Boolean(prev.onRetry) === Boolean(next.onRetry)
);

