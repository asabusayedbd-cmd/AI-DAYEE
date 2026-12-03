import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, HeartHandshake, ExternalLink, ShieldAlert } from 'lucide-react';
import { CRISIS_RESOURCES } from '../data/scholarPrompts';

interface CrisisHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CrisisHelpModal: React.FC<CrisisHelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#140D0D]/65 backdrop-blur-xs overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="bg-[#FBF9F5] border border-[#ECD1D1] rounded-2xl max-w-xl w-full p-6 sm:p-7 shadow-2xl relative my-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-[#6A6658] hover:text-[#7A2626] hover:bg-[#FBE8E8] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Heading */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#8A2424] text-[#F9EAEA] flex items-center justify-center shadow-xs">
              <ShieldAlert className="w-5 h-5 text-[#FFFFFF]" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#7A2222]">
                Life Safety &amp; Crisis Support
              </h3>
              <p className="text-xs text-[#6A5A5A]">
                You are precious, and your life is a sacred trust (Amanah) from Allah.
              </p>
            </div>
          </div>

          {/* Solace card */}
          <div className="p-3.5 rounded-xl bg-[#FFF6F6] border border-[#F3CECE] text-xs text-[#5D3030] leading-relaxed mb-4">
            <div className="flex items-start gap-2">
              <HeartHandshake className="w-4 h-4 text-[#A83232] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#7C2424] mb-1">
                  Seeking professional help is an act of faith, not a lack of it.
                </p>
                <p>
                  The Prophet Muhammad ﷺ said: <em>&ldquo;Treat disease, for Allah has not created a disease without creating a cure for it.&rdquo;</em> (Sunan Abi Dawud). If you are experiencing overwhelming emotional distress or thoughts of self-harm, please reach out to trusted professionals immediately.
                </p>
              </div>
            </div>
          </div>

          {/* Resource list */}
          <div className="space-y-2.5">
            {CRISIS_RESOURCES.map((item) => (
              <div
                key={item.name}
                className="bg-[#FFFFFF] border border-[#EBE4DC] p-3.5 rounded-xl shadow-2xs flex items-start justify-between gap-3 hover:border-[#D6C4B2] transition-colors"
              >
                <div>
                  <div className="text-xs font-bold text-[#2A2B28]">{item.name}</div>
                  <div className="text-xs font-semibold text-[#8C2C2C] my-0.5 flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    <span>{item.contact}</span>
                  </div>
                  <div className="text-[11px] text-[#63685C]">{item.details}</div>
                </div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-md text-[#8A7966] hover:text-[#183B2B] hover:bg-[#F3ECE1] transition-colors shrink-0"
                    title="Visit website"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="mt-5 pt-3.5 border-t border-[#EAE2D2] flex items-center justify-between text-xs text-[#7A7465]">
            <span>Always call local emergency services (911/999/112) in immediate danger.</span>
            <button
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg bg-[#2A3B32] text-[#F3EFE7] hover:bg-[#1E2E26] text-xs font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
