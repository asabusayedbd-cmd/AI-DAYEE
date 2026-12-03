import React from 'react';
import { X, Sparkles, Brain, ShieldCheck, Heart, Lightbulb, Compass, ArrowRight, BookOpen, Scale } from 'lucide-react';

interface HikmahDawahModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPrompt: (promptText: string) => void;
}

export const HikmahDawahModal: React.FC<HikmahDawahModalProps> = ({
  isOpen,
  onClose,
  onSelectPrompt,
}) => {
  if (!isOpen) return null;

  const corePrinciples = [
    {
      icon: Brain,
      title: '১. বৃত্তাকার যুক্তি পরিহার (Beyond Circular References)',
      desc: 'অমুসলিম বা সংশয়বাদী ব্যক্তি কুরআনকে ঐশী গ্রন্থ বলে বিশ্বাস করেন না। তাই শুধু "কুরআনে বলা আছে" বলা তাদের নিকট অযৌক্তিক বৃত্তাকার প্রমাণ (Circular Reasoning)। এখানে প্রথম মূলনীতি (First Principles), পর্যবেক্ষণলব্ধ বাস্তবতা ও সার্বজনীন যুক্তির মাধ্যমে সত্য প্রমাণ করা আবশ্যক।',
    },
    {
      icon: Compass,
      title: '২. প্রশ্ন ও অপ্রকাশ্য অনুমান অনুধাবন (Unpack Hidden Assumptions)',
      desc: 'প্রশ্নকারীর অন্তর্নিহিত দৃষ্টিভঙ্গি (যেমন বস্তুবাদের ভ্রান্তি, আবেগীয় ক্ষত বা নিয়তিবাদ) গভীরভাবে বিশ্লেষণ করা। কাউকে ব্যঙ্গ বা তুচ্ছতাচ্ছিল্য না করে তাদের যুক্তির মূল ভিত্তি সম্মানের সাথে চিহ্নিত করা।',
    },
    {
      icon: Scale,
      title: '৩. সুনির্দিষ্ট বিভাজন (Qat\'i, Zanni & Ghayb)',
      desc: 'অকাট্য প্রমাণিত সত্য (Qat\'i), গবেষকদের গ্রহণযোগ্য ইজতিহাদ বা ব্যাখ্যা (Zanni), এবং অদৃশ্যের জ্ঞান (Ghayb)-এর মধ্যে সুস্পষ্ট সীমারেখা বজায় রাখা। জ্ঞানের সীমাবদ্ধতা স্বীকার করা বুদ্ধিবৃত্তিক সততার পরিচয়।',
    },
    {
      icon: ShieldCheck,
      title: '৪. কঠিন সংশয়ের অকপট স্বীকারোক্তি ও সর্বোত্তম সমাধান',
      desc: 'যদি কোনো প্রশ্নে প্রকৃত দার্শনিক জটিলতা থাকে (যেমন দুঃখ-কষ্টের সমস্যা বা তকদীর বনাম স্বাধীন ইচ্ছা), তবে তা সৎভাবে স্বীকার করে ইসলামের সবচেয়ে মজবুত যুক্তি ও প্রজ্ঞাপূর্ণ সমাধান উপস্থাপন করা। দুর্বল যুক্তি কখনোই আরোপ না করা।',
    },
    {
      icon: Heart,
      title: '৫. ব্যক্তিকে নয়, যুক্তিকে খণ্ডন (Manners & Adab)',
      desc: 'ব্যক্তিগত আক্রমণ সম্পূর্ণ বর্জন। পরম বিনম্রতা, মমতা ও নৈতিক শ্রেষ্ঠত্বের সাথে ভুল চিন্তাধারা খণ্ডন করা। লক্ষ্য জয়লাভ নয়, বরং সত্যকে বোধগম্য ও হৃদয়ে অনুভবযোগ্য করে তোলা।',
    },
    {
      icon: Lightbulb,
      title: '৬. সম্ভাব্য পাল্টা প্রশ্নের পূর্ব-সমাধান ও চিন্তার দ্বার উন্মোচন',
      desc: 'প্রশ্নকারীর মনে পরবর্তীতে কী কঠিন পাল্টা যুক্তি আসতে পারে তা আগেই অনুমান করে স্বপ্রণোদিতভাবে সমাধান দেওয়া এবং শেষে গভীর আত্মচিন্তার জন্য শ্রদ্ধাশীল দ্বার উন্মুক্ত রাখা।',
    },
  ];

  const samplePrompts = [
    {
      title: 'স্রষ্টার অস্তিত্ব ও প্রথম মূলনীতি (Who created God?)',
      scenario: 'অবাস্তব অসীম চক্রের (Infinite Regress) যৌক্তিক অসম্ভবতা ও প্রথম কারণের অনিবার্যতা।',
      prompt: 'কোনো অমুসলিম যদি প্রশ্ন করেন: "সবকিছুর যদি একজন স্রষ্টা প্রয়োজন হয়, তবে স্রষ্টাকে কে সৃষ্টি করেছে?"—কোনো বৃত্তাকার প্রমাণ ছাড়া প্রথম মূলনীতি (First Principles) ও যুক্তির সাহায্যে এর অকাট্য প্রজ্ঞাপূর্ণ উত্তর দিন।',
    },
    {
      title: 'দুঃখ-কষ্টের সমস্যা ও পরম দয়াময় স্রষ্টা (Problem of Evil)',
      scenario: 'পরীক্ষার জগৎ বনাম বিনোদন পার্ক, পূর্ণাঙ্গ সামগ্রিক জ্ঞান ও মানুষের সীমিত প্রজ্ঞা।',
      prompt: 'একজন সংশয়বাদী জানতে চান: "ঈশ্বর যদি পরম দয়াময় ও সর্বশক্তিমান হন, তবে নিষ্পাপ শিশুর দুরারোগ্য ব্যাধি ও প্রাকৃতিক দুর্যোগ কেন ঘটে?"—হিকমাহ দাওয়াহ মোডে গভীর প্রজ্ঞা, সহানুভূতি ও শক্তিশালী যুক্তি দিয়ে বিষয়টি বুঝিয়ে বলুন।',
    },
    {
      title: 'তকদীর বনাম মানুষের স্বাধীন ইচ্ছা (Free Will & Predestination)',
      scenario: 'শিক্ষক-ছাত্রের উপমা, ঈশ্বরের অসীম জ্ঞান বনাম জবরদস্তিমুক্ত মানুষের কর্মপছন্দ।',
      prompt: 'সংশয়বাদীদের সাধারণ প্রশ্ন: "ঈশ্বর যদি আগেই জানেন আমি ভবিষ্যতে কী অপরাধ করব, তবে আমাকে সৃষ্টি করার কী দরকার ছিল এবং কেন শাস্তি দেওয়া হবে?"—হিকমাহ দাওয়াহ নীতির আলোকে শিক্ষক ও পরীক্ষার বাস্তবসম্মত উপমা দিয়ে বিষয়টি প্রাঞ্জলভাবে ব্যাখ্যা করুন।',
    },
    {
      title: 'নৈতিকতার বস্তুনিষ্ঠ ভিত্তি (Objective Morality & Atheism)',
      scenario: 'বস্তুবাদ ও বিবর্তন কখনোই বস্তুনিষ্ঠ ভালো-মন্দের মাপকাঠি দিতে পারে না।',
      prompt: 'কোনো ধর্মগ্রন্থ বা অলৌকিক দাবি ছাড়াই, শুধুমাত্র যুক্তির আলোকে প্রমাণ করুন যে স্রষ্টার অস্তিত্ব স্বীকার না করলে পৃথিবীতে সার্বজনীন ও বস্তুনিষ্ঠ ন্যায়-অন্যায় (Objective Morality) বলে কিছুই অবশিষ্ট থাকে না।',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby="hikmah-modal-title"
        className="bg-[#FDFBF7] border border-[#E4DCB8] rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#14342B] text-[#FFFFFF] flex items-center justify-between border-b border-[#234D3F]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E0C9A6]/20 border border-[#E0C9A6]/30 flex items-center justify-center text-[#E0C9A6]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="hikmah-modal-title" className="text-base sm:text-lg font-bold font-serif text-[#F8F5EE]">
                  হিকমাহ দাওয়াহ মোড (Hikmah Dawah Mode)
                </h2>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#C99C54]/30 text-[#EBD7AC] border border-[#C99C54]/50">
                  Active Charter
                </span>
              </div>
              <p className="text-xs text-[#BED1C6]">
                প্রজ্ঞাপূর্ণ যুক্তি, সার্বজনীন প্রমাণ ও সহানুভূতিশীল সত্য উন্মোচন
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#BED1C6] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 text-sm">
          {/* Top Banner: Non-circular rule */}
          <div className="bg-[#FAF4E6] border border-[#E0C9A6] rounded-xl p-4 text-[#3D3528]">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#C99C54]/20 text-[#855D28] shrink-0 mt-0.5">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#14342B] mb-1">
                  মূল নীতি: অমুসলিম ও সংশয়বাদীর ক্ষেত্রে শুধু কুরআনের রেফারেন্স যথেষ্ট নয়
                </h3>
                <p className="text-xs leading-relaxed text-[#564D3B]">
                  যেহেতু একজন অমুসলিম বা নাস্তিক কুরআনকে ঐশী বাণী বলে মানেন না, তাই &quot;কুরআন বলেছে তাই সত্য&quot; বলা তাঁদের কাছে বৃত্তাকার যুক্তি (Circular Reasoning)। হিকমাহ দাওয়াহ মোডে প্রতিটি বিষয়ের সমাধান প্রথমে সার্বজনীন যুক্তি, প্রথম মূলনীতি (First Principles), বৈজ্ঞানিক পর্যবেক্ষণ ও বাস্তব উপমার মাধ্যমে প্রতিষ্ঠিত করা হয়; অতঃপর কুরআনের নির্ভুল বাণী দিয়ে তা প্রস্ফুটিত করা হয়।
                </p>
              </div>
            </div>
          </div>

          {/* 6 Golden Pillars Grid */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#14342B] mb-3 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#1E5642]" />
              হিকমাহ দাওয়াহ মোডের ৬টি সোনালী স্তম্ভ
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {corePrinciples.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-white border border-[#E9E2D2] shadow-2xs hover:border-[#C4B79A] transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-7 h-7 rounded-lg bg-[#EAEFEA] text-[#14342B] flex items-center justify-center shrink-0">
                        <IconComponent className="w-3.5 h-3.5" />
                      </div>
                      <h4 className="font-semibold text-xs text-[#14342B]">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[#5E5A50]">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Prompts to test Hikmah Dawah Mode */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#14342B] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#855D28]" />
                হিকমাহ দাওয়াহ মোড যাচাই করুন (ক্লিক করে উত্তর দেখুন)
              </h3>
              <span className="text-[11px] text-[#7A7264]">৪টি জটিল সংশয় নিরসন</span>
            </div>
            <div className="space-y-2.5">
              {samplePrompts.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onSelectPrompt(s.prompt);
                    onClose();
                  }}
                  className="w-full text-left p-3.5 rounded-xl bg-white hover:bg-[#F7F4EC] border border-[#E2DAC8] hover:border-[#14342B]/40 transition-all shadow-2xs group cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-xs text-[#14342B] group-hover:text-[#183B2B]">
                      {s.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#A89F8D] group-hover:text-[#14342B] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                  <div className="text-[11px] text-[#6A6355] mt-1 line-clamp-1">
                    {s.scenario}
                  </div>
                  <div className="text-[11px] text-[#855D28] font-mono mt-1.5 italic bg-[#FAF6EE] px-2 py-1 rounded border border-[#ECE2D0]">
                    &quot;{s.prompt}&quot;
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-[#F4EDE0] border-t border-[#E6DCC9] flex items-center justify-between text-xs text-[#5D5545]">
          <span className="font-arabic text-[#14342B] font-bold">
            ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#14342B] text-[#FFFFFF] font-medium hover:bg-[#1E4D3E] transition-colors cursor-pointer"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};
