import React from 'react';
import { X, Sparkles, Heart, Compass, BookOpen, Scale, ArrowRight } from 'lucide-react';

interface TruthOfIslamModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPrompt: (promptText: string) => void;
}

export const TruthOfIslamModal: React.FC<TruthOfIslamModalProps> = ({
  isOpen,
  onClose,
  onSelectPrompt,
}) => {
  if (!isOpen) return null;

  const truthAspects = [
    {
      title: '১. বিশুদ্ধ তাওহীদ (Pure Monotheism)',
      summary: 'কোনো মধ্যস্থতাকারী নেই, কোনো মানুষ-ঈশ্বর জটিলতা নেই। সরাসরি আকাশ ও পৃথিবীর একমাত্র সৃষ্টিকর্তাকে ডাকার অনাবিল স্বাধীনতা।',
      arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
      prompt: 'আমি ইসলাম সম্পর্কে জানতে চাই: ইসলামের তাওহীদ বা একত্ববাদের ধারণা অন্যান্য ধর্মের চেয়ে কীভাবে অনন্য ও যৌক্তিকভাবে বিশুদ্ধ?',
    },
    {
      title: '২. আল-কুরআনের সংরক্ষণ ও অলৌকিকত্ব (Unaltered Scripture)',
      summary: 'গত ১৪ শতকে লাখো হাফেজের স্মৃতি ও অবিকৃত পান্ডুলিপির মাধ্যমে সংরক্ষিত একমাত্র ঐশী গ্রন্থ।',
      arabic: 'إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ',
      prompt: 'কুরআন যে গত ১৪০০ বছরেও অবিকৃত রয়ে গেছে এবং এতে কোনো মানুষের হাত নেই—ঐতিহাসিক ও পাণ্ডুলিপির আলোকে তা প্রমাণসহ বুঝিয়ে বলুন।',
    },
    {
      title: '৩. নবী ঈসা (আ.) ও পূর্ববর্তী সমস্ত পয়গম্বর (Jesus in Islam)',
      summary: 'ইসলাম কোনো বিচ্ছিন্ন ধর্ম নয়; বরং ইব্রাহিম, মুসা ও ঈসা (আ.)-এর একই তাওহীদী বাণীর চূড়ান্ত পরিপূর্ণতা।',
      arabic: 'مَا الْمَسِيحُ ابْنُ مَرْيَمَ إِلَّا رَسُولٌ',
      prompt: 'ইসলাম কীভাবে হযরত ঈসা (আ.) বা যিশু খ্রিস্টকে সম্মান করে এবং একজন খ্রিস্টানের জন্য ইসলাম গ্রহণ করার অর্থ কী?',
    },
    {
      title: '৪. জীবনের প্রকৃত উদ্দেশ্য ও আখেরাত (The Purpose of Life)',
      summary: 'আমরা দুর্ঘটনা বা অন্ধ প্রকৃতির ফল নই। এই ক্ষণস্থায়ী জীবন হলো সত্যকে চেনার ও আত্মিক উন্নতির এক মহৎ পরীক্ষা।',
      arabic: 'وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ',
      prompt: 'মানুষের সৃষ্টির পেছনে ইসলামের দৃষ্টিভঙ্গি কী এবং এই পৃথিবীতে এত দুঃখ-কষ্ট থাকার পরও সৃষ্টিকর্তাকে পরম করুণাময় হিসেবে কীভাবে চেনা যায়?',
    },
    {
      title: '৫. শাহাদাহ্: সত্যের কোলে ফেরা (The Testimony of Faith)',
      summary: 'ইসলাম গ্রহণ করা অত্যন্ত সহজ ও স্বাভাবিক। কোনো প্রাতিষ্ঠানিক আনুষ্ঠানিকতা ছাড়াই শুধু অন্তরের বিশ্বাস ও মুখে সাক্ষ্য দেওয়া।',
      arabic: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ',
      prompt: 'কোনো অমুসলিম যদি ইসলামের সত্যতা উপলব্ধি করেন এবং মুসলিম হতে চান, তবে তাঁর করণীয় কী এবং শাহাদাহ পাঠের তাৎপর্য কী?',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby="truth-modal-title"
        className="bg-[#FDFBF7] border border-[#E4DCB8] rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#1B3F31] text-[#FFFFFF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#285744] flex items-center justify-center text-[#E5D2B3]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 id="truth-modal-title" className="text-base sm:text-lg font-serif font-semibold text-[#FDFBF7]">
                সত্যের আলো: ইসলামের সৌন্দর্য ও প্রামাণিকতা (The Truth of Islam)
              </h3>
              <p className="text-[11px] text-[#CBE0D4]">
                মুক্ত মন ও যুক্তিবাদী অনুসন্ধিৎসুদের জন্য ইসলামের প্রজ্ঞাপূর্ণ সত্য
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#CBE0D4] hover:text-[#FFFFFF] hover:bg-[#285744] transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Welcome Seeker Note */}
        <div className="p-4 bg-[#F2EDE1] border-b border-[#E3D8C3] text-xs text-[#524B3E] leading-relaxed">
          <p>
            সম্মানিত সত্যসন্ধানী, ইসলাম কোনো ভৌগোলিক বা জাতিগত ধর্ম নয়; এটি মানুষের অন্তরের সহজাত স্বভাব (ফিতরাত) ও এক পরম করুণাময় সৃষ্টিকর্তার প্রতি আত্মনিবেদন। যেকোনো প্রশ্ন নিঃসংকোচে করুন—আমাদের দরজা চিরকাল ভালোবাসা ও সম্মানের সাথে উন্মুক্ত।
          </p>
        </div>

        {/* Aspects list */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3.5 text-xs sm:text-sm">
          {truthAspects.map((item, index) => (
            <div
              key={index}
              className="p-3.5 bg-[#FFFFFF] border border-[#EAE2CE] rounded-xl hover:border-[#1B3F31] transition-all shadow-2xs group"
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div>
                  <h4 className="font-semibold text-xs sm:text-sm text-[#1B3F31]">
                    {item.title}
                  </h4>
                  <span className="text-[11px] font-arabic text-[#7F745F]">
                    {item.arabic}
                  </span>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onSelectPrompt(item.prompt);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#205A41] bg-[#EAF2ED] hover:bg-[#D9E9DF] px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0"
                >
                  <span>জিজ্ঞাসা করুন</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <p className="text-xs text-[#5C5648] leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-[#F7F2E6] border-t border-[#EAE2CE] flex items-center justify-between">
          <span className="text-[11px] text-[#696253]">
            &quot;সত্য সমাগত এবং মিথ্যা বিলুপ্ত; নিশ্চয়ই মিথ্যা বিলুপ্ত হওয়ারই বিষয়।&quot; (১৭:৮১)
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#1B3F31] text-[#FFFFFF] text-xs font-medium hover:bg-[#255643] transition-colors"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};
