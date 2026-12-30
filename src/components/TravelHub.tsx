import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Compass,
  ExternalLink,
  Globe,
  Map as MapIcon,
  MapPin,
  Mountain,
  Navigation,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  ASIA_SUB_REGIONS,
  ASIAN_COUNTRIES_LIST,
  ASIAN_TRAVEL_DESTINATIONS,
  AsiaSubRegion,
  AsianTravelDestination,
} from '../data/travelAsiaData';
import {
  PAKISTAN_TRAVEL_DESTINATIONS,
  PakistanTravelRegion,
  TRAVEL_REGIONS,
  TravelDestination,
} from '../data/travelData';
import {LoadMoreBar} from './LoadMoreBar';

type TravelMainTab = 'pakistan' | 'asia';

function getOsmEmbedUrl(lat: number, lon: number): string {
  const minLon = (lon - 0.08).toFixed(4);
  const minLat = (lat - 0.06).toFixed(4);
  const maxLon = (lon + 0.08).toFixed(4);
  const maxLat = (lat + 0.06).toFixed(4);
  return `https://www.openstreetmap.org/export/embed.html?bbox=${minLon}%2C${minLat}%2C${maxLon}%2C${maxLat}&layer=mapnik&marker=${lat}%2C${lon}`;
}

interface UnifiedDestinationView {
  id: string;
  nameUr: string;
  badgeUr: string;
  secondaryBadgeUr?: string;
  lat: number;
  lon: number;
  altitudeUr: string;
  bestSeasonUr: string;
  distanceFromNearestUr: string;
  descriptionUr: string;
  historyAndCultureUr?: string;
  routeUr: string;
  accommodationAndFoodUr?: string;
  beautyUr: string;
  packingAndSeasonalUr?: string;
  utilitiesAndConnectivityUr?: string;
  sightsUr: string[];
  issuesAndTipsUr: string[];
}

function toUnifiedPak(d: TravelDestination): UnifiedDestinationView {
  return {
    id: d.id,
    nameUr: d.nameUr,
    badgeUr: d.regionUr,
    lat: d.lat,
    lon: d.lon,
    altitudeUr: d.altitudeUr,
    bestSeasonUr: d.bestSeasonUr,
    distanceFromNearestUr: d.distanceFromNearestUr,
    descriptionUr: d.descriptionUr,
    historyAndCultureUr: d.historyAndCultureUr,
    routeUr: d.routeUr,
    accommodationAndFoodUr: d.accommodationAndFoodUr,
    beautyUr: d.beautyUr,
    packingAndSeasonalUr: d.packingAndSeasonalUr,
    utilitiesAndConnectivityUr: d.utilitiesAndConnectivityUr,
    sightsUr: d.sightsUr,
    issuesAndTipsUr: d.issuesAndTipsUr,
  };
}

function toUnifiedAsia(d: AsianTravelDestination): UnifiedDestinationView {
  return {
    id: d.id,
    nameUr: d.nameUr,
    badgeUr: d.countryUr,
    secondaryBadgeUr: d.subRegionUr,
    lat: d.lat,
    lon: d.lon,
    altitudeUr: d.altitudeUr,
    bestSeasonUr: d.bestSeasonUr,
    distanceFromNearestUr: d.distanceFromNearestUr,
    descriptionUr: d.descriptionUr,
    historyAndCultureUr: d.historyAndCultureUr,
    routeUr: d.routeUr,
    accommodationAndFoodUr: d.accommodationAndFoodUr,
    beautyUr: d.beautyUr,
    sightsUr: d.sightsUr,
    issuesAndTipsUr: d.issuesAndTipsUr,
  };
}

interface TravelHubProps {
  onRegisterBack?: (handler: (() => boolean) | null, active: boolean) => void;
}

export const TravelHub: React.FC<TravelHubProps> = ({onRegisterBack}) => {
  const [mainTab, setMainTab] = useState<TravelMainTab>('pakistan');
  const [region, setRegion] = useState<PakistanTravelRegion>('سب');
  const [asiaSubRegion, setAsiaSubRegion] = useState<AsiaSubRegion>('سب');
  const [asiaCountry, setAsiaCountry] = useState<string>('تمام ممالک');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<UnifiedDestinationView | null>(null);
  const [visibleCount, setVisibleCount] = useState(50);

  useEffect(() => {
    setVisibleCount(50);
  }, [mainTab, region, asiaSubRegion, asiaCountry, query]);

  const handleTabSwitch = (next: TravelMainTab) => {
    setMainTab(next);
    setQuery('');
    setSelected(null);
    setVisibleCount(50);
  };

  const stepBack = useCallback((): boolean => {
    if (selected) {
      setSelected(null);
      return true;
    }
    return false;
  }, [selected]);

  useEffect(() => {
    if (!onRegisterBack) return;
    onRegisterBack(stepBack, Boolean(selected));
    return () => onRegisterBack(null, false);
  }, [onRegisterBack, stepBack, selected]);

  const filteredCountriesForSubRegion = useMemo(() => {
    if (asiaSubRegion === 'سب') return ASIAN_COUNTRIES_LIST;
    return Array.from(
      new Set(
        ASIAN_TRAVEL_DESTINATIONS.filter((d) => d.subRegionUr === asiaSubRegion).map(
          (d) => d.countryUr,
        ),
      ),
    ).sort((a, b) => a.localeCompare(b, 'ur'));
  }, [asiaSubRegion]);

  useEffect(() => {
    if (asiaCountry !== 'تمام ممالک' && !filteredCountriesForSubRegion.includes(asiaCountry)) {
      setAsiaCountry('تمام ممالک');
    }
  }, [asiaCountry, filteredCountriesForSubRegion]);

  const filteredPak = useMemo(() => {
    if (mainTab !== 'pakistan') return [];
    const q = query.trim().toLowerCase();
    return PAKISTAN_TRAVEL_DESTINATIONS.filter((d) => {
      if (region !== 'سب' && d.regionUr !== region) return false;
      if (!q) return true;
      return (
        d.nameUr.toLowerCase().includes(q) ||
        d.regionUr.toLowerCase().includes(q) ||
        d.descriptionUr.toLowerCase().includes(q) ||
        d.sightsUr.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [mainTab, query, region]);

  const filteredAsia = useMemo(() => {
    if (mainTab !== 'asia') return [];
    const q = query.trim().toLowerCase();
    return ASIAN_TRAVEL_DESTINATIONS.filter((d) => {
      if (asiaSubRegion !== 'سب' && d.subRegionUr !== asiaSubRegion) return false;
      if (asiaCountry !== 'تمام ممالک' && d.countryUr !== asiaCountry) return false;
      if (!q) return true;
      return (
        d.nameUr.toLowerCase().includes(q) ||
        d.countryUr.toLowerCase().includes(q) ||
        d.subRegionUr.toLowerCase().includes(q) ||
        d.descriptionUr.toLowerCase().includes(q) ||
        d.sightsUr.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [mainTab, asiaSubRegion, asiaCountry, query]);

  if (selected) {
    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4">
        <button
          type="button"
          onClick={() => setSelected(null)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#DCE6E1] text-xs font-extrabold text-[#123D33] hover:bg-[#ECF7F3]"
        >
          <ArrowRight className="w-4 h-4" />
          <span>
            {mainTab === 'pakistan'
              ? 'پاکستانی سیاحتی مقامات کی فہرست'
              : 'ایشیائی سیاحتی مقامات کی فہرست'}
          </span>
        </button>

        <section className="rounded-3xl bg-white border border-[#DCE6E1] shadow-sm overflow-hidden">
          <div className="bg-gradient-to-l from-[#123D33] to-[#1B5548] text-white p-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-lg bg-white/15 text-[11px] font-extrabold text-[#A7F3D0]">
                  {selected.badgeUr}
                </span>
                {selected.secondaryBadgeUr && (
                  <span className="px-2 py-1 rounded-lg bg-white/10 text-[10px] font-bold text-[#E2F6EF]">
                    {selected.secondaryBadgeUr}
                  </span>
                )}
              </div>
              <span dir="ltr" className="text-[11px] font-mono text-[#CBEFE2]">
                {selected.lat.toFixed(4)}, {selected.lon.toFixed(4)}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black leading-snug">{selected.nameUr}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
              <div className="rounded-xl bg-white/10 p-2.5 text-xs">
                <div className="text-[10px] text-[#A7F3D0] font-bold flex items-center gap-1">
                  <Mountain className="w-3.5 h-3.5" /> بلندی
                </div>
                <div className="font-extrabold mt-0.5">{selected.altitudeUr}</div>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5 text-xs">
                <div className="text-[10px] text-[#A7F3D0] font-bold flex items-center gap-1">
                  <Sun className="w-3.5 h-3.5" /> بہترین موسم
                </div>
                <div className="font-extrabold mt-0.5">{selected.bestSeasonUr}</div>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5 text-xs">
                <div className="text-[10px] text-[#A7F3D0] font-bold flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5" /> مسافت
                </div>
                <div className="font-extrabold mt-0.5">{selected.distanceFromNearestUr}</div>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-black text-[#123D33] flex items-center gap-1.5">
                  <MapIcon className="w-4 h-4 text-[#1B5548]" />
                  جغرافیائی نقشہ و لوکیشن
                </h3>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${selected.lat},${selected.lon}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1B5548] hover:underline"
                >
                  <span>گوگل میپس میں کھولیں</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#DCE6E1] bg-[#E8F2EE] h-56 sm:h-64">
                <iframe
                  title={selected.nameUr}
                  src={getOsmEmbedUrl(selected.lat, selected.lon)}
                  className="w-full h-full border-0"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#F7FBF9] border border-[#DCE6E1] p-4 space-y-1.5">
              <h3 className="text-sm font-black text-[#123D33]">مکمل تعارف اور اہمیت</h3>
              <p className="whitespace-pre-line text-sm text-[#244038] leading-7">{selected.descriptionUr}</p>
            </div>

            {selected.historyAndCultureUr && (
              <div className="rounded-2xl bg-[#FAF5FF] border border-[#E9D5FF] p-4 space-y-1.5">
                <h3 className="text-sm font-black text-[#581C87]">تاریخی پس منظر اور مقامی ثقافت</h3>
                <p className="whitespace-pre-line text-sm text-[#4C1D95] leading-7">{selected.historyAndCultureUr}</p>
              </div>
            )}

            <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-4 space-y-1.5">
              <h3 className="text-sm font-black text-[#1E3A8A] flex items-center gap-1.5">
                <Navigation className="w-4 h-4" />
                سفر کا مکمل راستہ اور رسائی
              </h3>
              <p className="whitespace-pre-line text-sm text-[#1E40AF] leading-7">{selected.routeUr}</p>
            </div>

            {selected.accommodationAndFoodUr && (
              <div className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-4 space-y-1.5">
                <h3 className="text-sm font-black text-[#0F172A]">رہائش، ہوٹلز اور مقامی کھانے</h3>
                <p className="whitespace-pre-line text-sm text-[#334155] leading-7">{selected.accommodationAndFoodUr}</p>
              </div>
            )}

            <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-4 space-y-1.5">
              <h3 className="text-sm font-black text-[#065F46] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                قدرتی حسن اور خاص کشش
              </h3>
              <p className="whitespace-pre-line text-sm text-[#047857] leading-7">{selected.beautyUr}</p>
            </div>

            {selected.packingAndSeasonalUr && (
              <div className="rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] p-4 space-y-1.5">
                <h3 className="text-sm font-black text-[#075985]">موسمی کیفیت اور ضروری سامان (Packing)</h3>
                <p className="whitespace-pre-line text-sm text-[#0C4A6E] leading-7">{selected.packingAndSeasonalUr}</p>
              </div>
            )}

            {selected.utilitiesAndConnectivityUr && (
              <div className="rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE] p-4 space-y-1.5">
                <h3 className="text-sm font-black text-[#5B21B6]">موبائل نیٹ ورک، اے ٹی ایم اور پٹرول رہنمائی</h3>
                <p className="whitespace-pre-line text-sm text-[#4C1D95] leading-7">{selected.utilitiesAndConnectivityUr}</p>
              </div>
            )}

            <div className="rounded-2xl bg-white border border-[#DCE6E1] p-4 space-y-2">
              <h3 className="text-sm font-black text-[#123D33] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#1B5548]" />
                دیکھنے لائق مشہور مقامات
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selected.sightsUr.map((sight) => (
                  <li
                    key={sight}
                    className="rounded-xl bg-[#F4F8F6] border border-[#DCE6E1] px-3 py-2 text-xs font-bold text-[#123D33]"
                  >
                    • {sight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-4 space-y-2">
              <h3 className="text-sm font-black text-[#92400E] flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-[#D97706]" />
                سفری مسائل، احتیاطی تدابیر اور ضروری مشورے
              </h3>
              <ul className="space-y-1.5">
                {selected.issuesAndTipsUr.map((tip) => (
                  <li key={tip} className="text-xs sm:text-sm text-[#78350F] leading-6 font-semibold">
                    • {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const totalShownListLength = mainTab === 'pakistan' ? filteredPak.length : filteredAsia.length;

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4">
      <section className="rounded-3xl bg-gradient-to-l from-[#123D33] to-[#1B5548] text-white p-5 shadow-md space-y-1">
        <div className="flex items-center gap-2">
          <span className="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5 text-[#FDE047]" />
          </span>
          <div>
            <h2 className="text-xl sm:text-2xl font-black">ٹریول اینڈ ٹور</h2>
            <div className="text-[11px] font-bold text-[#CBEFE2] tabular-nums">
              پاکستان {PAKISTAN_TRAVEL_DESTINATIONS.length.toLocaleString()} مقامات · انٹرنیشنل (صرف ایشیا) {ASIAN_TRAVEL_DESTINATIONS.length.toLocaleString()} مقامات
            </div>
          </div>
        </div>
      </section>

      {/* Two Primary Tabs: Pakistan vs Asian-only International */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => handleTabSwitch('pakistan')}
          className={`min-h-[48px] px-3 py-2.5 rounded-2xl border text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-colors ${
            mainTab === 'pakistan'
              ? 'bg-[#1B5548] text-white border-[#1B5548] shadow-xs'
              : 'bg-white text-[#123D33] border-[#DCE6E1] hover:bg-[#EDF6F2]'
          }`}
        >
          <MapPin className="w-4 h-4 shrink-0" />
          <span>پاکستان ({PAKISTAN_TRAVEL_DESTINATIONS.length.toLocaleString()})</span>
        </button>
        <button
          type="button"
          onClick={() => handleTabSwitch('asia')}
          className={`min-h-[48px] px-3 py-2.5 rounded-2xl border text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-colors ${
            mainTab === 'asia'
              ? 'bg-[#1B5548] text-white border-[#1B5548] shadow-xs'
              : 'bg-white text-[#123D33] border-[#DCE6E1] hover:bg-[#EDF6F2]'
          }`}
        >
          <Globe className="w-4 h-4 shrink-0" />
          <span>انٹرنیشنل ایشیا ({ASIAN_TRAVEL_DESTINATIONS.length.toLocaleString()})</span>
        </button>
      </div>

      {/* Search & Filter Box */}
      <section className="rounded-3xl bg-white border border-[#DCE6E1] p-3.5 space-y-3 shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 text-[#52635D] absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              mainTab === 'pakistan'
                ? 'پاکستانی مقام، وادی، جھیل یا علاقہ تلاش کریں (مثلاً ہنزہ، سوات، گوادر)...'
                : 'ایشیائی ملک، شہر یا مقام تلاش کریں (مثلاً مکہ، استنبول، ٹوکیو، بالی)...'
            }
            className="w-full min-h-[42px] pr-9 pl-3 rounded-xl bg-[#F4F8F6] border border-[#DCE6E1] text-sm font-semibold text-[#123D33] focus:outline-none focus:ring-2 focus:ring-[#1B5548]"
          />
        </div>

        {mainTab === 'pakistan' ? (
          <div className="flex flex-wrap gap-1.5">
            {TRAVEL_REGIONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                  region === r
                    ? 'bg-[#1B5548] text-white border-[#1B5548]'
                    : 'bg-[#F4F8F6] text-[#1D4E42] border-[#DCE6E1] hover:bg-[#E7F3EE]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="text-[11px] font-bold text-[#0F766E]">
              صرف ایشیائی ممالک ({ASIAN_COUNTRIES_LIST.length} ممالک — خلیج، مشرقِ وسطیٰ، وسطی، جنوبی، مشرقی و جنوب مشرقی ایشیا)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ASIA_SUB_REGIONS.map((sr) => (
                <button
                  key={sr}
                  type="button"
                  onClick={() => setAsiaSubRegion(sr)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                    asiaSubRegion === sr
                      ? 'bg-[#1B5548] text-white border-[#1B5548]'
                      : 'bg-[#F4F8F6] text-[#1D4E42] border-[#DCE6E1] hover:bg-[#E7F3EE]'
                  }`}
                >
                  {sr}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="asia-country-select" className="text-xs font-extrabold text-[#123D33] shrink-0">
                ملک منتخب کریں:
              </label>
              <select
                id="asia-country-select"
                value={asiaCountry}
                onChange={(e) => setAsiaCountry(e.target.value)}
                className="flex-1 min-w-0 min-h-[40px] px-3 rounded-xl bg-[#F4F8F6] border border-[#DCE6E1] text-xs font-bold text-[#123D33] focus:outline-none focus:ring-2 focus:ring-[#1B5548]"
              >
                <option value="تمام ممالک">تمام ایشیائی ممالک</option>
                {filteredCountriesForSubRegion.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </section>

      <div className="text-[11px] font-bold text-[#52635D] tabular-nums">
        کل نتائج: {totalShownListLength.toLocaleString()}
      </div>

      {/* Destination Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {mainTab === 'pakistan'
          ? filteredPak.slice(0, visibleCount).map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => setSelected(toUnifiedPak(dest))}
                className="rounded-2xl bg-white border border-[#DCE6E1] hover:border-[#1B5548] hover:shadow-md p-4 text-right space-y-2 transition-all flex flex-col justify-between [content-visibility:auto] [contain-intrinsic-size:150px]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-lg bg-[#EAF6F1] text-[#1B5548] text-[10px] font-extrabold">
                      {dest.regionUr}
                    </span>
                    <span className="text-[10px] font-bold text-[#52635D]">{dest.altitudeUr}</span>
                  </div>
                  <h3 className="text-base font-black text-[#123D33] leading-snug">{dest.nameUr}</h3>
                  <p className="text-xs text-[#3D524B] line-clamp-3 leading-6">{dest.descriptionUr}</p>
                </div>
                <div className="pt-2 border-t border-[#EDF3F0] flex items-center justify-between text-[11px] font-extrabold text-[#1B5548]">
                  <span>مکمل تفصیل و نقشہ دیکھیں</span>
                  <MapIcon className="w-4 h-4" />
                </div>
              </button>
            ))
          : filteredAsia.slice(0, visibleCount).map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => setSelected(toUnifiedAsia(dest))}
                className="rounded-2xl bg-white border border-[#DCE6E1] hover:border-[#1B5548] hover:shadow-md p-4 text-right space-y-2 transition-all flex flex-col justify-between [content-visibility:auto] [contain-intrinsic-size:150px]"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="px-2 py-0.5 rounded-lg bg-[#E0F2FE] text-[#0369A1] text-[10px] font-extrabold">
                      {dest.countryUr}
                    </span>
                    <span className="text-[10px] font-bold text-[#52635D]">{dest.subRegionUr}</span>
                  </div>
                  <h3 className="text-base font-black text-[#123D33] leading-snug">{dest.nameUr}</h3>
                  <p className="text-xs text-[#3D524B] line-clamp-3 leading-6">{dest.descriptionUr}</p>
                </div>
                <div className="pt-2 border-t border-[#EDF3F0] flex items-center justify-between text-[11px] font-extrabold text-[#1B5548]">
                  <span>مکمل تفصیل و نقشہ دیکھیں</span>
                  <MapIcon className="w-4 h-4" />
                </div>
              </button>
            ))}
      </section>

      <LoadMoreBar
        shown={Math.min(visibleCount, totalShownListLength)}
        total={totalShownListLength}
        step={50}
        unitUr="مقامات"
        onLoadMore={() => setVisibleCount((prev) => prev + 50)}
      />
    </div>
  );
};
