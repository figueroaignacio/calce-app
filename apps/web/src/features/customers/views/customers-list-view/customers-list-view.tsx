import { type Customer } from '@calce/types';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { CustomerFormContainer } from '@/features/customers/containers/customer-form-container';
import { CustomersTableContainer } from '@/features/customers/containers/customers-table-container';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { useDebouncedValue } from '@/shared/hooks/use-debounced-value';

type StatusFilter = 'all' | 'active' | 'inactive';

const STATUS_FILTERS: Record<StatusFilter, boolean | undefined> = {
  all: undefined,
  active: true,
  inactive: false,
};

function isStatusFilter(value: string): value is StatusFilter {
  return Object.hasOwn(STATUS_FILTERS, value);
}

/**
 * El formulario y la tabla comparten el cliente en edicion y el aviso de la
 * ultima operacion, por eso ese estado vive en la view y no en un container.
 */
export function CustomersListView() {
  const { user } = useAuth();
  const canManage = user?.role === 'ADMIN';
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [editing, setEditing] = useState<{ customer: Customer | null } | null>(null);
  const [message, setMessage] = useState('');
  const debouncedSearch = useDebouncedValue(search);

  function openForm(customer: Customer | null) {
    setEditing({ customer });
    setMessage('');
  }

  return (
    <section className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">Clientes</h1>
          <p className="text-sm text-muted-foreground">
            Datos comerciales y fiscales de los clientes.
          </p>
        </div>
        {canManage ? (
          <Button
            type="button"
            onClick={() => {
              openForm(null);
            }}
          >
            Nuevo cliente
          </Button>
        ) : null}
      </header>

      {canManage && editing ? (
        <CustomerFormContainer
          key={editing.customer?.id ?? 'new'}
          customer={editing.customer}
          onSaved={(savedMessage) => {
            setEditing(null);
            setMessage(savedMessage);
          }}
          onCancel={() => {
            setEditing(null);
          }}
        />
      ) : null}

      {message ? (
        <p role="status" className="text-sm">
          {message}
        </p>
      ) : null}

      <div className="flex flex-wrap items-end gap-3">
        <div className="relative min-w-64 max-w-md flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            aria-label="Buscar clientes"
            placeholder="Razon social, CUIT o correo..."
            className="pl-9"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
            }}
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="customer-status-filter" className="block text-xs text-muted-foreground">
            Estado
          </label>
          <select
            id="customer-status-filter"
            value={status}
            onChange={(event) => {
              if (isStatusFilter(event.target.value)) setStatus(event.target.value);
            }}
            className="flex h-9 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="all">Todos</option>
            <option value="active">Activos</option>
            <option value="inactive">Inactivos</option>
          </select>
        </div>
      </div>

      <CustomersTableContainer
        search={debouncedSearch}
        isActive={STATUS_FILTERS[status]}
        canManage={canManage}
        onClearSearch={() => {
          setSearch('');
        }}
        onEdit={openForm}
        onNotify={setMessage}
      />
    </section>
  );
}
