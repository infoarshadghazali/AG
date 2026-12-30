import {
  TOP_10_CAR_BRANDS,
  type CarBrandInfo,
  type CarExteriorInterior,
  type CarModelEntry,
  type CarTechnicalSpecs,
} from './carsCatalogTypes';
import {JAPAN_CARS} from './carsPart1Japan';
import {GERMANY_USA_CARS} from './carsPart2GermanyUSA';
import {KOREA_CHINA_CARS} from './carsPart3KoreaChina';
import {EXTRA_CARS} from './carsPart4Classics';
import {MORE_CARS} from './carsPart5More';
import {EXPANDED_ATOZ_CARS} from './carsPart6ExpandedAtoZ';

export type {CarBrandInfo, CarExteriorInterior, CarModelEntry, CarTechnicalSpecs};
export {TOP_10_CAR_BRANDS};

export const ALL_CARS_CATALOG: CarModelEntry[] = [
  ...JAPAN_CARS,
  ...GERMANY_USA_CARS,
  ...KOREA_CHINA_CARS,
  ...EXTRA_CARS,
  ...MORE_CARS,
  ...EXPANDED_ATOZ_CARS,
];

export function searchCars(query: string, brandId?: string): CarModelEntry[] {
  const q = query.trim().toLowerCase();
  return ALL_CARS_CATALOG.filter((car) => {
    if (brandId && car.brandId !== brandId) return false;
    if (!q) return true;
    return car.searchIndex.includes(q);
  });
}
