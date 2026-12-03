import React, { useState } from 'react';
import { X, GraduationCap, Compass, ShieldCheck, Heart, Sparkles, BookOpen, ArrowRight, CheckCircle2 } from 'lucide-react';

interface DawahAcademyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPrompt: (promptText: string) => void;
}

export const DawahAcademyModal: React.FC<DawahAcademyModalProps> = ({
  isOpen,
  onClose,
  onSelectPrompt,
}) => {
  const [activeTab, setActiveTab] = useState<'framework' | 'rules' | 'scenarios'>('framework');

  if (!isOpen) return null;

  const trainingModules = [
    {
      title: '১. স্রষ্টার অস্তিত্ব ও একত্ববাদ প্রতিষ্ঠা (God & Tawheed)',
      desc: 'শূন্য থেকে কোনো কিছু নিজে নিজে তৈরি হতে পারে না। মহাবিশ্বের সূক্ষ্ম ভারসাম্য ও সমন্বয় (Fine-Tuning) থেকে একজন অনাদি স্রষ্টার অনিবার্যতা তুলে ধরা।',
      question: 'একজন নাস্তিক বা অজ্ঞেয়বাদীকে বিজ্ঞান ও যুক্তির মাধ্যমে স্রষ্টার অস্তিত্ব ও তাওহীদের সত্যতা কীভাবে সহজ ভাষায় বুঝাবো? একটি বাস্তব উদাহরণ দিয়ে প্রশিক্ষণ দিন।',
    },
    {
      title: '২. আল-কুরআনের ঐশী অলৌকিকত্ব (Divine Miracle of Quran)',
      desc: 'কুরআন যে কোনো মানুষের রচিত গ্রন্থ নয়, বরং অবিকৃত ঐশী বাণী—তা সাহিত্যিক মান, বৈজ্ঞানিক তথ্য ও ঐতিহাসিক নিখুঁততার মাধ্যমে প্রমাণ করা।',
      question: 'একজন অমুসলিম জানতে চাইলেন: কুরআন যে আসলেই স্রষ্টার পাঠানো বাণী, মানুষের লেখা নয়—তার সবচেয়ে অকাট্য তিনটি প্রমাণ কী? দাঈ হিসেবে আমি কীভাবে উপস্থাপন করব?',
    },
    {
      title: '৩. বিশ্বনবী মুহাম্মদ ﷺ-এর সত্যতা ও চরিত্র (Prophethood)',
      desc: 'রাসূলুল্লাহ ﷺ-এর নবুওয়াতপূর্ব সততা (আল-আমীন), নিঃস্বার্থ ত্যাগ ও ঐতিহাসিক সাক্ষ্য দিয়ে প্রমাণ করা যে তিনি কোনো মিথ্যাবাদী বা বিভ্রান্ত ছিলেন না।',
      question: 'একজন অমুসলিমকে রাসূলুল্লাহ ﷺ-এর চরিত্র ও নবুওয়াতের সত্যতা বোঝানোর জন্য দাঈ হিসেবে আমার কোন পদ্ধতি ও ঘটনাগুলো উল্লেখ করা উচিত?',
    },
    {
      title: '৪. নবী ঈসা (আ.) ও ইসলামের সেতুবন্ধন (Jesus in Islam)',
      desc: 'খ্রিস্টান ভাই-বোনদের সাথে কথা বলার সময় ত্রিত্ববাদ বনাম নিখাদ একত্ববাদ এবং ঈসা (আ.)-এর সম্মানিত নবীর মর্যাদা তুলে ধরা।',
      question: 'একজন খ্রিস্টান বন্ধুর সাথে ইসলামের তাওহীদ এবং নবী ঈসা (আ.)-এর মর্যাদা নিয়ে সম্মানজনক ও ভালোবাসাপূর্ণ সংলাপ কীভাবে শুরু করব?',
    },
    {
      title: '৫. ইসলামে নারীর মর্যাদা ও অধিকার (Women in Islam)',
      desc: 'পাশ্চাত্যের প্রচলিত ভুল ধারণা দূর করে ১৪০০ বছর আগের সম্পত্তির অধিকার, সম্মান ও হিজাবের আত্মমর্যাদাপূর্ণ তাৎপর্য তুলে ধরা।',
      question: 'ইসলামে নারীর অধিকার ও হিজাব নিয়ে অমুসলিমদের প্রচলিত ভুল ধারণাগুলো হিকমাহ ও আধুনিক যুক্তির সাথে খণ্ডন করার উপায় শিখিয়ে দিন।',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby="academy-modal-title"
        className="bg-[#FDFBF7] border border-[#E4DCB8] rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#14342B] text-[#FFFFFF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#234A3F] flex items-center justify-center text-[#E0C9A6]">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 id="academy-modal-title" className="text-base sm:text-lg font-serif font-semibold text-[#FDFBF7]">
                দাঈ একাডেমি ও প্রশিক্ষণ কেন্দ্র (Dawah Academy)
              </h3>
              <p className="text-[11px] text-[#C4D5CB]">
                হিকমাহ, সুন্দর চরিত্র ও প্রমাণের মাধ্যমে ইসলামের আলো ছড়িয়ে দেওয়ার পথপ্রদর্শক
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#C4D5CB] hover:text-[#FFFFFF] hover:bg-[#234A3F] transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#EAE2CE] bg-[#F7F2E6] px-4 pt-2 gap-2 text-xs font-medium">
          <button
            onClick={() => setActiveTab('framework')}
            className={`pb-2 px-3 border-b-2 transition-all ${
              activeTab === 'framework'
                ? 'border-[#183B2B] text-[#183B2B] font-semibold'
                : 'border-transparent text-[#6F6756] hover:text-[#183B2B]'
            }`}
          >
            GORAP ফ্রেমওয়ার্ক
          </button>
          <button
            onClick={() => setActiveTab('rules')}
            className={`pb-2 px-3 border-b-2 transition-all ${
              activeTab === 'rules'
                ? 'border-[#183B2B] text-[#183B2B] font-semibold'
                : 'border-transparent text-[#6F6756] hover:text-[#183B2B]'
            }`}
          >
            সংলাপের শিষ্টাচার (আখলাক)
          </button>
          <button
            onClick={() => setActiveTab('scenarios')}
            className={`pb-2 px-3 border-b-2 transition-all ${
              activeTab === 'scenarios'
                ? 'border-[#183B2B] text-[#183B2B] font-semibold'
                : 'border-transparent text-[#6F6756] hover:text-[#183B2B]'
            }`}
          >
            ব্যবহারিক প্রশিক্ষণ কেস
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs sm:text-sm text-[#3E382D] leading-relaxed">
          {activeTab === 'framework' && (
            <div className="space-y-4">
              <div className="p-3.5 bg-[#EBF3ED] border border-[#CDE0D3] rounded-xl text-[#183B2B]">
                <div className="flex items-center gap-2 font-semibold mb-1">
                  <Sparkles className="w-4 h-4 text-[#2E684D]" />
                  <span>কুরআনের নির্দেশিত দাওয়াহ ফর্মুলা (১৬:১২৫)</span>
                </div>
                <p className="text-xs text-[#2A4D3B]">
                  &quot;তোমার প্রতিপালকের দিকে আহ্বান করো প্রজ্ঞা (হিকমাহ), উত্তম উপদেশ এবং সর্বোত্তম পন্থায় আলোচনার মাধ্যমে।&quot;
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="p-3 bg-[#FFFFFF] border border-[#E9E1CE] rounded-xl">
                  <strong className="text-[#183B2B] block mb-1">G — God (স্রষ্টার অনিবার্যতা):</strong>
                  বিজ্ঞান ও যুক্তি বলে কার্য ছাড়া কারণ হয় না। এই মহাবিশ্বের নিখুঁত শৃঙ্খলা ও সূচনা একজন সর্বজ্ঞ ও সর্বশক্তিমান স্রষ্টার অস্তিত্ব প্রমাণ করে।
                </div>

                <div className="p-3 bg-[#FFFFFF] border border-[#E9E1CE] rounded-xl">
                  <strong className="text-[#183B2B] block mb-1">O — Oneness (নিখাদ তাওহীদ):</strong>
                  স্রষ্টা মাত্র একজনই হতে পারেন। বহু ঈশ্বর থাকলে মহাবিশ্বে বিশৃঙ্খলা দেখা দিত। আল্লাহ অমুখাপেক্ষী, নিরাকার, কারও সন্তান নন এবং তাঁর কোনো সমকক্ষ নেই।
                </div>

                <div className="p-3 bg-[#FFFFFF] border border-[#E9E1CE] rounded-xl">
                  <strong className="text-[#183B2B] block mb-1">R — Revelation (আল-কুরআন):</strong>
                  কুরআন অবিকৃত ঐশী বাণী। গত ১৪০০ বছরে এর একটি হরফও পরিবর্তিত হয়নি। এর ভাষা, ভবিষ্যৎবাণী এবং নিখুঁত বৈজ্ঞানিক সত্যতা এর অলৌকিকত্বের প্রমাণ।
                </div>

                <div className="p-3 bg-[#FFFFFF] border border-[#E9E1CE] rounded-xl">
                  <strong className="text-[#183B2B] block mb-1">A — And / Prophethood (নবুওয়াত ও রিসালাত):</strong>
                  রাসূলুল্লাহ ﷺ ছিলেন নবুওয়াতের চূড়ান্ত পূর্ণতা। তাঁর নিঃস্বার্থ জীবন, চরম সততা ও ক্ষমাশীলতা প্রমাণ করে তিনি সত্য নবী ছিলেন।
                </div>

                <div className="p-3 bg-[#FFFFFF] border border-[#E9E1CE] rounded-xl">
                  <strong className="text-[#183B2B] block mb-1">P — Purpose (জীবনের উদ্দেশ্য ও আখেরাত):</strong>
                  মানুষকে অনর্থক সৃষ্টি করা হয়নি। পৃথিবী একটি পরীক্ষাগার এবং আখেরাত হলো চূড়ান্ত ইনসাফ ও জান্নাতের অনন্ত শান্তির স্থান।
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rules' && (
            <div className="space-y-3">
              <div className="p-3 bg-[#FFFFFF] border border-[#EAE2CE] rounded-xl flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2E7855] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#183B2B] block text-xs sm:text-sm">কথার চেয়ে চরিত্র আগে (আখলাক):</strong>
                  <span className="text-xs text-[#5C5648]">মানুষ আপনার যুক্তি শোনার আগে আপনার আচরণ ও সততা দেখবে। রাসূলুল্লাহ ﷺ দাওয়াত দেওয়ার বহু বছর আগে থেকেই &apos;আল-আমীন&apos; ছিলেন।</span>
                </div>
              </div>

              <div className="p-3 bg-[#FFFFFF] border border-[#EAE2CE] rounded-xl flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2E7855] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#183B2B] block text-xs sm:text-sm">অন্য ধর্মের উপাস্যদের গালি দেওয়া নিষিদ্ধ:</strong>
                  <span className="text-xs text-[#5C5648]">আল্লাহ স্পষ্টভাবে নির্দেশ দিয়েছেন: &quot;আল্লাহকে ছেড়ে তারা যাদের ডাকে তাদের গালি দিও না, অন্যথায় তারা না জেনে শত্রুতা করে আল্লাহকে গালি দেবে&quot; (সূরা আল-আনআম ৬:১০৮)।</span>
                </div>
              </div>

              <div className="p-3 bg-[#FFFFFF] border border-[#EAE2CE] rounded-xl flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2E7855] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#183B2B] block text-xs sm:text-sm">তর্কে জয় নয়, অন্তর জয় করুন:</strong>
                  <span className="text-xs text-[#5C5648]">দাওয়াত কোনো বাহাস বা বিতর্ক প্রতিযোগিতা নয়। আপনার উদ্দেশ্য মানুষকে লজ্জিত করা নয়, বরং পরম ভালোবাসায় সত্যের কাছে আনা।</span>
                </div>
              </div>

              <div className="p-3 bg-[#FFFFFF] border border-[#EAE2CE] rounded-xl flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2E7855] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#183B2B] block text-xs sm:text-sm">কানের চেয়ে মন দিয়ে শুনুন:</strong>
                  <span className="text-xs text-[#5C5648]">জিজ্ঞাসাকারী আসলে কী জানতে চান বা তার অতীত অভিজ্ঞতা কী, তা বোঝার চেষ্টা করুন। সহমর্মিতা ছাড়া দাওয়াত কখনো ফলপ্রসূ হয় না।</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'scenarios' && (
            <div className="space-y-3">
              <p className="text-xs text-[#615B4D] mb-1">
                নিচের যেকোনো প্রশিক্ষণ মডিউলে ক্লিক করে সরাসরি এআই দাঈ শিক্ষকের কাছ থেকে ব্যবহারিক উত্তর ও গাইডলাইন গ্রহণ করুন:
              </p>

              {trainingModules.map((item, idx) => (
                <div 
                  key={idx}
                  className="p-3 bg-[#FFFFFF] border border-[#EAE2CE] rounded-xl hover:border-[#183B2B] transition-all group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h5 className="font-semibold text-xs sm:text-sm text-[#183B2B]">
                      {item.title}
                    </h5>
                    <button
                      onClick={() => {
                        onClose();
                        onSelectPrompt(item.question);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#255C43] group-hover:text-[#14342B] bg-[#EBF3ED] px-2.5 py-1 rounded-lg hover:bg-[#DCECE0] transition-colors cursor-pointer"
                    >
                      <span>অনুশীলন করুন</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                  <p className="text-xs text-[#5C5648]">{item.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-[#F7F2E6] border-t border-[#EAE2CE] flex items-center justify-between">
          <span className="text-[11px] text-[#696253]">
            &quot;তোমাদের মধ্যে এমন একদল থাকা উচিত যারা কল্যাণের দিকে আহ্বান করবে...&quot; (৩:১০৪)
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#14342B] text-[#FFFFFF] text-xs font-medium hover:bg-[#1D4A3D] transition-colors"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};
