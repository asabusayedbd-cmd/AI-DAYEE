import React from 'react';
import { X, Sparkles, Compass, Atom, Orbit, Dna, Mountain, Waves, Zap, ArrowRight, BrainCircuit } from 'lucide-react';

interface ScienceAndReasonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPrompt: (promptText: string) => void;
}

export const ScienceAndReasonModal: React.FC<ScienceAndReasonModalProps> = ({
  isOpen,
  onClose,
  onSelectPrompt,
}) => {
  if (!isOpen) return null;

  const scientificProofs = [
    {
      id: 'big-bang-expansion',
      title: '১. মহাবিশ্বের আদি সিঙ্গুলারিটি ও নিরন্তর সম্প্রসারণ',
      subtitle: 'Cosmic Singularity & Continuous Expansion',
      arabic: 'أَوَلَمْ يَرَ الَّذِينَ كَفَرُوا أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَاهُمَا',
      reference: 'সূরা আল-আম্বিয়া ২১:৩০ ও সূরা আয-যারিয়াত ৫১:৪৭',
      summary: 'মহাবিশ্ব আদি বিন্দুতে যুক্ত ছিল (রৎক্বান), পরে তা বিদীর্ণ করা হয় (ফাতাক্বনাহুমা) এবং আকাশকে প্রতিনিয়ত সম্প্রসারণ (লামূসিউন) করা হচ্ছে—যা আধুনিক অ্যাস্ট্রোফিজিক্স ও বিগ ব্যাং তত্ত্বের হুবহু অনুরূপ।',
      icon: Orbit,
      prompt: 'আল-কুরআনে বর্ণিত মহাবিশ্বের আদি সিঙ্গুলারিটি/বিগ ব্যাং (২১:৩০) এবং মহাবিশ্বের নিরন্তর সম্প্রসারণ (৫১:৪৭)-এর বৈজ্ঞানিক প্রামাণিকতা আধুনিক কসমোলজির আলোকে হিকমাহসহ ব্যাখ্যা করুন।',
    },
    {
      id: 'embryology',
      title: '২. মানব ভ্রূণতত্ত্ব ও পর্যায়ক্রমিক রূপান্তর',
      subtitle: 'Human Gestational Morphogenesis',
      arabic: 'ثُمَّ خَلَقْنَا النُّطْفَةَ عَلَقَةً فَخَلَقْنَا الْعَلَقَةَ مُضْغَةً فَخَلَقْنَا الْمُضْغَةَ عِظَامًا',
      reference: 'সূরা আল-মুমিনূন ২৩:১২-১৪',
      summary: 'নুত্বফাহ থেকে আলাক্বাহ (জরায়ুর দেয়ালে প্রোথিত জোঁকসদৃশ গঠন), এরপর মুদগাহ (চিবানো মাংসপিণ্ডের মতো সোমাইট অবস্থা), তারপর অস্থি ও মাংসের আচ্ছাদন—টরন্টো বিশ্ববিদ্যালয়ের প্রখ্যাত এনাটমিস্ট ড. কিথ মুরের গবেষণা দ্বারা সত্যায়িত।',
      icon: Dna,
      prompt: 'সূরা আল-মুমিনূন (২৩:১২-১৪)-এ বর্ণিত মানব ভ্রূণের পর্যায়ক্রমিক ধাপগুলো (নুত্বফাহ → আলাক্বাহ → মুদগাহ → অস্থি ও মাংস) আধুনিক ভ্রূণতত্ত্বের প্রতিষ্ঠিত সত্যের সাথে কীভাবে নিখুঁতভাবে মিলে যায় তা বিস্তারিত ব্যাখ্যা করুন।',
    },
    {
      id: 'internal-waves',
      title: '৩. গভীর সমুদ্রের দ্বিস্তরীয় অভ্যন্তরীণ তরঙ্গ ও অন্ধকার',
      subtitle: 'Deep Ocean Internal Waves & Photonic Extinction',
      arabic: 'يَغْشَاهُ مَوْجٌ مِّن فَوْقِهِ مَوْجٌ مِّن فَوْقِهِ سَحَابٌ',
      reference: 'সূরা আন-নূর ২৪:৪০',
      summary: 'সমুদ্রবিজ্ঞানীগণ আবিষ্কার করেছেন যে গভীর সমুদ্রে পানির ঘনত্বের তারতম্যের কারণে পৃষ্ঠীয় তরঙ্গের নিচে "অভ্যন্তরীণ তরঙ্গ" (Internal Waves) থাকে এবং ২০০-১০০০ মিটার নিচে পূর্ণ অন্ধকার সৃষ্টি হয়—যা ৭ম শতকের কোনো মানুষের জানা অসম্ভব ছিল।',
      icon: Waves,
      prompt: 'সূরা আন-নূরের ৪০ নম্বর আয়াতে গভীর সমুদ্রের তলদেশের অন্ধকার ও তরঙ্গের ওপর তরঙ্গের (Internal Waves) যে অলৌকিক বিবরণ দেওয়া হয়েছে, আধুনিক সমুদ্রবিজ্ঞানের আলোকে তা প্রমাণসহ তুলে ধরুন।',
    },
    {
      id: 'mountains-isostasy',
      title: '৪. পর্বতমালার ভূগর্ভস্থ শিকড় ও আইসোস্ট্যাসি',
      subtitle: 'Mountains as Pegs & Crustal Isostasy',
      arabic: 'وَالْجِبَالَ أَوْتَادًا • وَجَعَلْنَا فِي الْأَرْضِ رَوَاسِيَ أَن تَمِيدَ بِهِمْ',
      reference: 'সূরা আন-নাবা ৭৮:৬-৭ ও সূরা আল-আম্বিয়া ২১:৩১',
      summary: 'ভূতত্ত্বের আইসোস্ট্যাসি (Isostasy) ও প্লেট টেকটোনিক্স অনুযায়ী পর্বতের ৬০-৭০ কিমি গভীর শিকড় পৃথিবীর ভূত্বককে পেরেক বা পেরেকের মতো আটকে রেখে টেকটোনিক ভারসাম্য রক্ষা করে।',
      icon: Mountain,
      prompt: 'কুরআনে পর্বতমালাকে কেন পেরেক বা তাঁবুর খুঁটি (আওতাদ ৭৮:৬-৭) বলা হয়েছে এবং কীভাবে ভূগর্ভস্থ শিকড় ও আইসোস্ট্যাসি পৃথিবীর ভূত্বক হেলে পড়া থেকে রক্ষা করে—ভূতত্ত্বের প্রমাণসহ বুঝিয়ে বলুন।',
    },
    {
      id: 'iron-supernova',
      title: '৫. লোহার মহাজাগতিক উৎস ও মহাশূন্য থেকে অবতরণ',
      subtitle: 'Extraterrestrial Supernova Synthesis of Iron',
      arabic: 'وَأَنزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ وَمَنَافِعُ لِلنَّاسِ',
      reference: 'সূরা আল-হাদীদ ৫৭:২৫',
      summary: 'পারমাণবিক পদার্থবিজ্ঞান প্রমাণ করে লোহা (Fe-56) পৃথিবীর বুকে বা সূর্যের মতো মাঝারি নক্ষত্রে তৈরি হতে পারে না; এটি শত কোটি ডিগ্রি তাপমাত্রার সুপারনোভা বিস্ফোরণে উৎপন্ন হয়ে উল্কাপাতের মাধ্যমে পৃথিবীতে অবতীর্ণ হয়েছে ("আনযালনাল হাদীদ")।',
      icon: Zap,
      prompt: 'সূরা আল-হাদীদ (৫৭:২৫)-এ লোহার ক্ষেত্রে কেন "আমরা লোহা নাজিল/অবতরণ করেছি" শব্দ ব্যবহার করা হলো এবং নিউক্লিয়ার অ্যাস্ট্রোফিজিক্স অনুযায়ী লোহার মহাজাগতিক সুপারনোভা উৎস কী—তা প্রমাণসহ বিশ্লেষণ করুন।',
    },
    {
      id: 'prefrontal-cortex',
      title: '৬. মস্তিষ্কের সম্মুখভাগ (প্রাক-ফ্রন্টাল কর্টেক্স) ও নৈতিক আচরণ',
      subtitle: 'The Prefrontal Cortex & Lying Forelock',
      arabic: 'كَلَّا لَئِن لَّمْ يَنتَهِ لَنَسْفَعًا بِالنَّاصِيَةِ • نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ',
      reference: 'সূরা আল-আলাক ৯৬:১৫-১৬',
      summary: 'কুরআনে কপালের সম্মুখভাগকে (নাসিয়াহ) "মিথ্যাবাদী ও পাপাচারী" বলা হয়েছে। আধুনিক নিউরোসায়েন্স ও fMRI নিশ্চিত করে যে মস্তিষ্কের ফ্রন্টাল লোব বা প্রিফ্রন্টাল কর্টেক্সই মানুষের মিথ্যা বলা, উদ্দেশ্য প্রণয়ন ও নৈতিক সিদ্ধান্তের কেন্দ্র।',
      icon: BrainCircuit,
      prompt: 'সূরা আল-আলাক (৯৬:১৫-১৬)-এ কপাল বা নাসিয়াহকে মিথ্যাবাদী ও অপরাধী আখ্যা দেওয়ার রহস্য কী এবং আধুনিক নিউরোসায়েন্সের প্রিফ্রন্টাল কর্টেক্স গবেষণার সাথে এর যোগসূত্র ব্যাখ্যা করুন।',
    },
  ];

  const thinkingPillars = [
    {
      title: 'ফার্স্ট প্রিন্সিপলস ও সায়েন্টিজম খণ্ডন',
      desc: '"বিজ্ঞানই সত্য জানার একমাত্র উৎস" (Scientism)—এই দাবিটি নিজেই একটি বৈজ্ঞানিক পরীক্ষা নয়, বরং স্ব-বিরোধী দার্শনিক অনুমান। বিজ্ঞান অস্তিত্বের বাহ্যিক কাঠামো ব্যাখ্যা করে, কিন্তু কারণ ও উদ্দেশ্য নির্ণয় করতে ওহীর প্রয়োজন।',
    },
    {
      title: 'মহাজাগতিক ফাইন-টিউনিং ও সম্ভাবনা',
      desc: 'মহাকর্ষ বল, শক্তিশালী নিউক্লিয়ার বল ও কসমোলজিক্যাল ধ্রুবকের (১ অংশে ১০^১২০ সূক্ষ্মতা) আকস্মিক সমাপতন গাণিতিকভাবে অসম্ভব। এক পরম প্রজ্ঞাবান স্রষ্টার ইচ্ছাই এর একমাত্র যৌক্তিক ব্যাখ্যা।',
    },
    {
      title: 'সম্ভাব্যতা ও আদি কারণ (Contingency)',
      desc: 'মহাবিশ্ব যদি স্থান ও কালে শুরু হয়ে থাকে, তবে তা অবশ্যই অসীম পিছনমুখী বিস্তার (Infinite Regress) মুক্ত হতে হবে। এজন্য প্রয়োজন এক অনাদি-অনন্ত স্বয়ম্ভূ সত্ত্বা (আল্লাহ্)।',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby="science-modal-title"
        className="bg-[#FDFBF7] border border-[#D5DCB8] rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#14342B] text-[#FFFFFF] flex items-center justify-between border-b border-[#244C3D]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#214D3E] flex items-center justify-center text-[#E5D4B6] shadow-xs">
              <Atom className="w-5 h-5 text-[#E6D4B8]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 id="science-modal-title" className="text-base sm:text-lg font-serif font-semibold text-[#FDFBF7]">
                  কুরআন, বিজ্ঞান ও গভীর চিন্তাশক্তি (Science &amp; Thinking Power)
                </h3>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#275947] text-[#D8EADB]">
                  High Reasoning
                </span>
              </div>
              <p className="text-[11px] text-[#C0D9C8]">
                আধুনিক বিজ্ঞানের প্রতিষ্ঠিত সত্য, মহাজাগতিক নিদর্শন ও জ্ঞানতাত্ত্বিক যুক্তি
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#C0D9C8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Thinking Power Intro */}
          <div className="bg-[#FAF4E6] border border-[#E8DCBE] rounded-2xl p-4 sm:p-5 shadow-2xs">
            <div className="flex items-center gap-2.5 mb-2.5">
              <Compass className="w-4 h-4 text-[#8C6226]" />
              <h4 className="text-sm font-semibold text-[#543E1B]">
                জ্ঞানতাত্ত্বিক চিন্তাশক্তি: বিজ্ঞান বনাম সায়েন্টিজম (The Epistemology of Reason)
              </h4>
            </div>
            <p className="text-xs text-[#5D5545] leading-relaxed mb-3">
              কুরআন কোনো ক্ষণস্থায়ী বিজ্ঞানের পাঠ্যবই নয়, বরং এটি নিদর্শনগ্রন্থ (Kitab Ayat)। ১৪০০ বছর আগের মরু আরবে একজন উম্মী নবীর (ﷺ) মুখ দিয়ে উচ্চারিত এই মহাজাগতিক ও প্রাকৃতিক বিবরণীগুলো যে কোনো মানুষের রচনা হতে পারে না—তা সুস্থ আকল ও গভীর চিন্তাশক্তি দ্বারা সুস্পষ্ট।
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {thinkingPillars.map((item, idx) => (
                <div key={idx} className="bg-[#FFFFFF]/80 border border-[#EADECA] p-2.5 rounded-xl">
                  <div className="text-[11px] font-bold text-[#3B2C15] mb-1">{item.title}</div>
                  <div className="text-[10px] text-[#635B4E] leading-relaxed">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scientific Miracles Cards */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold text-[#14342B] uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#885B1F]" />
                <span>কুরআন ও আধুনিক বিজ্ঞানের ৬টি সুপ্রমাণিত নিদর্শন</span>
              </h4>
              <span className="text-[11px] text-[#7A7261]">ক্লিক করে AI Da&apos;ee-এর বিশ্লেষণ শুনুন</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {scientificProofs.map((proof) => {
                const IconComponent = proof.icon;
                return (
                  <div
                    key={proof.id}
                    className="bg-[#FFFFFF] border border-[#E5DEC9] rounded-2xl p-4 hover:border-[#1E5642] hover:shadow-sm transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-start gap-2.5 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-[#EBF3EE] text-[#14342B] flex items-center justify-center shrink-0 group-hover:bg-[#14342B] group-hover:text-[#E6D4B8] transition-colors">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="text-xs font-bold text-[#183B2B] leading-tight">
                            {proof.title}
                          </h5>
                          <div className="text-[10px] text-[#7A7261] font-medium">{proof.subtitle}</div>
                        </div>
                      </div>

                      <div className="font-arabic text-xs text-[#1E5642] bg-[#F4F8F5] border border-[#DEEADE] rounded-lg px-2.5 py-1.5 mb-2 text-right leading-relaxed">
                        {proof.arabic}
                      </div>

                      <div className="text-[10px] font-semibold text-[#8C6226] mb-1.5">
                        📖 {proof.reference}
                      </div>

                      <p className="text-[11px] text-[#4F554A] leading-relaxed mb-3">
                        {proof.summary}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        onClose();
                        onSelectPrompt(proof.prompt);
                      }}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F6F2E8] hover:bg-[#14342B] text-[#14342B] hover:text-[#FFFFFF] border border-[#DED4C1] text-xs font-semibold transition-all cursor-pointer shadow-2xs group-hover:border-[#14342B]"
                    >
                      <span>গভীর প্রমাণ ও দলিল জানুন</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-[#F5EFE3] border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-[#5E5645]">
            <BrainCircuit className="w-4 h-4 text-[#1E5642]" />
            <span className="text-[11px]">
              উন্নত রিজনিং মোড (Gemini 4 Hydrogen • High Thinking Power) সক্রিয় রয়েছে।
            </span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#EAE2D2] text-[#14342B] border border-[#D5CAB3] font-semibold text-xs transition-colors cursor-pointer shadow-2xs"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};
