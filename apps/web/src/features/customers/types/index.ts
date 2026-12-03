import { type CustomerSortField, type SortOrder, type TaxCondition } from '@calce/types';

export interface CustomersQuery {
  page: number;
  pageSize: number;
  search: string;
  sortBy: CustomerSortField;
  sortOrder: SortOrder;
  isActive?: boolean;
}

export const DEFAULT_CUSTOMERS_QUERY: CustomersQuery = {
  page: 1,
  pageSize: 10,
  search: '',
  sortBy: 'businessName',
  sortOrder: 'asc',
};

export const TAX_CONDITION_LABELS: Record<TaxCondition, string> = {
  RESPONSABLE_INSCRIPTO: 'Responsable inscripto',
  MONOTRIBUTO: 'Monotributo',
  EXENTO: 'Exento',
  CONSUMIDOR_FINAL: 'Consumidor final',
};
