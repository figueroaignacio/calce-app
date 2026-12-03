import { type CreateCustomerInput, type Customer } from '@calce/types';
import { useCustomerMutations } from '@/features/customers/hooks/use-customers';
import { CustomerFormUi } from '@/features/customers/ui/customer-form-ui';
import { ApiClientError } from '@/shared/lib/api-client';

function toMessage(error: unknown): string {
  return error instanceof ApiClientError ? error.message : 'No se pudo guardar el cliente';
}

export interface CustomerFormContainerProps {
  /** null para dar de alta uno nuevo. */
  customer: Customer | null;
  onSaved: (message: string) => void;
  onCancel: () => void;
}

export function CustomerFormContainer({ customer, onSaved, onCancel }: CustomerFormContainerProps) {
  const { create, update } = useCustomerMutations();
  const mutation = customer ? update : create;

  function save(values: CreateCustomerInput) {
    if (customer) {
      update.mutate(
        { id: customer.id, changes: values },
        { onSuccess: () => onSaved('Cliente actualizado correctamente') },
      );
      return;
    }

    create.mutate(values, { onSuccess: () => onSaved('Cliente creado correctamente') });
  }

  return (
    <CustomerFormUi
      initial={customer}
      isSubmitting={mutation.isPending}
      errorMessage={mutation.isError ? toMessage(mutation.error) : null}
      onSubmit={save}
      onCancel={onCancel}
    />
  );
}
