import {ALLOPATHY_CATALOG} from '../allopathyCatalog';
import {NewSystemId, SystemRemedy} from '../medicalSystemsTypes';
import {NATUROPATHY_CATALOG} from './naturopathyCatalog';

export const SYSTEM_REMEDIES: Record<NewSystemId, SystemRemedy[]> = {
  allopathy: ALLOPATHY_CATALOG,
  naturopathy: NATUROPATHY_CATALOG,
};
