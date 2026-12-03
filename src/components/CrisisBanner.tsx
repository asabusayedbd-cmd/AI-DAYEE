import React from 'react';
import { ShieldAlert, Phone, ExternalLink, X } from 'lucide-react';

interface CrisisBannerProps {
  onOpenCrisisModal: () => void;
  onDismiss: () => void;
}

export const CrisisBanner: React.FC<CrisisBannerProps> = ({
  onOpenCrisisModal,
  onDismiss,
}) => {
  return (
    <div className="bg-[#FFF1F1] border-b border-[#F7C6C6] px-4 py-2.5 text-xs text-[#7A2525]">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-[#C23636] shrink-0" />
          <span>
            <strong>You are not alone:</strong> If you or someone you know is in crisis or distress, please reach out to the <strong>988 Suicide &amp; Crisis Lifeline</strong> (call or text <strong>988</strong>). Seeking professional support is a moral and religious necessity.
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenCrisisModal}
            className="px-2.5 py-1 rounded-md bg-[#8A2424] text-[#FFFFFF] hover:bg-[#701C1C] font-medium text-[11px] flex items-center gap-1 transition-colors"
          >
            <Phone className="w-3 h-3" />
            <span>Crisis Helplines</span>
          </button>
          <button
            onClick={onDismiss}
            title="Dismiss notice"
            className="p-1 text-[#944D4D] hover:text-[#521C1C] rounded-md transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
