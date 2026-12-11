import React, { useState, useMemo } from 'react';
import {
  Globe,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Search,
  Loader2,
  Newspaper,
  BookOpen,
  GraduationCap,
} from 'lucide-react';
import { WebSearchSource } from '../types';

interface WebSearchCardProps {
  isSearchingWeb?: boolean;
  searchQueries?: string[];
  webSources?: WebSearchSource[];
  searchDurationSeconds?: number;
}

const SOURCE_TYPE_LABELS: Record<NonNullable<WebSearchSource['sourceType']>, { label: string; badgeClass: string }> = {
  news: {
    label: 'সংবাদ',
    badgeClass: 'bg-[#EEF5F0] text-[#184D33] border-[#C5DDD0]',
  },
  scholar: {
    label: 'গবেষণা',
    badgeClass: 'bg-[#FBF3E2] text-[#7D5318] border-[#E7D4AD]',
  },
  encyclopedia: {
    label: 'বিশ্বকোষ',
    badgeClass: 'bg-[#EEF2F6] text-[#284766] border-[#CBD6E2]',
  },
  web: {
    label: 'ওয়েব',
    badgeClass: 'bg-[#F3EFE6] text-[#5C5344] border-[#DDD3BF]',
  },
};

export const WebSearchCard: React.FC<WebSearchCardProps> = React.memo(({
  isSearchingWeb = false,
  searchQueries,
  webSources,
  searchDurationSeconds,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const uniqueDomains = useMemo(() => {
    if (!webSources || webSources.length === 0) return [];
    const seen = new Set<string>();
    const list: string[] = [];
    for (const src of webSources) {
      if (src.domain && !seen.has(src.domain)) {
        seen.add(src.domain);
        list.push(src.domain);
      }
      if (list.length >= 3) break;
    }
    return list;
  }, [webSources]);

  const hasSources = Boolean(webSources && webSources.length > 0);
  const hasQueries = Boolean(searchQueries && searchQueries.length > 0);

  if (!isSearchingWeb && !hasSources && !hasQueries) {
    return null;
  }

  return (
    <div className="mb-3 rounded-xl border border-[#C7DBD0] bg-[#F7FBF8] shadow-2xs overflow-hidden transition-colors">
      <button
        type="button"
        onClick={() => {
          if (!isSearchingWeb && (hasSources || hasQueries)) {
            setIsExpanded((prev) => !prev);
          }
        }}
        className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2.5 bg-gradient-to-r from-[#ECF5EF] via-[#F2F8F4] to-[#E8F2EC] ${
          !isSearchingWeb && (hasSources || hasQueries)
            ? 'hover:brightness-[0.98] cursor-pointer'
            : 'cursor-default'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          {isSearchingWeb ? (
            <Loader2 className="w-4 h-4 text-[#184D33] animate-spin shrink-0" />
          ) : (
            <Globe className="w-4 h-4 text-[#184D33] shrink-0" />
          )}

          <span className="text-xs font-bold text-[#14342B] font-serif tracking-tight">
            {isSearchingWeb
              ? 'লাইভ ওয়েব অনুসন্ধান চলছে...'
              : hasSources
              ? `ওয়েব অনুসন্ধান সম্পন্ন · ${webSources!.length}টি প্রামাণিক উৎস`
              : 'ওয়েব অনুসন্ধান সম্পন্ন'}
          </span>

          {!isSearchingWeb && searchDurationSeconds !== undefined && (
            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-[#E0EFE6] text-[#184D33] border border-[#C0DBC9] tabular-nums">
              {searchDurationSeconds}s
            </span>
          )}

          {isSearchingWeb && hasQueries && (
            <span className="text-[11px] text-[#416453] truncate max-w-[240px] sm:max-w-md">
              &ldquo;{searchQueries![0]}&rdquo;
            </span>
          )}

          {!isSearchingWeb && !isExpanded && uniqueDomains.length > 0 && (
            <div className="hidden sm:flex items-center gap-1 text-[10px] text-[#456354]">
              {uniqueDomains.map((domain) => (
                <span
                  key={domain}
                  className="px-1.5 py-0.5 rounded bg-white/80 border border-[#CFE0D5] truncate max-w-[120px]"
                >
                  {domain}
                </span>
              ))}
            </div>
          )}
        </div>

        {!isSearchingWeb && (hasSources || hasQueries) && (
          <span className="p-1 text-[#3D5E4D] shrink-0">
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        )}
      </button>

      {isExpanded && !isSearchingWeb && (
        <div className="p-3.5 border-t border-[#D7E6DC] bg-[#FAFDFB] space-y-3">
          {hasQueries && (
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#355445]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#14342B]">
                <Search className="w-3 h-3" />
                <span>সার্চ কোয়েরি:</span>
              </span>
              {searchQueries!.map((q, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-md bg-[#EDF5F0] border border-[#CFE0D5] text-[#1D4732] font-medium"
                >
                  {q}
                </span>
              ))}
            </div>
          )}

          {hasSources ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {webSources!.map((source) => {
                const typeMeta = SOURCE_TYPE_LABELS[source.sourceType || 'web'];
                const TypeIcon =
                  source.sourceType === 'news'
                    ? Newspaper
                    : source.sourceType === 'scholar'
                    ? GraduationCap
                    : source.sourceType === 'encyclopedia'
                    ? BookOpen
                    : Globe;

                return (
                  <a
                    key={source.id}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between gap-1.5 p-2.5 rounded-lg bg-white border border-[#DCE8E0] hover:border-[#184D33] hover:shadow-2xs transition-all"
                  >
                    <div className="space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-1.5 min-w-0">
                          <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded bg-[#14342B] text-[#FAF7F0] text-[10px] font-mono font-bold shrink-0">
                            {source.id}
                          </span>
                          <p className="text-xs font-semibold text-[#182921] group-hover:text-[#14342B] line-clamp-2 leading-snug">
                            {source.title}
                          </p>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-[#7B9184] group-hover:text-[#14342B] shrink-0 mt-0.5" />
                      </div>

                      {source.snippet && (
                        <p className="text-[11px] text-[#55615B] line-clamp-2 leading-relaxed">
                          {source.snippet}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1 text-[10px] text-[#66786E]">
                      <span className="truncate font-medium">{source.domain}</span>
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border shrink-0 font-medium ${typeMeta.badgeClass}`}
                      >
                        <TypeIcon className="w-2.5 h-2.5" />
                        <span>{typeMeta.label}</span>
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          ) : (
            <p className="text-[11px] text-[#56665E]">
              এই বিষয়ে কোনো সরাসরি বহিঃলিঙ্ক প্রয়োজন হয়নি; কুরআন, সহীহ সুন্নাহ ও প্রজ্ঞাপূর্ণ বিশ্লেষণের ভিত্তিতে উত্তর তৈরি করা হয়েছে।
            </p>
          )}
        </div>
      )}
    </div>
  );
});

WebSearchCard.displayName = 'WebSearchCard';
