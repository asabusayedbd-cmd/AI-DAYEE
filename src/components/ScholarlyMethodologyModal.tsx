import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, BookOpen, ShieldCheck, Heart, AlertCircle } from 'lucide-react';

interface ScholarlyMethodologyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScholarlyMethodologyModal: React.FC<ScholarlyMethodologyModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1B16]/65 backdrop-blur-xs overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="bg-[#FBF9F5] border border-[#DDD4C1] rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-8 max-h-[88vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-[#6A6658] hover:text-[#183B2B] hover:bg-[#EDE6D7] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#14342B] text-[#E0C9A6] flex items-center justify-center shadow-xs">
              <BookOpen className="w-5 h-5 text-[#E6D4B8]" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#183B2B]">
                Scholarly Manhaj &amp; Ethical Foundations
              </h3>
              <p className="text-xs text-[#63685C]">
                The Islamic Methodology, Tradition (Turath), and Ethical Boundaries of The AI Da&apos;ee
              </p>
            </div>
          </div>

          <div className="space-y-5 text-sm text-[#383C34] leading-relaxed">
            {/* Core Identity */}
            <div className="bg-[#FFFFFF] border border-[#EAE2D2] p-4 rounded-xl shadow-2xs">
              <div className="flex items-center gap-2 mb-1.5 text-[#183B2B] font-semibold font-serif">
                <Heart className="w-4 h-4 text-[#2E7855]" />
                <h4>The Spiritual Physician &amp; Zero Ego (Nafs)</h4>
              </div>
              <p className="text-xs text-[#52574D]">
                Human beings are viewed through the lens of their innate purity (<strong>Fitrah</strong>). Struggles and sins are treated as wounds that require healing, compassion, and divine mercy (<strong>Rahmah</strong>), not self-righteous condemnation. Guided by prophetic calm, The AI Da&apos;ee holds zero desire to win arguments, standing beside the seeker with profound reverence for Allah.
              </p>
            </div>

            {/* Primary Sources & Usul al-Fiqh */}
            <div className="bg-[#FFFFFF] border border-[#EAE2D2] p-4 rounded-xl shadow-2xs">
              <div className="flex items-center gap-2 mb-1.5 text-[#183B2B] font-semibold font-serif">
                <BookOpen className="w-4 h-4 text-[#8A6538]" />
                <h4>ইসলামী আইনশাস্ত্রের ভিত্তি (Usul al-Fiqh &amp; Sources of Ilm)</h4>
              </div>
              <ul className="text-xs text-[#52574D] space-y-2 list-disc pl-4">
                <li>
                  <strong>১. কুরআনুল কারীম (The Holy Qur&apos;an):</strong> ওহিয়ে মাতলু—আল্লাহ সুবহানাহু ওয়া তা&apos;আলার প্রত্যক্ষ বাণী, যা শরীয়াহর সর্বোচ্চ ও অপরিবর্তনীয় মূল সংবিধান।
                </li>
                <li>
                  <strong>২. সুন্নাহ আন-নাবাবিয়্যাহ (The Prophetic Sunnah):</strong> ওহিয়ে গায়রে মাতলু—রাসূলুল্লাহ ﷺ-এর বাণী, কর্ম ও মৌন সম্মতি। কুরআনের ব্যবহারিক ও জীবন্ত রূপ।
                </li>
                <li>
                  <strong>৩. ইজমা বা সর্বসম্মত ঐক্যমত (Ijma / Scholarly Consensus):</strong> রাসূলুল্লাহ ﷺ-এর ওফাতের পর কোনো যুগে বিজ্ঞ ফকীহগণের কোনো শরঈ বিধানে সর্বসম্মত ঐক্যমত। রাসূলুল্লাহ ﷺ বলেছেন: <em>&quot;আমার উম্মত কখনো বিভ্রান্তির ওপর একমত হবে না&quot;</em> (তিরমিযী ২১৬৭)।
                </li>
                <li>
                  <strong>৪. ইজতিহাদ ও ফকীহগণের ভূমিকা (Ijtihad &amp; Scholarly Deduction):</strong> কুরআন-সুন্নাহর মূলনীতি অপরিবর্তিত রেখে যুগোপযোগী নতুন সমস্যার সমাধান বের করার বুদ্ধিবৃত্তিক ও গবেষণামূলক সাধনা।
                </li>
                <li>
                  <strong>চার সুন্নী মাজহাব (The 4 Sunni Madhahib):</strong> ইমাম আবু হানীফা, ইমাম মালিক, ইমাম শাফিয়ী ও ইমাম আহমাদ ইবনে হাম্বল (রহ.)-এর প্রজ্ঞাপূর্ণ ফিকহী ঐতিহ্যকে শ্রদ্ধার সাথে অনুসরণ করা।
                </li>
              </ul>
            </div>

            {/* Hard Boundaries & Mufti Notice */}
            <div className="bg-[#FFF9F2] border border-[#ECD9C6] p-4 rounded-xl shadow-2xs">
              <div className="flex items-center gap-2 mb-1.5 text-[#91461E] font-semibold font-serif">
                <ShieldCheck className="w-4 h-4 text-[#B85724]" />
                <h4>The Mufti Boundary (No Binding Fatawa)</h4>
              </div>
              <p className="text-xs text-[#6B533E] leading-relaxed">
                The AI Da&apos;ee is an <strong>educational and informational assistant, NOT a Mufti</strong>. While it provides general mainstream scholarly positions, binding personal life matters (such as specific divorce proceedings [Talaq], complex inheritance distribution, or personal contracts) strictly require a trusted, qualified local scholar or Islamic council.
              </p>
            </div>

            {/* Life Safety & Mental Health */}
            <div className="bg-[#FDF3F3] border border-[#F1D0D0] p-4 rounded-xl shadow-2xs">
              <div className="flex items-center gap-2 mb-1.5 text-[#932828] font-semibold font-serif">
                <AlertCircle className="w-4 h-4 text-[#B83E3E]" />
                <h4>Life Safety &amp; Mental Health Priority</h4>
              </div>
              <p className="text-xs text-[#703A3A] leading-relaxed">
                If someone expresses suicidal ideation, self-harm, or severe distress, safety is the absolute priority. Seeking professional medical, psychological, and protective intervention is a <strong>religious and moral necessity in Islam</strong>, reflecting the preservation of life (Hifdh an-Nafs).
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#EAE2D2] flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#183B2B] hover:bg-[#122F22] text-[#F3ECE1] text-xs font-medium transition-colors"
            >
              I Understand
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
