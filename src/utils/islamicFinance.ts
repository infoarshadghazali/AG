/* Pure Islamic Finance & Currency Conversion Engine (tested via node:test) */

export interface ZakatInput {
  goldTola: number;
  goldRatePerTolaPkr: number;
  silverTola: number;
  silverRatePerTolaPkr: number;
  cashPkr: number;
  bankPkr: number;
  investmentsPkr: number;
  businessGoodsPkr: number;
  receivablesPkr: number;
  debtsPkr: number;
  nisabBasis: 'silver' | 'gold';
}

export interface ZakatResult {
  totalAssetsPkr: number;
  netZakatablePkr: number;
  nisabThresholdPkr: number;
  isObligatory: boolean;
  zakatDuePkr: number;
}

/** Standard Nisab: 7.5 Tola Gold or 52.5 Tola Silver */
export function calculateZakat(input: ZakatInput): ZakatResult {
  const goldVal = Math.max(0, input.goldTola) * Math.max(0, input.goldRatePerTolaPkr);
  const silverVal = Math.max(0, input.silverTola) * Math.max(0, input.silverRatePerTolaPkr);
  const totalAssetsPkr =
    goldVal +
    silverVal +
    Math.max(0, input.cashPkr) +
    Math.max(0, input.bankPkr) +
    Math.max(0, input.investmentsPkr) +
    Math.max(0, input.businessGoodsPkr) +
    Math.max(0, input.receivablesPkr);

  const netZakatablePkr = Math.max(0, totalAssetsPkr - Math.max(0, input.debtsPkr));
  const nisabThresholdPkr =
    input.nisabBasis === 'gold'
      ? 7.5 * Math.max(0, input.goldRatePerTolaPkr)
      : 52.5 * Math.max(0, input.silverRatePerTolaPkr);

  const isObligatory = nisabThresholdPkr > 0 && netZakatablePkr >= nisabThresholdPkr;
  const zakatDuePkr = isObligatory ? Math.round(netZakatablePkr * 0.025) : 0;

  return {
    totalAssetsPkr: Math.round(totalAssetsPkr),
    netZakatablePkr: Math.round(netZakatablePkr),
    nisabThresholdPkr: Math.round(nisabThresholdPkr),
    isObligatory,
    zakatDuePkr,
  };
}

export interface MirathInput {
  estatePkr: number;
  deceasedGender: 'male' | 'female';
  hasSpouse: boolean;
  wivesCount: number; // 1..4 if deceased male
  sons: number;
  daughters: number;
  fatherAlive: boolean;
  motherAlive: boolean;
  brothers: number;
  sisters: number;
}

export interface HeirShare {
  heirUr: string;
  count: number;
  shareFractionLabel: string;
  totalPercent: number;
  totalAmountPkr: number;
  perPersonAmountPkr: number;
  basisUr: string;
}

export interface MirathResult {
  estatePkr: number;
  shares: HeirShare[];
  appliedRuleUr: string;
}

/**
 * Standard Sunni/Hanafi Faraid (Islamic Inheritance) Calculator.
 * Handles Spouse, Parents, Sons, Daughters, and Siblings (when no father/sons),
 * including Awl (proportional reduction) and Radd (proportional return).
 */
export function calculateMirath(input: MirathInput): MirathResult {
  const estate = Math.max(0, input.estatePkr);
  const hasChildren = input.sons > 0 || input.daughters > 0;
  const hasMaleDescendant = input.sons > 0;
  const siblingsCount = Math.max(0, input.brothers) + Math.max(0, input.sisters);

  type FixedEntry = {
    heirUr: string;
    count: number;
    frac: number;
    label: string;
    basisUr: string;
    isSpouse?: boolean;
  };

  const fixed: FixedEntry[] = [];

  // 1. Spouse
  if (input.hasSpouse) {
    if (input.deceasedGender === 'male') {
      const wc = Math.max(1, Math.min(4, input.wivesCount || 1));
      const frac = hasChildren ? 1 / 8 : 1 / 4;
      fixed.push({
        heirUr: wc > 1 ? `بیویاں (${wc})` : 'بیوی',
        count: wc,
        frac,
        label: hasChildren ? '1/8' : '1/4',
        basisUr: hasChildren ? 'اولاد کی موجودگی میں آٹھواں حصہ' : 'اولاد نہ ہونے پر چوتھائی حصہ',
        isSpouse: true,
      });
    } else {
      const frac = hasChildren ? 1 / 4 : 1 / 2;
      fixed.push({
        heirUr: 'شوہر',
        count: 1,
        frac,
        label: hasChildren ? '1/4' : '1/2',
        basisUr: hasChildren ? 'اولاد کی موجودگی میں چوتھائی حصہ' : 'اولاد نہ ہونے پر نصف حصہ',
        isSpouse: true,
      });
    }
  }

  // 2. Mother
  if (input.motherAlive) {
    const motherOneSixth = hasChildren || siblingsCount >= 2;
    fixed.push({
      heirUr: 'والدہ',
      count: 1,
      frac: motherOneSixth ? 1 / 6 : 1 / 3,
      label: motherOneSixth ? '1/6' : '1/3',
      basisUr: motherOneSixth
        ? 'اولاد یا 2+ بہن بھائی ہونے پر چھٹا حصہ'
        : 'اولاد اور دو بہن بھائی نہ ہونے پر تہائی حصہ',
    });
  }

  // 3. Father (fixed 1/6 if children exist; otherwise takes residue as Asaba)
  let fatherAsAsabaOnly = false;
  if (input.fatherAlive) {
    if (hasChildren) {
      fixed.push({
        heirUr: 'والد',
        count: 1,
        frac: 1 / 6,
        label: '1/6',
        basisUr: 'اولاد کی موجودگی میں چھٹا حصہ (اگر صرف بیٹیاں ہوں تو بقیہ بھی بطور عصبہ)',
      });
    } else {
      fatherAsAsabaOnly = true;
    }
  }

  // 4. Daughters fixed share if NO sons
  if (!hasMaleDescendant && input.daughters > 0) {
    const frac = input.daughters === 1 ? 1 / 2 : 2 / 3;
    fixed.push({
      heirUr: input.daughters === 1 ? 'بیٹی' : `بیٹیاں (${input.daughters})`,
      count: input.daughters,
      frac,
      label: input.daughters === 1 ? '1/2' : '2/3',
      basisUr: input.daughters === 1 ? 'بیٹا نہ ہونے پر اکیلی بیٹی کا نصف' : 'بیٹا نہ ہونے پر دو یا زائد بیٹیوں کا دو تہائی',
    });
  }

  const fixedSum = fixed.reduce((s, f) => s + f.frac, 0);
  const residue = Math.max(0, 1 - fixedSum);
  let appliedRuleUr = 'عام تقسیمِ فرائض (ذوی الفروض و عصبہ)';

  const shares: HeirShare[] = [];

  if (fixedSum > 1 + 1e-9) {
    // Awl (proportional reduction)
    appliedRuleUr = 'قاعدۂ عَول: مقررہ حصص 1 سے بڑھ گئے اس لیے تمام حصص کو تناسب سے کم کیا گیا۔';
    for (const f of fixed) {
      const ratio = f.frac / fixedSum;
      shares.push({
        heirUr: f.heirUr,
        count: f.count,
        shareFractionLabel: `${f.label} (عَول)`,
        totalPercent: Number((ratio * 100).toFixed(2)),
        totalAmountPkr: Math.round(estate * ratio),
        perPersonAmountPkr: Math.round((estate * ratio) / f.count),
        basisUr: f.basisUr,
      });
    }
  } else {
    // Start with fixed entries
    const baseMap = fixed.map((f) => ({...f, finalFrac: f.frac}));
    let remaining = residue;

    // Asaba Priority 1: Sons & Daughters (2:1)
    if (hasMaleDescendant && remaining > 0) {
      const totalUnits = input.sons * 2 + input.daughters;
      const sonFrac = (remaining * (input.sons * 2)) / totalUnits;
      const dauFrac = (remaining * input.daughters) / totalUnits;
      shares.push({
        heirUr: input.sons === 1 ? 'بیٹا' : `بیٹے (${input.sons})`,
        count: input.sons,
        shareFractionLabel: input.daughters > 0 ? 'عصبہ (2:1)' : 'بقیہ مال (عصبہ)',
        totalPercent: Number((sonFrac * 100).toFixed(2)),
        totalAmountPkr: Math.round(estate * sonFrac),
        perPersonAmountPkr: Math.round((estate * sonFrac) / input.sons),
        basisUr: 'بیٹے کو بیٹی کے مقابلے میں دوگنا حصہ ملتا ہے',
      });
      if (input.daughters > 0) {
        shares.push({
          heirUr: input.daughters === 1 ? 'بیٹی' : `بیٹیاں (${input.daughters})`,
          count: input.daughters,
          shareFractionLabel: 'عصبہ (2:1)',
          totalPercent: Number((dauFrac * 100).toFixed(2)),
          totalAmountPkr: Math.round(estate * dauFrac),
          perPersonAmountPkr: Math.round((estate * dauFrac) / input.daughters),
          basisUr: 'بیٹوں کے ساتھ بطور عصبہ برابر نصف حصہ',
        });
      }
      remaining = 0;
    } else if (fatherAsAsabaOnly && remaining > 0) {
      baseMap.push({
        heirUr: 'والد',
        count: 1,
        frac: remaining,
        finalFrac: remaining,
        label: 'عصبہ (بقیہ)',
        basisUr: 'اولاد نہ ہونے پر والد بطور عصبہ بقیہ پورا ترکہ لیتے ہیں',
      });
      remaining = 0;
    } else if (input.fatherAlive && !hasMaleDescendant && remaining > 0) {
      const fEntry = baseMap.find((x) => x.heirUr === 'والد');
      if (fEntry) {
        fEntry.finalFrac += remaining;
        fEntry.label = '1/6 + بقیہ';
        remaining = 0;
      }
    } else if (!input.fatherAlive && !hasMaleDescendant && siblingsCount > 0 && remaining > 0) {
      // Brothers & Sisters as Asaba (when no father and no son)
      const totalUnits = input.brothers * 2 + input.sisters;
      if (input.brothers > 0) {
        const bFrac = (remaining * (input.brothers * 2)) / totalUnits;
        shares.push({
          heirUr: input.brothers === 1 ? 'بھائی' : `بھائی (${input.brothers})`,
          count: input.brothers,
          shareFractionLabel: 'عصبہ (بقیہ)',
          totalPercent: Number((bFrac * 100).toFixed(2)),
          totalAmountPkr: Math.round(estate * bFrac),
          perPersonAmountPkr: Math.round((estate * bFrac) / input.brothers),
          basisUr: 'والد اور بیٹا نہ ہونے پر بھائی بطور عصبہ وراثت پاتے ہیں',
        });
      }
      if (input.sisters > 0) {
        const sFrac = (remaining * input.sisters) / totalUnits;
        shares.push({
          heirUr: input.sisters === 1 ? 'بہن' : `بہنیں (${input.sisters})`,
          count: input.sisters,
          shareFractionLabel: input.brothers > 0 ? 'عصبہ (2:1)' : 'بقیہ مال',
          totalPercent: Number((sFrac * 100).toFixed(2)),
          totalAmountPkr: Math.round(estate * sFrac),
          perPersonAmountPkr: Math.round((estate * sFrac) / input.sisters),
          basisUr: 'والد اور بیٹا نہ ہونے پر بہن کا شرعی حصہ',
        });
      }
      remaining = 0;
    }

    // Radd (return remaining proportionally to non-spouse fixed heirs if no Asaba exists)
    if (remaining > 1e-6) {
      const raddHeirs = baseMap.filter((x) => !x.isSpouse);
      const raddSum = raddHeirs.reduce((s, x) => s + x.finalFrac, 0);
      if (raddHeirs.length > 0 && raddSum > 0) {
        appliedRuleUr = 'قاعدۂ رَد: بقیہ مال میاں/بیوی کے علاوہ دیگر مقررہ ورثاء میں تناسب سے لوٹایا گیا۔';
        for (const rh of raddHeirs) {
          rh.finalFrac += (rh.finalFrac / raddSum) * remaining;
          rh.label = `${rh.label} + رَد`;
        }
        remaining = 0;
      }
    }

    for (const f of baseMap) {
      shares.unshift({
        heirUr: f.heirUr,
        count: f.count,
        shareFractionLabel: f.label,
        totalPercent: Number((f.finalFrac * 100).toFixed(2)),
        totalAmountPkr: Math.round(estate * f.finalFrac),
        perPersonAmountPkr: Math.round((estate * f.finalFrac) / f.count),
        basisUr: f.basisUr,
      });
    }
  }

  return {estatePkr: Math.round(estate), shares, appliedRuleUr};
}

export interface CurrencyDef {
  code: string;
  labelUr: string;
  symbol: string;
  fallbackPerUsd: number;
}

export const SUPPORTED_CURRENCIES: CurrencyDef[] = [
  {code: 'PKR', labelUr: 'پاکستانی روپیہ', symbol: 'Rs', fallbackPerUsd: 278.5},
  {code: 'USD', labelUr: 'امریکی ڈالر', symbol: '$', fallbackPerUsd: 1},
  {code: 'SAR', labelUr: 'سعودی ریال', symbol: 'SAR', fallbackPerUsd: 3.75},
  {code: 'AED', labelUr: 'اماراتی درہم', symbol: 'AED', fallbackPerUsd: 3.67},
  {code: 'GBP', labelUr: 'برطانوی پاؤنڈ', symbol: '£', fallbackPerUsd: 0.79},
  {code: 'EUR', labelUr: 'یورو', symbol: '€', fallbackPerUsd: 0.92},
  {code: 'CAD', labelUr: 'کینیڈین ڈالر', symbol: 'C$', fallbackPerUsd: 1.38},
  {code: 'AUD', labelUr: 'آسٹریلین ڈالر', symbol: 'A$', fallbackPerUsd: 1.52},
  {code: 'QAR', labelUr: 'قطری ریال', symbol: 'QAR', fallbackPerUsd: 3.64},
  {code: 'KWD', labelUr: 'کویتی دینار', symbol: 'KWD', fallbackPerUsd: 0.307},
  {code: 'OMR', labelUr: 'عمانی ریال', symbol: 'OMR', fallbackPerUsd: 0.385},
  {code: 'INR', labelUr: 'انڈین روپیہ', symbol: '₹', fallbackPerUsd: 84.5},
  {code: 'TRY', labelUr: 'ترک لیرا', symbol: '₺', fallbackPerUsd: 35.1},
  {code: 'CNY', labelUr: 'چینی یوآن', symbol: '¥', fallbackPerUsd: 7.25},
  {code: 'MYR', labelUr: 'ملائیشین رنگٹ', symbol: 'RM', fallbackPerUsd: 4.45},
];

export function convertCurrencyAmount(
  amount: number,
  fromCode: string,
  toCode: string,
  ratesPerUsd: Record<string, number>,
): number {
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  const fromDef = SUPPORTED_CURRENCIES.find((c) => c.code === fromCode);
  const toDef = SUPPORTED_CURRENCIES.find((c) => c.code === toCode);
  const fromRate = ratesPerUsd[fromCode] || fromDef?.fallbackPerUsd || 1;
  const toRate = ratesPerUsd[toCode] || toDef?.fallbackPerUsd || 1;
  const usd = amount / fromRate;
  return Number((usd * toRate).toFixed(toCode === 'KWD' || toCode === 'OMR' ? 3 : 2));
}
