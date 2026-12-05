import React, { useEffect, useState } from 'react';

export const OfflineIndicator: React.FC = () => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 left-4 z-50 flex items-center gap-2 rounded-xl bg-[#78350F] px-3 py-1.5 text-xs font-semibold text-[#FEF3C7] shadow-lg border border-[#B45309]">
      <span className="h-2 w-2 rounded-full bg-[#FBBF24] animate-pulse" />
      Offline Mode — সংরক্ষিত চ্যাট ও পাঠ্যক্রম ব্যবহারযোগ্য
    </div>
  );
};
