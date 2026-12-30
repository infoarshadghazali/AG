import {
  TOP_10_MOBILE_BRANDS,
  type MobileBrandInfo,
  type MobileModelEntry,
} from './mobilesCatalogTypes';
import {TOP3_MOBILES} from './mobilesPart1TopThree';
import {BRANDS4TO7_MOBILES} from './mobilesPart2Brands4to7';
import {BRANDS8TO10_MOBILES} from './mobilesPart3Brands8to10';
import {EXPANDED_ATOZ_MOBILES} from './mobilesPart4ExpandedAtoZ';

export type {MobileBrandInfo, MobileModelEntry};
export {TOP_10_MOBILE_BRANDS};

export const ALL_MOBILES_CATALOG: MobileModelEntry[] = [
  ...TOP3_MOBILES,
  ...BRANDS4TO7_MOBILES,
  ...BRANDS8TO10_MOBILES,
  ...EXPANDED_ATOZ_MOBILES,
];

export function searchMobiles(query: string, brandId?: string): MobileModelEntry[] {
  const q = query.trim().toLowerCase();
  return ALL_MOBILES_CATALOG.filter((mob) => {
    if (brandId && mob.brandId !== brandId) return false;
    if (!q) return true;
    return mob.searchIndex.includes(q);
  });
}
