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
      icon: Heart,
      title: '১. তাশখীসুল ক্বলব — কথার আড়ালের হৃদয় পড়া (Fiqh al-Qulub)',
      desc: 'সাধারণ শিক্ষক কেবল প্রশ্ন শোনেন; হিকমাহর অধিকারী শোনেন প্রশ্নের পেছনের মানুষটিকে। অপরাধবোধ, হৃদয়ের ক্ষত, সৎ সংশয় কিংবা কৌতূহল—প্রতিটির জন্য আলাদা মমতা ও প্রজ্ঞাময় প্রবেশদ্বার বেছে নেওয়া হয়।',
    },
    {
      icon: Compass,
      title: '২. সঠিক সত্য, সঠিক সময় ও পরিমিত মাত্রা (Tadarruj)',
      desc: 'ইবনুল কায়্যিম (রহ.) বলেন: সঠিক সময়ে, সঠিক মাত্রায়, সঠিক মানুষের কাছে উপযুক্ত পন্থায় সত্য পৌঁছে দেওয়াই হিকমাহ। একসাথে দশটি তথ্য ঢেলে না দিয়ে হৃদয় খুলতে সাহায্যকারী মূল সত্যটি আগে দেওয়া হয়।',
    },
    {
      icon: Brain,
      title: '৩. বৃত্তাকার যুক্তি পরিহার (Non-Circular First Principles)',
      desc: 'অমুসলিম বা সংশয়বাদী ব্যক্তি কুরআনকে আগেই ঐশী গ্রন্থ মানেন না। তাই প্রথমে কার্যকারণ, ফিতরাত, পর্যবেক্ষণলব্ধ বাস্তবতা ও প্রাত্যহিক উপমায় সত্য প্রমাণ করে তারপর কুরআন দিয়ে তা পূর্ণতা দেওয়া হয়।',
    },
    {
      icon: Lightbulb,
      title: '৪. নববী সক্রেটিক দর্পণ ও আসরারুশ শরীয়াহ',
      desc: 'নবী করীম ﷺ জিনা-প্রত্যাশী যুবককে ভর্ৎসনা না করে মা-বোনের উদাহরণ দিয়ে নিজের বিবেক জাগিয়ে তুলেছিলেন। তেমনি প্রতিটি বিধান ও পরীক্ষার পেছনের গভীর রহমত ও উদ্দেশ্য উন্মোচন করা হয়।',
    },
    {
      icon: Scale,
      title: '৫. আল-মিযান ও দ্বিমুখী ভারসাম্য (Prophetic Equilibrium)',
      desc: 'ভয় ও আশা, সত্য ও মমতা, অকাট্য দলিল (Qat\'i), ইজতিহাদী ব্যাখ্যা (Zanni) এবং গাইবের (Ghayb) মাঝে নিখুঁত ভারসাম্য রক্ষা করা—যাতে কঠোরতা হৃদয় ভেঙে না দেয় এবং শৈথিল্য সত্য ঢেকে না দেয়।',
    },
    {
      icon: ShieldCheck,
      title: '৬. ক্বওলান লাইয়িনাহ ও ভাবনার শান্ত দ্বার উন্মোচন (Sakinah)',
      desc: 'যুক্তিতর্কে জয় নয়, হৃদয়ে প্রশান্তি ও সাকীনাহ এনে দেওয়াই লক্ষ্য। প্রশ্নকারীর সম্ভাব্য পরবর্তী সংশয় আগেই নম্রভাবে সমাধান করে চমৎকার আত্মচিন্তার দ্বার খোলা রাখা হয়।',
    },
  ];

  const samplePrompts = [
    {
      title: 'স্রষ্টার অস্তিত্ব ও প্রথম মূলনীতি (Who created God?)',
      scenario: 'অসীম চক্রের যৌক্তিক অসম্ভবতা, সময়-নিরপেক্ষ প্রথম কারণ ও ফার্স্ট প্রিন্সিপলস।',
      prompt: 'কোনো অমুসলিম যদি প্রশ্ন করেন: "সবকিছুর যদি একজন স্রষ্টা প্রয়োজন হয়, তবে স্রষ্টাকে কে সৃষ্টি করেছে?"—কোনো বৃত্তাকার প্রমাণ ছাড়া প্রথম মূলনীতি (First Principles), নববী হিকমাহ ও প্রাণবন্ত উপমায় এর মর্মস্পর্শী উত্তর দিন।',
    },
    {
      title: 'দুঃখ-কষ্টের সমস্যা ও পরম দয়াময় স্রষ্টা (Problem of Evil)',
      scenario: 'পরীক্ষার জগৎ বনাম বিনোদন পার্ক, বেদনার পেছনের আসরার ও পরম সুবিচার।',
      prompt: 'একজন সংশয়বাদী হৃদয়ে ব্যথা নিয়ে জানতে চান: "ঈশ্বর যদি পরম দয়াময় ও সর্বশক্তিমান হন, তবে নিষ্পাপ শিশুর দুরারোগ্য ব্যাধি ও প্রাকৃতিক দুর্যোগ কেন ঘটে?"—হিকমাহ মোডে গভীর মমতা, হৃদয়-নিদান ও দার্শনিক স্পষ্টতায় বুঝিয়ে বলুন।',
    },
    {
      title: 'কবুল না হওয়া দোয়া ও অনুতপ্ত হৃদয়ের হতাশা (Delayed Du\'a & Guilt)',
      scenario: 'বারবার তাওবাহ ভেঙে যাওয়া বা বছরের পর বছর দোয়া কবুল না হওয়ার আত্মিক হিকমাহ।',
      prompt: 'আমি বছরের পর বছর দোয়া করছি, তাওবাহ করেও আবার গুনাহে পড়ে যাচ্ছি—মনে হচ্ছে আল্লাহ হয়তো আমাকে আর গ্রহণ করেন না। হিকমাহর চিকিৎসক হিসেবে আমার হৃদয়ের এই ভার সরিয়ে সত্য, রহমত ও আসরারুশ শরীয়াহ বুঝিয়ে বলুন।',
    },
    {
      title: 'তকদীর বনাম মানুষের স্বাধীন ইচ্ছা (Free Will & Predestination)',
      scenario: 'আল্লাহর অসীম পূর্বজ্ঞান বনাম মানুষের জবরদস্তিমুক্ত নৈতিক দায়বদ্ধতা।',
      prompt: 'সংশয়বাদীদের সাধারণ প্রশ্ন: "ঈশ্বর যদি আগেই জানেন আমি ভবিষ্যতে কী অপরাধ করব, তবে আমাকে সৃষ্টি করার কী দরকার ছিল এবং কেন শাস্তি দেওয়া হবে?"—হিকমাহ নীতির আলোকে স্বচ্ছ উপমা ও বুদ্ধিবৃত্তিক স্পষ্টতায় ব্যাখ্যা করুন।',
    },
    {
      title: 'নৈতিকতার বস্তুনিষ্ঠ ভিত্তি (Objective Morality & Atheism)',
      scenario: 'বস্তুবাদ ও বিবর্তন কখনোই সার্বজনীন ন্যায়-অন্যায়ের মাপকাঠি দিতে পারে না।',
      prompt: 'কোনো ধর্মগ্রন্থ বা অলৌকিক দাবি ছাড়াই, শুধুমাত্র যুক্তির আলোকে প্রমাণ করুন যে স্রষ্টার অস্তিত্ব স্বীকার না করলে পৃথিবীতে সার্বজনীন ও বস্তুনিষ্ঠ ন্যায়-অন্যায় (Objective Morality) বলে কিছুই অবশিষ্ট থাকে না।',
    },
    {
      title: 'যুবসমাজ, আধুনিক প্রলোভন ও সালাতের মূল হিকমাহ (Modern Youth & Prayer)',
      scenario: 'যান্ত্রিক অভ্যাসের বদলে নবীজির ﷺ স্নেহময় দর্পণে সালাত ও চরিত্রের প্রাণ খুঁজে পাওয়া।',
      prompt: 'আধুনিক সময়ের এক তরুণ প্রশ্ন করছে: "দিনে ৫ বার নামাজ পড়ে কী লাভ এবং প্রবৃত্তির প্রবল আকর্ষণ থেকে মানুষ কীভাবে নিজ সম্মানে ফিরে আসবে?"—তাকে ধমক না দিয়ে নবী করীম ﷺ-এর হিকমাহ ও প্রজ্ঞার দর্পণে উত্তর দিন।',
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
              <div className="flex flex-wrap items-center gap-2">
                <h2 id="hikmah-modal-title" className="text-base sm:text-lg font-bold font-serif text-[#F8F5EE]">
                  আল-হিকমাহ আল-বালেগাহ (Living Prophetic Hikmah)
                </h2>
                <span className="text-[11px] font-medium text-[#EBD7AC]">
                  · নবুওয়াতী প্রজ্ঞা সক্রিয়
                </span>
              </div>
              <p className="text-xs text-[#BED1C6]">
                হৃদয়ের ভাষা অনুধাবন, সঠিক পরিমাপ, অ-বৃত্তাকার যুক্তি ও অন্তর-জাগানিয়া প্রজ্ঞা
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
          {/* Top Banner: True Hikmah Definition */}
          <div className="bg-[#FAF4E6] border border-[#E0C9A6] rounded-2xl p-4 text-[#3D3528]">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#C99C54]/20 text-[#855D28] shrink-0 mt-0.5">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#14342B] mb-1">
                  প্রকৃত হিকমাহ কী? কেবল তথ্য নয়—হৃদয়ের চিকিৎসক হওয়া
                </h3>
                <p className="text-xs leading-relaxed text-[#564D3B]">
                  আল-হিকমাহ মানে শুষ্ক তর্ক জেতা বা লম্বা তালিকা শোনানো নয়; বরং প্রশ্নকারীর কথার আড়ালের অপ্রকাশ্য ব্যথা বা সংশয়টি আগে পড়া, সার্বজনীন ফার্স্ট প্রিন্সিপলস ও প্রাণবন্ত উপমা দিয়ে বিবেক জাগানো, এবং রহমত ও সত্যের নিখুঁত ভারসাম্যে এমন শান্তি (*সাকীনাহ*) পৌঁছে দেওয়া যাতে হৃদয় নিজে থেকেই আলোর দিকে ফিরে আসে।
                </p>
              </div>
            </div>
          </div>

          {/* 6 Golden Pillars Grid */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#14342B] mb-3 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#1E5642]" />
              নববী হিকমাহর ৬টি স্তম্ভ (যেভাবে প্রতিটি উত্তর তৈরি হয়)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {corePrinciples.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-white border border-[#E9E2D2] shadow-2xs hover:border-[#C4B79A] transition-colors"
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
                প্রজ্ঞাপূর্ণ হিকমাহ যাচাই করুন (ক্লিক করে পরীক্ষা করুন)
              </h3>
              <span className="text-[11px] text-[#7A7264] tabular-nums">৬টি গভীর জীবন ও দর্শন প্রশ্ন</span>
            </div>
            <div className="space-y-2.5">
              {samplePrompts.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onSelectPrompt(s.prompt);
                    onClose();
                  }}
                  className="w-full text-left p-3.5 rounded-2xl bg-white hover:bg-[#F7F4EC] border border-[#E2DAC8] hover:border-[#14342B]/40 transition-all shadow-2xs group cursor-pointer active:scale-[0.99]"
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
                  <div className="text-[11px] text-[#855D28] font-mono mt-1.5 italic bg-[#FAF6EE] px-2.5 py-1.5 rounded-lg border border-[#ECE2D0]">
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
            className="px-4 py-1.5 rounded-xl bg-[#14342B] text-[#FFFFFF] font-medium hover:bg-[#1E4D3E] transition-colors cursor-pointer"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};
