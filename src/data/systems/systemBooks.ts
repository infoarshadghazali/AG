import {NewSystemId, SystemBook} from '../medicalSystemsTypes';
import {ALLOPATHY_BOOKS_250} from './booksAllopathy';
import {NATUROPATHY_BOOKS_250} from './booksNaturopathy';

export const SYSTEM_BOOKS: Record<NewSystemId, SystemBook[]> = {
  allopathy: ALLOPATHY_BOOKS_250,
  naturopathy: NATUROPATHY_BOOKS_250,
};
