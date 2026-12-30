import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  ArrowRight,
  CalendarDays,
  ChefHat,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Clock,
  Edit3,
  Flame,
  RefreshCw,
  Search,
  Shuffle,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  CATEGORY_SUBCATEGORIES,
  CUISINE_LABELS_UR,
  generateAutoMenuPlan,
  getTodaySuggestion,
  PlannedDayMenu,
  RECIPE_CATEGORIES,
  RecipeCategory,
  RecipeCuisine,
  RecipeItem,
  RECIPES_CATALOG,
  searchRecipes,
  WORLD_COUNTRIES_UR,
} from '../data/recipesCatalog';
import {FoodCaloriesGadget} from './gadgets/FoodCaloriesGadget';
import {LoadMoreBar} from './LoadMoreBar';

type FoodTab = 'today' | 'recipes' | 'planner' | 'calories';

const PLAN_STORAGE_KEY_7 = 'ag_food_menu_plan_7_v3';
const PLAN_STORAGE_KEY_30 = 'ag_food_menu_plan_30_v3';

const recipeById = new Map<string, RecipeItem>(RECIPES_CATALOG.map((r) => [r.id, r]));
const PAKISTANI_COUNT = RECIPES_CATALOG.filter((r) => r.cuisine === 'pakistani').length;
const INTERNATIONAL_COUNT = RECIPES_CATALOG.length - PAKISTANI_COUNT;

function readStoredPlan(key: string): PlannedDayMenu[] | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PlannedDayMenu[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

const RecipeCard: React.FC<{
  recipe: RecipeItem;
  expanded: boolean;
  onToggle: () => void;
  badge?: string;
}> = ({recipe, expanded, onToggle, badge}) => (
  <div className="rounded-2xl border border-[#DCE6E1] bg-white overflow-hidden shadow-xs [content-visibility:auto] [contain-intrinsic-size:108px]">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      className="w-full p-3.5 text-right flex items-center justify-between gap-2 hover:bg-[#F8FBFA] transition-colors"
    >
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-1.5">
          {badge && (
            <span className="px-2 py-0.5 rounded-full bg-[#EAF6F1] text-[#1B5548] text-[10px] font-black">
              {badge}
            </span>
          )}
          <span className="px-2 py-0.5 rounded-full bg-[#F3F6F4] text-[#4A6058] text-[10px] font-bold">
            {recipe.countryUr} · {CUISINE_LABELS_UR[recipe.cuisine]}
          </span>
          <span className="text-[10px] font-bold text-[#60736C]">
            {recipe.category} › {recipe.subCategory}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-[#EEF7FF] text-[#1D4ED8] text-[10px] font-bold">
            GI: {recipe.glycemicIndex} ({recipe.giCategoryUr.split(' ')[0]})
          </span>
        </div>
        <div className="text-sm font-black text-[#123D33]">{recipe.titleUr}</div>
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-[#52635D]">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-[#1B5548]" />
            {recipe.prepMin} منٹ
          </span>
          <span className="inline-flex items-center gap-1">
            <Flame className="w-3 h-3 text-amber-500" />
            {recipe.caloriesPerServing} کیلوریز / سرونگ (کل ڈش: {recipe.totalDishCalories} kcal)
          </span>
          <span>{recipe.servings} افراد</span>
        </div>
      </div>
      {expanded ? (
        <ChevronUp className="w-4 h-4 text-[#1B5548] shrink-0" />
      ) : (
        <ChevronDown className="w-4 h-4 text-[#52635D] shrink-0" />
      )}
    </button>

    {expanded && (
      <div className="px-3.5 pb-4 pt-2.5 border-t border-[#EEF3F0] space-y-3 bg-[#FAFCFB]">
        {/* Nutrition & Glycemic Index Panel */}
        <div className="rounded-xl bg-white border border-[#DCE6E1] p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-black text-[#123D33]">مکمل غذائیت و گلائسیمک انڈیکس (فی سرونگ)</span>
            <span className="text-[11px] font-extrabold text-[#1B5548] tabular-nums" dir="ltr">
              GI {recipe.glycemicIndex} · GL {recipe.glycemicLoad} · {recipe.giCategoryUr}
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-center">
            {[
              {label: 'کل ڈش کیلوریز', val: `${recipe.totalDishCalories} kcal`},
              {label: 'پروٹین', val: `${recipe.nutrition.proteinG}g`},
              {label: 'کاربوہائیڈریٹس', val: `${recipe.nutrition.carbsG}g`},
              {label: 'چکنائی (Fat)', val: `${recipe.nutrition.fatG}g`},
              {label: 'فائبر', val: `${recipe.nutrition.fiberG}g`},
              {label: 'شوگر / سوڈیم', val: `${recipe.nutrition.sugarG}g / ${recipe.nutrition.sodiumMg}mg`},
            ].map((item) => (
              <div key={item.label} className="rounded-lg bg-[#F5F9F7] border border-[#E3ECE8] px-1.5 py-1.5">
                <div className="text-[10px] font-bold text-[#52635D]">{item.label}</div>
                <div className="text-xs font-black text-[#123D33] font-mono tabular-nums" dir="ltr">
                  {item.val}
                </div>
              </div>
            ))}
          </div>
          <div className="text-[11px] text-[#355348] font-semibold">
            <strong className="text-[#123D33]">اہم وٹامنز و منرلز:</strong> {recipe.nutrition.vitaminsUr}
          </div>
        </div>

        {/* Ingredient-by-Ingredient Calorie Breakdown List */}
        <div>
          <div className="flex items-center justify-between text-xs font-black text-[#1B5548] mb-1.5">
            <span>اجزاء، مقدار اور فی جزو کیلوریز کی تفصیل:</span>
            <span className="font-mono tabular-nums" dir="ltr">
              کل: {recipe.totalDishCalories} kcal
            </span>
          </div>
          <div className="rounded-xl bg-white border border-[#DCE6E1] divide-y divide-[#EEF3F0]">
            {recipe.ingredientBreakdown.map((ing, i) => (
              <div key={i} className="px-3 py-1.5 flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <span className="font-bold text-[#123D33]">{ing.nameUr}</span>
                  <span className="text-[#52635D] mr-1.5">({ing.qtyUr})</span>
                </div>
                <span className="font-mono font-extrabold text-[#1B5548] tabular-nums shrink-0" dir="ltr">
                  {ing.calories} kcal
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Step-by-Step Professional Instructions */}
        <div>
          <div className="text-xs font-black text-[#1B5548] mb-1.5">پروفیشنل ترکیبِ تیاری (مرحلہ وار):</div>
          <ol className="list-decimal pr-5 space-y-1.5 text-xs sm:text-[13px] text-[#273B34] leading-7">
            {recipe.stepsUr.map((st, i) => (
              <li key={i}>{st}</li>
            ))}
          </ol>
        </div>
      </div>
    )}
  </div>
);

interface FoodRecipesHubProps {
  onRegisterBack?: (handler: (() => boolean) | null, active: boolean) => void;
}

export const FoodRecipesHub: React.FC<FoodRecipesHubProps> = ({onRegisterBack}) => {
  const [tab, setTab] = useState<FoodTab | null>(null);
  const [cuisine, setCuisine] = useState<RecipeCuisine>('pakistani');
  const [countryUr, setCountryUr] = useState<string>('پاکستان');
  const [category, setCategory] = useState<RecipeCategory | 'سب'>('سب');
  const [subCategory, setSubCategory] = useState<string>('سب');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  // Weekly & Monthly menu planners (Auto + Manual selection)
  const [planMode, setPlanMode] = useState<7 | 30>(7);
  const [selectionMode, setSelectionMode] = useState<'auto' | 'manual'>('auto');
  const [plan7, setPlan7] = useState<PlannedDayMenu[]>(
    () => readStoredPlan(PLAN_STORAGE_KEY_7) || generateAutoMenuPlan(7, 'pakistani'),
  );
  const [plan30, setPlan30] = useState<PlannedDayMenu[]>(
    () => readStoredPlan(PLAN_STORAGE_KEY_30) || generateAutoMenuPlan(30, 'pakistani'),
  );

  // Manual Picker Modal State
  const [manualTarget, setManualTarget] = useState<{
    dayIndex: number;
    meal: 'lunchId' | 'dinnerId' | 'drinkId';
    dayLabel: string;
  } | null>(null);
  const [manualQuery, setManualQuery] = useState('');
  const [recipesVisible, setRecipesVisible] = useState(50);
  const [manualVisible, setManualVisible] = useState(50);

  useEffect(() => {
    setRecipesVisible(50);
  }, [cuisine, countryUr, category, subCategory, query]);

  useEffect(() => {
    setManualVisible(50);
  }, [manualTarget, manualQuery, cuisine, countryUr]);

  useEffect(() => {
    try {
      localStorage.setItem(PLAN_STORAGE_KEY_7, JSON.stringify(plan7));
    } catch {
      // ignore
    }
  }, [plan7]);

  useEffect(() => {
    try {
      localStorage.setItem(PLAN_STORAGE_KEY_30, JSON.stringify(plan30));
    } catch {
      // ignore
    }
  }, [plan30]);

  const stepBack = useCallback((): boolean => {
    if (manualTarget) {
      setManualTarget(null);
      return true;
    }
    if (tab !== null) {
      setTab(null);
      return true;
    }
    return false;
  }, [manualTarget, tab]);

  useEffect(() => {
    if (!onRegisterBack) return;
    onRegisterBack(stepBack, manualTarget !== null || tab !== null);
    return () => onRegisterBack(null, false);
  }, [onRegisterBack, stepBack, manualTarget, tab]);

  const handleSelectCuisineGroup = (next: 'pakistani' | 'international') => {
    setCuisine(next);
    setCountryUr(next === 'pakistani' ? 'پاکستان' : 'تمام ممالک');
    setCategory('سب');
    setSubCategory('سب');
    // Immediately update both weekly and monthly plans so Menu Planner reflects the click right away
    setPlan7(generateAutoMenuPlan(7, next));
    setPlan30(generateAutoMenuPlan(30, next));
  };

  const todaySuggestion = useMemo(
    () => getTodaySuggestion(new Date(), cuisine, shuffleSeed),
    [cuisine, shuffleSeed],
  );

  const filteredRecipes = useMemo(() => {
    const list = searchRecipes(query, cuisine, category, subCategory, countryUr);
    if (tab === 'recipes' && cuisine !== 'pakistani' && countryUr === 'تمام ممالک') {
      return list.filter((r) => r.cuisine !== 'pakistani');
    }
    return list;
  }, [tab, query, cuisine, category, subCategory, countryUr]);

  const manualPickerOptions = useMemo(() => {
    const catFilter: RecipeCategory | 'سب' =
      manualTarget?.meal === 'drinkId' ? 'مشروبات' : 'سب';
    return searchRecipes(manualQuery, cuisine, catFilter, 'سب', countryUr);
  }, [manualQuery, cuisine, manualTarget, countryUr]);

  const activePlan = planMode === 7 ? plan7 : plan30;
  const todayIdx = planMode === 7 ? new Date().getDay() : new Date().getDate() - 1;

  const regeneratePlan = () => {
    const next = generateAutoMenuPlan(planMode, cuisine);
    if (planMode === 7) setPlan7(next);
    else setPlan30(next);
  };

  const swapMeal = (dayIndex: number, meal: 'lunchId' | 'dinnerId' | 'drinkId') => {
    const matchesCuisine = (r: RecipeItem) =>
      cuisine === 'pakistani' ? r.cuisine === 'pakistani' : r.cuisine !== 'pakistani';
    const pool = RECIPES_CATALOG.filter((r) => {
      if (!matchesCuisine(r)) return false;
      if (meal === 'drinkId') return r.category === 'مشروبات';
      return ['سالن و کڑاہی', 'چاول و بریانی', 'بار بی کیو و گوشت', 'دالیں و سبزیاں'].includes(
        r.category,
      );
    });
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!pick) return;
    const updater = (prev: PlannedDayMenu[]) =>
      prev.map((d) => (d.dayIndex === dayIndex ? {...d, [meal]: pick.id} : d));
    if (planMode === 7) setPlan7(updater);
    else setPlan30(updater);
  };

  const assignManualMeal = (recipeId: string) => {
    if (!manualTarget) return;
    const updater = (prev: PlannedDayMenu[]) =>
      prev.map((d) =>
        d.dayIndex === manualTarget.dayIndex ? {...d, [manualTarget.meal]: recipeId} : d,
      );
    if (planMode === 7) setPlan7(updater);
    else setPlan30(updater);
    setManualTarget(null);
    setManualQuery('');
  };

  const foodSections: Array<{
    id: FoodTab;
    title: string;
    subtitle: string;
    icon: React.FC<{className?: string}>;
    iconBg: string;
  }> = [
    {
      id: 'today',
      title: 'کیا پکائیں (آج کا مینو)',
      subtitle: 'دوپہر، رات، مشروب اور میٹھے کا فوری مکمل انتخاب',
      icon: Sparkles,
      iconBg: 'bg-[#FEF3C7] text-[#B45309]',
    },
    {
      id: 'recipes',
      title: 'تراکیب (پاکستانی و عالمی)',
      subtitle: `${RECIPES_CATALOG.length.toLocaleString()} مکمل تراکیب · کیلوریز، GI اور مرحلہ وار طریقہ`,
      icon: UtensilsCrossed,
      iconBg: 'bg-[#ECFDF5] text-[#047857]',
    },
    {
      id: 'planner',
      title: 'ہفتہ وار و ماہانہ مینو پلانر',
      subtitle: '7 اور 30 دن کا خودکار یا دستی پاکستانی و انٹرنیشنل چارٹ',
      icon: CalendarDays,
      iconBg: 'bg-[#EFF6FF] text-[#1D4ED8]',
    },
    {
      id: 'calories',
      title: 'کیلوریز و غذائی چارٹ',
      subtitle: 'روزانہ کیلوریز کی ضرورت اور غذاؤں کا غذائی تجزیہ',
      icon: Flame,
      iconBg: 'bg-[#FFEDD5] text-[#C2410C]',
    },
  ];

  // ROOT VERTICAL LIST VIEW
  if (tab === null) {
    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4 text-right">
        <section className="rounded-3xl bg-gradient-to-l from-[#123D33] to-[#1B5548] text-white p-5 shadow-md">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <ChefHat className="w-5 h-5 text-[#FDE047]" />
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-black">خوراک و پکوان</h2>
              <p className="text-[11px] font-bold text-[#CBEFE2] mt-0.5 tabular-nums">
                کل {RECIPES_CATALOG.length.toLocaleString()} تراکیب · 4 شعبہ جات · پاکستانی {PAKISTANI_COUNT.toLocaleString()} · انٹرنیشنل {INTERNATIONAL_COUNT.toLocaleString()}
              </p>
            </div>
          </div>
        </section>

        <section aria-label="خوراک و پکوان کے شعبہ جات" className="grid grid-cols-1 gap-2.5">
          {foodSections.map((sec) => {
            const Icon = sec.icon;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  setTab(sec.id);
                  window.scrollTo(0, 0);
                }}
                className="w-full min-h-[70px] px-4 py-3.5 rounded-2xl bg-white hover:bg-[#F2F9F6] border border-[#DCE6E1] hover:border-[#1B5548]/60 flex items-center justify-between gap-3 text-right shadow-xs transition-all"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${sec.iconBg}`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-base font-black text-[#123D33] leading-snug">
                      {sec.title}
                    </div>
                    <div className="text-[11px] font-bold text-[#5E736B] mt-0.5 truncate">
                      {sec.subtitle}
                    </div>
                  </div>
                </div>
                <ChevronLeft className="w-4 h-4 text-[#1B5548] shrink-0" />
              </button>
            );
          })}
        </section>
      </div>
    );
  }

  const activeSectionMeta = foodSections.find((s) => s.id === tab)!;

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-12 space-y-3.5 text-right">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            setTab(null);
            window.scrollTo(0, 0);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#DCE6E1] text-xs font-extrabold text-[#123D33] hover:bg-[#ECF7F3] shadow-xs"
        >
          <ArrowRight className="w-4 h-4" />
          <span>خوراک و پکوان کی فہرست</span>
        </button>
        <span className="text-[11px] font-black text-[#1B5548] bg-[#EAF6F1] px-2.5 py-1 rounded-xl">
          {activeSectionMeta.title}
        </span>
      </div>

      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-l from-[#123D33] to-[#1B5548] text-white p-4 sm:p-5 shadow-md">
        <div className="flex items-center gap-2">
          <ChefHat className="w-5 h-5 text-[#FDE047]" />
          <h2 className="text-lg sm:text-xl font-black">{activeSectionMeta.title}</h2>
        </div>
        <div className="text-[11px] font-bold text-[#CBEFE2] mt-1 tabular-nums">
          {activeSectionMeta.subtitle}
        </div>
      </div>

      {/* Strictly 2 Cuisines Everywhere (Today & Planner tabs): پاکستانی | انٹرنیشنل (بھارتی سمیت) */}
      {tab !== 'calories' && tab !== 'recipes' && (
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleSelectCuisineGroup('pakistani')}
            className={`min-h-[44px] rounded-2xl border text-center transition-all ${
              cuisine === 'pakistani'
                ? 'bg-[#1B5548] border-[#1B5548] text-white shadow-sm'
                : 'bg-white border-[#DCE6E1] text-[#123D33] hover:bg-[#F3F8F6]'
            }`}
          >
            <div className="text-sm font-black">پاکستانی</div>
            <div className={`text-[10px] font-bold tabular-nums ${cuisine === 'pakistani' ? 'text-[#CBEFE2]' : 'text-[#5E736B]'}`}>
              {PAKISTANI_COUNT.toLocaleString()} تراکیب
            </div>
          </button>
          <button
            type="button"
            onClick={() => handleSelectCuisineGroup('international')}
            className={`min-h-[44px] rounded-2xl border text-center transition-all ${
              cuisine !== 'pakistani'
                ? 'bg-[#123D33] border-[#123D33] text-white shadow-sm'
                : 'bg-white border-[#DCE6E1] text-[#123D33] hover:bg-[#F3F8F6]'
            }`}
          >
            <div className="text-sm font-black">انٹرنیشنل</div>
            <div className={`text-[10px] font-bold tabular-nums ${cuisine !== 'pakistani' ? 'text-[#CBEFE2]' : 'text-[#5E736B]'}`}>
              {INTERNATIONAL_COUNT.toLocaleString()} تراکیب (انڈین سمیت)
            </div>
          </button>
        </div>
      )}

      {/* ---------------- TAB 1: TODAY'S SUGGESTION ---------------- */}
      {tab === 'today' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-black text-[#123D33]">آج کے لیے تجویز کردہ مکمل مینو</h3>
            <button
              type="button"
              onClick={() => setShuffleSeed((s) => s + 1)}
              className="min-h-[34px] px-3 rounded-xl bg-[#EAF6F1] hover:bg-[#D7EEE5] border border-[#B6DDD0] text-[#144B3F] text-xs font-black flex items-center gap-1.5"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>نئی تجویز دیں</span>
            </button>
          </div>

          <div className="space-y-2.5">
            <RecipeCard
              recipe={todaySuggestion.lunch}
              badge="دوپہر کا کھانا"
              expanded={expandedId === `t_l_${todaySuggestion.lunch.id}`}
              onToggle={() =>
                setExpandedId((p) =>
                  p === `t_l_${todaySuggestion.lunch.id}` ? null : `t_l_${todaySuggestion.lunch.id}`,
                )
              }
            />
            <RecipeCard
              recipe={todaySuggestion.dinner}
              badge="رات کا کھانا"
              expanded={expandedId === `t_d_${todaySuggestion.dinner.id}`}
              onToggle={() =>
                setExpandedId((p) =>
                  p === `t_d_${todaySuggestion.dinner.id}` ? null : `t_d_${todaySuggestion.dinner.id}`,
                )
              }
            />
            <RecipeCard
              recipe={todaySuggestion.drink}
              badge="مشروب"
              expanded={expandedId === `t_dr_${todaySuggestion.drink.id}`}
              onToggle={() =>
                setExpandedId((p) =>
                  p === `t_dr_${todaySuggestion.drink.id}` ? null : `t_dr_${todaySuggestion.drink.id}`,
                )
              }
            />
            <RecipeCard
              recipe={todaySuggestion.dessert}
              badge="میٹھا"
              expanded={expandedId === `t_sw_${todaySuggestion.dessert.id}`}
              onToggle={() =>
                setExpandedId((p) =>
                  p === `t_sw_${todaySuggestion.dessert.id}` ? null : `t_sw_${todaySuggestion.dessert.id}`,
                )
              }
            />
          </div>
        </div>
      )}

      {/* ---------------- TAB 2: RECIPES (پاکستانی -> sub-categories | انٹرنیشنل -> countries) ---------------- */}
      {tab === 'recipes' && (
        <div className="space-y-3">
          {/* Two Main Buttons: پاکستانی vs انٹرنیشنل */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleSelectCuisineGroup('pakistani')}
              className={`min-h-[50px] rounded-2xl border text-center transition-all ${
                cuisine === 'pakistani'
                  ? 'bg-[#1B5548] border-[#1B5548] text-white shadow-sm'
                  : 'bg-white border-[#DCE6E1] text-[#123D33] hover:bg-[#F3F8F6]'
              }`}
            >
              <div className="text-sm font-black">پاکستانی</div>
              <div className={`text-[10px] font-bold tabular-nums ${cuisine === 'pakistani' ? 'text-[#CBEFE2]' : 'text-[#5E736B]'}`}>
                {PAKISTANI_COUNT.toLocaleString()} تراکیب
              </div>
            </button>
            <button
              type="button"
              onClick={() => handleSelectCuisineGroup('international')}
              className={`min-h-[50px] rounded-2xl border text-center transition-all ${
                cuisine !== 'pakistani'
                  ? 'bg-[#123D33] border-[#123D33] text-white shadow-sm'
                  : 'bg-white border-[#DCE6E1] text-[#123D33] hover:bg-[#F3F8F6]'
              }`}
            >
              <div className="text-sm font-black">انٹرنیشنل</div>
              <div className={`text-[10px] font-bold tabular-nums ${cuisine !== 'pakistani' ? 'text-[#CBEFE2]' : 'text-[#5E736B]'}`}>
                {INTERNATIONAL_COUNT.toLocaleString()} تراکیب (انڈین سمیت)
              </div>
            </button>
          </div>

          {/* Search box */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#5E736B] absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ڈش یا جزو تلاش کریں..."
              className="w-full min-h-[42px] pr-9 pl-3 rounded-2xl border border-[#CBD9D2] bg-white text-xs sm:text-sm text-[#172824] outline-none focus:border-[#1B5548]"
            />
          </div>

          {/* Pakistani Sub-categories grid OR International Countries grid */}
          {cuisine === 'pakistani' ? (
            <div className="space-y-2">
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {RECIPE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      setSubCategory('سب');
                    }}
                    className={`min-h-[34px] px-3.5 rounded-xl text-xs font-extrabold shrink-0 whitespace-nowrap border ${
                      category === cat
                        ? 'bg-[#1B5548] border-[#1B5548] text-white'
                        : 'bg-white border-[#DCE6E1] text-[#2C473E]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {category !== 'سب' && CATEGORY_SUBCATEGORIES[category] && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['سب', ...CATEGORY_SUBCATEGORIES[category]] as const).map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setSubCategory(sub)}
                      className={`min-h-[30px] px-3 rounded-lg text-[11px] font-bold border ${
                        subCategory === sub
                          ? 'bg-[#123D33] border-[#123D33] text-white'
                          : 'bg-[#F6FAF8] border-[#DCE6E1] text-[#2C473E]'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5">
              {WORLD_COUNTRIES_UR.filter(
                (c) =>
                  c !== 'پاکستان' &&
                  (c === 'تمام ممالک' || RECIPES_CATALOG.filter((r) => r.countryUr === c).length >= 150),
              ).map((country) => (
                <button
                  key={country}
                  type="button"
                  onClick={() => {
                    setCountryUr(country);
                    setCuisine(country === 'بھارت' ? 'indian' : 'international');
                    setCategory('سب');
                    setSubCategory('سب');
                  }}
                  className={`${
                    country === 'تمام ممالک' ? 'col-span-2 sm:col-span-3 md:col-span-4' : ''
                  } min-h-[36px] px-2.5 rounded-xl border text-xs font-extrabold transition-colors ${
                    countryUr === country
                      ? 'bg-[#1B5548] border-[#1B5548] text-white'
                      : 'bg-white border-[#DCE6E1] text-[#123D33] hover:bg-[#F3F8F6]'
                  }`}
                >
                  {country}
                </button>
              ))}
            </div>
          )}

          {/* Active filtered count */}
          <div className="text-[11px] font-bold text-[#52635D] tabular-nums">
            کل تراکیب: {filteredRecipes.length.toLocaleString()}
          </div>

          {/* Recipes paginated in batches of 50 */}
          <div className="space-y-2.5">
            {filteredRecipes.slice(0, recipesVisible).map((r) => (
              <RecipeCard
                key={r.id}
                recipe={r}
                expanded={expandedId === r.id}
                onToggle={() => setExpandedId((p) => (p === r.id ? null : r.id))}
              />
            ))}
          </div>

          <LoadMoreBar
            shown={Math.min(recipesVisible, filteredRecipes.length)}
            total={filteredRecipes.length}
            step={50}
            unitUr="تراکیب"
            onLoadMore={() => setRecipesVisible((prev) => prev + 50)}
          />
        </div>
      )}

      {/* ---------------- TAB 3: AUTO & MANUAL MENU PLANNER ---------------- */}
      {tab === 'planner' && (
        <div className="space-y-3">
          {/* Auto vs Manual Selection Mode Switch */}
          <div className="rounded-2xl bg-white border border-[#DCE6E1] p-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setSelectionMode('auto')}
                className={`min-h-[34px] px-3 rounded-xl text-xs font-black border ${
                  selectionMode === 'auto'
                    ? 'bg-[#123D33] border-[#123D33] text-white'
                    : 'bg-[#F6FAF8] border-[#DCE6E1] text-[#2C473E]'
                }`}
              >
                آٹو مینو سلیکشن
              </button>
              <button
                type="button"
                onClick={() => setSelectionMode('manual')}
                className={`min-h-[34px] px-3 rounded-xl text-xs font-black border ${
                  selectionMode === 'manual'
                    ? 'bg-[#123D33] border-[#123D33] text-white'
                    : 'bg-[#F6FAF8] border-[#DCE6E1] text-[#2C473E]'
                }`}
              >
                مینول مینو سلیکشن (خود منتخب کریں)
              </button>
            </div>
            <span className="text-[11px] font-semibold text-[#52635D]">
              {selectionMode === 'auto'
                ? 'ایک کلک پر پورا خودکار شیڈول یا رینڈم تبدیلی'
                : 'ہر دن کی ہر ڈش اپنی مرضی سے لسٹ سے منتخب کریں'}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setPlanMode(7)}
                className={`min-h-[36px] px-3 rounded-xl border text-xs font-black ${
                  planMode === 7
                    ? 'bg-[#1B5548] border-[#1B5548] text-white'
                    : 'bg-white border-[#DCE6E1] text-[#2C473E]'
                }`}
              >
                ہفتہ وار مینو (7 دن)
              </button>
              <button
                type="button"
                onClick={() => setPlanMode(30)}
                className={`min-h-[36px] px-3 rounded-xl border text-xs font-black ${
                  planMode === 30
                    ? 'bg-[#1B5548] border-[#1B5548] text-white'
                    : 'bg-white border-[#DCE6E1] text-[#2C473E]'
                }`}
              >
                ماہانہ مینو (30 دن)
              </button>
            </div>

            <button
              type="button"
              onClick={regeneratePlan}
              className="min-h-[36px] px-3 rounded-xl bg-[#EAF6F1] hover:bg-[#D7EEE5] border border-[#B6DDD0] text-[#144B3F] text-xs font-black flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>نیا خودکار پلان بنائیں</span>
            </button>
          </div>

          <div className="space-y-2">
            {activePlan.map((day) => {
              const lunch = recipeById.get(day.lunchId);
              const dinner = recipeById.get(day.dinnerId);
              const drink = day.drinkId ? recipeById.get(day.drinkId) : undefined;
              const isToday = day.dayIndex === todayIdx;
              return (
                <div
                  key={day.dayIndex}
                  className={`rounded-2xl border p-3 space-y-2 ${
                    isToday ? 'bg-[#ECFDF5] border-2 border-[#1B5548]' : 'bg-white border-[#DCE6E1]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#123D33]">
                      {day.labelUr} {isToday && '· آج کا مینو'}
                    </span>
                    <span className="text-[10px] font-bold text-[#52635D] tabular-nums" dir="ltr">
                      {(lunch?.caloriesPerServing || 0) + (dinner?.caloriesPerServing || 0) + (drink?.caloriesPerServing || 0)} kcal / سرونگ
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(
                      [
                        {meal: 'lunchId', label: 'دوپہر', item: lunch},
                        {meal: 'dinnerId', label: 'رات', item: dinner},
                        {meal: 'drinkId', label: 'مشروب', item: drink},
                      ] as const
                    ).map((slot) => (
                      <div
                        key={slot.meal}
                        className="rounded-xl bg-[#F7FAF9] border border-[#E2EBE7] p-2.5 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] font-bold text-[#1B5548]">{slot.label}</div>
                          <div className="text-xs font-black text-[#123D33] truncate">
                            {slot.item?.titleUr || '—'}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setManualQuery('');
                              setManualTarget({
                                dayIndex: day.dayIndex,
                                meal: slot.meal,
                                dayLabel: `${day.labelUr} — ${slot.label}`,
                              });
                            }}
                            title="اپنی مرضی کی ڈش منتخب کریں"
                            aria-label={`${day.labelUr} ${slot.label} مینول منتخب کریں`}
                            className={`h-8 px-2 rounded-lg border text-[10px] font-bold flex items-center gap-1 ${
                              selectionMode === 'manual'
                                ? 'bg-[#1B5548] border-[#1B5548] text-white'
                                : 'bg-white border-[#CBD9D2] text-[#1B5548] hover:bg-[#EAF6F1]'
                            }`}
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>منتخب</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => swapMeal(day.dayIndex, slot.meal)}
                            title="خودکار تبدیل کریں"
                            aria-label={`${day.labelUr} ${slot.label} آٹو تبدیل کریں`}
                            className="w-8 h-8 rounded-lg bg-white border border-[#CBD9D2] hover:bg-[#EAF6F1] flex items-center justify-center text-[#1B5548]"
                          >
                            <Shuffle className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ---------------- TAB 4: CALORIES CALCULATOR ---------------- */}
      {tab === 'calories' && (
        <div className="rounded-3xl bg-gradient-to-b from-[#174A3E] to-[#123B32] p-4 shadow-md">
          <FoodCaloriesGadget />
        </div>
      )}

      {/* Manual Dish Selection Modal */}
      {manualTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="مینول ڈش منتخب کریں"
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-3"
        >
          <div className="w-full max-w-lg rounded-3xl bg-white border border-[#DCE6E1] shadow-2xl overflow-hidden">
            <div className="bg-[#1B5548] text-white px-4 py-3 flex items-center justify-between gap-2">
              <div>
                <div className="text-[11px] text-[#CBEFE2] font-bold">مینول مینو سلیکشن</div>
                <h3 className="text-sm font-black">{manualTarget.dayLabel}</h3>
              </div>
              <button
                type="button"
                aria-label="بند کریں"
                onClick={() => setManualTarget(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3.5 space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-[#5E736B] absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={manualQuery}
                  onChange={(e) => setManualQuery(e.target.value)}
                  placeholder="ڈش کا نام لکھ کر تلاش کریں..."
                  className="w-full min-h-[40px] pr-9 pl-3 rounded-xl border border-[#CBD9D2] text-xs sm:text-sm outline-none focus:border-[#1B5548]"
                />
              </div>
              <div className="max-h-72 overflow-y-auto space-y-1.5">
                {manualPickerOptions.slice(0, manualVisible).map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => assignManualMeal(r.id)}
                    className="w-full rounded-xl border border-[#DCE6E1] hover:border-[#1B5548] hover:bg-[#F2F9F6] px-3 py-2 text-right flex items-center justify-between gap-2 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-black text-[#123D33] truncate">{r.titleUr}</div>
                      <div className="text-[10px] text-[#52635D]">
                        {CUISINE_LABELS_UR[r.cuisine]} · {r.category} · GI {r.glycemicIndex}
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-[#1B5548] shrink-0" dir="ltr">
                      {r.caloriesPerServing} kcal
                    </span>
                  </button>
                ))}
                <LoadMoreBar
                  shown={Math.min(manualVisible, manualPickerOptions.length)}
                  total={manualPickerOptions.length}
                  step={50}
                  unitUr="تراکیب"
                  onLoadMore={() => setManualVisible((prev) => prev + 50)}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
