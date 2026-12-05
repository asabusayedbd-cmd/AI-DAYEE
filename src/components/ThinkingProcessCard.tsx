import React, { useState, useEffect, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import {
  BrainCircuit,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Zap,
  Flame,
  Copy,
  Check,
  Loader2,
  Clock,
  Compass,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { ThinkingPowerMode } from '../types';

interface ThinkingProcessCardProps {
  thinkingProcess?: string;
  isThinkingActive?: boolean;
  thinkingDurationSeconds?: number;
  thinkingMode?: ThinkingPowerMode;
  defaultExpanded?: boolean;
}

const MODE_BADGE_CONFIG = {
  standard: {
    label: 'স্ট্যান্ডার্ড হিকমাহ',
    enLabel: 'Standard Hikmah',
    icon: Zap,
    badgeColor: 'bg-[#F2EFE8] text-[#5C5648] border-[#DDD5C5]',
    headerBg: 'bg-[#F6F1E5]/80',
  },
  deep: {
    label: 'গভীর চিন্তন ও তাহকীক',
    enLabel: 'Deep Scholarly Reasoning',
    icon: BrainCircuit,
    badgeColor: 'bg-[#E6F0EB] text-[#164E33] border-[#B8D8C5]',
    headerBg: 'bg-gradient-to-r from-[#F0F7F2] via-[#F4F9F5] to-[#EAF4ED]',
  },
  ultra: {
    label: 'সর্বোচ্চ দার্শনিক ও আক্বীদাগত শক্তি',
    enLabel: 'Ultra Maximum Power',
    icon: Flame,
    badgeColor: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    headerBg: 'bg-gradient-to-r from-[#FFFBEB] via-[#FEF3C7]/60 to-[#FFF7ED]',
  },
} as const;

export const ThinkingProcessCard: React.FC<ThinkingProcessCardProps> = React.memo(({
  thinkingProcess,
  isThinkingActive = false,
  thinkingDurationSeconds,
  thinkingMode = 'deep',
  defaultExpanded = false,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(
    defaultExpanded || Boolean(isThinkingActive)
  );
  const [copied, setCopied] = useState(false);
  const [liveElapsedSeconds, setLiveElapsedSeconds] = useState<number>(0.0);

  // Live timer ticker while active thinking is underway (250ms cadence for silky 60fps UI)
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isThinkingActive) {
      setIsExpanded(true);
      const start = Date.now();
      interval = setInterval(() => {
        setLiveElapsedSeconds(Number(((Date.now() - start) / 1000).toFixed(1)));
      }, 250);
    } else {
      setLiveElapsedSeconds(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isThinkingActive]);

  const wordCount = useMemo(
    () => (thinkingProcess ? thinkingProcess.trim().split(/\s+/).length : 0),
    [thinkingProcess]
  );

  const renderedMarkdown = useMemo(
    () => (thinkingProcess ? <ReactMarkdown>{thinkingProcess}</ReactMarkdown> : null),
    [thinkingProcess]
  );

  if (!thinkingProcess && !isThinkingActive) {
    return null;
  }

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!thinkingProcess) return;
    try {
      await navigator.clipboard.writeText(thinkingProcess);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const resolvedMode = thinkingMode || 'deep';
  const modeBadgeConfig = MODE_BADGE_CONFIG[resolvedMode];
  const glowBorder =
    resolvedMode === 'ultra'
      ? isThinkingActive
        ? 'border-[#D97706]/70 ring-2 ring-[#D97706]/20'
        : 'border-[#FCD34D]'
      : resolvedMode === 'deep'
      ? isThinkingActive
        ? 'border-[#2E7855]/60 ring-2 ring-[#2E7855]/15'
        : 'border-[#C8DEC5]'
      : 'border-[#DDD5C5]';

  const BadgeIcon = modeBadgeConfig.icon;

  return (
    <div
      className={`mb-4 rounded-xl border ${glowBorder} bg-[#FCFAF6] shadow-xs overflow-hidden transition-all duration-300`}
    >
      {/* Clickable Header Bar */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2.5 ${modeBadgeConfig.headerBg} hover:opacity-95 transition-all cursor-pointer select-none border-b border-[#E8DDCA]`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#183B2B] font-serif">
            {isThinkingActive ? (
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B45309] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D97706]"></span>
              </span>
            ) : (
              <Sparkles className="w-4 h-4 text-[#9E782F] shrink-0" />
            )}
            <span className="font-bold tracking-tight">🤔 প্রজ্ঞাপূর্ণ গভীর চিন্তন প্রক্রিয়া</span>
            <span className="text-[10px] text-[#7A7364] font-normal hidden sm:inline">
              (Hikmah Deliberation Trace)
            </span>
          </div>

          {/* Mode Badge */}
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${modeBadgeConfig.badgeColor} shadow-2xs`}
          >
            <BadgeIcon className="w-3 h-3 shrink-0" />
            <span>{modeBadgeConfig.label}</span>
          </span>

          {/* Active Live Timer or Finished Duration Badge */}
          {isThinkingActive ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono font-bold text-[#92400E] bg-[#FEF3C7] border border-[#FDE68A] rounded-full animate-pulse">
              <Compass className="w-3 h-3 animate-spin text-[#B45309]" />
              <span>{liveElapsedSeconds.toFixed(1)}s বিশ্লেষণ চলছে...</span>
            </span>
          ) : thinkingDurationSeconds !== undefined ? (
            <span className="inline-flex items-center gap-1 text-[10px] text-[#5C5446] font-mono font-medium px-2 py-0.5 rounded-md bg-[#ECE4D3] border border-[#DDD1BE]">
              <Clock className="w-2.5 h-2.5 text-[#855D28]" />
              <span>{thinkingDurationSeconds}s চিন্তন সম্পূর্ণ</span>
            </span>
          ) : null}

          {/* Word Count Pill when available */}
          {!isThinkingActive && wordCount > 0 && (
            <span className="hidden md:inline-flex items-center gap-1 text-[10px] text-[#696150] px-2 py-0.5 rounded-md bg-[#F4EDE0] border border-[#E4D7C2]">
              <Layers className="w-2.5 h-2.5 text-[#8C7A5E]" />
              <span>{wordCount} শব্দ তাহকীক</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {thinkingProcess && (
            <div
              role="button"
              tabIndex={0}
              onClick={handleCopy}
              title="সম্পূর্ণ চিন্তন ধারা কপি করুন"
              className="p-1.5 text-[#786F5F] hover:text-[#183B2B] hover:bg-[#EDE5D3] rounded-md transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#2E7855]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </div>
          )}
          <span className="p-1 text-[#786F5F]">
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </div>
      </div>

      {/* Expandable Thought Trace Content */}
      {isExpanded && (
        <div className="p-4 text-xs text-[#33392E] leading-relaxed bg-[#FAF8F3]">
          {/* Cognitive Reasoning Steps Roadmap Bar */}
          <div className="mb-3.5 p-2.5 rounded-lg bg-[#F5EFE3] border border-[#E8DDCA] flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-[#574B37]">
            <div className="flex items-center gap-1 font-semibold text-[#183B2B]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#183B2B]" />
              <span>৪-ধাপের চিন্তন কাঠামো:</span>
            </div>
            <div className="flex flex-wrap items-center gap-1 text-[10px]">
              <span className="px-1.5 py-0.5 rounded bg-[#EAE2D2] text-[#473E30] font-medium">
                ১. মনস্তাত্ত্বিক প্রোফাইল
              </span>
              <span>→</span>
              <span className="px-1.5 py-0.5 rounded bg-[#EAE2D2] text-[#473E30] font-medium">
                ২. মূল সংশয় ব্যবচ্ছেদ
              </span>
              <span>→</span>
              <span className="px-1.5 py-0.5 rounded bg-[#EAE2D2] text-[#473E30] font-medium">
                ৩. কার্যকারণ ও বাস্তব উপমা
              </span>
              <span>→</span>
              <span className="px-1.5 py-0.5 rounded bg-[#EAE2D2] text-[#473E30] font-medium">
                ৪. ওহী ও আকলের সমন্বয়
              </span>
            </div>
          </div>

          {/* Live Thinking Status if still waiting for tokens */}
          {isThinkingActive && !thinkingProcess && (
            <div className="flex items-center gap-3 py-3 px-3 rounded-lg bg-[#FFFBEB] text-[#92400E] font-serif border border-[#FDE68A]">
              <Loader2 className="w-4 h-4 animate-spin text-[#D97706] shrink-0" />
              <div className="space-y-0.5">
                <p className="font-semibold text-xs text-[#78350F]">
                  প্রশ্নকারীর মনস্তত্ত্ব, মূল সংশয়, চিত্র উপাদান ও অকাট্য যৌক্তিক উপমা বিশ্লেষণ করা হচ্ছে...
                </p>
                <p className="text-[11px] text-[#92400E]">
                  চক্রাকার যুক্তি পরিহার করে সার্বজনীন কার্যকারণ ও সহীহ সুন্নাহর সমন্বয় প্রস্তুত হচ্ছে।
                </p>
              </div>
            </div>
          )}

          {/* Formatted Markdown of the internal thought trace */}
          {renderedMarkdown && (
            <div className="prose prose-xs max-w-none text-[#2E3529] font-sans prose-headings:font-serif prose-headings:text-[#163829] prose-p:my-1.5 prose-li:my-0.5 prose-strong:text-[#19402F] prose-headings:my-2 bg-white/70 p-3 rounded-lg border border-[#EDE4D5]">
              {renderedMarkdown}
            </div>
          )}

          {/* Completion indicator */}
          {isThinkingActive && thinkingProcess && (
            <div className="mt-3 pt-2 border-t border-[#E8DFC9] flex items-center justify-between gap-2 text-[11px] text-[#A67D28] font-medium">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-2 h-2 rounded-full bg-[#D97706] animate-ping" />
                <span>চিন্তন পর্ব সমাপ্তির পথে... চূড়ান্ত প্রাঞ্জল উত্তর প্রস্তুত হচ্ছে...</span>
              </span>
              <span className="font-mono text-[10px] text-[#8C6D2B]">
                {liveElapsedSeconds.toFixed(1)}s elapsed
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
});

