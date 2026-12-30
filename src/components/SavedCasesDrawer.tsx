import {ArrowLeft, Trash2, X} from 'lucide-react';
import {SavedCase} from '../data/types';

interface SavedCasesDrawerProps {
  open: boolean;
  cases: SavedCase[];
  onClose: () => void;
  onLoadCase: (saved: SavedCase) => void;
  onDeleteCase: (id: string) => void;
}

export function SavedCasesDrawer({
  open,
  cases,
  onClose,
  onLoadCase,
  onDeleteCase,
}: SavedCasesDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#172824]/45 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="محفوظ شدہ کیسز"
    >
      <div
        className="animate-enter flex max-h-[82dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-[#DCE4DF] bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-[#DCE4DF] sm:hidden" />

        <div className="flex items-center justify-between border-b border-[#DCE4DF] px-5 py-4">
          <div>
            <h2 className="text-lg font-bold text-[#172824]">محفوظ شدہ مریض کیسز</h2>
            <p className="text-xs text-[#52635D]">
              یہ ریکارڈ صرف آپ کے موبائل/براؤزر میں محفوظ رہتا ہے۔
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#52635D] hover:bg-[#F3F6F4]"
            aria-label="بند کریں"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {cases.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#52635D]">
              ابھی کوئی کیس محفوظ نہیں ہے۔ نتیجہ کے صفحے پر «کیس محفوظ کریں» پر کلک کر کے ریکارڈ محفوظ کر سکتے ہیں۔
            </div>
          ) : (
            <div className="space-y-3">
              {cases.map((c) => (
                <div
                  key={c.id}
                  className="rounded-xl border border-[#DCE4DF] bg-[#F3F6F4]/60 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-[#172824]">
                        {c.patient.name || 'نامعلوم مریض'}{' '}
                        <span className="font-normal text-[#52635D]">
                          ({c.patient.age || '-'} سال)
                        </span>
                      </h3>
                      <p className="mt-0.5 text-xs text-[#52635D]">
                        {c.primarySubDiseaseName ?? c.primaryDiseaseName}
                      </p>
                    </div>
                    <span className="tabular-nums font-mono text-sm font-bold text-[#1B5548]">
                      {c.topScore}%
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-[#172824]">
                    ادویات: {c.topRemedyNames.join(' ، ')}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#DCE4DF]/70 pt-2.5">
                    <span className="tabular-nums text-[11px] text-[#52635D]">
                      {new Date(c.createdAt).toLocaleDateString('ur-PK')}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onDeleteCase(c.id)}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[#7C4718] hover:bg-[#FBF3EB]"
                        aria-label="کیس حذف کریں"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>حذف</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onLoadCase(c)}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#1B5548] px-3 py-1 text-xs font-semibold text-white hover:bg-[#134137]"
                      >
                        <span>دوبارہ کھولیں</span>
                        <ArrowLeft className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
