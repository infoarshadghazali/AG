import {ALLO_PART_1} from './allopathyPart1';
import {ALLO_PART_2} from './allopathyPart2';
import {ALLO_PART_3} from './allopathyPart3';
import {ALLO_PART_4} from './allopathyPart4';
import {ALLO_PART_5} from './allopathyPart5';
import {ALLO_PART_6} from './allopathyPart6';
import {ALLO_PART_7} from './allopathyPart7';
import {ALLO_PART_8} from './allopathyPart8';
import {ALLO_PART_9} from './allopathyPart9';
import {AlloDrugRow, rowToSystemRemedy} from './allopathyTypes';
import {SystemRemedy} from './medicalSystemsTypes';

function dedupeAllopathyRows(rows: AlloDrugRow[]): AlloDrugRow[] {
  const seenIds = new Set<string>();
  const seenGenerics = new Set<string>();
  const out: AlloDrugRow[] = [];
  for (const row of rows) {
    const idKey = row.id.trim().toLowerCase();
    const genKey = row.genericEn.trim().toLowerCase();
    if (seenIds.has(idKey) || seenGenerics.has(genKey)) continue;
    seenIds.add(idKey);
    seenGenerics.add(genKey);
    out.push(row);
  }
  return out;
}

export const ALLOPATHY_ROWS: AlloDrugRow[] = dedupeAllopathyRows([
  ...ALLO_PART_1,
  ...ALLO_PART_2,
  ...ALLO_PART_3,
  ...ALLO_PART_4,
  ...ALLO_PART_5,
  ...ALLO_PART_6,
  ...ALLO_PART_7,
  ...ALLO_PART_8,
  ...ALLO_PART_9,
]);

export const ALLOPATHY_CATALOG: SystemRemedy[] = ALLOPATHY_ROWS.map(rowToSystemRemedy);
