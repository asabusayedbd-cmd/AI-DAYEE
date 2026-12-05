import React, { useState } from 'react';
import { Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        id="pwa-install-btn"
        onClick={install}
        title="ইনস্টল করুন (Install Android / Desktop App)"
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#14342B] text-[#E6D4B8] hover:bg-[#1C463A] border border-[#2B6654] transition-all shadow-2xs cursor-pointer"
      >
        <Smartphone className="w-3.5 h-3.5 text-[#E6D4B8]" />
        <span className="hidden sm:inline">ইনস্টল অ্যাপ</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          id="pwa-install-ios-btn"
          onClick={() => setShowIOSGuide(true)}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#FAF4E6] text-[#14342B] hover:bg-[#F2E8D2] border border-[#E0C9A6] transition-all shadow-2xs cursor-pointer"
        >
          <Smartphone className="w-3.5 h-3.5 text-[#855D28]" />
          <span className="hidden sm:inline">Install App</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-[#FBF9F5] border border-[#E6DEC8] p-6 shadow-xl">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base font-bold text-[#14342B]">Install on iPhone / iPad</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1 rounded-lg hover:bg-[#EDE6D8] text-[#5E6458] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-[#484033] leading-relaxed">
                1. Tap the <strong>Share</strong> button in Safari toolbar.<br />
                2. Scroll down and tap <strong>Add to Home Screen</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full rounded-xl bg-[#14342B] py-2 text-sm font-semibold text-[#FAF7F0] hover:bg-[#1C463A] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
