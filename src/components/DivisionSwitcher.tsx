import React from 'react';
import { AppDivision } from '../types';
import { Sparkles, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';

interface DivisionSwitcherProps {
  activeDivision: AppDivision;
  onSelectDivision: (division: AppDivision) => void;
  messageCount: number;
}

export const DivisionSwitcher: React.FC<DivisionSwitcherProps> = ({
  activeDivision,
  onSelectDivision,
}) => {
  return (
    <div className="w-full mb-6">
      {/* Visual Division Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-1.5 bg-[#EFE9DC] border border-[#DDD3C2] rounded-2xl shadow-inner">
        {/* Division 1: General & Common */}
        <button
          type="button"
          onClick={() => onSelectDivision('common')}
          className={`relative p-3.5 sm:p-4 rounded-xl text-left transition-all cursor-pointer flex flex-col justify-between ${
            activeDivision === 'common'
              ? 'bg-[#FFFFFF] text-[#1D211C] shadow-sm border border-[#D5C9B3] ring-1 ring-[#183B2B]/20'
              : 'bg-transparent text-[#5B5547] hover:bg-[#F7F3EB]'
          }`}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  activeDivision === 'common'
                    ? 'bg-[#F4EDE0] text-[#7A521D]'
                    : 'bg-[#E5DDCB] text-[#7A7263]'
                }`}
              >
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#825C27]">
                  ১ম বিভাগ • Division 1
                </span>
                <h2 className="text-sm sm:text-base font-bold text-[#183B2B] leading-snug font-serif">
                  সার্বজনীন জিজ্ঞাসা ও হেদায়াত
                </h2>
              </div>
            </div>
            {activeDivision === 'common' && (
              <CheckCircle2 className="w-4 h-4 text-[#2E7855] shrink-0 mt-0.5" />
            )}
          </div>

          <p className="text-xs text-[#52554C] leading-relaxed mb-2">
            সকল মানুষ, অনুসন্ধিৎসু অমুসলিম ও সাধারণ মুসলিমদের জন্য। জীবনের অর্থ, সংশয় নিরসন, ঈমানি সান্ত্বনা ও সহজ সমাধান।
          </p>

          <div className="flex items-center gap-1 text-[11px] font-semibold text-[#7A521D] mt-auto">
            <span>সহজ, স্নেহময় ও হৃদয়গ্রাহী উত্তর</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        {/* Division 2: Da'i Training & Mentorship */}
        <button
          type="button"
          onClick={() => onSelectDivision('dayee')}
          className={`relative p-3.5 sm:p-4 rounded-xl text-left transition-all cursor-pointer flex flex-col justify-between ${
            activeDivision === 'dayee'
              ? 'bg-[#183B2B] text-[#FFFFFF] shadow-sm border border-[#14342B] ring-1 ring-[#183B2B]'
              : 'bg-transparent text-[#5B5547] hover:bg-[#F7F3EB]'
          }`}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  activeDivision === 'dayee'
                    ? 'bg-[#224A38] text-[#E0C9A6]'
                    : 'bg-[#E5DDCB] text-[#7A7263]'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    activeDivision === 'dayee' ? 'text-[#D5C29F]' : 'text-[#5B5547]'
                  }`}
                >
                  ২য় বিভাগ • Division 2
                </span>
                <h2
                  className={`text-sm sm:text-base font-bold leading-snug font-serif ${
                    activeDivision === 'dayee' ? 'text-[#FFFFFF]' : 'text-[#183B2B]'
                  }`}
                >
                  দাঈ একাডেমি ও প্রশিক্ষণ
                </h2>
              </div>
            </div>
            {activeDivision === 'dayee' && (
              <CheckCircle2 className="w-4 h-4 text-[#D8C7A5] shrink-0 mt-0.5" />
            )}
          </div>

          <p
            className={`text-xs leading-relaxed mb-2 ${
              activeDivision === 'dayee' ? 'text-[#D7E3DC]' : 'text-[#52554C]'
            }`}
          >
            দাঈ, তার্কিক ও শিক্ষার্থীদের জন্য। তুলনামূলক ধর্মতত্ত্ব, যুক্তির ব্যবচ্ছেদ, GORAP মেথড ও ফিল্ড প্র্যাকটিস ড্রিল।
          </p>

          <div
            className={`flex items-center gap-1 text-[11px] font-semibold mt-auto ${
              activeDivision === 'dayee' ? 'text-[#E0C9A6]' : 'text-[#183B2B]'
            }`}
          >
            <span>পদ্ধতিগত প্রশিক্ষণ ও প্র্যাকটিস ড্রিল</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>
      </div>
    </div>
  );
};
