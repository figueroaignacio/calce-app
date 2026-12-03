import { type Customer, type CustomerSortField, type SortOrder } from '@calce/types';
import { useState } from 'react';
import { useCustomerMutations, useCustomers } from '@/features/customers/hooks/use-customers';
import { DEFAULT_CUSTOMERS_QUERY, type CustomersQuery } from '@/features/customers/types';
import { CustomersTableWidget } from '@/features/customers/widgets/customers-table-widget';
import { type WidgetData } from '@/shared/types/widget-data';

export interface CustomersTableContainerProps {
  search: string;
  isActive?: boolean;
  canManage: boolean;
  onClearSearch: () => void;
  onEdit: (customer: Customer) => void;
  onNotify: (message: string) => void;
}

export function CustomersTableContainer({
  search,
  isActive,
  canManage,
  onClearSearch,
  onEdit,
  onNotify,
}: CustomersTableContainerProps) {
  const [page, setPage] = useState(DEFAULT_CUSTOMERS_QUERY.page);
  const [sortBy, setSortBy] = useState<CustomerSortField>(DEFAULT_CUSTOMERS_QUERY.sortBy);
  const [sortOrder, setSortOrder] = useState<SortOrder>(DEFAULT_CUSTOMERS_QUERY.sortOrder);

  // Un filtro nuevo cambia el universo de resultados: quedarse en una pagina
  // alta mostraria una tabla vacia. Se corrige en el render, como en products.
  const [lastFilters, setLastFilters] = useState({ search, isActive });

  if (lastFilters.search !== search || lastFilters.isActive !== isActive) {
    setLastFilters({ search, isActive });
    setPage(1);
  }

  const query: CustomersQuery = {
    ...DEFAULT_CUSTOMERS_QUERY,
    page,
    sortBy,
    sortOrder,
    search,
    isActive,
  };
  const { data, isLoading, isFetching } = useCustomers(query);
  const { update, deactivate } = useCustomerMutations();

  function toggleActive(customer: Customer) {
    if (customer.isActive) {
      if (!window.confirm(`Dar de baja a ${customer.businessName}?`)) return;
      deactivate.mutate(customer.id, {
        onSuccess: () => onNotify('Cliente desactivado correctamente'),
        onError: () => onNotify('No se pudo desactivar el cliente'),
      });
      return;
    }

    update.mutate(
      { id: customer.id, changes: { isActive: true } },
      {
        onSuccess: () => onNotify('Cliente reactivado correctamente'),
        onError: () => onNotify('No se pudo reactivar el cliente'),
      },
    );
  }

  const widgetData: WidgetData<Customer[]> = isLoading
    ? undefined
    : !data || data.items.length === 0
      ? null
      : data.items;

  return (
    <CustomersTableWidget
      data={widgetData}
      search={search}
      page={page}
      pageSize={query.pageSize}
      totalItems={data?.meta.total ?? 0}
      totalPages={data?.meta.totalPages ?? 0}
      sortBy={sortBy}
      sortOrder={sortOrder}
      canManage={canManage}
      isRefreshing={isFetching && !isLoading}
      onSortChange={(field, order) => {
        setSortBy(field);
        setSortOrder(order);
        setPage(1);
      }}
      onPageChange={setPage}
      onEdit={onEdit}
      onToggleActive={toggleActive}
      onClearSearch={onClearSearch}
    />
  );
}
