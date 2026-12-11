import React, { useState, useEffect, useMemo } from 'react';
import {
  HeartHandshake,
  Compass,
  Scale,
  BookOpen,
  Feather,
  ShieldCheck,
  Languages,
  GraduationCap,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { SCENARIO_PROMPTS, SCENARIO_PROMPTS_BN } from '../data/scholarPrompts';
import { PromptTemplate, AppDivision } from '../types';

interface ScenarioSelectorProps {
  onSelectPrompt: (prompt: PromptTemplate) => void;
  isLoading: boolean;
  activeDivision?: AppDivision;
  onSelectDivision?: (division: AppDivision) => void;
}

export const ScenarioSelector: React.FC<ScenarioSelectorProps> = React.memo(({
  onSelectPrompt,
  isLoading,
  activeDivision = 'common',
}) => {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [filter, setFilter] = useState<'all' | 'dawah' | 'truth' | 'comparative' | 'fiqh'>(
    activeDivision === 'dayee' ? 'dawah' : 'all'
  );

  // Sync default filter when division changes
  useEffect(() => {
    if (activeDivision === 'dayee') {
      setFilter('dawah');
    } else {
      setFilter('all');
    }
  }, [activeDivision]);

  const basePrompts = lang === 'bn' ? SCENARIO_PROMPTS_BN : SCENARIO_PROMPTS;

  const activePrompts = useMemo(() => {
    return basePrompts.filter((item) => {
      if (filter === 'dawah') {
        return item.id.includes('dawah') || item.iconName === 'GraduationCap' || item.id.includes('argument-engine');
      }
      if (filter === 'truth') {
        return item.id.includes('truth') || item.category === 'inquirer';
      }
      if (filter === 'comparative') {
        return item.id.includes('comparative') || item.id.includes('argument-engine') || item.id.includes('jesus') || item.iconName === 'Scale';
      }
      if (filter === 'fiqh') {
        return item.id.includes('fiqh') || item.id.includes('science') || item.id.includes('women');
      }
      return true;
    });
  }, [basePrompts, filter]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-[#183B2B]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#9A7338]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-[#2D5A46]" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#8A6538]" />;
      case 'Scale':
        return <Scale className="w-5 h-5 text-[#73523B]" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-[#2E5466]" />;
      case 'Feather':
        return <Feather className="w-5 h-5 text-[#3F664B]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#5C5749]" />;
      default:
        return <BookOpen className="w-5 h-5 text-[#2D5A46]" />;
    }
  };

  const getKickerText = (item: PromptTemplate): { label: string; colorClass: string } => {
    if (item.id.includes('dawah')) {
      return {
        label: lang === 'bn' ? 'দাঈ প্রশিক্ষণ' : 'Dawah Mentor',
        colorClass: 'text-[#1B4D36]',
      };
    }
    if (item.id.includes('truth')) {
      return {
        label: lang === 'bn' ? 'সত্য উপলব্ধি' : 'Truth of Islam',
        colorClass: 'text-[#865E26]',
      };
    }
    if (item.id.includes('comparative') || item.id.includes('argument-engine')) {
      return {
        label: lang === 'bn' ? 'তুলনামূলক ধর্মতত্ত্ব' : 'Comparative Religion',
        colorClass: 'text-[#1B4431]',
      };
    }
    switch (item.category) {
      case 'sinner':
        return {
          label: lang === 'bn' ? 'তাওবাহ ও রহমত' : 'Tawbah & Mercy',
          colorClass: 'text-[#24523C]',
        };
      case 'doubter':
        return {
          label: lang === 'bn' ? 'বিজ্ঞান ও যুক্তি' : 'Science & Reason',
          colorClass: 'text-[#7A562B]',
        };
      case 'inquirer':
        return {
          label: lang === 'bn' ? 'তাওহীদ ও পয়গম্বর' : 'Tawheed & Prophets',
          colorClass: 'text-[#2B546D]',
        };
      default:
        return {
          label: lang === 'bn' ? 'ফিকহ্ ও হিকমাহ' : 'Fiqh & Wisdom',
          colorClass: 'text-[#554E41]',
        };
    }
  };

  const filterTabs: Array<{
    key: 'all' | 'dawah' | 'truth' | 'comparative' | 'fiqh';
    labelBn: string;
    labelEn: string;
    icon?: React.ReactNode;
  }> = [
    { key: 'all', labelBn: 'সব জিজ্ঞাসা', labelEn: 'All Topics' },
    { key: 'dawah', labelBn: 'দাঈ প্রশিক্ষণ ও কৌশল', labelEn: 'Dawah Training', icon: <GraduationCap className="w-3.5 h-3.5" /> },
    { key: 'truth', labelBn: 'অমুসলিমদের সত্যের দিশা', labelEn: 'Truth of Islam', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { key: 'comparative', labelBn: 'তুলনামূলক ধর্মতত্ত্ব', labelEn: 'Comparative Religion', icon: <Scale className="w-3.5 h-3.5" /> },
    { key: 'fiqh', labelBn: 'ফিকহ্, বিজ্ঞান ও সমাজ', labelEn: 'Fiqh & Reason', icon: <BookOpen className="w-3.5 h-3.5" /> },
  ];

  return (
    <section className="w-full mt-5 mb-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-3.5">
        <div>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[#183B2B] tracking-tight">
            {lang === 'bn' ? 'দ্রুত জিজ্ঞাসা ও গবেষণা' : 'Quick Inquiries & Exploration'}
          </h2>
          <p className="text-xs text-[#5E6458] mt-0.5">
            {lang === 'bn'
              ? 'কুরআন, সুন্নাহ ও চার মাজহাবের নির্ভরযোগ্য মূলনীতির আলোকে'
              : "Grounded in the Qur'an, Sunnah, and classical scholarship"}
          </p>
        </div>

        {/* Compact Language Segmented Switch */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#EFE9DC] border border-[#DDD3C0] text-xs font-medium self-start sm:self-auto shrink-0">
          <Languages className="w-3.5 h-3.5 text-[#635A4B] ml-1.5 mr-0.5" />
          <button
            type="button"
            onClick={() => setLang('bn')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer min-h-[32px] whitespace-nowrap ${
              lang === 'bn'
                ? 'bg-[#183B2B] text-[#FFFFFF] font-semibold'
                : 'text-[#5A5344] hover:text-[#183B2B]'
            }`}
          >
            বাংলা
          </button>
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer min-h-[32px] whitespace-nowrap ${
              lang === 'en'
                ? 'bg-[#183B2B] text-[#FFFFFF] font-semibold'
                : 'text-[#5A5344] hover:text-[#183B2B]'
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Horizontally Scrollable App Filter Tabs */}
      <div className="flex items-center gap-1.5 mb-4 p-1 bg-[#EFE9DC] border border-[#DFD5C2] rounded-xl overflow-x-auto scrollbar-none max-w-full">
        {filterTabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[36px] ${
              filter === tab.key
                ? 'bg-[#183B2B] text-[#FFFFFF] font-semibold shadow-2xs'
                : 'text-[#554E41] hover:bg-[#FAF7F0] hover:text-[#183B2B]'
            }`}
          >
            {tab.icon}
            <span>{lang === 'bn' ? tab.labelBn : tab.labelEn}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {activePrompts.map((item) => {
          const kicker = getKickerText(item);
          return (
            <button
              key={item.id}
              id={`prompt-${item.id}`}
              type="button"
              disabled={isLoading}
              onClick={() => onSelectPrompt(item)}
              className="text-left bg-[#FFFFFF] hover:bg-[#FAF8F3] p-4 rounded-2xl border border-[#E3DAC6] hover:border-[#C5B69B] transition-[transform,border-color,background-color,box-shadow] duration-150 hover:-translate-y-0.5 active:scale-[0.985] shadow-2xs hover:shadow-xs group disabled:opacity-60 flex flex-col justify-between cursor-pointer min-h-[132px]"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#F4EFE4] group-hover:bg-[#EAE3D4] transition-colors flex items-center justify-center shrink-0">
                    {getIcon(item.iconName)}
                  </div>
                  <div className="text-right min-w-0">
                    <span className={`text-[11px] font-semibold block ${kicker.colorClass}`}>
                      {kicker.label}
                    </span>
                    {item.arabicTitle && (
                      <span className="font-arabic text-xs text-[#7B7466] block truncate" dir="rtl">
                        {item.arabicTitle}
                      </span>
                    )}
                  </div>
                </div>
                <h3 className="font-serif font-semibold text-sm sm:text-[15px] text-[#1E2E25] group-hover:text-[#143B2B] transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5E6458] mt-1 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#F2ECE2] text-[11px] font-semibold text-[#2E684D] flex items-center justify-between">
                <span>{lang === 'bn' ? 'জিজ্ঞাসা শুরু করুন' : 'Open Inquiry'}</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
});

ScenarioSelector.displayName = 'ScenarioSelector';
