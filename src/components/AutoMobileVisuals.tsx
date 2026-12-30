import React, {useState} from 'react';
import carSedanImg from '../assets/images/car_sedan_studio_1798657306562.jpg';
import carSuvImg from '../assets/images/car_suv_studio_1798657306417.jpg';
import mobileFlagshipImg from '../assets/images/mobile_flagship_studio_1798657306736.jpg';
import type {CarModelEntry} from '../data/carsCatalogTypes';
import type {MobileModelEntry} from '../data/mobilesCatalogTypes';

export {carSedanImg, carSuvImg, mobileFlagshipImg};

const CAR_BRAND_PALETTE: Record<string, {primary: string; accent: string; glow: string}> = {
  toyota: {primary: '#1E3A5F', accent: '#E11D48', glow: '#93C5FD'},
  honda: {primary: '#7F1D1D', accent: '#F87171', glow: '#FECACA'},
  suzuki: {primary: '#1D4ED8', accent: '#EF4444', glow: '#BFDBFE'},
  mercedes: {primary: '#1E293B', accent: '#94A3B8', glow: '#E2E8F0'},
  bmw: {primary: '#0F172A', accent: '#38BDF8', glow: '#BAE6FD'},
  volkswagen: {primary: '#1E3A8A', accent: '#60A5FA', glow: '#DBEAFE'},
  ford: {primary: '#0C4A6E', accent: '#38BDF8', glow: '#BAE6FD'},
  hyundai: {primary: '#134E4A', accent: '#2DD4BF', glow: '#CCFBF1'},
  kia: {primary: '#3F3F46', accent: '#FB7185', glow: '#FECDD3'},
  byd: {primary: '#064E3B', accent: '#34D399', glow: '#A7F3D0'},
};

const MOBILE_BRAND_PALETTE: Record<string, {shell: string; accent: string; screenTop: string; screenBot: string}> = {
  apple: {shell: '#334155', accent: '#E2E8F0', screenTop: '#1E3A8A', screenBot: '#0F172A'},
  samsung: {shell: '#1E293B', accent: '#60A5FA', screenTop: '#0F766E', screenBot: '#1E1B4B'},
  xiaomi: {shell: '#27272A', accent: '#FB923C', screenTop: '#9A3412', screenBot: '#18181B'},
  vivo: {shell: '#1E3A5F', accent: '#38BDF8', screenTop: '#0369A1', screenBot: '#0F172A'},
  oppo: {shell: '#064E3B', accent: '#34D399', screenTop: '#047857', screenBot: '#022C22'},
  huawei: {shell: '#451A03', accent: '#FBBF24', screenTop: '#92400E', screenBot: '#1C1917'},
  oneplus: {shell: '#3F0D12', accent: '#F87171', screenTop: '#991B1B', screenBot: '#18181B'},
  google: {shell: '#374151', accent: '#86EFAC', screenTop: '#166534', screenBot: '#111827'},
  motorola: {shell: '#1E1B4B', accent: '#A78BFA', screenTop: '#4338CA', screenBot: '#0F172A'},
  nokia: {shell: '#1E3A8A', accent: '#93C5FD', screenTop: '#1D4ED8', screenBot: '#0F172A'},
};

type CarShape = 'suv' | 'pickup' | 'hatch' | 'sports' | 'van' | 'classic' | 'sedan';

function detectCarShape(car: CarModelEntry): CarShape {
  const txt = `${car.bodyTypeUr} ${car.modelNameEn}`.toLowerCase();
  if (txt.includes('پک اپ') || txt.includes('pickup') || txt.includes('hilux') || txt.includes('f-150') || txt.includes('tundra') || txt.includes('tacoma') || txt.includes('ranger') || txt.includes('shark')) {
    return 'pickup';
  }
  if (txt.includes('وین') || txt.includes('van') || txt.includes('mpv') || txt.includes('alphard') || txt.includes('hiace') || txt.includes('carnival') || txt.includes('odyssey') || txt.includes('every') || txt.includes('bolan') || txt.includes('buzz')) {
    return 'van';
  }
  if (txt.includes('سپر کار') || txt.includes('اسپورٹس') || txt.includes('کوپے') || txt.includes('gt') || txt.includes('supra') || txt.includes('nsx') || txt.includes('mustang') || txt.includes('s2000') || txt.includes('rx-7') || txt.includes('sl') || txt.includes('m3') || txt.includes('z4') || txt.includes('i8') || txt.includes('mr2')) {
    return 'sports';
  }
  if (txt.includes('suv') || txt.includes('4x4') || txt.includes('کراس اوور') || txt.includes('land cruiser') || txt.includes('prado') || txt.includes('fortuner') || txt.includes('sportage') || txt.includes('tucson') || txt.includes('jimny') || txt.includes('g-class') || txt.includes('x5') || txt.includes('x7') || txt.includes('rav4') || txt.includes('bronco') || txt.includes('atto') || txt.includes('vitara') || txt.includes('tiguan')) {
    return 'suv';
  }
  if (txt.includes('ہیچ') || txt.includes('kei') || txt.includes('منی کار') || txt.includes('alto') || txt.includes('mehran') || txt.includes('swift') || txt.includes('cultus') || txt.includes('golf') || txt.includes('polo') || txt.includes('vitz') || txt.includes('aqua') || txt.includes('picanto') || txt.includes('dolphin') || txt.includes('seagull') || txt.includes('fit')) {
    return 'hatch';
  }
  if (car.eraUr === 'کلاسیکی و تاریخی' || txt.includes('patent') || txt.includes('model t') || txt.includes('beetle') || txt.includes('aa')) {
    return 'classic';
  }
  return 'sedan';
}

export const StudioPhotoBanner: React.FC<{
  kind: 'cars-sedan' | 'cars-suv' | 'mobiles';
  titleUr: string;
  subtitleUr: string;
}> = ({kind, titleUr, subtitleUr}) => {
  const [failed, setFailed] = useState(false);
  const src =
    kind === 'mobiles' ? mobileFlagshipImg : kind === 'cars-suv' ? carSuvImg : carSedanImg;

  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#DCE6E1] shadow-sm bg-[#0F2F28]">
      {!failed ? (
        <img
          src={src}
          alt={titleUr}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-36 sm:h-48 object-cover opacity-85"
        />
      ) : (
        <div className="w-full h-36 sm:h-48 bg-gradient-to-l from-[#123D33] to-[#1E3A8A]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-4 text-white">
        <div className="text-base sm:text-xl font-black leading-snug">{titleUr}</div>
        <div className="text-[11px] font-bold text-[#D8F3E5] mt-0.5">{subtitleUr}</div>
      </div>
    </div>
  );
};

export const CarModelVisual: React.FC<{
  car: CarModelEntry;
  variant: 'thumb' | 'hero';
}> = ({car, variant}) => {
  const pal = CAR_BRAND_PALETTE[car.brandId] || CAR_BRAND_PALETTE.toyota;
  const shape = detectCarShape(car);
  const isEv = `${car.technicalSpecsUr.engine} ${car.modelNameEn}`.toLowerCase().includes('ev') || car.technicalSpecsUr.engine.includes('kWh');
  const gradId = `cg_${car.id.replace(/[^a-zA-Z0-9]/g, '')}_${variant}`;
  const isThumb = variant === 'thumb';

  // Different clean body silhouettes per car category
  const bodyPath =
    shape === 'suv'
      ? 'M32,92 L35,70 L56,50 L150,47 L178,66 L204,70 L208,92 Z'
      : shape === 'pickup'
        ? 'M28,92 L30,72 L106,70 L108,49 L160,48 L182,66 L208,71 L210,92 Z'
        : shape === 'van'
          ? 'M30,92 L33,52 L54,44 L176,44 L198,64 L208,92 Z'
          : shape === 'hatch'
            ? 'M36,92 L40,68 L62,50 L132,48 L166,68 L202,73 L206,92 Z'
            : shape === 'sports'
              ? 'M26,92 L32,76 L72,56 L138,54 L182,70 L212,78 L212,92 Z'
              : shape === 'classic'
                ? 'M32,92 L38,68 L68,46 L142,46 L170,66 L204,72 L206,92 Z'
                : 'M28,92 L34,72 L66,52 L138,51 L176,68 L210,73 L210,92 Z';

  const glassPath =
    shape === 'suv'
      ? 'M62,53 L146,51 L170,67 L58,67 Z'
      : shape === 'pickup'
        ? 'M112,52 L156,51 L174,66 L112,66 Z'
        : shape === 'van'
          ? 'M44,50 L172,49 L188,65 L42,65 Z'
          : shape === 'hatch'
            ? 'M66,53 L129,52 L156,67 L60,67 Z'
            : 'M72,55 L136,54 L165,67 L64,67 Z';

  if (isThumb) {
    return (
      <div
        aria-label={`${car.modelNameEn} تصویر`}
        className="w-24 h-16 rounded-xl border border-[#DCE6E1] overflow-hidden shrink-0 flex flex-col items-center justify-center relative"
        style={{background: `linear-gradient(145deg, ${pal.primary}, #0F172A)`}}
      >
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={pal.glow} stopOpacity="0.95" />
              <stop offset="60%" stopColor="#E2E8F0" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <ellipse cx="120" cy="99" rx="92" ry="7" fill="#000000" opacity="0.45" />
          <path d={bodyPath} fill={`url(#${gradId})`} stroke="#FFFFFF" strokeWidth="1.5" />
          <path d={glassPath} fill="#0F172A" opacity="0.88" />
          <rect x="195" y="75" width="12" height="5" rx="2" fill="#FEF08A" />
          <rect x="31" y="74" width="10" height="5" rx="2" fill="#EF4444" />
          <circle cx="68" cy="94" r="14" fill="#0F172A" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="68" cy="94" r="6" fill={pal.accent} />
          <circle cx="176" cy="94" r="14" fill="#0F172A" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="176" cy="94" r="6" fill={pal.accent} />
        </svg>
        <span
          dir="ltr"
          className="absolute top-1 left-1 px-1 py-0.2 rounded bg-black/55 text-[8px] font-black text-white tabular-nums"
        >
          {car.yearsRange.slice(0, 4)}
        </span>
      </div>
    );
  }

  return (
    <div
      aria-label={`${car.modelNameEn} اسٹوڈیو تصویر`}
      className="rounded-2xl overflow-hidden border border-[#CBE0D6] relative"
      style={{background: `radial-gradient(circle at 50% 35%, ${pal.primary}, #091512 85%)`}}
    >
      <div className="flex items-center justify-between px-4 pt-3 text-white/90 text-[10px] font-black">
        <span>{car.bodyTypeUr}</span>
        <span dir="ltr" className="px-2 py-0.5 rounded-md bg-white/15">
          {car.brandNameEn.split(' ')[0].toUpperCase()} · {car.yearsRange}
        </span>
      </div>
      <svg viewBox="0 0 240 120" className="w-full max-h-52 mx-auto">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor={pal.glow} />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
        </defs>
        <ellipse cx="120" cy="101" rx="98" ry="8" fill="#000000" opacity="0.55" />
        <path d={bodyPath} fill={`url(#${gradId})`} stroke="#FFFFFF" strokeWidth="1.6" />
        <path d={glassPath} fill="#0B192C" opacity="0.92" />
        <line x1="112" y1="53" x2="112" y2="91" stroke="#334155" strokeWidth="1" opacity="0.55" />
        <rect x="195" y="75" width="13" height="5" rx="2.5" fill="#FEF08A" />
        <rect x="31" y="74" width="11" height="5" rx="2" fill="#EF4444" />
        <circle cx="68" cy="94" r="14.5" fill="#0F172A" stroke="#E2E8F0" strokeWidth="3" />
        <circle cx="68" cy="94" r="6.5" fill={pal.accent} />
        <circle cx="176" cy="94" r="14.5" fill="#0F172A" stroke="#E2E8F0" strokeWidth="3" />
        <circle cx="176" cy="94" r="6.5" fill={pal.accent} />
      </svg>
      <div className="px-4 pb-3 flex items-center justify-between text-[10px] font-bold text-[#CBEFE2]">
        <span>{isEv ? 'الیکٹرک / نیو انرجی پلیٹ فارم' : car.technicalSpecsUr.drivetrain}</span>
        <span dir="ltr">{car.technicalSpecsUr.horsepower}</span>
      </div>
    </div>
  );
};

type PhoneShape = 'brick' | 'flip' | 'keypad' | 'fold' | 'trifold' | 'iphone_island' | 'camera_ring' | 'pixel_bar' | 'modern';

function detectPhoneShape(mob: MobileModelEntry): PhoneShape {
  const txt = `${mob.modelNameEn} ${mob.displayUr} ${mob.featuresHighlightUr}`.toLowerCase();
  if (txt.includes('dynatac')) return 'brick';
  if (txt.includes('tri-fold') || txt.includes('mate xt')) return 'trifold';
  if (txt.includes('fold') || txt.includes('open')) return 'fold';
  if (txt.includes('flip') || txt.includes('razr') || txt.includes('startac')) return 'flip';
  if (mob.brandId === 'nokia' && (txt.includes('3310') || txt.includes('1100') || txt.includes('1011') || txt.includes('105') || txt.includes('3210') || txt.includes('n95') || txt.includes('6600') || txt.includes('2110'))) {
    return 'keypad';
  }
  if (mob.brandId === 'apple' && (txt.includes('14') || txt.includes('15') || txt.includes('16'))) return 'iphone_island';
  if (txt.includes('x200') || txt.includes('14 ultra') || txt.includes('15 ultra') || txt.includes('find x8') || txt.includes('pura') || txt.includes('oneplus 12') || txt.includes('oneplus 13')) {
    return 'camera_ring';
  }
  if (mob.brandId === 'google' && !txt.includes('nexus')) return 'pixel_bar';
  return 'modern';
}

export const MobileModelVisual: React.FC<{
  mobile: MobileModelEntry;
  variant: 'thumb' | 'hero';
}> = ({mobile, variant}) => {
  const pal = MOBILE_BRAND_PALETTE[mobile.brandId] || MOBILE_BRAND_PALETTE.samsung;
  const shape = detectPhoneShape(mobile);
  const gradId = `mg_${mobile.id.replace(/[^a-zA-Z0-9]/g, '')}_${variant}`;
  const isThumb = variant === 'thumb';

  const svgGraphic = (
    <svg viewBox="0 0 120 120" className={isThumb ? 'w-full h-full' : 'w-full max-h-48 mx-auto'}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor={pal.screenTop} />
          <stop offset="100%" stopColor={pal.screenBot} />
        </linearGradient>
      </defs>

      {shape === 'brick' && (
        <g>
          <rect x="44" y="10" width="5" height="22" rx="2" fill="#94A3B8" />
          <rect x="34" y="28" width="52" height="82" rx="6" fill="#CBD5E1" stroke="#334155" strokeWidth="2.5" />
          <rect x="42" y="36" width="36" height="14" rx="2" fill="#064E3B" />
          <rect x="42" y="56" width="36" height="44" rx="3" fill="#475569" />
        </g>
      )}

      {shape === 'keypad' && (
        <g>
          <rect x="36" y="14" width="48" height="92" rx="14" fill={pal.shell} stroke={pal.accent} strokeWidth="2" />
          <rect x="44" y="26" width="32" height="28" rx="4" fill="#93C5FD" />
          <rect x="44" y="60" width="32" height="36" rx="4" fill="#0F172A" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}_${c}`}
                x={47 + c * 9}
                y={64 + r * 9}
                width="6"
                height="5"
                rx="1.5"
                fill="#CBD5E1"
              />
            )),
          )}
        </g>
      )}

      {shape === 'fold' && (
        <g>
          <rect x="18" y="18" width="84" height="84" rx="8" fill={pal.shell} stroke={pal.accent} strokeWidth="2" />
          <rect x="22" y="22" width="76" height="76" rx="6" fill={`url(#${gradId})`} />
          <line x1="60" y1="20" x2="60" y2="100" stroke="#000000" strokeWidth="1.5" opacity="0.5" />
        </g>
      )}

      {shape === 'trifold' && (
        <g>
          <rect x="10" y="20" width="100" height="80" rx="8" fill={pal.shell} stroke="#FBBF24" strokeWidth="2" />
          <rect x="14" y="24" width="92" height="72" rx="5" fill={`url(#${gradId})`} />
          <line x1="45" y1="22" x2="45" y2="98" stroke="#000000" strokeWidth="1.4" opacity="0.5" />
          <line x1="75" y1="22" x2="75" y2="98" stroke="#000000" strokeWidth="1.4" opacity="0.5" />
        </g>
      )}

      {shape === 'flip' && (
        <g>
          <rect x="33" y="12" width="54" height="96" rx="10" fill={pal.shell} stroke={pal.accent} strokeWidth="2" />
          <rect x="37" y="16" width="46" height="44" rx="6" fill={`url(#${gradId})`} />
          <rect x="35" y="59" width="50" height="4" fill="#64748B" />
          <rect x="37" y="64" width="46" height="40" rx="6" fill={`url(#${gradId})`} opacity="0.88" />
        </g>
      )}

      {(shape === 'iphone_island' || shape === 'camera_ring' || shape === 'pixel_bar' || shape === 'modern') && (
        <g>
          {/* Back body with signature camera island beside Front screen */}
          <rect x="18" y="14" width="46" height="92" rx="9" fill={pal.shell} stroke={pal.accent} strokeWidth="1.8" />
          <rect x="56" y="14" width="46" height="92" rx="9" fill="#090D16" stroke={pal.accent} strokeWidth="1.8" />
          <rect x="59" y="17" width="40" height="86" rx="7" fill={`url(#${gradId})`} />

          {/* Front notch / dynamic island / punch hole */}
          {shape === 'iphone_island' ? (
            <rect x="72" y="21" width="14" height="4" rx="2" fill="#000000" />
          ) : (
            <circle cx="79" cy="22" r="2" fill="#000000" />
          )}

          {/* Rear Camera Bump */}
          {shape === 'camera_ring' && (
            <g>
              <circle cx="40" cy="37" r="13" fill="#0F172A" stroke={pal.accent} strokeWidth="1.5" />
              <circle cx="35" cy="33" r="3" fill="#38BDF8" />
              <circle cx="45" cy="33" r="3" fill="#38BDF8" />
              <circle cx="40" cy="42" r="3" fill="#FBBF24" />
            </g>
          )}
          {shape === 'pixel_bar' && (
            <g>
              <rect x="20" y="28" width="42" height="12" rx="5" fill="#0F172A" stroke={pal.accent} strokeWidth="1.2" />
              <circle cx="29" cy="34" r="3" fill="#38BDF8" />
              <circle cx="40" cy="34" r="3" fill="#38BDF8" />
            </g>
          )}
          {(shape === 'iphone_island' || shape === 'modern') && (
            <g>
              <rect x="22" y="20" width="20" height="22" rx="5" fill="#0F172A" stroke={pal.accent} strokeWidth="1" />
              <circle cx="28" cy="26" r="3" fill="#94A3B8" />
              <circle cx="28" cy="35" r="3" fill="#94A3B8" />
              <circle cx="36" cy="30" r="3" fill="#94A3B8" />
            </g>
          )}
        </g>
      )}
    </svg>
  );

  if (isThumb) {
    return (
      <div
        aria-label={`${mobile.modelNameEn} تصویر`}
        className="w-16 h-16 rounded-xl border border-[#D4E0F5] overflow-hidden shrink-0 relative bg-gradient-to-br from-[#F0F6FF] to-[#E0EAFF]"
      >
        {svgGraphic}
        <span
          dir="ltr"
          className="absolute bottom-0.5 right-0.5 px-1 rounded bg-black/60 text-[8px] font-black text-white tabular-nums"
        >
          {mobile.releaseYear.slice(0, 4)}
        </span>
      </div>
    );
  }

  return (
    <div
      aria-label={`${mobile.modelNameEn} اسٹوڈیو تصویر`}
      className="rounded-2xl border border-[#BFDBFE] overflow-hidden bg-gradient-to-l from-[#0F172A] via-[#1E293B] to-[#1E3A8A] text-white"
    >
      <div className="flex items-center justify-between px-4 pt-3 text-[10px] font-black text-[#BFDBFE]">
        <span>{mobile.brandNameUr}</span>
        <span dir="ltr" className="px-2 py-0.5 rounded-md bg-white/15">
          {mobile.releaseYear} · {mobile.eraUr}
        </span>
      </div>
      {svgGraphic}
      <div className="px-4 pb-3 flex items-center justify-between text-[10px] font-bold text-[#DBEAFE]">
        <span className="truncate">{mobile.osUr}</span>
        <span dir="ltr" className="truncate max-w-[45%]">
          {mobile.chipsetUr.split('(')[0]}
        </span>
      </div>
    </div>
  );
};
