import React, {useEffect, useMemo, useState} from 'react';
import {Plus, RotateCcw, Search, Trash2, Utensils} from 'lucide-react';
import {
  FOOD_CATEGORY_LABELS,
  FoodCategory,
  FoodItem,
  TOTAL_FOODS_COUNT,
  calculateFoodNutrition,
  searchFoods,
} from '../../data/foodEncyclopedia';
import {LoadMoreBar} from '../LoadMoreBar';

interface LogEntry {
  key: string;
  food: FoodItem;
  grams: number;
}

export const FoodCaloriesGadget: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FoodCategory | 'all'>('all');
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [grams, setGrams] = useState<string>('0');
  const [mealLog, setMealLog] = useState<LogEntry[]>([]);
  const [visibleCount, setVisibleCount] = useState(50);

  useEffect(() => {
    setVisibleCount(50);
  }, [query, category]);

  const matches = useMemo(() => searchFoods(query, category), [query, category]);
  const numericGrams = Math.max(0, Number.parseFloat(grams) || 0);
  const calc = useMemo(
    () => (selectedFood ? calculateFoodNutrition(selectedFood, numericGrams) : null),
    [selectedFood, numericGrams],
  );

  const totals = useMemo(() => {
    return mealLog.reduce(
      (acc, entry) => {
        const n = calculateFoodNutrition(entry.food, entry.grams);
        return {
          calories: acc.calories + n.calories,
          protein: Number((acc.protein + n.protein).toFixed(1)),
          carbs: Number((acc.carbs + n.carbs).toFixed(1)),
          fat: Number((acc.fat + n.fat).toFixed(1)),
        };
      },
      {calories: 0, protein: 0, carbs: 0, fat: 0},
    );
  }, [mealLog]);

  const handlePickFood = (food: FoodItem) => {
    setSelectedFood(food);
    setGrams(String(food.unitGrams));
  };

  const handleAddToMeal = () => {
    if (!selectedFood || numericGrams <= 0) return;
    setMealLog((prev) => [
      {key: `${selectedFood.id}-${Date.now()}`, food: selectedFood, grams: numericGrams},
      ...prev,
    ]);
  };

  return (
    <div className="space-y-3 text-right">
      <div className="flex items-center justify-between gap-2 text-xs text-white/80">
        <span className="flex items-center gap-1.5 font-bold text-white">
          <Utensils className="h-4 w-4 text-emerald-300" />
          عالمی غذائی انسائیکلوپیڈیا و کیلوریز کیلکولیٹر
        </span>
        <span className="tabular-nums text-emerald-200">{TOTAL_FOODS_COUNT}+ غذائیں</span>
      </div>

      {/* Search + category */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 text-white/50" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="غذا تلاش کریں: دال ماش، روٹی، چکن، آم، سالمن..."
            className="w-full rounded-xl border border-white/20 bg-white/10 py-2 pr-8 pl-3 text-xs text-white placeholder-white/50 outline-none focus:border-emerald-300"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as FoodCategory | 'all')}
          className="rounded-xl border border-white/20 bg-[#144237] px-2.5 py-2 text-xs text-white outline-none focus:border-emerald-300"
        >
          {(Object.keys(FOOD_CATEGORY_LABELS) as Array<FoodCategory | 'all'>).map((cat) => (
            <option key={cat} value={cat}>
              {FOOD_CATEGORY_LABELS[cat]}
            </option>
          ))}
        </select>
      </div>

      {/* Horizontal compact pick list */}
      <div className="space-y-1.5">
        <div className="grid max-h-48 grid-cols-1 gap-1.5 overflow-y-auto rounded-xl border border-white/15 bg-black/15 p-2 sm:grid-cols-2">
          {matches.length === 0 ? (
            <div className="col-span-full py-3 text-center text-xs text-white/60">
              اس نام کی کوئی غذا نہیں ملی — دوسرا لفظ آزمائیں۔
            </div>
          ) : (
            matches.slice(0, visibleCount).map((food) => {
              const active = selectedFood?.id === food.id;
              return (
                <button
                  key={food.id}
                  type="button"
                  onClick={() => handlePickFood(food)}
                  className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-right text-[11px] transition ${
                    active
                      ? 'border-emerald-300 bg-emerald-400/20 text-white'
                      : 'border-white/10 bg-white/5 text-white/85 hover:bg-white/10'
                  }`}
                >
                  <span className="truncate font-semibold">{food.nameUr}</span>
                  <span className="shrink-0 font-mono text-[10px] text-emerald-200 tabular-nums" dir="ltr">
                    {food.kcalPer100g} kcal/100g
                  </span>
                </button>
              );
            })
          )}
        </div>
        {matches.length > 0 && (
          <LoadMoreBar
            shown={Math.min(visibleCount, matches.length)}
            total={matches.length}
            step={50}
            unitUr="غذائیں"
            tone="dark"
            onLoadMore={() => setVisibleCount((prev) => prev + 50)}
          />
        )}
      </div>

      {/* Calculator box */}
      {!selectedFood && (
        <div className="flex items-center justify-between rounded-xl border border-white/15 bg-black/15 p-3">
          <div className="text-xs text-white/80">اوپر لسٹ سے کوئی غذا منتخب کر کے گرام درج کریں</div>
          <div className="font-mono text-lg font-extrabold text-amber-200 tabular-nums" dir="ltr">
            0 kcal · 0 g
          </div>
        </div>
      )}
      {selectedFood && calc && (
        <div className="space-y-2.5 rounded-xl border border-emerald-300/30 bg-white/10 p-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="text-sm font-bold text-white">{selectedFood.nameUr}</div>
              <div className="text-[11px] text-emerald-100/80">
                <span dir="ltr">{selectedFood.nameEn}</span> · {selectedFood.origin}
              </div>
            </div>
            <div className="text-left" dir="ltr">
              <div className="font-mono text-lg font-extrabold text-amber-200 tabular-nums">
                {calc.calories} kcal
              </div>
              <div className="text-[10px] text-white/70">{calc.grams} g</div>
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-white/80">{selectedFood.note}</p>

          <div className="flex flex-wrap items-center gap-2">
            <label className="text-[11px] text-white/80">مقدار (گرام):</label>
            <input
              type="number"
              min="0"
              step="5"
              value={grams}
              onChange={(e) => setGrams(e.target.value)}
              dir="ltr"
              className="w-24 rounded-lg border border-white/25 bg-black/20 px-2.5 py-1 text-center font-mono text-xs text-white outline-none focus:border-emerald-300 tabular-nums"
            />
            <button
              type="button"
              onClick={() => setGrams(String(selectedFood.unitGrams))}
              className="rounded-lg border border-white/20 bg-white/10 px-2 py-1 text-[10px] text-white/90 hover:bg-white/20"
            >
              {selectedFood.unitLabel}
            </button>
            <button
              type="button"
              onClick={() => setGrams('100')}
              className="rounded-lg border border-white/20 bg-white/10 px-2 py-1 text-[10px] text-white/90 hover:bg-white/20"
            >
              100 گرام
            </button>
            <button
              type="button"
              onClick={handleAddToMeal}
              className="mr-auto inline-flex items-center gap-1 rounded-lg bg-emerald-400/90 px-2.5 py-1 text-[11px] font-bold text-[#0F352C] hover:bg-emerald-300"
            >
              <Plus className="h-3.5 w-3.5" />
              کھانے میں شامل
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1.5 text-center">
            <div className="rounded-lg bg-black/20 px-1.5 py-1.5">
              <div className="font-mono text-xs font-bold text-white tabular-nums" dir="ltr">{calc.protein}g</div>
              <div className="text-[10px] text-white/65">پروٹین</div>
            </div>
            <div className="rounded-lg bg-black/20 px-1.5 py-1.5">
              <div className="font-mono text-xs font-bold text-white tabular-nums" dir="ltr">{calc.carbs}g</div>
              <div className="text-[10px] text-white/65">کاربز</div>
            </div>
            <div className="rounded-lg bg-black/20 px-1.5 py-1.5">
              <div className="font-mono text-xs font-bold text-white tabular-nums" dir="ltr">{calc.fat}g</div>
              <div className="text-[10px] text-white/65">چکنائی</div>
            </div>
            <div className="rounded-lg bg-black/20 px-1.5 py-1.5">
              <div className="font-mono text-xs font-bold text-white tabular-nums" dir="ltr">{calc.fiber}g</div>
              <div className="text-[10px] text-white/65">فائبر</div>
            </div>
          </div>
        </div>
      )}

      {/* Meal log totals */}
      {mealLog.length > 0 && (
        <div className="space-y-1.5 rounded-xl border border-white/15 bg-black/20 p-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-emerald-200">
              آج کا منتخب کھانا ({mealLog.length} آئٹمز)
            </span>
            <button
              type="button"
              onClick={() => setMealLog([])}
              className="inline-flex items-center gap-1 text-[10px] text-white/70 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              صاف کریں
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono font-bold text-amber-200 tabular-nums" dir="ltr">
              کل: {totals.calories} kcal
            </span>
            <span className="font-mono text-[10px] text-white/80 tabular-nums" dir="ltr">
              P:{totals.protein}g · C:{totals.carbs}g · F:{totals.fat}g
            </span>
          </div>
          <div className="max-h-24 space-y-1 overflow-y-auto">
            {mealLog.map((e) => (
              <div key={e.key} className="flex items-center justify-between text-[11px] text-white/85">
                <span className="truncate">{e.food.nameUr} ({e.grams}g)</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-emerald-200 tabular-nums" dir="ltr">
                    {calculateFoodNutrition(e.food, e.grams).calories} kcal
                  </span>
                  <button
                    type="button"
                    aria-label="حذف کریں"
                    onClick={() => setMealLog((prev) => prev.filter((x) => x.key !== e.key))}
                    className="text-white/50 hover:text-rose-300"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
