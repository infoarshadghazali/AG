import {NewSystemId, SystemFormula} from '../medicalSystemsTypes';
import {NATUROPATHY_FORMULAS} from './naturopathyFormulas';

// NOTE: Allopathy has NO formulas/combinations (standalone medicines only).
// Naturopathy ALWAYS provides 1 DIY homemade preparation formula.
export const SYSTEM_FORMULAS: Record<NewSystemId, SystemFormula[]> = {
  allopathy: [],
  naturopathy: NATUROPATHY_FORMULAS,
};
