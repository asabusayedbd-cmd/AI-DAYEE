import React from 'react';
import { AppDivision } from '../types';
import { Sparkles, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';

interface DivisionSwitcherProps {
  activeDivision: AppDivision;
  onSelectDivision: (division: AppDivision) => void;
  messageCount: number;
}

export const DivisionSwitcher: React.FC<DivisionSwitcherProps> = React.memo(({
  activeDivision,
  onSelectDivision,
}) => {
  return (
    <div className="w-full mb-4">
      <div
        role="tablist"
        aria-label="Division Mode"
        className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 bg-[#EDE6D8] border border-[#DDD3C0] rounded-2xl"
      >
        {/* Division 1: Universal Inquiry */}
        <button
          type="button"
          role="tab"
          aria-selected={activeDivision === 'common'}
          onClick={() => onSelectDivision('common')}
          className={`relative px-3.5 py-3 rounded-xl text-left transition-[background-color,border-color,box-shadow,transform] duration-150 active:scale-[0.99] cursor-pointer flex items-center justify-between gap-3 min-h-[56px] ${
            activeDivision === 'common'
              ? 'bg-[#FFFFFF] text-[#1D211C] shadow-xs border border-[#C6B89E]'
              : 'bg-transparent text-[#5B5547] border border-transparent hover:bg-[#FAF7F0]/80'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                activeDivision === 'common'
                  ? 'bg-[#F4EDE0] text-[#7A521D] border border-[#E5D7BE]'
                  : 'bg-[#E4DDD0] text-[#6E6759]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#825C27]">
                <span>১ম বিভাগ</span>
                <span aria-hidden="true">·</span>
                <span>সহজ ও হৃদয়গ্রাহী উত্তর</span>
              </div>
              <h2 className="text-sm sm:text-[15px] font-bold text-[#183B2B] leading-snug font-serif truncate">
                সার্বজনীন জিজ্ঞাসা ও হেদায়াত
              </h2>
            </div>
          </div>
          {activeDivision === 'common' ? (
            <CheckCircle2 className="w-4 h-4 text-[#183B2B] shrink-0" />
          ) : (
            <ArrowRight className="w-4 h-4 text-[#8C8373] shrink-0" />
          )}
        </button>

        {/* Division 2: Da'i Training Academy */}
        <button
          type="button"
          role="tab"
          aria-selected={activeDivision === 'dayee'}
          onClick={() => onSelectDivision('dayee')}
          className={`relative px-3.5 py-3 rounded-xl text-left transition-[background-color,border-color,box-shadow,transform] duration-150 active:scale-[0.99] cursor-pointer flex items-center justify-between gap-3 min-h-[56px] ${
            activeDivision === 'dayee'
              ? 'bg-[#183B2B] text-[#FFFFFF] shadow-xs border border-[#10291E]'
              : 'bg-transparent text-[#5B5547] border border-transparent hover:bg-[#FAF7F0]/80'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                activeDivision === 'dayee'
                  ? 'bg-[#224A38] text-[#E0C9A6] border border-[#2F614A]'
                  : 'bg-[#E4DDD0] text-[#6E6759]'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div
                className={`flex items-center gap-1.5 text-[11px] font-medium ${
                  activeDivision === 'dayee' ? 'text-[#D5C29F]' : 'text-[#6A6355]'
                }`}
              >
                <span>২য় বিভাগ</span>
                <span aria-hidden="true">·</span>
                <span>GORAP ও ফিল্ড ড্রিল</span>
              </div>
              <h2
                className={`text-sm sm:text-[15px] font-bold leading-snug font-serif truncate ${
                  activeDivision === 'dayee' ? 'text-[#FFFFFF]' : 'text-[#183B2B]'
                }`}
              >
                দাঈ একাডেমি ও প্রশিক্ষণ
              </h2>
            </div>
          </div>
          {activeDivision === 'dayee' ? (
            <CheckCircle2 className="w-4 h-4 text-[#E0C9A6] shrink-0" />
          ) : (
            <ArrowRight className="w-4 h-4 text-[#8C8373] shrink-0" />
          )}
        </button>
      </div>
    </div>
  );
});

DivisionSwitcher.displayName = 'DivisionSwitcher';
