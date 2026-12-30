import {WifiOff} from 'lucide-react';
import {useEffect, useState} from 'react';

export function OfflineIndicator() {
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false,
  );

  useEffect(() => {
    const goOnline = () => setIsOffline(false);
    const goOffline = () => setIsOffline(true);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div
      role="status"
      className="no-print flex items-center justify-center gap-2 border-b border-[#B26A2B]/20 bg-[#FBF3EB] px-4 py-2 text-xs font-medium text-[#7C4718]"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" />
      <span>آف لائن موڈ — انسائکلوپیڈیا اور علامتی تشخیص مکمل طور پر دستیاب ہے</span>
    </div>
  );
}
