import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, RotateCcw } from 'lucide-react';

interface SakinahModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DHIKR_ITEMS = [
  {
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'SubhanAllah',
    meaning: 'Glory be to Allah in His perfection',
  },
  {
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    meaning: 'All praise and gratitude belong to Allah',
  },
  {
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    transliteration: 'La ilaha illAllah',
    meaning: 'There is no deity worthy of worship except Allah',
  },
  {
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    meaning: 'Allah is Greater than all things',
  },
  {
    arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    transliteration: 'Astaghfirullah wa Atubu Ilayh',
    meaning: 'I seek forgiveness from Allah and turn back to Him',
  },
];

export const SakinahModal: React.FC<SakinahModalProps> = ({ isOpen, onClose }) => {
  const [selectedDhikrIndex, setSelectedDhikrIndex] = useState(0);
  const [dhikrCount, setDhikrCount] = useState(0);
  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');

  useEffect(() => {
    if (!isOpen) return;

    let t1: ReturnType<typeof setTimeout> | undefined;
    let t2: ReturnType<typeof setTimeout> | undefined;

    // 12-second total cycle: 4s Inhale, 4s Hold, 4s Exhale
    const cycle = () => {
      if (t1) clearTimeout(t1);
      if (t2) clearTimeout(t2);
      setBreathPhase('Inhale');
      t1 = setTimeout(() => {
        setBreathPhase('Hold');
        t2 = setTimeout(() => {
          setBreathPhase('Exhale');
        }, 4000);
      }, 4000);
    };

    cycle();
    const interval = setInterval(cycle, 12000);
    return () => {
      clearInterval(interval);
      if (t1) clearTimeout(t1);
      if (t2) clearTimeout(t2);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const currentDhikr = DHIKR_ITEMS[selectedDhikrIndex];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1B16]/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="bg-[#FBF9F5] border border-[#DDD4C1] rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-xl relative overflow-hidden text-center"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-[#6A6658] hover:text-[#183B2B] hover:bg-[#EDE6D7] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Heading */}
          <div className="flex items-center justify-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-[#8C6B3E]" />
            <h3 className="font-serif text-lg font-semibold text-[#183B2B]">
              Sakinah Pause (سَكِينَة)
            </h3>
          </div>
          <p className="text-xs text-[#63685C] max-w-sm mx-auto">
            Take a breath, cool the mind, and anchor your heart in the remembrance of Allah.
          </p>

          {/* Quranic Verse */}
          <div className="my-4 p-3 rounded-xl bg-[#F4EFE6] border border-[#E6DDCB]">
            <div className="font-arabic text-lg sm:text-xl text-[#183B2B] mb-1">
              أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ
            </div>
            <div className="text-xs text-[#696253] italic font-serif">
              &ldquo;Unquestionably, in the remembrance of Allah do hearts find rest.&rdquo;
              <span className="block text-[11px] text-[#8C8472] not-italic mt-0.5">
                (Surah Ar-Ra&apos;d 13:28)
              </span>
            </div>
          </div>

          {/* Breathing Visual Guide */}
          <div className="my-6 flex flex-col items-center justify-center">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <motion.div
                animate={{
                  scale: breathPhase === 'Inhale' ? 1.25 : breathPhase === 'Hold' ? 1.25 : 0.85,
                  opacity: breathPhase === 'Hold' ? 0.9 : 0.7,
                }}
                transition={{ duration: 3.8, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full bg-[#D4E8DC] border border-[#9FC4B0]"
              />
              <div className="relative z-10 flex flex-col items-center">
                <span className="text-xs uppercase tracking-widest text-[#37614E] font-semibold">
                  {breathPhase}
                </span>
                <span className="text-[11px] text-[#55695E] mt-0.5">Breathe gently</span>
              </div>
            </div>
          </div>

          {/* Dhikr Selector & Counter */}
          <div className="bg-[#FFFFFF] border border-[#E5DEC9] p-4 rounded-xl shadow-2xs">
            <div className="flex items-center justify-between text-xs text-[#706B5E] mb-2">
              <span>Sacred Dhikr</span>
              <div className="flex items-center gap-1.5">
                <span>Count: <strong className="text-[#183B2B] text-sm">{dhikrCount}</strong></span>
                {dhikrCount > 0 && (
                  <button
                    onClick={() => setDhikrCount(0)}
                    title="Reset counter"
                    className="p-1 hover:text-[#183B2B]"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            <div className="font-arabic text-xl sm:text-2xl text-[#14342B] my-1 font-bold">
              {currentDhikr.arabic}
            </div>
            <div className="text-xs font-semibold text-[#665338]">
              {currentDhikr.transliteration}
            </div>
            <div className="text-[11px] text-[#6E7368] mt-1">
              {currentDhikr.meaning}
            </div>

            {/* Tap Button to Count */}
            <button
              onClick={() => setDhikrCount((c) => c + 1)}
              className="mt-3.5 w-full py-2.5 rounded-lg bg-[#183B2B] hover:bg-[#122F22] text-[#F3ECE1] font-medium text-xs tracking-wide transition-all shadow-xs active:scale-[0.99]"
            >
              Remember Allah (Tap +1)
            </button>

            {/* Switch Dhikr Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3 pt-2.5 border-t border-[#F2EDE2]">
              {DHIKR_ITEMS.map((item, idx) => (
                <button
                  key={item.transliteration}
                  onClick={() => {
                    setSelectedDhikrIndex(idx);
                    setDhikrCount(0);
                  }}
                  className={`text-[11px] px-2 py-1 rounded-md transition-colors ${
                    selectedDhikrIndex === idx
                      ? 'bg-[#E3EFE7] text-[#16432F] font-semibold border border-[#BDD9C8]'
                      : 'bg-[#F7F4EC] text-[#696559] hover:bg-[#EDE8DC]'
                  }`}
                >
                  {item.transliteration.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
