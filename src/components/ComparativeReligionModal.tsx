import React, { useState } from 'react';
import { X, Scale, BookOpen, ShieldCheck, Sparkles, ArrowRight, CheckCircle, AlertCircle, Compass, HelpCircle } from 'lucide-react';

interface ComparativeReligionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPrompt: (promptText: string) => void;
}

type WorldviewTab = 'criteria' | 'christianity' | 'judaism' | 'hinduism' | 'buddhism' | 'atheism' | 'engine';

export const ComparativeReligionModal: React.FC<ComparativeReligionModalProps> = ({
  isOpen,
  onClose,
  onSelectPrompt,
}) => {
  const [activeTab, setActiveTab] = useState<WorldviewTab>('criteria');

  if (!isOpen) return null;

  const handleLaunchPrompt = (prompt: string) => {
    onSelectPrompt(prompt);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="comp-modal-title"
        className="bg-[#FDFBF7] border border-[#E4DCB8] rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#14342B] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#234A3F] flex items-center justify-center text-[#E5D2B3] border border-[#305E51]">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 id="comp-modal-title" className="text-base sm:text-lg font-serif font-semibold text-[#FDFBF7]">
                তুলনামূলক ধর্মতত্ত্ব ও সত্যের মানদণ্ড (Comparative Religion Matrix)
              </h3>
              <p className="text-[11px] text-[#CADCCE]">
                ইসলাম কেন শ্রেষ্ঠ ও অনন্য: যুক্তি, ইতিহাস ও প্রামাণিক বিশ্লেষণের পূর্ণাঙ্গ পাঠশালা
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#C5D7CB] hover:text-white hover:bg-[#234A3F] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto border-b border-[#E6DEC8] bg-[#F5EFE3] px-3 py-2 gap-1.5 scrollbar-none shrink-0">
          <button
            onClick={() => setActiveTab('criteria')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'criteria'
                ? 'bg-[#14342B] text-white shadow-2xs'
                : 'text-[#4A4335] hover:bg-[#EAE2D0]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>সত্যের ৪টি মানদণ্ড</span>
          </button>
          <button
            onClick={() => setActiveTab('christianity')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'christianity'
                ? 'bg-[#14342B] text-white shadow-2xs'
                : 'text-[#4A4335] hover:bg-[#EAE2D0]'
            }`}
          >
            <span>✝️ খ্রিস্টধর্ম</span>
          </button>
          <button
            onClick={() => setActiveTab('judaism')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'judaism'
                ? 'bg-[#14342B] text-white shadow-2xs'
                : 'text-[#4A4335] hover:bg-[#EAE2D0]'
            }`}
          >
            <span>✡️ ইহুদিধর্ম</span>
          </button>
          <button
            onClick={() => setActiveTab('hinduism')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'hinduism'
                ? 'bg-[#14342B] text-white shadow-2xs'
                : 'text-[#4A4335] hover:bg-[#EAE2D0]'
            }`}
          >
            <span>🕉️ হিন্দুধর্ম</span>
          </button>
          <button
            onClick={() => setActiveTab('buddhism')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'buddhism'
                ? 'bg-[#14342B] text-white shadow-2xs'
                : 'text-[#4A4335] hover:bg-[#EAE2D0]'
            }`}
          >
            <span>☸️ বৌদ্ধধর্ম</span>
          </button>
          <button
            onClick={() => setActiveTab('atheism')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'atheism'
                ? 'bg-[#14342B] text-white shadow-2xs'
                : 'text-[#4A4335] hover:bg-[#EAE2D0]'
            }`}
          >
            <span>⚛️ নাস্তিকতা ও বস্তুবাদ</span>
          </button>
          <button
            onClick={() => setActiveTab('engine')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'engine'
                ? 'bg-[#855D28] text-white shadow-2xs'
                : 'text-[#5B4627] hover:bg-[#EBDCC5]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>৬-ধাপের যুক্তি ইঞ্জিন</span>
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-[#2C271E] text-xs sm:text-sm leading-relaxed flex-1">
          {/* TAB 1: 4 Universal Criteria */}
          {activeTab === 'criteria' && (
            <div className="space-y-4">
              <div className="bg-[#EBF3ED] p-4 rounded-xl border border-[#CDE1D3]">
                <h4 className="font-semibold text-sm sm:text-base text-[#154231] mb-1">
                  যে কোনো বিশ্বদৃষ্টি বা ধর্ম যাচাইয়ের ৪টি অপরিবর্তনীয় মানদণ্ড
                </h4>
                <p className="text-xs text-[#395D4D]">
                  সত্য ধর্মকে অবশ্যই মানব মনগড়া ধারণার ঊর্ধ্বে স্রষ্টার সরাসরি ও খাঁটি বার্তা হতে হবে। তুলনামূলক ধর্মতত্ত্বে আমরা ইসলাম ও অন্যান্য বিশ্বাসের মূল্যায়ন করি এই ৪টি মানদণ্ডে:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-3.5 rounded-xl bg-white border border-[#E6DEC8] shadow-2xs">
                  <div className="flex items-center gap-2 mb-1.5 text-[#14342B] font-bold text-xs sm:text-sm">
                    <span className="w-6 h-6 rounded-full bg-[#14342B] text-white flex items-center justify-center text-xs">১</span>
                    <span>স্রষ্টার বিশুদ্ধতা (Concept of God)</span>
                  </div>
                  <p className="text-[#554E41] text-xs leading-relaxed">
                    স্রষ্টাকে অনাদি, অনন্ত, এক এবং মানুষের সীমাবদ্ধতা (ঘুম, ক্লান্তি, জন্ম, মৃত্যু, পরিবার) থেকে মুক্ত হতে হবে।
                  </p>
                  <div className="mt-2 text-[11px] text-[#183B2B] bg-[#F1F6F2] p-1.5 rounded font-medium">
                    ✨ <strong>ইসলাম:</strong> নিখুঁত তাওহীদ (সূরা আল-ইখলাস ১১২:১-৪)। কোনো মূর্তি বা মধ্যস্থতাকারী নেই।
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-[#E6DEC8] shadow-2xs">
                  <div className="flex items-center gap-2 mb-1.5 text-[#14342B] font-bold text-xs sm:text-sm">
                    <span className="w-6 h-6 rounded-full bg-[#14342B] text-white flex items-center justify-center text-xs">২</span>
                    <span>গ্রন্থের বিশুদ্ধ সংরক্ষণ (Textual Preservation)</span>
                  </div>
                  <p className="text-[#554E41] text-xs leading-relaxed">
                    মূল ভাষায় অবিকৃতভাবে সংরক্ষিত কি না? নাকি শতাব্দীর পর শতাব্দী অনুবাদ আর মানুষের পরিমার্জনে বদলে গেছে?
                  </p>
                  <div className="mt-2 text-[11px] text-[#183B2B] bg-[#F1F6F2] p-1.5 rounded font-medium">
                    ✨ <strong>ইসলাম:</strong> লাখো হাফেজের স্মৃতি ও সপ্তম শতাব্দীর পাণ্ডুলিপির সাথে প্রতিটি অক্ষর অপরিবর্তিত।
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-[#E6DEC8] shadow-2xs">
                  <div className="flex items-center gap-2 mb-1.5 text-[#14342B] font-bold text-xs sm:text-sm">
                    <span className="w-6 h-6 rounded-full bg-[#14342B] text-white flex items-center justify-center text-xs">৩</span>
                    <span>সার্বজনীন সাম্য (Universal Brotherhood)</span>
                  </div>
                  <p className="text-[#554E41] text-xs leading-relaxed">
                    ধর্মটি কি কেবল কোনো নির্দিষ্ট জাতি, বংশ বা রক্তের জন্য সীমাবদ্ধ? নাকি সমগ্র মানবজাতির জন্য উন্মুক্ত?
                  </p>
                  <div className="mt-2 text-[11px] text-[#183B2B] bg-[#F1F6F2] p-1.5 rounded font-medium">
                    ✨ <strong>ইসলাম:</strong> সাদা-কালো, আরব-অনারবের কোনো ভেদাভেদ নেই; শ্রেষ্ঠত্ব কেবল তাকওয়া বা চরিত্রে (৪৯:১৩)।
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-[#E6DEC8] shadow-2xs">
                  <div className="flex items-center gap-2 mb-1.5 text-[#14342B] font-bold text-xs sm:text-sm">
                    <span className="w-6 h-6 rounded-full bg-[#14342B] text-white flex items-center justify-center text-xs">৪</span>
                    <span>বুদ্ধিবৃত্তি ও ফিতরাতের মিল (Reason & Fitrah)</span>
                  </div>
                  <p className="text-[#554E41] text-xs leading-relaxed">
                    যুক্তিবিরোধী রহস্যের অন্ধ বিশ্বাস দাবি করে কি না? মানুষের সুস্থ স্বভাব ও জীবনের ভারসাম্যের সাথে তা মিলে কি না?
                  </p>
                  <div className="mt-2 text-[11px] text-[#183B2B] bg-[#F1F6F2] p-1.5 rounded font-medium">
                    ✨ <strong>ইসলাম:</strong> চিন্তাশীল বিবেককে সম্বোধন করে; বৈরাগ্যবাদ নয়, বরং পরিবার ও সমাজের সুষম ভারসাম্য।
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleLaunchPrompt('আমাকে তুলনামূলক ধর্মতত্ত্বের ৪টি সার্বজনীন মানদণ্ড বিস্তারিত বুঝিয়ে দিন এবং কীভাবে এই ৪টি মানদণ্ডের মাধ্যমে ইসলামকে বিশ্বের সকল ধর্মের তুলনায় শ্রেষ্ঠ ও চূড়ান্ত সত্য হিসেবে প্রমাণ করা যায় তা ব্যাখ্যা করুন।')}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#14342B] hover:bg-[#1B4237] text-white font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-2xs"
                >
                  <Sparkles className="w-4 h-4 text-[#E5D2B3]" />
                  <span>৪টি মানদণ্ডে ইসলামের শ্রেষ্ঠত্ব নিয়ে পূর্ণাঙ্গ বিশ্লেষণ শুরু করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: Christianity */}
          {activeTab === 'christianity' && (
            <div className="space-y-4">
              <div className="bg-[#FAF4E8] p-4 rounded-xl border border-[#EBD9BE]">
                <h4 className="font-semibold text-sm sm:text-base text-[#6E4919] mb-1">
                  ✝️ খ্রিস্টধর্ম বনাম ইসলাম (Christianity & Islam)
                </h4>
                <p className="text-xs text-[#61441F]">
                  যিশু খ্রিস্ট বা নবী ঈসা (আ.)-এর প্রতি ইসলামের শ্রদ্ধা, ত্রিত্ববাদের যৌক্তিক স্ববিরোধিতা এবং বিশুদ্ধ তাওহীদের অনন্যতা।
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-white border border-[#E6DEC8]">
                  <div className="text-xs font-bold text-[#14342B] mb-1 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-[#2C6B4F]" />
                    <span>খ্রিস্টধর্মের শক্তিশালী বক্তব্য (Steel-Man):</span>
                  </div>
                  <p className="text-xs text-[#554E41]">
                    ঈশ্বরের অফুরন্ত ভালোবাসা, অনুগ্রহ এবং ক্রুশে আত্মাহুতির মাধ্যমে মানবজাতির আদি পাপের প্রায়শ্চিত্ত।
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#FFF8F8] border border-[#F0D5D5]">
                  <div className="text-xs font-bold text-[#9C3232] mb-1 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-[#B83E3E]" />
                    <span>যৌক্তিক ও শাস্ত্রীয় বিশ্লেষণ (Critical Breakdown):</span>
                  </div>
                  <ul className="text-xs text-[#6A3939] space-y-1.5 list-disc list-inside">
                    <li><strong>ত্রিত্ববাদের স্ববিরোধিতা:</strong> পিতা, পুত্র ও পবিত্র আত্মা—তিনজন স্বতন্ত্র ব্যক্তি প্রত্যেকে পূর্ণ ঈশ্বর, অথচ তারা তিনজন নন বরং একজন ঈশ্বর ($1 + 1 + 1 = 1$)? এটি যৌক্তিক স্ববিরোধ।</li>
                    <li><strong>যিশুর প্রার্থনা ও সীমাবদ্ধতা:</strong> যিশু যদি সর্বশক্তিমান ঈশ্বর হন, তবে তিনি গেৎশিমানি বাগানে কার কাছে কেঁদে প্রার্থনা করেছিলেন (লুক ২২:৪২)? তিনি কেন বলেছিলেন তিনি শেষ দিবসের সময় জানেন না (মার্ক ১৩:৩২)? ঈশ্বর কি অজ্ঞ বা মৃত্যুবরণকারী হতে পারেন?</li>
                    <li><strong>আদি পাপ বনাম ব্যক্তিগত দায়বদ্ধতা:</strong> আদম (আ.)-এর ভুলের জন্য নিষ্পাপ নবজাতক পাপী হয়ে জন্মাবে এবং অন্যের আত্মাহুতি ছাড়া ঈশ্বর ক্ষমা করতে পারবেন না—এটি ন্যায়বিচারের পরিপন্থী। কুরআনের অমোঘ ঘোষণা: <em>“কোনো বহনকারী অন্যের পাপভার বহন করবে না”</em> (সূরা ফাতির ৩৫:১৮)।</li>
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F0F7F2] border border-[#C8E1D1]">
                  <div className="text-xs font-bold text-[#183B2B] mb-1">
                    ✨ ইসলামের অতুলনীয় সমাধান:
                  </div>
                  <p className="text-xs text-[#24523C]">
                    হযরত ঈসা (আ.) ঈশ্বরের পুত্র বা ঈশ্বর নন; বরং আল্লাহর এক মহান সম্মানিত রসূল ও মাসীহ্। তিনি নিজে বিশুদ্ধ একত্ববাদের প্রচার করেছিলেন: <em>“শোনো হে ইস্রায়েল, আমাদের প্রভু ঈশ্বর এক”</em> (মার্ক ১২:২৯)। ইসলাম গ্রহণ করার অর্থ যিশুকে ত্যাগ করা নয়, বরং তাঁর মূল তাওহীদী শিক্ষায় ফিরে আসা।
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleLaunchPrompt('খ্রিস্টান ভাই-বোনদের সাথে কীভাবে অত্যন্ত সম্মান ও ভালোবাসার সাথে ত্রিত্ববাদ, আদি পাপ এবং হযরত ঈসা (আ.)-এর নবুওয়াত নিয়ে যুক্তি ও বাইবেলের বক্তব্যের আলোকে তুলনামূলক আলোচনা করা যায়? আমাকে প্রামাণিক যুক্তি ও ডায়লগ শিখিয়ে দিন।')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#14342B] hover:bg-[#1B4237] text-white font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-2xs"
              >
                <span>খ্রিস্টধর্মের সাথে তুলনামূলক সংলাপ প্রশিক্ষণ শুরু করুন</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 3: Judaism */}
          {activeTab === 'judaism' && (
            <div className="space-y-4">
              <div className="bg-[#FAF4E8] p-4 rounded-xl border border-[#EBD9BE]">
                <h4 className="font-semibold text-sm sm:text-base text-[#6E4919] mb-1">
                  ✡️ ইহুদিধর্ম বনাম ইসলাম (Judaism & Islam)
                </h4>
                <p className="text-xs text-[#61441F]">
                  একত্ববাদের মিল, জাতিগত আভিজাত্য বনাম সার্বজনীন দাওয়াত এবং তাওরাতের সংরক্ষণ ইতিহাস।
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-white border border-[#E6DEC8]">
                  <div className="text-xs font-bold text-[#14342B] mb-1 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-[#2C6B4F]" />
                    <span>ইহুদিধর্মের শক্তিশালী দিক:</span>
                  </div>
                  <p className="text-xs text-[#554E41]">
                    কঠোর একত্ববাদ (শামা ইস্রায়েল) এবং মূসা (আ.)-এর প্রতি নাজিলকৃত বিধানের প্রতি আনুগত্য।
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#FFF8F8] border border-[#F0D5D5]">
                  <div className="text-xs font-bold text-[#9C3232] mb-1 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-[#B83E3E]" />
                    <span>সীমাবদ্ধতা ও ইসলামের শ্রেষ্ঠত্ব:</span>
                  </div>
                  <ul className="text-xs text-[#6A3939] space-y-1.5 list-disc list-inside">
                    <li><strong>জাতিগত সংকীর্ণতা:</strong> ইহুদিধর্ম বংশানুক্রমিক জাতিত্বে বিশ্বাসী; তারা মনে করে স্রষ্টার মনোনীত প্রজা কেবল বনি ইসরাঈল। বাকি সমগ্র মানবজাতি সেখানে গৌণ। পক্ষান্তরে ইসলাম পুরো পৃথিবীর সকল মানুষের সার্বজনীন মুক্তিদাতা।</li>
                    <li><strong>নবীগণের অস্বীকৃতি:</strong> তারা নবী ঈসা (আ.) এবং হযরত মুহাম্মদ ﷺ-কে প্রত্যাখ্যান করেছে, অথচ স্বয়ং তাওরাতে শেষ নবীর আগমনী বার্তা স্পষ্ট ছিল (দ্বিতীয় বিবরণ ১৮:১৮)।</li>
                    <li><strong>গ্রন্থের সংরক্ষণ:</strong> ব্যাবিলনীয় বন্দিদশায় মূল তাওরাতের লিখিত রূপ নষ্ট হয় এবং পরবর্তীতে পরিমার্জিত হয়; কোনো অবিচ্ছিন্ন ইসনাদ নেই। কুরআন একমাত্র জীবন্ত সংরক্ষিত ঐশী কিতাব।</li>
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleLaunchPrompt('ইহুদিধর্ম ও ইসলামের মাঝে একত্ববাদের সাদৃশ্য এবং জাতিগত ধারণার বিপরীতে ইসলামের সার্বজনীন সাম্যের মহত্ত্ব কীভাবে উপস্থাপন করতে হবে? প্রামাণ্য বিশ্লেষণ দিন।')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#14342B] hover:bg-[#1B4237] text-white font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-2xs"
              >
                <span>ইহুদিধর্ম বনাম ইসলাম বিষয়ে আলোচনা শুরু করুন</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 4: Hinduism */}
          {activeTab === 'hinduism' && (
            <div className="space-y-4">
              <div className="bg-[#FAF4E8] p-4 rounded-xl border border-[#EBD9BE]">
                <h4 className="font-semibold text-sm sm:text-base text-[#6E4919] mb-1">
                  🕉️ হিন্দুধর্ম বনাম ইসলাম (Hinduism & Islam)
                </h4>
                <p className="text-xs text-[#61441F]">
                  মূর্তিপূজা বনাম অদৃশ্যে বিশ্বাস, বর্ণপ্রথা বনাম অখণ্ড মানব ভ্রাতৃত্ব এবং জন্মান্তরবাদের অসারতা।
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-[#FFF8F8] border border-[#F0D5D5]">
                  <div className="text-xs font-bold text-[#9C3232] mb-1 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-[#B83E3E]" />
                    <span>যৌক্তিক ও মানবিক সংকট:</span>
                  </div>
                  <ul className="text-xs text-[#6A3939] space-y-1.5 list-disc list-inside">
                    <li><strong>মূর্তিপূজা (বহুঈশ্বরবাদ):</strong> মানুষের নিজ হাতে গড়া পাথর বা মাটির মূর্তিকে পূজা করা। যে মূর্তি নিজের ওপর পড়া মাছিকে তাড়াতে পারে না, সে কীভাবে আকাশ ও মাটির মালিক হতে পারে (সূরা আল-হাজ্ব ২২:৭৩)? বেদেই বলা হয়েছে: <em>“না তস্য প্রতিমা অস্তি”</em> (শ্বেতাশ্বতর উপনিষদ ৪:১৯ — তাঁর কোনো প্রতিমা বা ছবি নেই)।</li>
                    <li><strong>বর্ণপ্রথা (Caste System):</strong> জন্মের ভিত্তিতে মানুষকে ব্রাহ্মণ, ক্ষত্রিয়, বৈশ্য ও শূদ্রে ভাগ করে কোটি কোটি দলিত মানুষকে অস্পৃশ্য ঘোষণা করা চরম মানবাধিকার লঙ্ঘন। ইসলামে কৃষ্ণাঙ্গ ক্রীতদাস বেলাল (রা.)-কে রসূলুল্লাহ ﷺ নিজের ভাইয়ের মর্যাদা দিয়ে প্রথম মুয়াজ্জিন বানিয়েছিলেন।</li>
                    <li><strong>জন্মান্তরবাদ (Reincarnation):</strong> পূর্ব জন্মের কোনো স্মৃতি ছাড়াই বারবার শাস্তি বা পুরষ্কারের চক্রে ঘোরা নৈতিক শিক্ষার উদ্দেশ্যকে ব্যর্থ করে দেয়। ইসলামে জীবন একটিই—সুনির্দিষ্ট পরীক্ষা ও আখেরাতের চূড়ান্ত ন্যায়বিচার।</li>
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F0F7F2] border border-[#C8E1D1]">
                  <div className="text-xs font-bold text-[#183B2B] mb-1">
                    ✨ ইসলামের শ্রেষ্ঠত্ব:
                  </div>
                  <p className="text-xs text-[#24523C]">
                    ইসলাম মানুষকে সৃষ্টিজগতের দাসত্ব ও মূর্তিপূজার অপমান থেকে মুক্ত করে সরাসরি সৃষ্টিকর্তার ইবাদতের সম্মান দিয়েছে। এখানে জাতিভেদ নেই, জন্মসূত্রে কোনো বৈষম্য নেই—সকল মানুষ একই পিতা-মাতার সন্তান।
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleLaunchPrompt('হিন্দু বন্ধুদের কাছে মূর্তিপূজার অসারতা এবং ইসলামের বিশুদ্ধ তাওহীদ ও জাতপাতহীন সার্বজনীন ভ্রাতৃত্বের শ্রেষ্ঠত্ব কীভাবে গভীর সম্মান ও যুক্তির সাথে উপস্থাপন করা যায়? বেদ-উপনিষদ ও কুরআনের আলোকে একটি পূর্ণাঙ্গ গাইডলাইন দিন।')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#14342B] hover:bg-[#1B4237] text-white font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-2xs"
              >
                <span>হিন্দু বন্ধুদের সাথে তাওহীদ সংলাপ গাইডলাইন দেখুন</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 5: Buddhism */}
          {activeTab === 'buddhism' && (
            <div className="space-y-4">
              <div className="bg-[#FAF4E8] p-4 rounded-xl border border-[#EBD9BE]">
                <h4 className="font-semibold text-sm sm:text-base text-[#6E4919] mb-1">
                  ☸️ বৌদ্ধধর্ম বনাম ইসলাম (Buddhism & Islam)
                </h4>
                <p className="text-xs text-[#61441F]">
                  স্রষ্টাহীন শূন্যতাবাদ ও দুঃখবাদ বনাম মানবজীবনের মহৎ ঐশী উদ্দেশ্য ও ভারসাম্য।
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-[#FFF8F8] border border-[#F0D5D5]">
                  <div className="text-xs font-bold text-[#9C3232] mb-1 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-[#B83E3E]" />
                    <span>যৌক্তিক ও অস্তিত্ববাদী মূল্যায়ন:</span>
                  </div>
                  <ul className="text-xs text-[#6A3939] space-y-1.5 list-disc list-inside">
                    <li><strong>স্রষ্টার অনুপস্থিতি:</strong> বৌদ্ধধর্মে ব্যক্তিগত কোনো সৃষ্টিকর্তার অস্তিত্বকে স্বীকার করা হয় না। কিন্তু স্রষ্টা ছাড়া এই মহাবিশ্বের উৎপত্তি ও নৈতিক সত্যের কোনো পরম ভিত্তি দাঁড়ায় না।</li>
                    <li><strong>দুঃখবাদী দর্শন:</strong> বৌদ্ধধর্মের মূল ভিত্তি হলো <em>“সব জীবনই দুঃখ”</em> (Dukkha) এবং কামনা-বাসনা ত্যাগ করে নির্বাণ বা অস্তিত্বহীনতায় বিলীন হওয়াই পরম লক্ষ্য। এটি এক প্রকার চরম বৈরাগ্য।</li>
                    <li><strong>ইসলামের ভারসাম্য:</strong> ইসলাম জীবনকে কোনো নিরর্থক দুঃখ বলে না; বরং জীবন হলো আল্লাহর দেওয়া এক পবিত্র আমানত। এখানে পরিবার, কাজ ও স্বাভাবিক মানবিক চাহিদাকে ত্যাগ না করে সৎ কাজের মাধ্যমে ইবাদতে রূপান্তর করার শিক্ষা দেওয়া হয়।</li>
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleLaunchPrompt('বৌদ্ধ দর্শনের নির্বাণ ও দুঃখবাদের বিপরীতে ইসলাম কীভাবে জীবনের এক ভারসাম্যপূর্ণ ও মহৎ উদ্দেশ্য উপহার দেয়? একজন বৌদ্ধ অনুসন্ধিৎসুর সাথে প্রজ্ঞাপূর্ণ আলোচনার রূপরেখা দিন।')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#14342B] hover:bg-[#1B4237] text-white font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-2xs"
              >
                <span>বৌদ্ধ দর্শন বনাম ইসলামী জীবনাদর্শ পাঠ শুরু করুন</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 6: Atheism */}
          {activeTab === 'atheism' && (
            <div className="space-y-4">
              <div className="bg-[#FAF4E8] p-4 rounded-xl border border-[#EBD9BE]">
                <h4 className="font-semibold text-sm sm:text-base text-[#6E4919] mb-1">
                  ⚛️ নাস্তিকতা ও বস্তুবাদ বনাম ইসলাম (Atheism & Islam)
                </h4>
                <p className="text-xs text-[#61441F]">
                  মহাবিশ্বের উৎপত্তি, ফাইন-টিউনিং, অবজেক্টিভ নৈতিকতা এবং মানব চেতনার রহস্য।
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-[#FFF8F8] border border-[#F0D5D5]">
                  <div className="text-xs font-bold text-[#9C3232] mb-1 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-[#B83E3E]" />
                    <span>নাস্তিক্যবাদের অন্ধ গলি (The Nihilistic Trap):</span>
                  </div>
                  <ul className="text-xs text-[#6A3939] space-y-1.5 list-disc list-inside">
                    <li><strong>শূন্য থেকে অস্তিত্ব ($0 \rightarrow 1$):</strong> পরম শূন্যতা বা নির্জীব পদার্থ নিজে থেকে কোনোদিন বুদ্ধিমত্তা বা চেতনা তৈরি করতে পারে না। মহাবিশ্ব শুরু হয়েছে মানে এর একজন অনাদি শুরুকারী থাকা অপরিহার্য।</li>
                    <li><strong>কসমিক ফাইন-টিউনিং:</strong> মহাকর্ষ ধ্রুবক, আলোর বেগ বা পারমাণবিক বলের পরিমাপ এক চুলের ভগ্নাংশ এদিক-ওদিক হলে কোনো নক্ষত্র বা জীবনের অস্তিত্ব থাকত না। এটি অন্ধ দুর্ঘটনা নয়, পরম প্রজ্ঞার স্বাক্ষর।</li>
                    <li><strong>নৈতিকতার বিলোপ:</strong> স্রষ্টা না থাকলে পৃথিবীতে কোনো বস্তুনিষ্ঠ ভালো বা মন্দ বলে কিছু থাকে না; ভালো-মন্দ কেবল বিবর্তনের সুবিধার সামাজিক অনুভূতিতে পরিণত হয়। হিটলারের কাজ খারাপ তা কোনো বৈজ্ঞানিক সূত্র দিয়ে প্রমাণ করা যায় না যদি না নৈতিকতার পরম উৎস থাকেন।</li>
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleLaunchPrompt('একজন নাস্তিক বা বিজ্ঞানমনস্ক সংশয়বাদীকে মহাবিশ্বের সৃষ্টি, ফাইন-টিউনিং এবং পরম নৈতিকতার প্রমাণের মাধ্যমে কীভাবে স্রষ্টার অস্তিত্ব অকাট্যভাবে বোঝানো যায়? স্টেপ-বাই-স্টেপ ডিবেট কাঠামো দিন।')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#14342B] hover:bg-[#1B4237] text-white font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-2xs"
              >
                <span>নাস্তিকতার খণ্ডন ও স্রষ্টার প্রমাণের মাস্টারক্লাস শুরু করুন</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 7: 6-Step Argument Engine */}
          {activeTab === 'engine' && (
            <div className="space-y-4">
              <div className="bg-[#FAF2E1] p-4 rounded-xl border border-[#E9D6B5]">
                <h4 className="font-semibold text-sm sm:text-base text-[#7A5420] mb-1">
                  🛡️ ৬-ধাপের বিতর্ক ও যুক্তি বিশ্লেষণ ইঞ্জিন (The 6-Step Critical Debate Engine)
                </h4>
                <p className="text-xs text-[#5D3F16]">
                  যেকোনো জটিল দার্শনিক বা বিতর্কিত প্রশ্নে এই ৬টি ধাপ ধারাবাহিকভাবে প্রয়োগ করে সত্য উদঘাটন ও যুক্তি খণ্ডন করুন:
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="p-3 rounded-lg bg-white border border-[#E6DEC8] flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#855D28] text-white flex items-center justify-center text-xs shrink-0 font-bold">1</span>
                  <div>
                    <strong className="text-xs text-[#14342B]">দাবি (Claim):</strong>
                    <p className="text-[11px] text-[#554E41]">প্রতিপক্ষ ঠিক কী দাবি করছে তা সুনির্দিষ্টভাবে চিহ্নিত করুন (যেমন: “বিজ্ঞানই সত্য জানার একমাত্র মাধ্যম”)।</p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white border border-[#E6DEC8] flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#855D28] text-white flex items-center justify-center text-xs shrink-0 font-bold">2</span>
                  <div>
                    <strong className="text-xs text-[#14342B]">অনুমিত পূর্বধারণা (Assumptions):</strong>
                    <p className="text-[11px] text-[#554E41]">দাবিটির পেছনে না বলা কোন অযৌক্তিক পূর্বধারণা লুকিয়ে আছে তা উন্মোচন করুন (যেমন: তিনি ধরে নিচ্ছেন ইন্দ্রিয়ের বাইরে কোনো সত্য নেই)।</p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white border border-[#E6DEC8] flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#855D28] text-white flex items-center justify-center text-xs shrink-0 font-bold">3</span>
                  <div>
                    <strong className="text-xs text-[#14342B]">প্রমাণাদি (Evidence):</strong>
                    <p className="text-[11px] text-[#554E41]">তারা কী প্রমাণ হাজির করছে? সেই প্রমাণ কি সুদৃঢ় নাকি ভঙ্গুর?</p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white border border-[#E6DEC8] flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#855D28] text-white flex items-center justify-center text-xs shrink-0 font-bold">4</span>
                  <div>
                    <strong className="text-xs text-[#14342B]">পাল্টা যুক্তি (Counterargument):</strong>
                    <p className="text-[11px] text-[#554E41]">কুরআন, সুন্নাহ ও সুস্থ বুদ্ধিবৃত্তির আলোকে অকাট্য পাল্টা যুক্তি পেশ করুন (যেমন: “বিজ্ঞানই একমাত্র সত্য—এই বাক্যটি কোনো বৈজ্ঞানিক পরীক্ষা দিয়ে প্রমাণ করা যায় না; এটি স্ববিরোধী”)।</p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white border border-[#E6DEC8] flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#855D28] text-white flex items-center justify-center text-xs shrink-0 font-bold">5</span>
                  <div>
                    <strong className="text-xs text-[#14342B]">মূল্যায়ন ও হেত্বাভাস (Evaluation & Fallacies):</strong>
                    <p className="text-[11px] text-[#554E41]">লজিক্যাল ফ্যালাসি ধরিয়ে দিন (যেমন: Straw Man, False Dilemma, Circular Reasoning, Infinite Regress)।</p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white border border-[#E6DEC8] flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#855D28] text-white flex items-center justify-center text-xs shrink-0 font-bold">6</span>
                  <div>
                    <strong className="text-xs text-[#14342B]">চূড়ান্ত সিদ্ধান্ত (Conclusion):</strong>
                    <p className="text-[11px] text-[#554E41]">সত্যের অনিবার্য উপসংহার ও মহান স্রষ্টার প্রতি আত্মসমর্পণের আহ্বান ঘোষণা করুন।</p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleLaunchPrompt('আমাকে ৬-ধাপের যুক্তি বিশ্লেষণ ইঞ্জিন (Claim → Assumptions → Evidence → Counterargument → Evaluation → Conclusion) ব্যবহার করে যেকোনো কঠিন সংশয় খণ্ডন করার বাস্তব উদাহরণসহ প্রশিক্ষণ দিন।')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#855D28] hover:bg-[#6F4B1E] text-white font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-2xs"
              >
                <span>৬-ধাপের যুক্তি ইঞ্জিনের বাস্তব ড্রিল অনুশীলন করুন</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-[#F2ECE1] border-t border-[#E6DEC8] flex items-center justify-between text-xs text-[#554E41] shrink-0">
          <span className="font-arabic text-sm text-[#14342B]">
            وَقُلْ جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ ۚ إِنَّ الْبَاطِلَ كَانَ زَهُوقًا
          </span>
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg bg-[#14342B] text-white hover:bg-[#20493D] font-medium transition-colors cursor-pointer"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};
