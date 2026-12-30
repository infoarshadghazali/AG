import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  Car,
  ChevronLeft,
  Cpu,
  History,
  Search,
  Smartphone,
  Sparkles,
  Tag,
  Wrench,
  X,
} from 'lucide-react';
import {
  ALL_CARS_CATALOG,
  type CarBrandInfo,
  type CarModelEntry,
  searchCars,
  TOP_10_CAR_BRANDS,
} from '../data/carsCatalog';
import {
  ALL_MOBILES_CATALOG,
  type MobileBrandInfo,
  type MobileModelEntry,
  searchMobiles,
  TOP_10_MOBILE_BRANDS,
} from '../data/mobilesCatalog';
import {
  buildCar10xEncyclopedia,
  buildMobile10xEncyclopedia,
} from '../data/autoMobileDeepDetail';
import {
  CarModelVisual,
  MobileModelVisual,
  StudioPhotoBanner,
} from './AutoMobileVisuals';
import {LoadMoreBar} from './LoadMoreBar';

type CategoryType = 'cars' | 'mobiles' | null;

interface AutoMobileHubProps {
  onRegisterBack?: (handler: (() => boolean) | null, active: boolean) => void;
}

const CAR_COUNT_BY_BRAND = new Map<string, number>();
ALL_CARS_CATALOG.forEach((c) =>
  CAR_COUNT_BY_BRAND.set(c.brandId, (CAR_COUNT_BY_BRAND.get(c.brandId) || 0) + 1),
);

const MOBILE_COUNT_BY_BRAND = new Map<string, number>();
ALL_MOBILES_CATALOG.forEach((m) =>
  MOBILE_COUNT_BY_BRAND.set(m.brandId, (MOBILE_COUNT_BY_BRAND.get(m.brandId) || 0) + 1),
);

export const AutoMobileHub: React.FC<AutoMobileHubProps> = ({onRegisterBack}) => {
  const [category, setCategory] = useState<CategoryType>(null);
  const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null);
  const [selectedCar, setSelectedCar] = useState<CarModelEntry | null>(null);
  const [selectedMobile, setSelectedMobile] = useState<MobileModelEntry | null>(null);
  const [query, setQuery] = useState('');
  const [eraFilter, setEraFilter] = useState<string>('سب');
  const [visibleCount, setVisibleCount] = useState(50);

  useEffect(() => {
    setVisibleCount(50);
  }, [category, selectedBrandId, query, eraFilter]);

  const stepBack = useCallback((): boolean => {
    if (selectedCar) {
      setSelectedCar(null);
      return true;
    }
    if (selectedMobile) {
      setSelectedMobile(null);
      return true;
    }
    if (selectedBrandId !== null) {
      setSelectedBrandId(null);
      setQuery('');
      setEraFilter('سب');
      return true;
    }
    if (category !== null) {
      setCategory(null);
      setQuery('');
      setEraFilter('سب');
      return true;
    }
    return false;
  }, [selectedCar, selectedMobile, selectedBrandId, category]);

  useEffect(() => {
    if (!onRegisterBack) return;
    onRegisterBack(
      stepBack,
      Boolean(selectedCar || selectedMobile || selectedBrandId || category),
    );
    return () => onRegisterBack(null, false);
  }, [onRegisterBack, stepBack, selectedCar, selectedMobile, selectedBrandId, category]);

  const activeCarBrand: CarBrandInfo | null = useMemo(
    () =>
      category === 'cars' && selectedBrandId
        ? TOP_10_CAR_BRANDS.find((b) => b.id === selectedBrandId) || null
        : null,
    [category, selectedBrandId],
  );

  const activeMobileBrand: MobileBrandInfo | null = useMemo(
    () =>
      category === 'mobiles' && selectedBrandId
        ? TOP_10_MOBILE_BRANDS.find((b) => b.id === selectedBrandId) || null
        : null,
    [category, selectedBrandId],
  );

  const filteredCars = useMemo(() => {
    if (category !== 'cars') return [];
    const list = searchCars(query, selectedBrandId || undefined);
    if (eraFilter === 'سب') return list;
    return list.filter((c) => c.eraUr === eraFilter);
  }, [category, query, selectedBrandId, eraFilter]);

  const filteredMobiles = useMemo(() => {
    if (category !== 'mobiles') return [];
    const list = searchMobiles(query, selectedBrandId || undefined);
    if (eraFilter === 'سب') return list;
    return list.filter((m) => m.eraUr === eraFilter);
  }, [category, query, selectedBrandId, eraFilter]);

  // ==================== LEVEL 4A: SINGLE CAR MODEL DETAIL ====================
  if (selectedCar) {
    const t = selectedCar.technicalSpecsUr;
    const ei = selectedCar.exteriorInteriorUr;
    const brandObj = TOP_10_CAR_BRANDS.find((b) => b.id === selectedCar.brandId);
    const deepSections = buildCar10xEncyclopedia(selectedCar, brandObj);

    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4 text-right">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              setSelectedCar(null);
              window.scrollTo(0, 0);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#DCE6E1] text-xs font-extrabold text-[#123D33] hover:bg-[#ECF7F3] shadow-xs"
          >
            <ArrowRight className="w-4 h-4" />
            <span>{selectedCar.brandNameUr} ماڈلز پر واپس</span>
          </button>
          <span className="px-2.5 py-1 rounded-xl bg-[#EAF6F1] text-[#1B5548] text-[11px] font-black tabular-nums">
            {selectedCar.yearsRange}
          </span>
        </div>

        <article className="rounded-3xl bg-white border border-[#DCE6E1] shadow-sm overflow-hidden">
          <div className="bg-gradient-to-l from-[#123D33] to-[#1B5548] text-white p-5 space-y-1.5">
            <div className="text-[11px] font-bold text-[#A7F3D0]">
              {selectedCar.brandNameUr} ({selectedCar.brandNameEn}) · {selectedCar.bodyTypeUr}
            </div>
            <h2 className="text-xl sm:text-2xl font-black leading-snug">
              {selectedCar.modelNameUr}
            </h2>
            <div dir="ltr" className="text-xs font-bold text-[#DCEFE8] text-right">
              {selectedCar.modelNameEn} · {selectedCar.eraUr}
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-4">
            {/* Hero Visual of this Car Model */}
            <CarModelVisual car={selectedCar} variant="hero" />

            {/* Pricing USD & PKR */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-3.5">
                <div className="text-[11px] font-extrabold text-[#92400E] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  <span>عالمی قیمت (USD)</span>
                </div>
                <div dir="ltr" className="text-sm sm:text-base font-black text-[#78350F] mt-1 text-right tabular-nums">
                  {selectedCar.priceUsdUr}
                </div>
              </div>
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-3.5">
                <div className="text-[11px] font-extrabold text-[#065F46] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  <span>پاکستانی قیمت (PKR)</span>
                </div>
                <div className="text-sm sm:text-base font-black text-[#047857] mt-1 tabular-nums">
                  {selectedCar.pricePkrUr}
                </div>
              </div>
            </div>

            {/* Technical Specs Summary Table */}
            <section className="rounded-2xl bg-white border border-[#DCE6E1] p-4 space-y-2.5">
              <h3 className="text-sm font-black text-[#123D33] flex items-center gap-1.5">
                <Wrench className="w-4 h-4 text-[#1B5548]" />
                <span>مکمل تکنیکی اسپیسیفیکیشن (Technical Specs)</span>
              </h3>
              <div className="space-y-1.5">
                {[
                  {label: 'انجن / پاور ٹرین', value: t.engine},
                  {label: 'طاقت (Horsepower)', value: t.horsepower},
                  {label: 'ٹارک (Torque)', value: t.torque},
                  {label: 'گیئر باکس / ٹرانسمیشن', value: t.transmission},
                  {label: 'ڈرائیو سسٹم (Drivetrain)', value: t.drivetrain},
                  {label: 'مائلیج / الیکٹرک رینج', value: t.fuelOrRange},
                  {label: 'بریکس، سسپنشن و حفاظتی نظام', value: t.brakesSafety},
                  {label: 'جسامت و پیمائش', value: ei.dimensions},
                ].map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl bg-[#F7FBF9] border border-[#E2EEE8] p-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                  >
                    <span className="text-xs font-black text-[#123D33] shrink-0">{row.label}</span>
                    <span className="text-xs font-semibold text-[#314740]">{row.value}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* 10x Deep Encyclopedia Sections */}
            <div className="space-y-3">
              <div className="text-xs font-black text-[#1B5548] px-1">
                مکمل 10 ابواب پر مشتمل انسائیکلوپیڈیا تفصیل:
              </div>
              {deepSections.map((sec) => (
                <section
                  key={sec.id}
                  className="rounded-2xl bg-[#F8FBFA] border border-[#D4E6DD] p-4 space-y-2.5"
                >
                  <h3 className="text-sm font-black text-[#123D33] flex items-center gap-1.5">
                    <History className="w-4 h-4 text-[#1B5548] shrink-0" />
                    <span>{sec.titleUr}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1E332C] leading-7 whitespace-pre-line">
                    {sec.contentUr}
                  </p>
                  {sec.metrics && sec.metrics.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                      {sec.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl bg-white border border-[#E2EEE8] px-3 py-2 text-[11px]"
                        >
                          <span className="font-black text-[#123D33]">{m.label}: </span>
                          <span className="font-semibold text-[#314740]">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>
        </article>
      </div>
    );
  }

  // ==================== LEVEL 4B: SINGLE MOBILE MODEL DETAIL ====================
  if (selectedMobile) {
    const brandObj = TOP_10_MOBILE_BRANDS.find((b) => b.id === selectedMobile.brandId);
    const deepSections = buildMobile10xEncyclopedia(selectedMobile, brandObj);

    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4 text-right">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              setSelectedMobile(null);
              window.scrollTo(0, 0);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#DCE6E1] text-xs font-extrabold text-[#123D33] hover:bg-[#ECF7F3] shadow-xs"
          >
            <ArrowRight className="w-4 h-4" />
            <span>{selectedMobile.brandNameUr} ماڈلز پر واپس</span>
          </button>
          <span className="px-2.5 py-1 rounded-xl bg-[#EEF2FF] text-[#3730A3] text-[11px] font-black tabular-nums">
            ریلیز: {selectedMobile.releaseYear}
          </span>
        </div>

        <article className="rounded-3xl bg-white border border-[#DCE6E1] shadow-sm overflow-hidden">
          <div className="bg-gradient-to-l from-[#1E3A8A] to-[#1D4ED8] text-white p-5 space-y-1.5">
            <div className="text-[11px] font-bold text-[#BFDBFE]">
              {selectedMobile.brandNameUr} ({selectedMobile.brandNameEn}) · {selectedMobile.eraUr}
            </div>
            <h2 className="text-xl sm:text-2xl font-black leading-snug">
              {selectedMobile.modelNameUr}
            </h2>
            <div dir="ltr" className="text-xs font-bold text-[#DBEAFE] text-right">
              {selectedMobile.modelNameEn}
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-4">
            {/* Hero Visual of this Mobile Model */}
            <MobileModelVisual mobile={selectedMobile} variant="hero" />

            {/* Pricing USD & PKR */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-3.5">
                <div className="text-[11px] font-extrabold text-[#92400E] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  <span>عالمی قیمت (USD)</span>
                </div>
                <div dir="ltr" className="text-sm sm:text-base font-black text-[#78350F] mt-1 text-right tabular-nums">
                  {selectedMobile.priceUsdUr}
                </div>
              </div>
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-3.5">
                <div className="text-[11px] font-extrabold text-[#065F46] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  <span>پاکستانی قیمت (PKR)</span>
                </div>
                <div className="text-sm sm:text-base font-black text-[#047857] mt-1 tabular-nums">
                  {selectedMobile.pricePkrUr}
                </div>
              </div>
            </div>

            {/* Full Specs Table */}
            <section className="rounded-2xl bg-white border border-[#DCE6E1] p-4 space-y-2.5">
              <h3 className="text-sm font-black text-[#123D33] flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-[#1D4ED8]" />
                <span>مکمل اے ٹو زی موبائل اسپیسیفیکیشن</span>
              </h3>
              <div className="space-y-1.5">
                {[
                  {label: 'آپریٹنگ سسٹم (OS)', value: selectedMobile.osUr},
                  {label: 'پروسیسر / چپ سیٹ', value: selectedMobile.chipsetUr},
                  {label: 'اسکرین / ڈسپلے', value: selectedMobile.displayUr},
                  {label: 'ریم و اسٹوریج', value: selectedMobile.ramStorageUr},
                  {label: 'پچھلا کیمرہ (Rear)', value: selectedMobile.rearCameraUr},
                  {label: 'فرنٹ سیلفی کیمرہ', value: selectedMobile.frontCameraUr},
                  {label: 'بیٹری و چارجنگ', value: selectedMobile.batteryChargingUr},
                  {label: 'باڈی، تحفظ و کنیکٹیویٹی', value: selectedMobile.connectivityBuildUr},
                ].map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                  >
                    <span className="text-xs font-black text-[#1E3A8A] shrink-0">{row.label}</span>
                    <span className="text-xs font-semibold text-[#334155]">{row.value}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* 10x Deep Encyclopedia Sections */}
            <div className="space-y-3">
              <div className="text-xs font-black text-[#1D4ED8] px-1">
                مکمل 10 ابواب پر مشتمل انسائیکلوپیڈیا تجزیہ:
              </div>
              {deepSections.map((sec) => (
                <section
                  key={sec.id}
                  className="rounded-2xl bg-[#F8FAFC] border border-[#D4E0F5] p-4 space-y-2.5"
                >
                  <h3 className="text-sm font-black text-[#1E3A8A] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                    <span>{sec.titleUr}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1E293B] leading-7 whitespace-pre-line">
                    {sec.contentUr}
                  </p>
                  {sec.metrics && sec.metrics.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                      {sec.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl bg-white border border-[#E2E8F0] px-3 py-2 text-[11px]"
                        >
                          <span className="font-black text-[#1E3A8A]">{m.label}: </span>
                          <span className="font-semibold text-[#334155]">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>
        </article>
      </div>
    );
  }

  // ==================== LEVEL 3: BRAND HISTORY + MODELS OR GLOBAL SEARCH ====================
  if (category === 'cars' || category === 'mobiles') {
    const isCars = category === 'cars';
    const activeBrand = isCars ? activeCarBrand : activeMobileBrand;
    const brandList = isCars ? TOP_10_CAR_BRANDS : TOP_10_MOBILE_BRANDS;
    const eras = isCars
      ? ['سب', 'کلاسیکی و تاریخی', 'جدید عہد', 'تازہ ترین 2024–2026']
      : ['سب', 'کلاسیکی و تاریخی', 'اسمارٹ دور', 'تازہ ترین 2024–2026'];

    const showModelsDirectory = Boolean(activeBrand || query.trim());
    const activeResultsCount = isCars ? filteredCars.length : filteredMobiles.length;

    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4 text-right">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              if (activeBrand) {
                setSelectedBrandId(null);
                setQuery('');
                setEraFilter('سب');
              } else {
                setCategory(null);
                setQuery('');
                setEraFilter('سب');
              }
              window.scrollTo(0, 0);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#DCE6E1] text-xs font-extrabold text-[#123D33] hover:bg-[#ECF7F3] shadow-xs"
          >
            <ArrowRight className="w-4 h-4" />
            <span>
              {activeBrand
                ? isCars
                  ? 'ٹاپ 10 کار کمپنیاں'
                  : 'ٹاپ 10 موبائل کمپنیاں'
                : 'گاڑیاں اور موبائلز'}
            </span>
          </button>
          <span className="px-2.5 py-1 rounded-xl bg-[#EAF6F1] text-[#1B5548] text-[11px] font-black tabular-nums">
            {activeBrand
              ? `${activeBrand.nameUr} · ${activeResultsCount} ماڈلز`
              : isCars
                ? `ٹاپ 10 کمپنیاں · ${ALL_CARS_CATALOG.length} ماڈلز`
                : `ٹاپ 10 کمپنیاں · ${ALL_MOBILES_CATALOG.length} ماڈلز`}
          </span>
        </div>

        {/* Company Full Origin Story Card (when a specific brand is selected) */}
        {activeBrand && (
          <section className="rounded-3xl bg-white border border-[#DCE6E1] shadow-sm overflow-hidden">
            <div
              className={`p-5 text-white space-y-1.5 ${
                isCars
                  ? 'bg-gradient-to-l from-[#123D33] to-[#1B5548]'
                  : 'bg-gradient-to-l from-[#1E3A8A] to-[#1D4ED8]'
              }`}
            >
              <div className="text-[11px] font-bold text-[#FDE047]">
                عالمی رینک #{activeBrand.rank} · ملک: {activeBrand.countryUr} · بنیاد: {activeBrand.foundedYear}
              </div>
              <h2 className="text-xl sm:text-2xl font-black">
                {activeBrand.nameUr} ({activeBrand.nameEn})
              </h2>
              <div className="text-xs text-white/85 font-semibold">
                بانی: {activeBrand.founderUr} · ہیڈکوارٹر: {activeBrand.headquartersUr}
              </div>
            </div>

            <div className="p-4 sm:p-5 space-y-3 text-xs sm:text-sm text-[#1E332C] leading-7">
              <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3.5 space-y-1">
                <h3 className="font-black text-[#123D33] flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#1B5548]" />
                  <span>کمپنی کب، کہاں اور کیسے شروع ہوئی؟</span>
                </h3>
                <p>{activeBrand.originStoryUr}</p>
              </div>
              <div className="rounded-2xl bg-white border border-[#DCE6E1] p-3.5 space-y-1">
                <h3 className="font-black text-[#123D33]">کیوں بنائی گئی اور انجینئرنگ فلسفہ:</h3>
                <p>{activeBrand.whyBuiltUr}</p>
                <p className="text-[#425850] pt-1">{activeBrand.howBuiltUr}</p>
              </div>
              <div className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-3.5 space-y-1.5">
                <h3 className="font-black text-[#0F172A] flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#1D4ED8]" />
                  <span>تاریخی سنگِ میل (Milestones):</span>
                </h3>
                <ul className="space-y-1 text-xs text-[#334155]">
                  {activeBrand.milestonesUr.map((m, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-black text-[#1B5548] tabular-nums">{idx + 1}.</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {!activeBrand && (
          <StudioPhotoBanner
            kind={isCars ? 'cars-sedan' : 'mobiles'}
            titleUr={isCars ? 'دنیا کی ٹاپ 10 کار ساز کمپنیاں (اے ٹو زی)' : 'دنیا کی ٹاپ 10 موبائل ساز کمپنیاں (اے ٹو زی)'}
            subtitleUr={
              isCars
                ? `${ALL_CARS_CATALOG.length} سے زائد گاڑیوں کے ماڈلز مع تصویر اور 10 ابواب کی مکمل تفصیل`
                : `${ALL_MOBILES_CATALOG.length} سے زائد موبائل ماڈلز مع تصویر اور 10 ابواب کی مکمل تفصیل`
            }
          />
        )}

        {/* Search Input + Era Filter */}
        <section className="rounded-3xl bg-white border border-[#DCE6E1] shadow-xs p-4 space-y-3">
          {!activeBrand && (
            <div>
              <h2 className="text-lg sm:text-xl font-black text-[#123D33]">
                {isCars ? 'دنیا کی ٹاپ 10 گاڑی ساز کمپنیاں' : 'دنیا کی ٹاپ 10 موبائل کمپنیاں'}
              </h2>
              <p className="text-[11px] font-bold text-[#52635D] mt-0.5">
                نیچے کمپنی منتخب کریں یا براہِ راست ماڈل کا نام تلاش کریں (کلاسیکی تا 2026)
              </p>
            </div>
          )}

          <div className="relative">
            <Search className="w-4 h-4 text-[#60736C] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isCars
                  ? 'کار ماڈل یا انجن تلاش کریں (مثلاً: Corolla, Civic, Alto, G63, Seal, Mustang)...'
                  : 'موبائل ماڈل تلاش کریں (مثلاً: iPhone 16, S25 Ultra, Note 14, X200, 3310)...'
              }
              className="w-full min-h-[46px] pr-10 pl-10 rounded-2xl border border-[#CBD9D3] bg-[#FBFCFC] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#1B5548]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="تلاش صاف کریں"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#60736C] hover:text-[#123D33]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {showModelsDirectory && (
            <div className="flex flex-wrap gap-1.5">
              {eras.map((er) => (
                <button
                  key={er}
                  type="button"
                  onClick={() => setEraFilter(er)}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-extrabold border transition-colors ${
                    eraFilter === er
                      ? 'bg-[#1B5548] border-[#1B5548] text-white'
                      : 'bg-[#F3F8F6] border-[#DCE6E1] text-[#1E332C]'
                  }`}
                >
                  {er}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Either Top 10 Companies Vertical List OR Paginated Models List */}
        {!showModelsDirectory ? (
          <section
            aria-label={isCars ? 'ٹاپ 10 کار کمپنیاں' : 'ٹاپ 10 موبائل کمپنیاں'}
            className="grid grid-cols-1 gap-2.5"
          >
            {brandList.map((brand) => {
              const cnt = isCars
                ? CAR_COUNT_BY_BRAND.get(brand.id) || 0
                : MOBILE_COUNT_BY_BRAND.get(brand.id) || 0;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => {
                    setSelectedBrandId(brand.id);
                    setQuery('');
                    setEraFilter('سب');
                    window.scrollTo(0, 0);
                  }}
                  className="w-full min-h-[72px] px-4 py-3.5 rounded-2xl bg-white hover:bg-[#F2F9F6] border border-[#DCE6E1] hover:border-[#1B5548]/60 flex items-center justify-between gap-3 text-right shadow-xs transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <span
                      className={`w-10 h-10 rounded-xl font-black text-sm flex items-center justify-center shrink-0 tabular-nums ${
                        isCars ? 'bg-[#EAF6F1] text-[#1B5548]' : 'bg-[#DBEAFE] text-[#1E40AF]'
                      }`}
                    >
                      #{brand.rank}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-base font-black text-[#123D33] leading-snug flex items-center gap-2 flex-wrap">
                        <span>{brand.nameUr}</span>
                        <span className="text-[11px] font-extrabold text-[#52635D]" dir="ltr">
                          {brand.nameEn}
                        </span>
                      </div>
                      <div className="text-[11px] font-bold text-[#5E736B] mt-0.5 truncate">
                        {brand.countryUr} · بنیاد {brand.foundedYear} · {cnt} مشہور ماڈلز (اے ٹو زی)
                      </div>
                    </div>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-[#1B5548] shrink-0" />
                </button>
              );
            })}
          </section>
        ) : (
          <div className="space-y-2.5">
            <div className="text-[11px] font-bold text-[#52635D] tabular-nums">
              کل نتائج: {activeResultsCount} ماڈلز
            </div>

            {isCars &&
              filteredCars.slice(0, visibleCount).map((car) => (
                <button
                  key={car.id}
                  type="button"
                  onClick={() => {
                    setSelectedCar(car);
                    window.scrollTo(0, 0);
                  }}
                  className="w-full rounded-2xl bg-white hover:bg-[#F6FAF8] border border-[#DCE6E1] p-3.5 text-right transition-colors shadow-2xs"
                >
                  <div className="flex items-start gap-3">
                    <CarModelVisual car={car} variant="thumb" />
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-bold text-[#1B5548]">
                        {car.brandNameUr} · {car.yearsRange} · {car.bodyTypeUr}
                      </div>
                      <h3 className="text-base font-black text-[#123D33] mt-0.5 break-words">
                        {car.modelNameUr}
                      </h3>
                      <div dir="ltr" className="text-[11px] font-semibold text-[#5E736B] text-right truncate">
                        {car.modelNameEn}
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#425850]">
                        <span className="truncate">{car.technicalSpecsUr.engine}</span>
                        <span className="text-[#047857] font-black tabular-nums">{car.pricePkrUr}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}

            {!isCars &&
              filteredMobiles.slice(0, visibleCount).map((mob) => (
                <button
                  key={mob.id}
                  type="button"
                  onClick={() => {
                    setSelectedMobile(mob);
                    window.scrollTo(0, 0);
                  }}
                  className="w-full rounded-2xl bg-white hover:bg-[#F4F8FF] border border-[#D4E0F5] p-3.5 text-right transition-colors shadow-2xs"
                >
                  <div className="flex items-start gap-3">
                    <MobileModelVisual mobile={mob} variant="thumb" />
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-bold text-[#1D4ED8]">
                        {mob.brandNameUr} · {mob.releaseYear} · {mob.eraUr}
                      </div>
                      <h3 className="text-base font-black text-[#123D33] mt-0.5 break-words">
                        {mob.modelNameUr}
                      </h3>
                      <div dir="ltr" className="text-[11px] font-semibold text-[#5E736B] text-right truncate">
                        {mob.modelNameEn}
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#425850]">
                        <span className="truncate">{mob.chipsetUr}</span>
                        <span className="text-[#047857] font-black tabular-nums">{mob.pricePkrUr}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}

            {activeResultsCount === 0 && (
              <div className="rounded-3xl bg-white border border-[#DCE6E1] p-8 text-center text-sm text-[#556B63]">
                کوئی ماڈل نہیں ملا — براہِ کرم دوسرا نام یا سالِ پیدائش تبدیل کر کے دیکھیں۔
              </div>
            )}

            <LoadMoreBar
              shown={Math.min(visibleCount, activeResultsCount)}
              total={activeResultsCount}
              step={50}
              unitUr="ماڈلز"
              onLoadMore={() => setVisibleCount((prev) => prev + 50)}
            />
          </div>
        )}
      </div>
    );
  }

  // ==================== LEVEL 1: ROOT VERTICAL LIST (گاڑیاں & موبائلز) ====================
  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4 text-right">
      <StudioPhotoBanner
        kind="cars-suv"
        titleUr="گاڑیاں اور موبائلز — عالمی انسائیکلوپیڈیا"
        subtitleUr={`ٹاپ 10 کار کمپنیاں (${ALL_CARS_CATALOG.length} ماڈلز) · ٹاپ 10 موبائل کمپنیاں (${ALL_MOBILES_CATALOG.length} ماڈلز) — اے ٹو زی مع تصاویر`}
      />

      <section aria-label="گاڑیاں اور موبائلز کے شعبہ جات" className="grid grid-cols-1 gap-2.5">
        <button
          type="button"
          onClick={() => {
            setCategory('cars');
            window.scrollTo(0, 0);
          }}
          className="w-full min-h-[76px] px-4 py-4 rounded-2xl bg-white hover:bg-[#F2F9F6] border border-[#DCE6E1] hover:border-[#1B5548]/60 flex items-center justify-between gap-3 text-right shadow-xs transition-all"
        >
          <div className="flex items-center gap-3.5 min-w-0 flex-1">
            <span className="w-11 h-11 rounded-xl bg-[#EAF6F1] text-[#1B5548] flex items-center justify-center shrink-0">
              <Car className="w-5 h-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-base sm:text-lg font-black text-[#123D33] leading-snug flex items-center gap-2 flex-wrap">
                <span>گاڑیاں</span>
                <span className="text-[11px] font-black text-[#1B5548] bg-[#EAF6F1] px-2 py-0.5 rounded-lg tabular-nums">
                  {TOP_10_CAR_BRANDS.length} کمپنیاں · {ALL_CARS_CATALOG.length} ماڈلز
                </span>
              </div>
              <div className="text-[11px] font-bold text-[#5E736B] mt-0.5 truncate">
                ٹویوٹا، ہونڈا، سوزوکی، مرسڈیز، BMW، فوکس ویگن، فورڈ، ہنڈائی، کِیا، BYD (اے ٹو زی)
              </div>
            </div>
          </div>
          <ChevronLeft className="w-4 h-4 text-[#1B5548] shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => {
            setCategory('mobiles');
            window.scrollTo(0, 0);
          }}
          className="w-full min-h-[76px] px-4 py-4 rounded-2xl bg-white hover:bg-[#F4F8FF] border border-[#DCE6E1] hover:border-[#1D4ED8]/60 flex items-center justify-between gap-3 text-right shadow-xs transition-all"
        >
          <div className="flex items-center gap-3.5 min-w-0 flex-1">
            <span className="w-11 h-11 rounded-xl bg-[#DBEAFE] text-[#1E40AF] flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-base sm:text-lg font-black text-[#123D33] leading-snug flex items-center gap-2 flex-wrap">
                <span>موبائلز</span>
                <span className="text-[11px] font-black text-[#1D4ED8] bg-[#DBEAFE] px-2 py-0.5 rounded-lg tabular-nums">
                  {TOP_10_MOBILE_BRANDS.length} کمپنیاں · {ALL_MOBILES_CATALOG.length} ماڈلز
                </span>
              </div>
              <div className="text-[11px] font-bold text-[#5E736B] mt-0.5 truncate">
                آئی فون، سام سنگ، شیاؤمی، ویوو، اوپو، ہواوے، ون پلس، گوگل پکسل، موٹرولا، نوکیا
              </div>
            </div>
          </div>
          <ChevronLeft className="w-4 h-4 text-[#1D4ED8] shrink-0" />
        </button>
      </section>
    </div>
  );
};
