import {Download, Share2, X} from 'lucide-react';
import {useState} from 'react';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'light' | 'dark';
}

export function PWAInstallButton({variant = 'light'}: PWAInstallButtonProps) {
  const {canInstall, isInstalled, isIOS, installApp} = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (canInstall) {
      await installApp();
      return;
    }
    setShowGuide(true);
  };

  const buttonClasses =
    variant === 'dark'
      ? 'inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-2.5 py-1.5 text-xs font-bold text-[#1B5548] transition-colors hover:bg-[#EBF3F0] active:scale-[0.98] sm:px-3'
      : 'inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#1B5548]/25 bg-[#EBF3F0] px-3 py-1.5 text-xs font-semibold text-[#1B5548] transition-colors hover:bg-[#d8eae5] active:scale-[0.98]';

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={buttonClasses}
        aria-label="ایپ انسٹال کریں"
      >
        <Download className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">انسٹال</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#172824]/45 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setShowGuide(false)}
          role="dialog"
          aria-modal="true"
          aria-label="موبائل ایپ انسٹال کرنے کا طریقہ"
        >
          <div
            className="animate-enter w-full max-w-md rounded-t-3xl border border-[#DCE4DF] bg-white p-6 text-[#172824] shadow-xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[#DCE4DF] sm:hidden" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[#172824]">
                  موبائل میں بطور ایپ محفوظ کریں
                </h3>
                <p className="mt-1 text-sm text-[#52635D]">
                  اس انسائکلوپیڈیا کو آف لائن استعمال کرنے کے لیے اپنی ہوم اسکرین پر شامل کریں۔
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#52635D] hover:bg-[#F3F6F4]"
                aria-label="بند کریں"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-5 space-y-3 text-sm leading-relaxed text-[#172824]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EBF3F0] font-mono text-xs font-semibold text-[#1B5548]">
                    1
                  </span>
                  <span>
                    سفاری براؤزر کے نیچے <Share2 className="mx-0.5 inline h-4 w-4 text-[#1B5548]" /> (Share) بٹن پر ٹیپ کریں۔
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EBF3F0] font-mono text-xs font-semibold text-[#1B5548]">
                    2
                  </span>
                  <span>&ldquo;Add to Home Screen&rdquo; منتخب کر کے &ldquo;Add&rdquo; پر کلک کریں۔</span>
                </li>
              </ol>
            ) : (
              <ol className="mt-5 space-y-3 text-sm leading-relaxed text-[#172824]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EBF3F0] font-mono text-xs font-semibold text-[#1B5548]">
                    1
                  </span>
                  <span>کروم یا ایج براؤزر کے اوپر کونے میں تین نقطوں (⋮) کے مینو کو کھولیں۔</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EBF3F0] font-mono text-xs font-semibold text-[#1B5548]">
                    2
                  </span>
                  <span>&ldquo;Install app&rdquo; یا &ldquo;Add to Home screen&rdquo; کا انتخاب کریں — یہ ایپ آف لائن بھی چلے گی۔</span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 min-h-[44px] w-full rounded-xl bg-[#1B5548] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#134137]"
            >
              سمجھ گیا
            </button>
          </div>
        </div>
      )}
    </>
  );
}
