import { type Customer, type CustomerSortField, type SortOrder } from '@calce/types';
import { type WidgetData } from '@/shared/types/widget-data';
import { CustomersTableUiData } from './ui/customers-table-ui-data';
import { CustomersTableUiEmpty } from './ui/customers-table-ui-empty';
import { CustomersTableUiSkeleton } from './ui/customers-table-ui-skeleton';

export interface CustomersTableWidgetProps {
  data: WidgetData<Customer[]>;
  search: string;
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  sortBy: CustomerSortField;
  sortOrder: SortOrder;
  canManage: boolean;
  isRefreshing: boolean;
  onSortChange: (field: CustomerSortField, order: SortOrder) => void;
  onPageChange: (page: number) => void;
  onEdit: (customer: Customer) => void;
  onToggleActive: (customer: Customer) => void;
  onClearSearch: () => void;
}

export function CustomersTableWidget({
  data,
  search,
  onClearSearch,
  ...tableProps
}: CustomersTableWidgetProps) {
  if (data === undefined) return <CustomersTableUiSkeleton />;
  if (data === null) return <CustomersTableUiEmpty search={search} onClearSearch={onClearSearch} />;
  return <CustomersTableUiData customers={data} {...tableProps} />;
}
