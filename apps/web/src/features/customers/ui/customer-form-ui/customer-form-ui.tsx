import {
  TAX_CONDITIONS,
  createCustomerSchema,
  type CreateCustomerInput,
  type Customer,
} from '@calce/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoaderCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { type z } from 'zod';
import { TAX_CONDITION_LABELS } from '@/features/customers/types';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';

type CustomerFormValues = z.input<typeof createCustomerSchema>;

// `setValueAs` tambien recibe los valores por defecto, que pueden ser null.
function emptyToNull(value: unknown): string | null {
  return typeof value === 'string' && value.trim() !== '' ? value : null;
}

function digitsOnly(value: unknown): string {
  return typeof value === 'string' ? value.replace(/\D/g, '') : '';
}

export interface CustomerFormUiProps {
  initial: Customer | null;
  isSubmitting: boolean;
  errorMessage: string | null;
  onSubmit: (values: CreateCustomerInput) => void;
  onCancel: () => void;
}

export function CustomerFormUi({
  initial,
  isSubmitting,
  errorMessage,
  onSubmit,
  onCancel,
}: CustomerFormUiProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomerFormValues, unknown, CreateCustomerInput>({
    resolver: zodResolver(createCustomerSchema),
    defaultValues: {
      businessName: initial?.businessName ?? '',
      taxId: initial?.taxId ?? '',
      taxCondition: initial?.taxCondition ?? 'RESPONSABLE_INSCRIPTO',
      email: initial?.email ?? null,
      phone: initial?.phone ?? null,
      address: initial?.address ?? null,
      // Todavia no existe la tabla de listas de precios: no hay nada que elegir.
      priceListId: null,
    },
  });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        void handleSubmit(onSubmit)(event);
      }}
      className="space-y-4 rounded-xl border bg-card p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{initial ? 'Editar cliente' : 'Nuevo cliente'}</h2>
        <span className="text-xs text-muted-foreground">Los campos con * son obligatorios</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="customer-business-name">Razon social *</Label>
          <Input
            id="customer-business-name"
            maxLength={200}
            aria-invalid={Boolean(errors.businessName)}
            {...register('businessName')}
          />
          {errors.businessName ? (
            <p className="text-xs text-destructive">{errors.businessName.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="customer-tax-id">CUIT (11 digitos, sin guiones) *</Label>
          <Input
            id="customer-tax-id"
            inputMode="numeric"
            maxLength={13}
            aria-invalid={Boolean(errors.taxId)}
            {...register('taxId', { setValueAs: digitsOnly })}
          />
          {errors.taxId ? <p className="text-xs text-destructive">{errors.taxId.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="customer-tax-condition">Condicion frente al IVA *</Label>
          <select
            id="customer-tax-condition"
            className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
            {...register('taxCondition')}
          >
            {TAX_CONDITIONS.map((condition) => (
              <option key={condition} value={condition}>
                {TAX_CONDITION_LABELS[condition]}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="customer-email">Correo electronico</Label>
          <Input
            id="customer-email"
            type="email"
            aria-invalid={Boolean(errors.email)}
            {...register('email', { setValueAs: emptyToNull })}
          />
          {errors.email ? <p className="text-xs text-destructive">{errors.email.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="customer-phone">Telefono</Label>
          <Input
            id="customer-phone"
            maxLength={40}
            {...register('phone', { setValueAs: emptyToNull })}
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="customer-address">Direccion</Label>
          <Input
            id="customer-address"
            maxLength={200}
            {...register('address', { setValueAs: emptyToNull })}
          />
        </div>
      </div>
      {errorMessage ? (
        <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {errorMessage}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <LoaderCircle className="animate-spin" aria-hidden /> : null}
          Guardar cliente
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
