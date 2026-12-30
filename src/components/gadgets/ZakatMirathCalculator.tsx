import React, {useMemo, useState} from 'react';
import {Coins, Scale} from 'lucide-react';
import {calculateMirath, calculateZakat} from '../../utils/islamicFinance';

export const ZakatMirathCalculator: React.FC = () => {
  const [tab, setTab] = useState<'zakat' | 'mirath'>('zakat');

  // Zakat state (strictly zero by default)
  const [goldTola, setGoldTola] = useState('0');
  const [goldRate, setGoldRate] = useState('0');
  const [silverTola, setSilverTola] = useState('0');
  const [silverRate, setSilverRate] = useState('0');
  const [cash, setCash] = useState('0');
  const [bank, setBank] = useState('0');
  const [investments, setInvestments] = useState('0');
  const [business, setBusiness] = useState('0');
  const [receivables, setReceivables] = useState('0');
  const [debts, setDebts] = useState('0');
  const [nisabBasis, setNisabBasis] = useState<'silver' | 'gold'>('silver');

  const zakatRes = useMemo(
    () =>
      calculateZakat({
        goldTola: Number.parseFloat(goldTola) || 0,
        goldRatePerTolaPkr: Number.parseFloat(goldRate) || 0,
        silverTola: Number.parseFloat(silverTola) || 0,
        silverRatePerTolaPkr: Number.parseFloat(silverRate) || 0,
        cashPkr: Number.parseFloat(cash) || 0,
        bankPkr: Number.parseFloat(bank) || 0,
        investmentsPkr: Number.parseFloat(investments) || 0,
        businessGoodsPkr: Number.parseFloat(business) || 0,
        receivablesPkr: Number.parseFloat(receivables) || 0,
        debtsPkr: Number.parseFloat(debts) || 0,
        nisabBasis,
      }),
    [goldTola, goldRate, silverTola, silverRate, cash, bank, investments, business, receivables, debts, nisabBasis],
  );

  // Mirath state (strictly zero by default)
  const [estate, setEstate] = useState('0');
  const [deceasedGender, setDeceasedGender] = useState<'male' | 'female'>('male');
  const [hasSpouse, setHasSpouse] = useState(false);
  const [wivesCount, setWivesCount] = useState(0);
  const [sons, setSons] = useState(0);
  const [daughters, setDaughters] = useState(0);
  const [fatherAlive, setFatherAlive] = useState(false);
  const [motherAlive, setMotherAlive] = useState(false);
  const [brothers, setBrothers] = useState(0);
  const [sisters, setSisters] = useState(0);

  const mirathRes = useMemo(
    () =>
      calculateMirath({
        estatePkr: Number.parseFloat(estate) || 0,
        deceasedGender,
        hasSpouse,
        wivesCount,
        sons,
        daughters,
        fatherAlive,
        motherAlive,
        brothers,
        sisters,
      }),
    [estate, deceasedGender, hasSpouse, wivesCount, sons, daughters, fatherAlive, motherAlive, brothers, sisters],
  );

  const fieldCls = 'w-full min-h-[40px] px-2.5 rounded-xl border border-[#CBD9D2] bg-white text-sm font-bold text-[#172824] font-mono';

  return (
    <div className="space-y-4 text-right">
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#EEF4F1] border border-[#DCE6E1]">
        <button
          type="button"
          onClick={() => setTab('zakat')}
          className={`min-h-[42px] rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-colors ${
            tab === 'zakat' ? 'bg-[#1B5548] text-white shadow-xs' : 'text-[#2C473E]'
          }`}
        >
          <Coins className="w-4 h-4" />
          <span>زکوٰۃ کیلکولیٹر</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('mirath')}
          className={`min-h-[42px] rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-colors ${
            tab === 'mirath' ? 'bg-[#1B5548] text-white shadow-xs' : 'text-[#2C473E]'
          }`}
        >
          <Scale className="w-4 h-4" />
          <span>وراثت (میراث) کیلکولیٹر</span>
        </button>
      </div>

      {tab === 'zakat' ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F6FAF8] border border-[#DCE6E1] p-3">
            <span className="text-xs font-extrabold text-[#123D33]">نصاب کی بنیاد:</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setNisabBasis('silver')}
                className={`min-h-[34px] px-3 rounded-xl text-xs font-bold border ${
                  nisabBasis === 'silver' ? 'bg-[#1B5548] text-white border-[#1B5548]' : 'bg-white text-[#2C473E] border-[#CBD9D2]'
                }`}
              >
                چاندی (52.5 تولہ) — محتاط
              </button>
              <button
                type="button"
                onClick={() => setNisabBasis('gold')}
                className={`min-h-[34px] px-3 rounded-xl text-xs font-bold border ${
                  nisabBasis === 'gold' ? 'bg-[#1B5548] text-white border-[#1B5548]' : 'bg-white text-[#2C473E] border-[#CBD9D2]'
                }`}
              >
                سونا (7.5 تولہ)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <label className="space-y-1 text-xs font-bold text-[#355348]">
              <span>سونا (تولہ)</span>
              <input type="number" min="0" step="0.1" value={goldTola} onChange={(e) => setGoldTola(e.target.value)} dir="ltr" className={fieldCls} />
            </label>
            <label className="space-y-1 text-xs font-bold text-[#355348]">
              <span>سونا ریٹ / تولہ (Rs)</span>
              <input type="number" min="0" value={goldRate} onChange={(e) => setGoldRate(e.target.value)} dir="ltr" className={fieldCls} />
            </label>
            <label className="space-y-1 text-xs font-bold text-[#355348]">
              <span>چاندی (تولہ)</span>
              <input type="number" min="0" step="0.1" value={silverTola} onChange={(e) => setSilverTola(e.target.value)} dir="ltr" className={fieldCls} />
            </label>
            <label className="space-y-1 text-xs font-bold text-[#355348]">
              <span>چاندی ریٹ / تولہ (Rs)</span>
              <input type="number" min="0" value={silverRate} onChange={(e) => setSilverRate(e.target.value)} dir="ltr" className={fieldCls} />
            </label>
            <label className="space-y-1 text-xs font-bold text-[#355348]">
              <span>نقد رقم (Rs)</span>
              <input type="number" min="0" value={cash} onChange={(e) => setCash(e.target.value)} dir="ltr" className={fieldCls} />
            </label>
            <label className="space-y-1 text-xs font-bold text-[#355348]">
              <span>بینک بیلنس (Rs)</span>
              <input type="number" min="0" value={bank} onChange={(e) => setBank(e.target.value)} dir="ltr" className={fieldCls} />
            </label>
            <label className="space-y-1 text-xs font-bold text-[#355348]">
              <span>سرمایہ کاری / شیئرز (Rs)</span>
              <input type="number" min="0" value={investments} onChange={(e) => setInvestments(e.target.value)} dir="ltr" className={fieldCls} />
            </label>
            <label className="space-y-1 text-xs font-bold text-[#355348]">
              <span>تجارتی مال (Rs)</span>
              <input type="number" min="0" value={business} onChange={(e) => setBusiness(e.target.value)} dir="ltr" className={fieldCls} />
            </label>
            <label className="space-y-1 text-xs font-bold text-[#355348] col-span-2 sm:col-span-1">
              <span>واجب الوصول رقم (Rs)</span>
              <input type="number" min="0" value={receivables} onChange={(e) => setReceivables(e.target.value)} dir="ltr" className={fieldCls} />
            </label>
            <label className="space-y-1 text-xs font-bold text-[#8A2D2D] col-span-2 sm:col-span-3">
              <span>منہا کریں: فوری قرض و واجبات (Rs)</span>
              <input type="number" min="0" value={debts} onChange={(e) => setDebts(e.target.value)} dir="ltr" className={fieldCls} />
            </label>
          </div>

          <div className={`rounded-2xl p-4 border-2 ${zakatRes.isObligatory ? 'bg-[#ECFDF5] border-[#34D399]' : 'bg-[#F8FAF9] border-[#DCE6E1]'}`}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
              <div>
                <div className="text-[11px] font-bold text-[#52635D]">کل قابلِ زکوٰۃ مال</div>
                <div dir="ltr" className="text-sm font-black font-mono text-[#123D33] tabular-nums">Rs {zakatRes.netZakatablePkr.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#52635D]">نصاب حد</div>
                <div dir="ltr" className="text-sm font-black font-mono text-[#123D33] tabular-nums">Rs {zakatRes.nisabThresholdPkr.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#52635D]">حکم</div>
                <div className={`text-sm font-black ${zakatRes.isObligatory ? 'text-[#047857]' : 'text-[#52635D]'}`}>
                  {zakatRes.isObligatory ? 'زکوٰۃ فرض ہے' : 'نصاب سے کم'}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#065F46]">واجب الادا زکوٰۃ (2.5%)</div>
                <div dir="ltr" className="text-lg font-black font-mono text-[#047857] tabular-nums">Rs {zakatRes.zakatDuePkr.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <label className="space-y-1 text-xs font-bold text-[#355348] col-span-2 sm:col-span-1">
              <span>کل ترکہ مالیت (Rs)</span>
              <input type="number" min="0" value={estate} onChange={(e) => setEstate(e.target.value)} dir="ltr" className={fieldCls} />
            </label>
            <div className="space-y-1 text-xs font-bold text-[#355348] col-span-2 sm:col-span-2">
              <span>مرحوم کی جنس:</span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setDeceasedGender('male')}
                  className={`min-h-[40px] rounded-xl border text-xs font-bold ${deceasedGender === 'male' ? 'bg-[#1B5548] text-white border-[#1B5548]' : 'bg-white border-[#CBD9D2]'}`}
                >
                  مرد (شوہر / والد / بھائی)
                </button>
                <button
                  type="button"
                  onClick={() => setDeceasedGender('female')}
                  className={`min-h-[40px] rounded-xl border text-xs font-bold ${deceasedGender === 'female' ? 'bg-[#1B5548] text-white border-[#1B5548]' : 'bg-white border-[#CBD9D2]'}`}
                >
                  خاتون (بیوی / والدہ / بہن)
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <label className="flex items-center gap-2 rounded-xl border border-[#DCE6E1] bg-[#F8FBFA] px-3 py-2 text-xs font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={hasSpouse}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setHasSpouse(checked);
                  if (checked && wivesCount === 0) setWivesCount(1);
                  if (!checked) setWivesCount(0);
                }}
                className="accent-[#1B5548] w-4 h-4"
              />
              <span>{deceasedGender === 'male' ? 'بیوی موجود ہے' : 'شوہر موجود ہے'}</span>
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-[#DCE6E1] bg-[#F8FBFA] px-3 py-2 text-xs font-bold cursor-pointer">
              <input type="checkbox" checked={fatherAlive} onChange={(e) => setFatherAlive(e.target.checked)} className="accent-[#1B5548] w-4 h-4" />
              <span>والد حیات ہیں</span>
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-[#DCE6E1] bg-[#F8FBFA] px-3 py-2 text-xs font-bold cursor-pointer">
              <input type="checkbox" checked={motherAlive} onChange={(e) => setMotherAlive(e.target.checked)} className="accent-[#1B5548] w-4 h-4" />
              <span>والدہ حیات ہیں</span>
            </label>
            {deceasedGender === 'male' && hasSpouse && (
              <label className="flex items-center justify-between gap-2 rounded-xl border border-[#DCE6E1] bg-white px-2.5 py-1.5 text-xs font-bold">
                <span>بیویاں:</span>
                <input type="number" min="1" max="4" value={wivesCount} onChange={(e) => setWivesCount(Math.max(1, Math.min(4, Number(e.target.value) || 1)))} dir="ltr" className="w-14 text-center border border-[#CBD9D2] rounded-lg py-0.5 font-mono" />
              </label>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              {label: 'بیٹے', val: sons, set: setSons},
              {label: 'بیٹیاں', val: daughters, set: setDaughters},
              {label: 'سگے بھائی', val: brothers, set: setBrothers},
              {label: 'سگی بہنیں', val: sisters, set: setSisters},
            ].map((item) => (
              <label key={item.label} className="space-y-1 text-xs font-bold text-[#355348]">
                <span>{item.label}</span>
                <input type="number" min="0" max="20" value={item.val} onChange={(e) => item.set(Math.max(0, Number(e.target.value) || 0))} dir="ltr" className={fieldCls} />
              </label>
            ))}
          </div>

          <div className="rounded-2xl border border-[#DCE6E1] bg-[#F6FAF8] p-3 space-y-2">
            <div className="text-[11px] font-bold text-[#1B5548]">{mirathRes.appliedRuleUr}</div>
            {mirathRes.shares.length === 0 ? (
              <p className="text-xs text-[#52635D]">کم از کم ایک وارث منتخب کریں۔</p>
            ) : (
              <div className="space-y-1.5">
                {mirathRes.shares.map((s) => (
                  <div key={s.heirUr} className="rounded-xl bg-white border border-[#DCE6E1] px-3 py-2 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-black text-[#123D33]">
                        {s.heirUr} <span className="text-[11px] font-bold text-[#1B5548]">· {s.shareFractionLabel}</span>
                      </div>
                      <div className="text-[11px] text-[#52635D]">{s.basisUr}</div>
                    </div>
                    <div className="text-left tabular-nums" dir="ltr">
                      <div className="text-sm font-black font-mono text-[#1B5548]">Rs {s.totalAmountPkr.toLocaleString()}</div>
                      <div className="text-[10px] font-bold text-[#52635D]">
                        {s.totalPercent}% {s.count > 1 ? `(fi: Rs ${s.perPersonAmountPkr.toLocaleString()})` : ''}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <p className="text-[10px] text-[#60736C] pt-1">
              نوٹ: یہ حساب عام حنفی/سنی فرائض پر مبنی تعلیمی رہنمائی ہے۔ پیچیدہ صورتوں میں مستند دارالافتاء یا مفتی سے حتمی تصدیق کروائیں۔
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
