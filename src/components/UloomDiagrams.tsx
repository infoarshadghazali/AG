import React from 'react';
import {type UloomDiagramId} from '../data/uloomData';

export const UloomDiagram: React.FC<{diagramId: UloomDiagramId}> = ({diagramId}) => {
  switch (diagramId) {
    case 'abjad':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: حروفِ ابجد و عناصرِ اربعہ کا حسابی نظام</div>
          <svg viewBox="0 0 640 220" className="w-full h-auto" role="img" aria-label="ابجد اور عناصر کا چارٹ">
            <rect x="0" y="0" width="640" height="220" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <g fontFamily="sans-serif" textAnchor="middle">
              <rect x="20" y="20" width="140" height="82" rx="12" fill="#FEF3C7" stroke="#F59E0B" />
              <text x="90" y="46" fontSize="13" fontWeight="bold" fill="#92400E">آتش (ناری)</text>
              <text x="90" y="68" fontSize="12" fill="#78350F">ا ھ ط م ف ش ذ</text>
              <text x="90" y="88" fontSize="10" fill="#B45309">1 · 5 · 9 · 40 · 80 · 300 · 700</text>

              <rect x="174" y="20" width="140" height="82" rx="12" fill="#ECFDF5" stroke="#10B981" />
              <text x="244" y="46" fontSize="13" fontWeight="bold" fill="#065F46">خاک (ترابی)</text>
              <text x="244" y="68" fontSize="12" fill="#047857">ب و ی ن ص ت ض</text>
              <text x="244" y="88" fontSize="10" fill="#059669">2 · 6 · 10 · 50 · 90 · 400 · 800</text>

              <rect x="328" y="20" width="140" height="82" rx="12" fill="#EFF6FF" stroke="#3B82F6" />
              <text x="398" y="46" fontSize="13" fontWeight="bold" fill="#1E3A8A">ہوا (بادی)</text>
              <text x="398" y="68" fontSize="12" fill="#1D4ED8">ج ز ک س ق ث ظ</text>
              <text x="398" y="88" fontSize="10" fill="#2563EB">3 · 7 · 20 · 60 · 100 · 500 · 900</text>

              <rect x="482" y="20" width="138" height="82" rx="12" fill="#F0F9FF" stroke="#06B6D4" />
              <text x="551" y="46" fontSize="13" fontWeight="bold" fill="#0E7490">پانی (آبی)</text>
              <text x="551" y="68" fontSize="12" fill="#155E75">د ح ل ع ر خ غ</text>
              <text x="551" y="88" fontSize="10" fill="#0891B2">4 · 8 · 30 · 70 · 200 · 600 · 1000</text>

              <rect x="20" y="122" width="600" height="78" rx="12" fill="#123D33" />
              <text x="320" y="148" fontSize="13" fontWeight="bold" fill="#FDE047">مفرد عدد نکالنے کا فارمولا (مثال: علی)</text>
              <text x="320" y="172" fontSize="12" fill="#FFFFFF">ع (70) + ل (30) + ی (10) = عددِ کبیر 110 ⟶ 1 + 1 + 0 = مفرد عدد 2</text>
              <text x="320" y="190" fontSize="10" fill="#A7F3D0">احاد (1-9) · عشرات (10-90) · مئات (100-900) · الف (1000)</text>
            </g>
          </svg>
        </div>
      );

    case 'moleosophy':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: چہرے اور جسم پر تل شناسی کے اہم نقاط</div>
          <svg viewBox="0 0 640 270" className="w-full h-auto" role="img" aria-label="تل شناسی چہرے و جسم کا نقشہ">
            <rect x="0" y="0" width="640" height="270" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            {/* Face Contour Left Side */}
            <g>
              <ellipse cx="170" cy="135" rx="76" ry="96" fill="#FFF7ED" stroke="#1B5548" strokeWidth="2.5" />
              <path d="M122 105 Q140 94 156 105" fill="none" stroke="#123D33" strokeWidth="2.5" />
              <path d="M184 105 Q200 94 218 105" fill="none" stroke="#123D33" strokeWidth="2.5" />
              <ellipse cx="140" cy="118" rx="11" ry="6" fill="#FFFFFF" stroke="#123D33" strokeWidth="1.5" />
              <circle cx="140" cy="118" r="3" fill="#123D33" />
              <ellipse cx="200" cy="118" rx="11" ry="6" fill="#FFFFFF" stroke="#123D33" strokeWidth="1.5" />
              <circle cx="200" cy="118" r="3" fill="#123D33" />
              <path d="M170 118 L164 152 L176 152" fill="none" stroke="#9A5B13" strokeWidth="2" />
              <path d="M148 180 Q170 192 192 180" fill="none" stroke="#B91C1C" strokeWidth="2.5" />
              {/* Mole Dots */}
              <circle cx="170" cy="68" r="4.5" fill="#9A3412" />
              <circle cx="132" cy="144" r="4.5" fill="#9A3412" />
              <circle cx="208" cy="144" r="4.5" fill="#9A3412" />
              <circle cx="170" cy="146" r="4.5" fill="#9A3412" />
              <circle cx="170" cy="212" r="4.5" fill="#9A3412" />
              <circle cx="187" cy="176" r="4" fill="#9A3412" />
            </g>
            {/* Labels for Face Spots */}
            <g fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#123D33">
              <text x="170" y="25" textAnchor="middle" fill="#1B5548">چہرے کے 6 اہم مراکز</text>
              <line x1="175" y1="68" x2="295" y2="54" stroke="#94A3B8" strokeDasharray="3 3" />
              <text x="302" y="58">1. وسطِ پیشانی: قیادت، علم و بصیرت</text>

              <line x1="212" y1="144" x2="295" y2="92" stroke="#94A3B8" strokeDasharray="3 3" />
              <text x="302" y="96">2. دایاں/بایاں گال: عزت، سفر و نفاست</text>

              <line x1="175" y1="146" x2="295" y2="130" stroke="#94A3B8" strokeDasharray="3 3" />
              <text x="302" y="134">3. ناک کی نوک: خود اعتمادی و مالی حرکت</text>

              <line x1="191" y1="176" x2="295" y2="168" stroke="#94A3B8" strokeDasharray="3 3" />
              <text x="302" y="172">4. ہونٹ کے کنارے: شیریں کلامی و ذوق</text>

              <line x1="175" y1="212" x2="295" y2="206" stroke="#94A3B8" strokeDasharray="3 3" />
              <text x="302" y="210">5. ٹھوڑی: استقامت و طویل سفر</text>

              <rect x="300" y="226" width="315" height="30" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
              <text x="457" y="245" textAnchor="middle" fill="#065F46" fontSize="10.5">دایاں رخ عموماً مردوں میں اور بایاں خواتین میں زیادہ فعال مانا جاتا ہے</text>
            </g>
          </svg>
        </div>
      );

    case 'palmistry':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: ہتھیلی کی بنیادی لکیریں اور 7 ابھار</div>
          <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="پامسٹری ہاتھ کا ویکٹر نقشہ">
            <rect x="0" y="0" width="640" height="280" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            {/* Stylized Palm Outline */}
            <path
              d="M120 250 L118 168 L92 146 Q84 136 94 130 L122 145 L122 72 Q122 58 134 58 Q146 58 146 72 L148 122 L154 50 Q154 36 167 36 Q180 36 180 50 L182 120 L190 56 Q190 42 203 42 Q216 42 216 56 L216 126 L226 82 Q226 70 238 70 Q248 70 248 82 L244 176 Q242 224 218 250 Z"
              fill="#FFFBF2"
              stroke="#1B5548"
              strokeWidth="2.5"
            />
            {/* Mounts Circles */}
            <circle cx="136" cy="128" r="9" fill="#FEF3C7" stroke="#D97706" />
            <text x="136" y="131" fontSize="8" textAnchor="middle" fill="#92400E">مشتری</text>
            <circle cx="168" cy="124" r="9" fill="#E0E7FF" stroke="#4338CA" />
            <text x="168" y="127" fontSize="8" textAnchor="middle" fill="#312E81">زحل</text>
            <circle cx="201" cy="126" r="9" fill="#FEF08A" stroke="#CA8A04" />
            <text x="201" y="129" fontSize="8" textAnchor="middle" fill="#854D0E">شمس</text>
            <circle cx="231" cy="134" r="9" fill="#DCFCE7" stroke="#15803D" />
            <text x="231" y="137" fontSize="8" textAnchor="middle" fill="#14532D">عطارد</text>
            <circle cx="144" cy="208" r="14" fill="#FCE7F3" stroke="#DB2777" />
            <text x="144" y="211" fontSize="8" textAnchor="middle" fill="#831843">زہرہ</text>
            <circle cx="220" cy="208" r="14" fill="#E0F2FE" stroke="#0284C7" />
            <text x="220" y="211" fontSize="8" textAnchor="middle" fill="#0C4A6E">قمر</text>

            {/* Palm Lines */}
            {/* Heart Line */}
            <path d="M242 150 Q190 156 142 140" fill="none" stroke="#DC2626" strokeWidth="3" />
            {/* Head Line */}
            <path d="M126 164 Q175 170 232 184" fill="none" stroke="#2563EB" strokeWidth="3" />
            {/* Life Line */}
            <path d="M126 164 Q168 190 165 244" fill="none" stroke="#059669" strokeWidth="3" />
            {/* Fate Line */}
            <path d="M185 244 L174 134" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeDasharray="4 2" />

            {/* Legend */}
            <g fontFamily="sans-serif" fontSize="11.5" fontWeight="bold">
              <text x="300" y="38" fill="#123D33" fontSize="13">بنیادی خطوط اور ابھاروں کی رہنمائی</text>
              <rect x="300" y="54" width="12" height="12" rx="3" fill="#059669" />
              <text x="320" y="64" fill="#065F46">خطِ حیات (سبز): توانائی، صحت و زندگی کے اہم ادوار</text>

              <rect x="300" y="84" width="12" height="12" rx="3" fill="#2563EB" />
              <text x="320" y="94" fill="#1E3A8A">خطِ دماغ (نیلا): سوچ، ذہانت، فیصلہ سازی و ارتکاز</text>

              <rect x="300" y="114" width="12" height="12" rx="3" fill="#DC2626" />
              <text x="320" y="124" fill="#991B1B">خطِ قلب (سرخ): جذبات، ہمدردی، دل و رشتے</text>

              <rect x="300" y="144" width="12" height="12" rx="3" fill="#7C3AED" />
              <text x="320" y="154" fill="#5B21B6">خطِ قسمت (بنفشی): کیریئر، محنت، منزل اور مواقع</text>

              <rect x="300" y="176" width="315" height="80" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
              <text x="314" y="198" fill="#0F172A" fontSize="11">سات ابھار: مشتری (قیادت)، زحل (سنجیدگی)، شمس (فن و شہرت)،</text>
              <text x="314" y="218" fill="#0F172A" fontSize="11">عطارد (تجارت و گفتگو)، زہرہ (حرارت و محبت)، قمر (تخیل و سفر)،</text>
              <text x="314" y="238" fill="#0F172A" fontSize="11">مریخ (ہمت، دفاع اور استقامت)۔</text>
            </g>
          </svg>
        </div>
      );

    case 'zodiac':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: دائرۃ البروج (12 بروج اور 4 عناصر کا چکر)</div>
          <svg viewBox="0 0 640 240" className="w-full h-auto" role="img" aria-label="12 بروج کا دائرہ">
            <rect x="0" y="0" width="640" height="240" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <circle cx="135" cy="120" r="95" fill="#F0FDF4" stroke="#1B5548" strokeWidth="2.5" />
            <circle cx="135" cy="120" r="56" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
            <circle cx="135" cy="120" r="18" fill="#123D33" />
            <text x="135" y="124" textAnchor="middle" fill="#FDE047" fontSize="10" fontWeight="bold">360°</text>
            {Array.from({length: 12}).map((_, idx) => {
              const angle = ((idx * 30 - 90) * Math.PI) / 180;
              const x1 = 135 + Math.cos(angle) * 56;
              const y1 = 120 + Math.sin(angle) * 56;
              const x2 = 135 + Math.cos(angle) * 95;
              const y2 = 120 + Math.sin(angle) * 95;
              const mid = (((idx * 30 + 15) - 90) * Math.PI) / 180;
              const lx = 135 + Math.cos(mid) * 76;
              const ly = 120 + Math.sin(mid) * 76;
              const names = ['حمل', 'ثور', 'جوزا', 'سرطان', 'اسد', 'سنبلہ', 'میزان', 'عقرب', 'قوس', 'جدی', 'دلو', 'حوت'];
              return (
                <g key={idx}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94A3B8" strokeWidth="1" />
                  <text x={lx} y={ly + 3} textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#123D33">
                    {names[idx]}
                  </text>
                </g>
              );
            })}
            <g fontFamily="sans-serif" fontSize="11.5" fontWeight="bold">
              <text x="275" y="38" fill="#123D33" fontSize="13">بروج کی 4 بنیادی گروہ بندیاں (فی گروہ 3 بروج)</text>
              <rect x="275" y="54" width="340" height="36" rx="8" fill="#FEF2F2" stroke="#FECACA" />
              <text x="288" y="76" fill="#991B1B">آتشی (Fire): حمل · اسد · قوس (جوش، قیادت، اقدام)</text>
              <rect x="275" y="98" width="340" height="36" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
              <text x="288" y="120" fill="#065F46">خاکی (Earth): ثور · سنبلہ · جدی (استحکام، صبر، محنت)</text>
              <rect x="275" y="142" width="340" height="36" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
              <text x="288" y="164" fill="#1E3A8A">بادی (Air): جوزا · میزان · دلو (ذہن، ابلاغ، توازن)</text>
              <rect x="275" y="186" width="340" height="36" rx="8" fill="#F0F9FF" stroke="#BAE6FD" />
              <text x="288" y="208" fill="#075985">آبی (Water): سرطان · عقرب · حوت (احساس، وجدان، گہرائی)</text>
            </g>
          </svg>
        </div>
      );

    case 'qiyafa':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: علمِ قیافہ کے 3 زون (عقلی، جذباتی و عملی)</div>
          <svg viewBox="0 0 640 220" className="w-full h-auto" role="img" aria-label="قیافہ کے تین حصے">
            <rect x="0" y="0" width="640" height="220" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <ellipse cx="145" cy="110" rx="64" ry="84" fill="#F8FAFC" stroke="#1B5548" strokeWidth="2.5" />
            <line x1="72" y1="84" x2="225" y2="84" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="72" y1="138" x2="225" y2="138" stroke="#D97706" strokeWidth="1.5" strokeDasharray="4 3" />
            <g fontFamily="sans-serif" fontSize="11.5" fontWeight="bold">
              <rect x="255" y="26" width="360" height="48" rx="10" fill="#EFF6FF" stroke="#BFDBFE" />
              <text x="270" y="48" fill="#1E3A8A">اوپری زون (پیشانی و ابرو): فکری وسعت، منصوبہ بندی و یادداشت</text>
              <text x="270" y="64" fontSize="10" fill="#3B82F6">کشادہ پیشانی = تجزیاتی سوچ · ابرو کی ساخت = ارتکاز و فیصلہ</text>

              <rect x="255" y="86" width="360" height="48" rx="10" fill="#FFFBEB" stroke="#FDE68A" />
              <text x="270" y="108" fill="#92400E">درمیانی زون (آنکھ، ناک و گال): توانائی، خوداعتمادی و عملی جذبہ</text>
              <text x="270" y="124" fontSize="10" fill="#B45309">متوازن ناک = نظم و ذمہ داری · ابھرے گال = سماجی اثر و قیادت</text>

              <rect x="255" y="146" width="360" height="48" rx="10" fill="#ECFDF5" stroke="#A7F3D0" />
              <text x="270" y="168" fill="#065F46">نچلا زون (ہونٹ، جبڑا و ٹھوڑی): عزم، استقامت و عملی نفاذ</text>
              <text x="270" y="184" fontSize="10" fill="#059669">مضبوط جبڑا = ڈٹ جانے کی صلاحیت · ہونٹ = اظہارِ خیال</text>
            </g>
          </svg>
        </div>
      );

    case 'firasat':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: فراست اور غیر لفظی ابلاغ (Body Language Ratios)</div>
          <svg viewBox="0 0 640 200" className="w-full h-auto" role="img" aria-label="غیر لفظی ابلاغ کا چارٹ">
            <rect x="0" y="0" width="640" height="200" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <g fontFamily="sans-serif" fontWeight="bold">
              <text x="320" y="34" textAnchor="middle" fontSize="13" fill="#123D33">انسانی تاثر کے 3 بنیادی ذرائع (مجموعی ہم آہنگی)</text>
              <rect x="40" y="56" width="175" height="115" rx="14" fill="#ECFDF5" stroke="#10B981" />
              <text x="127" y="92" textAnchor="middle" fontSize="22" fill="#065F46">باڈی لینگویج</text>
              <text x="127" y="118" textAnchor="middle" fontSize="11" fill="#047857">آنکھوں کا رابطہ · نشست</text>
              <text x="127" y="138" textAnchor="middle" fontSize="11" fill="#047857">ہاتھوں کے اشارے · چال</text>
              <text x="127" y="158" textAnchor="middle" fontSize="10" fill="#059669">(مجموعہ سگنلز)</text>

              <rect x="232" y="56" width="175" height="115" rx="14" fill="#EFF6FF" stroke="#3B82F6" />
              <text x="319" y="92" textAnchor="middle" fontSize="22" fill="#1E3A8A">لہجہ و آواز</text>
              <text x="319" y="118" textAnchor="middle" fontSize="11" fill="#1D4ED8">رفتار · اتار چڑھاؤ</text>
              <text x="319" y="138" textAnchor="middle" fontSize="11" fill="#1D4ED8">وقفے · اعتماد یا جھجھک</text>
              <text x="319" y="158" textAnchor="middle" fontSize="10" fill="#2563EB">(صوتی تاثر)</text>

              <rect x="424" y="56" width="175" height="115" rx="14" fill="#FFFBEB" stroke="#F59E0B" />
              <text x="511" y="92" textAnchor="middle" fontSize="22" fill="#92400E">الفاظ و منطق</text>
              <text x="511" y="118" textAnchor="middle" fontSize="11" fill="#B45309">الفاظ کا چناؤ · ربط</text>
              <text x="511" y="138" textAnchor="middle" fontSize="11" fill="#B45309">بیان کا تسلسل</text>
              <text x="511" y="158" textAnchor="middle" fontSize="10" fill="#D97706">(لفظی پیغام)</text>
            </g>
          </svg>
        </div>
      );

    case 'jafr':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: جفر و تکسیر کے 4 استخراجی مراحل</div>
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label="جفر استخراج کے مراحل">
            <rect x="0" y="0" width="640" height="190" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <g fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">
              <rect x="28" y="45" width="130" height="96" rx="12" fill="#123D33" />
              <text x="93" y="80" fontSize="13" fill="#FDE047">1. بسطِ حروف</text>
              <text x="93" y="102" fontSize="10.5" fill="#FFFFFF">سوال کے حروف کو</text>
              <text x="93" y="120" fontSize="10.5" fill="#A7F3D0">الگ الگ پھیلانا</text>

              <text x="172" y="96" fontSize="18" fill="#1B5548">←</text>

              <rect x="186" y="45" width="130" height="96" rx="12" fill="#1B5548" />
              <text x="251" y="80" fontSize="13" fill="#FDE047">2. تکسیر</text>
              <text x="251" y="102" fontSize="10.5" fill="#FFFFFF">مؤخر و صدر کی ترتیب</text>
              <text x="251" y="120" fontSize="10.5" fill="#A7F3D0">سے سطریں بنانا</text>

              <text x="330" y="96" fontSize="18" fill="#1B5548">←</text>

              <rect x="344" y="45" width="130" height="96" rx="12" fill="#0F766E" />
              <text x="409" y="80" fontSize="13" fill="#FDE047">3. نظیرہ و اساس</text>
              <text x="409" y="102" fontSize="10.5" fill="#FFFFFF">ابجدی و عنصری نسبت</text>
              <text x="409" y="120" fontSize="10.5" fill="#CCFBF1">سے اعداد نکالنا</text>

              <text x="488" y="96" fontSize="18" fill="#1B5548">←</text>

              <rect x="502" y="45" width="112" height="96" rx="12" fill="#065F46" />
              <text x="558" y="80" fontSize="13" fill="#FDE047">4. مستحصلہ</text>
              <text x="558" y="102" fontSize="10.5" fill="#FFFFFF">حروف جوڑ کر</text>
              <text x="558" y="120" fontSize="10.5" fill="#A7F3D0">نتیجہ اخذ کرنا</text>
            </g>
          </svg>
        </div>
      );

    case 'ramal':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: اشکالِ رمل کی 4 بنیادی سطریں (آگ، ہوا، پانی، مٹی)</div>
          <svg viewBox="0 0 640 200" className="w-full h-auto" role="img" aria-label="رمل کی سطروں کا خاکہ">
            <rect x="0" y="0" width="640" height="200" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <g fontFamily="sans-serif" fontWeight="bold">
              {/* Row 1..4 schematic */}
              {[
                {y: 44, name: 'سطر 1: آتش (فرد ● / زوج ● ●)', c: '#DC2626'},
                {y: 82, name: 'سطر 2: ہوا (فرد ● / زوج ● ●)', c: '#2563EB'},
                {y: 120, name: 'سطر 3: آب (فرد ● / زوج ● ●)', c: '#0891B2'},
                {y: 158, name: 'سطر 4: خاک (فرد ● / زوج ● ●)', c: '#059669'},
              ].map((r, i) => (
                <g key={i}>
                  <circle cx="90" cy={r.y} r="7" fill={r.c} />
                  {i % 2 === 1 && <circle cx="115" cy={r.y} r="7" fill={r.c} />}
                  <text x="155" y={r.y + 4} fontSize="12" fill="#123D33">{r.name}</text>
                </g>
              ))}
              <rect x="405" y="34" width="210" height="136" rx="12" fill="#123D33" />
              <text x="510" y="70" textAnchor="middle" fontSize="13" fill="#FDE047">16 خانوں کا زائچہ رمل</text>
              <text x="510" y="98" textAnchor="middle" fontSize="11" fill="#FFFFFF">4 امہات (بنیادی)</text>
              <text x="510" y="118" textAnchor="middle" fontSize="11" fill="#A7F3D0">4 بنات · 4 حفدہ · 4 زوائد</text>
              <text x="510" y="144" textAnchor="middle" fontSize="10" fill="#CBEFE2">کل 16 بائنری امتزاج (2⁴)</text>
            </g>
          </svg>
        </div>
      );

    case 'arooz':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: علمِ عروض کی بنیادی اکائیاں اور تقطیع</div>
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label="عروض اور تقطیع کا نقشہ">
            <rect x="0" y="0" width="640" height="190" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <g fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">
              <rect x="25" y="32" width="185" height="126" rx="12" fill="#ECFDF5" stroke="#10B981" />
              <text x="117" y="64" fontSize="14" fill="#065F46">سببِ خفیف و ثقیل</text>
              <text x="117" y="92" fontSize="12" fill="#047857">2 حروف (مَی · کَہ · لَک)</text>
              <text x="117" y="116" fontSize="11" fill="#059669">متحرک + ساکن (=) یا 2 متحرک</text>
              <text x="117" y="140" fontSize="10" fill="#065F46">مثال: دل = دِل (1 سبب)</text>

              <rect x="227" y="32" width="185" height="126" rx="12" fill="#EFF6FF" stroke="#3B82F6" />
              <text x="319" y="64" fontSize="14" fill="#1E3A8A">وتدِ مجموع و مفروق</text>
              <text x="319" y="92" fontSize="12" fill="#1D4ED8">3 حروف (چَمن · خُدا · نَظر)</text>
              <text x="319" y="116" fontSize="11" fill="#2563EB">متحرک + متحرک + ساکن</text>
              <text x="319" y="140" fontSize="10" fill="#1E3A8A">ارکان کی ریڑھ کی ہڈی</text>

              <rect x="429" y="32" width="185" height="126" rx="12" fill="#FFFBEB" stroke="#F59E0B" />
              <text x="521" y="64" fontSize="14" fill="#92400E">آٹھ بنیادی افاعیل</text>
              <text x="521" y="92" fontSize="12" fill="#B45309">فَعُولُن · فَاعِلُن · مَفَاعِیلُن</text>
              <text x="521" y="116" fontSize="11" fill="#D97706">مُسْتَفْعِلُن · فَاعِلَاتُن</text>
              <text x="521" y="140" fontSize="10" fill="#92400E">مُتَفَاعِلُن · مُفَاعَلَتُن · مَفْعُولَاتُ</text>
            </g>
          </svg>
        </div>
      );

    case 'logic':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: قیاسِ منطقی (Syllogism) اور استدلال کا ڈھانچہ</div>
          <svg viewBox="0 0 640 200" className="w-full h-auto" role="img" aria-label="منطق کا قیاسی ڈھانچہ">
            <rect x="0" y="0" width="640" height="200" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <g fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">
              <rect x="30" y="24" width="265" height="54" rx="10" fill="#EFF6FF" stroke="#3B82F6" />
              <text x="162" y="47" fontSize="12" fill="#1E3A8A">مقدمہ صغریٰ (Minor Premise)</text>
              <text x="162" y="66" fontSize="11" fill="#1D4ED8">مثال: ہر انسان ذی روح ہے (A ⊂ B)</text>

              <rect x="345" y="24" width="265" height="54" rx="10" fill="#ECFDF5" stroke="#10B981" />
              <text x="477" y="47" fontSize="12" fill="#065F46">مقدمہ کبریٰ (Major Premise)</text>
              <text x="477" y="66" fontSize="11" fill="#047857">مثال: ہر ذی روح فانی ہے (B ⊂ C)</text>

              <line x1="162" y1="78" x2="290" y2="112" stroke="#1B5548" strokeWidth="2" />
              <line x1="477" y1="78" x2="350" y2="112" stroke="#1B5548" strokeWidth="2" />

              <rect x="135" y="114" width="370" height="64" rx="12" fill="#123D33" />
              <text x="320" y="140" fontSize="13" fill="#FDE047">لازمی منطقی نتیجہ (Conclusion: A ⊂ C)</text>
              <text x="320" y="162" fontSize="12" fill="#FFFFFF">پس ثابت ہوا کہ ہر انسان فانی ہے (درست قیاس، کوئی مغالطہ نہیں)</text>
            </g>
          </svg>
        </div>
      );

    case 'psychology':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: انسانی دماغ، حافظہ اور شخصیت کے تہہ دار نظام</div>
          <svg viewBox="0 0 640 210" className="w-full h-auto" role="img" aria-label="نفسیات اور ادراک کا نظام">
            <rect x="0" y="0" width="640" height="210" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <g fontFamily="sans-serif" fontWeight="bold">
              <circle cx="155" cy="105" r="76" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
              <circle cx="155" cy="105" r="48" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
              <circle cx="155" cy="105" r="24" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
              <text x="155" y="48" textAnchor="middle" fontSize="10" fill="#1E3A8A">شعور و ادراک</text>
              <text x="155" y="74" textAnchor="middle" fontSize="10" fill="#065F46">حافظہ و جذبات</text>
              <text x="155" y="109" textAnchor="middle" fontSize="9.5" fill="#92400E">بنیادی جبلت</text>

              <rect x="275" y="26" width="335" height="44" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
              <text x="290" y="52" fontSize="11.5" fill="#123D33">1. حسی یادداشت (0.5–3 سیکنڈ) ← توجہ ← قلیل مدتی حافظہ</text>

              <rect x="275" y="82" width="335" height="44" rx="10" fill="#ECFDF5" stroke="#A7F3D0" />
              <text x="290" y="108" fontSize="11.5" fill="#065F46">2. طویل مدتی حافظہ: واقعاتی (Episodic) + مهارتی (Procedural)</text>

              <rect x="275" y="138" width="335" height="44" rx="10" fill="#FAF5FF" stroke="#DDD6FE" />
              <text x="290" y="164" fontSize="11.5" fill="#5B21B6">3. شخصیت کے 5 ستون (OCEAN): کشادگی، فرض شناسی، ملنساری...</text>
            </g>
          </svg>
        </div>
      );

    case 'astronomy':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: نظامِ شمسی، مدار اور فلکی پیمانہ</div>
          <svg viewBox="0 0 640 200" className="w-full h-auto" role="img" aria-label="نظام شمسی کا ویکٹر نقشہ">
            <rect x="0" y="0" width="640" height="200" rx="16" fill="#0B1B2B" />
            <circle cx="62" cy="100" r="32" fill="#FACC15" />
            <text x="62" y="104" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#422006">سورج</text>
            {[
              {x: 118, r: 5, c: '#CBD5E1', n: 'عطارد'},
              {x: 152, r: 7, c: '#FDE68A', n: 'زہرہ'},
              {x: 192, r: 8, c: '#38BDF8', n: 'زمین'},
              {x: 234, r: 6, c: '#F87171', n: 'مریخ'},
              {x: 310, r: 19, c: '#FDBA74', n: 'مشتری'},
              {x: 400, r: 16, c: '#FDE047', n: 'زحل'},
              {x: 482, r: 11, c: '#7DD3FC', n: 'یورینس'},
              {x: 556, r: 11, c: '#60A5FA', n: 'نیپچون'},
            ].map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy="100" r={p.r} fill={p.c} />
                {p.n === 'زحل' && <ellipse cx={p.x} cy="100" rx="28" ry="6" fill="none" stroke="#FEF08A" strokeWidth="2" />}
                <text x={p.x} y={145 + (i % 2) * 18} textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#E2E8F0">
                  {p.n}
                </text>
              </g>
            ))}
            <text x="320" y="30" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#93C5FD">
              اندرونی چٹانی سیارے (عطارد تا مریخ) · بیرونی گیس دیو (مشتری تا نیپچون)
            </text>
          </svg>
        </div>
      );

    case 'physics':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: طبیعات کے 4 بنیادی ستون اور جوہری ساخت</div>
          <svg viewBox="0 0 640 200" className="w-full h-auto" role="img" aria-label="طبیعات کے بنیادی ستون">
            <rect x="0" y="0" width="640" height="200" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <circle cx="135" cy="100" r="16" fill="#123D33" />
            <ellipse cx="135" cy="100" rx="74" ry="28" fill="none" stroke="#2563EB" strokeWidth="2" transform="rotate(25 135 100)" />
            <ellipse cx="135" cy="100" rx="74" ry="28" fill="none" stroke="#059669" strokeWidth="2" transform="rotate(-35 135 100)" />
            <text x="135" y="104" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FDE047">ایٹم</text>

            <g fontFamily="sans-serif" fontWeight="bold" fontSize="11.5">
              <rect x="250" y="24" width="175" height="68" rx="10" fill="#EFF6FF" stroke="#BFDBFE" />
              <text x="337" y="50" textAnchor="middle" fill="#1E3A8A">کلاسیکی میکینکس</text>
              <text x="337" y="72" textAnchor="middle" fontSize="10.5" fill="#2563EB">F = ma · کششِ ثقل</text>

              <rect x="440" y="24" width="175" height="68" rx="10" fill="#FEF2F2" stroke="#FECACA" />
              <text x="527" y="50" textAnchor="middle" fill="#991B1B">برق و مقناطیسیت</text>
              <text x="527" y="72" textAnchor="middle" fontSize="10.5" fill="#DC2626">میکسویل · روشنی کی لہریں</text>

              <rect x="250" y="108" width="175" height="68" rx="10" fill="#ECFDF5" stroke="#A7F3D0" />
              <text x="337" y="134" textAnchor="middle" fill="#065F46">اضافیت (Relativity)</text>
              <text x="337" y="156" textAnchor="middle" fontSize="10.5" fill="#047857">E = mc² · زمان و مکان</text>

              <rect x="440" y="108" width="175" height="68" rx="10" fill="#FAF5FF" stroke="#DDD6FE" />
              <text x="527" y="134" textAnchor="middle" fill="#5B21B6">کوانٹم فزکس</text>
              <text x="527" y="156" textAnchor="middle" fontSize="10.5" fill="#7C3AED">فوٹون · ذراتی توانائی</text>
            </g>
          </svg>
        </div>
      );

    case 'biology':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: انسانی خلیے (Cell) کی ساخت اور حیاتیاتی تنظیم</div>
          <svg viewBox="0 0 640 200" className="w-full h-auto" role="img" aria-label="حیاتیات خلیے کی ساخت">
            <rect x="0" y="0" width="640" height="200" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <ellipse cx="145" cy="100" rx="84" ry="66" fill="#ECFDF5" stroke="#10B981" strokeWidth="3" />
            <circle cx="145" cy="100" r="28" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
            <text x="145" y="104" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1E3A8A">نیوکلیس (DNA)</text>
            <ellipse cx="95" cy="74" rx="14" ry="7" fill="#FEF3C7" stroke="#D97706" />
            <ellipse cx="195" cy="128" rx="14" ry="7" fill="#FEF3C7" stroke="#D97706" />

            <g fontFamily="sans-serif" fontWeight="bold" fontSize="11.5">
              <text x="275" y="42" fill="#123D33" fontSize="13">خلیے سے پورے جسم تک حیاتیاتی زنجیر</text>
              <rect x="275" y="60" width="335" height="32" rx="8" fill="#EFF6FF" />
              <text x="290" y="80" fill="#1E3A8A">1. نیوکلیس + مائٹوکونڈریا (توانائی گھر ATP)</text>
              <rect x="275" y="102" width="335" height="32" rx="8" fill="#ECFDF5" />
              <text x="290" y="122" fill="#065F46">2. خلیہ ⟶ بافت (Tissue) ⟶ عضو (Organ)</text>
              <rect x="275" y="144" width="335" height="32" rx="8" fill="#FFFBEB" />
              <text x="290" y="164" fill="#92400E">3. 11 جسمانی نظام (دورانِ خون، اعصابی، ہاضمہ، مدافعت)</text>
            </g>
          </svg>
        </div>
      );

    case 'history':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: انسانی تہذیبوں اور سنہری ادوار کا ٹائم لائن</div>
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label="تاریخی ٹائم لائن">
            <rect x="0" y="0" width="640" height="190" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <line x1="40" y1="95" x2="600" y2="95" stroke="#1B5548" strokeWidth="4" />
            {[
              {x: 80, yr: '3000 ق م', lbl: 'وادیِ سندھ و مصر'},
              {x: 205, yr: '500 ق م', lbl: 'یونانی و فارسی دور'},
              {x: 335, yr: '750–1258ء', lbl: 'اسلامی سنہری عہد'},
              {x: 465, yr: '1760ء', lbl: 'صنعتی انقلاب'},
              {x: 575, yr: '2026ء', lbl: 'ڈیجیٹل و AI دور'},
            ].map((n, i) => (
              <g key={i} fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">
                <circle cx={n.x} cy="95" r="10" fill="#FDE047" stroke="#123D33" strokeWidth="2.5" />
                <text x={n.x} y={i % 2 === 0 ? 60 : 132} fontSize="11" fill="#123D33">{n.lbl}</text>
                <text x={n.x} y={i % 2 === 0 ? 76 : 150} fontSize="10" fill="#1B5548">{n.yr}</text>
              </g>
            ))}
          </svg>
        </div>
      );

    case 'economics':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: طلب و رسد (Supply & Demand) اور منڈی کا توازن</div>
          <svg viewBox="0 0 640 200" className="w-full h-auto" role="img" aria-label="طلب اور رسد کا گراف">
            <rect x="0" y="0" width="640" height="200" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <line x1="65" y1="30" x2="65" y2="165" stroke="#123D33" strokeWidth="2.5" />
            <line x1="65" y1="165" x2="275" y2="165" stroke="#123D33" strokeWidth="2.5" />
            <line x1="85" y1="45" x2="250" y2="150" stroke="#DC2626" strokeWidth="3" />
            <line x1="85" y1="150" x2="250" y2="45" stroke="#059669" strokeWidth="3" />
            <circle cx="167" cy="97" r="6" fill="#FDE047" stroke="#123D33" strokeWidth="2" />
            <g fontFamily="sans-serif" fontWeight="bold" fontSize="11">
              <text x="54" y="38" textAnchor="end" fill="#123D33">قیمت</text>
              <text x="275" y="182" textAnchor="end" fill="#123D33">مقدار</text>
              <text x="255" y="50" fill="#059669">رسد (Supply)</text>
              <text x="255" y="152" fill="#DC2626">طلب (Demand)</text>
              <rect x="315" y="36" width="295" height="128" rx="12" fill="#F8FAFC" stroke="#CBD5E1" />
              <text x="330" y="64" fill="#123D33" fontSize="12.5">بنیادی معاشی اصول</text>
              <text x="330" y="90" fill="#065F46">• توازن (Equilibrium): جہاں طلب = رسد</text>
              <text x="330" y="114" fill="#991B1B">• مہنگائی (Inflation): رسد کم اور زرِ گردش زیادہ</text>
              <text x="330" y="138" fill="#1E3A8A">• GDP، مالیاتی پالیسی و پیداواری سرمایہ کاری</text>
            </g>
          </svg>
        </div>
      );

    case 'law':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: قانونی درجہ بندی اور عدل کا میزان</div>
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label="قانون کا اہرام">
            <rect x="0" y="0" width="640" height="190" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <g fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">
              <polygon points="150,24 235,165 65,165" fill="#ECFDF5" stroke="#1B5548" strokeWidth="2.5" />
              <line x1="115" y1="80" x2="185" y2="80" stroke="#1B5548" strokeWidth="1.5" />
              <line x1="92" y1="120" x2="208" y2="120" stroke="#1B5548" strokeWidth="1.5" />
              <text x="150" y="68" fontSize="11" fill="#123D33">آئین</text>
              <text x="150" y="106" fontSize="11" fill="#065F46">قوانینِ پارلیمان</text>
              <text x="150" y="146" fontSize="11" fill="#047857">معاہدے و قواعد</text>
            </g>
            <g fontFamily="sans-serif" fontWeight="bold" fontSize="11.5">
              <rect x="270" y="28" width="340" height="42" rx="10" fill="#EFF6FF" />
              <text x="285" y="54" fill="#1E3A8A">1. آئینی و بنیادی انسانی حقوق (سب سے بالا تر قانون)</text>
              <rect x="270" y="80" width="340" height="42" rx="10" fill="#FEF2F2" />
              <text x="285" y="106" fill="#991B1B">2. فوجداری قانون (جرائم، ثبوت و منصفانہ ٹرائل)</text>
              <rect x="270" y="132" width="340" height="42" rx="10" fill="#ECFDF5" />
              <text x="285" y="158" fill="#065F46">3. دیوانی، خاندانی و معاہداتی قانون (حقوق و فرائض)</text>
            </g>
          </svg>
        </div>
      );

    case 'geography':
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: کرۂ ارض کی اندرونی تہیں اور ماحولیاتی خطے</div>
          <svg viewBox="0 0 640 200" className="w-full h-auto" role="img" aria-label="زمین کی تہیں">
            <rect x="0" y="0" width="640" height="200" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            <circle cx="140" cy="100" r="78" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2" />
            <circle cx="140" cy="100" r="64" fill="#EA580C" />
            <circle cx="140" cy="100" r="40" fill="#FACC15" />
            <circle cx="140" cy="100" r="18" fill="#FEF9C3" />
            <g fontFamily="sans-serif" fontWeight="bold" fontSize="11.5">
              <rect x="255" y="24" width="355" height="36" rx="8" fill="#F0F9FF" stroke="#BAE6FD" />
              <text x="270" y="47" fill="#075985">1. قشرِ ارض (Crust): براعظم، پہاڑ اور سمندری تہہ (5–70 km)</text>
              <rect x="255" y="68" width="355" height="36" rx="8" fill="#FFF7ED" stroke="#FED7AA" />
              <text x="270" y="91" fill="#9A3412">2. مینٹل (Mantle): پگھلی چٹانیں و ٹیکٹونک پلیٹ حرکت</text>
              <rect x="255" y="112" width="355" height="36" rx="8" fill="#FEFCE8" stroke="#FDE047" />
              <text x="270" y="135" fill="#854D0E">3. بیرونی و اندرونی مرکزہ (Core): لوہا، نکل و مقناطیسی میدان</text>
              <rect x="255" y="156" width="355" height="28" rx="8" fill="#ECFDF5" />
              <text x="270" y="174" fontSize="10.5" fill="#065F46">پاکستان: ہمالیہ، سندھ طاس، صحرا اور بحیرۂ عرب کا سنگم</text>
            </g>
          </svg>
        </div>
      );

    case 'computing':
    default:
      return (
        <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3">
          <div className="text-xs font-black text-[#123D33] mb-2">ویکٹر خاکہ: کمپیوٹر سائنس اور نیورل نیٹ ورک (AI) کا نظام</div>
          <svg viewBox="0 0 640 200" className="w-full h-auto" role="img" aria-label="مصنوعی ذہانت کا نیورل نیٹ ورک">
            <rect x="0" y="0" width="640" height="200" rx="16" fill="#FFFFFF" stroke="#DCE6E1" />
            {/* Input, Hidden, Output nodes */}
            {[52, 100, 148].map((y1, i) =>
              [62, 100, 138].map((y2, j) => (
                <line key={`${i}-${j}`} x1="80" y1={y1} x2="175" y2={y2} stroke="#CBD5E1" strokeWidth="1.5" />
              )),
            )}
            {[62, 100, 138].map((y2, j) =>
              [76, 124].map((y3, k) => (
                <line key={`h-${j}-${k}`} x1="175" y1={y2} x2="265" y2={y3} stroke="#A7F3D0" strokeWidth="1.5" />
              )),
            )}
            {[52, 100, 148].map((y, i) => (
              <circle key={`in-${i}`} cx="80" cy={y} r="10" fill="#2563EB" />
            ))}
            {[62, 100, 138].map((y, i) => (
              <circle key={`hd-${i}`} cx="175" cy={y} r="10" fill="#10B981" />
            ))}
            {[76, 124].map((y, i) => (
              <circle key={`out-${i}`} cx="265" cy={y} r="11" fill="#123D33" />
            ))}
            <g fontFamily="sans-serif" fontWeight="bold" fontSize="11.5">
              <text x="80" y="182" textAnchor="middle" fontSize="10" fill="#1E3A8A">ان پٹ</text>
              <text x="175" y="182" textAnchor="middle" fontSize="10" fill="#065F46">خفیہ تہیں</text>
              <text x="265" y="182" textAnchor="middle" fontSize="10" fill="#123D33">نتیجہ</text>
              <rect x="315" y="32" width="295" height="136" rx="12" fill="#F8FAFC" stroke="#CBD5E1" />
              <text x="330" y="60" fill="#123D33" fontSize="12.5">جدید کمپیوٹنگ کے بنیادی اجزاء</text>
              <text x="330" y="86" fill="#1E3A8A">1. الگورتھم و ڈیٹا اسٹرکچر (رفتار و ترتیب)</text>
              <text x="330" y="110" fill="#065F46">2. مشین لرننگ و نیورل نیٹ ورکس (اوزان و پیٹرنز)</text>
              <text x="330" y="134" fill="#92400E">3. سائبر سیکیورٹی، انکرپشن و کلاؤڈ سرورز</text>
            </g>
          </svg>
        </div>
      );
  }
};
