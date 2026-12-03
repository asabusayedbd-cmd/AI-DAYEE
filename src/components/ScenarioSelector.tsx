import React, { useState, useEffect } from 'react';
import { HeartHandshake, Compass, Scale, BookOpen, Feather, ShieldCheck, Languages, GraduationCap, Sparkles } from 'lucide-react';
import { SCENARIO_PROMPTS, SCENARIO_PROMPTS_BN } from '../data/scholarPrompts';
import { PromptTemplate, AppDivision } from '../types';

interface ScenarioSelectorProps {
  onSelectPrompt: (prompt: PromptTemplate) => void;
  isLoading: boolean;
  activeDivision?: AppDivision;
  onSelectDivision?: (division: AppDivision) => void;
}

export const ScenarioSelector: React.FC<ScenarioSelectorProps> = ({
  onSelectPrompt,
  isLoading,
  activeDivision = 'common',
  onSelectDivision,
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

  const activePrompts = basePrompts.filter((item) => {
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

  const getTagBadge = (item: PromptTemplate) => {
    if (item.id.includes('dawah')) {
      return (
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#E4EFE8] text-[#1B4D36] border border-[#C5DDCF]">
          {lang === 'bn' ? 'দাঈ প্রশিক্ষণ' : 'Dawah Mentor'}
        </span>
      );
    }
    if (item.id.includes('truth')) {
      return (
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#FAF2E4] text-[#865E26] border border-[#EBD6B5]">
          {lang === 'bn' ? 'সত্য উপলব্ধি' : 'Truth of Islam'}
        </span>
      );
    }
    if (item.id.includes('comparative') || item.id.includes('argument-engine')) {
      return (
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#EBF2ED] text-[#1B4431] border border-[#C0DAC9]">
          {lang === 'bn' ? 'তুলনামূলক ধর্মতত্ত্ব' : 'Comparative Religion'}
        </span>
      );
    }
    switch (item.category) {
      case 'sinner':
        return (
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#EBF2ED] text-[#24523C] border border-[#D5E3D9]">
            {lang === 'bn' ? 'তাওবাহ ও রহমত' : 'Tawbah & Mercy'}
          </span>
        );
      case 'doubter':
        return (
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#F8F1E4] text-[#7A562B] border border-[#E9DDC9]">
            {lang === 'bn' ? 'বিজ্ঞান ও যুক্তি' : 'Science & Reason'}
          </span>
        );
      case 'inquirer':
        return (
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#EBF3F8] text-[#2B546D] border border-[#D0E3EF]">
            {lang === 'bn' ? 'তাওহীদ ও পয়গম্বর' : 'Tawheed & Prophets'}
          </span>
        );
      default:
        return (
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#F0EBE2] text-[#554E41] border border-[#DFD6C8]">
            {lang === 'bn' ? 'ফিকহ্ ও হিকমাহ' : 'Fiqh & Wisdom'}
          </span>
        );
    }
  };

  return (
    <div className="w-full my-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6 pb-2 border-b border-[#EAE2D2]">
        <div className="text-center sm:text-left">
          <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#183B2B] tracking-tight">
            {lang === 'bn' ? 'প্রজ্ঞাপূর্ণ ইসলামী নির্দেশনা ও জিজ্ঞাসা' : 'Explore Prophetic Scholarly Inquiries'}
          </h2>
          <p className="text-xs sm:text-sm text-[#5E6458] mt-1 max-w-xl">
            {lang === 'bn' 
              ? 'কুরআন, সুন্নাহ ও চার মাজহাবের নির্ভরযোগ্য ফিকহী মূলনীতির আলোকে রচিত প্রজ্ঞাপূর্ণ পথনির্দেশ।'
              : 'Grounded in the Holy Qur\'an, Authentic Sunnah, and classical jurisprudence.'}
          </p>
        </div>

        {/* Language selector toggle */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#EFE9DC] border border-[#DDD3C0] text-xs font-medium shrink-0 shadow-2xs">
          <Languages className="w-3.5 h-3.5 text-[#635A4B] ml-1.5 mr-0.5" />
          <button
            type="button"
            onClick={() => setLang('bn')}
            className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
              lang === 'bn'
                ? 'bg-[#183B2B] text-[#FFFFFF] shadow-2xs font-semibold'
                : 'text-[#5A5344] hover:text-[#183B2B]'
            }`}
          >
            বাংলা
          </button>
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
              lang === 'en'
                ? 'bg-[#183B2B] text-[#FFFFFF] shadow-2xs font-semibold'
                : 'text-[#5A5344] hover:text-[#183B2B]'
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
            filter === 'all'
              ? 'bg-[#183B2B] text-white shadow-2xs'
              : 'bg-[#F2EDE2] text-[#554E41] hover:bg-[#EAE2D2] border border-[#DDD3C0]'
          }`}
        >
          {lang === 'bn' ? 'সব জিজ্ঞাসা' : 'All Topics'}
        </button>
        <button
          type="button"
          onClick={() => setFilter('dawah')}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
            filter === 'dawah'
              ? 'bg-[#183B2B] text-white shadow-2xs'
              : 'bg-[#F2EDE2] text-[#554E41] hover:bg-[#EAE2D2] border border-[#DDD3C0]'
          }`}
        >
          <GraduationCap className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'দাঈ প্রশিক্ষণ ও কৌশল' : 'Dawah Training'}</span>
        </button>
        <button
          type="button"
          onClick={() => setFilter('truth')}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
            filter === 'truth'
              ? 'bg-[#183B2B] text-white shadow-2xs'
              : 'bg-[#F2EDE2] text-[#554E41] hover:bg-[#EAE2D2] border border-[#DDD3C0]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'অমুসলিমদের সত্যের দিশা' : 'Truth of Islam'}</span>
        </button>
        <button
          type="button"
          onClick={() => setFilter('comparative')}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
            filter === 'comparative'
              ? 'bg-[#183B2B] text-white shadow-2xs'
              : 'bg-[#F2EDE2] text-[#554E41] hover:bg-[#EAE2D2] border border-[#DDD3C0]'
          }`}
        >
          <Scale className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'তুলনামূলক ধর্মতত্ত্ব' : 'Comparative Religion'}</span>
        </button>
        <button
          type="button"
          onClick={() => setFilter('fiqh')}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
            filter === 'fiqh'
              ? 'bg-[#183B2B] text-white shadow-2xs'
              : 'bg-[#F2EDE2] text-[#554E41] hover:bg-[#EAE2D2] border border-[#DDD3C0]'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'ফিকহ্, বিজ্ঞান ও সমাজ' : 'Fiqh & Reason'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {activePrompts.map((item) => (
          <button
            key={item.id}
            id={`prompt-${item.id}`}
            disabled={isLoading}
            onClick={() => onSelectPrompt(item)}
            className="text-left bg-[#FFFFFF] hover:bg-[#F9F7F2] p-4 rounded-xl border border-[#E8E1D3] hover:border-[#D1C4AC] transition-all duration-200 shadow-2xs hover:shadow-xs group disabled:opacity-60 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2.5">
                <div className="p-2 rounded-lg bg-[#F5F2EB] group-hover:bg-[#EAE4D7] transition-colors">
                  {getIcon(item.iconName)}
                </div>
                <div className="flex flex-col items-end gap-1">
                  {getTagBadge(item)}
                  {item.arabicTitle && (
                    <span className="font-arabic text-xs text-[#7B7466]">
                      {item.arabicTitle}
                    </span>
                  )}
                </div>
              </div>
              <h3 className="font-serif font-semibold text-sm sm:text-base text-[#1E2E25] group-hover:text-[#143B2B] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-[#61685C] mt-1.5 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-4 pt-2.5 border-t border-[#F2ECE2] text-[11px] font-medium text-[#2E684D] flex items-center justify-between">
              <span>{lang === 'bn' ? 'জিজ্ঞাসা শুরু করুন' : 'Open Inquiry'}</span>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
