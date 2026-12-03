import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CustomerFormUi } from './customer-form-ui';

function renderForm(onSubmit = vi.fn()) {
  render(
    <CustomerFormUi
      initial={null}
      isSubmitting={false}
      errorMessage={null}
      onSubmit={onSubmit}
      onCancel={vi.fn()}
    />,
  );
  return onSubmit;
}

function fill(businessName: string, taxId: string) {
  fireEvent.change(screen.getByLabelText('Razon social *'), { target: { value: businessName } });
  fireEvent.change(screen.getByLabelText('CUIT (11 digitos, sin guiones) *'), {
    target: { value: taxId },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Guardar cliente' }));
}

describe('CustomerFormUi', () => {
  it('rechaza el CUIT con digito verificador incorrecto', async () => {
    const onSubmit = renderForm();
    fill('Repuestos Sur', '20329642331');
    expect(await screen.findByText(/digito verificador/)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('envia el CUIT sin guiones y los campos vacios como null', async () => {
    const onSubmit = renderForm();
    fill('Repuestos Sur', '20-32964233-0');
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          taxId: '20329642330',
          businessName: 'Repuestos Sur',
          email: null,
          priceListId: null,
        }),
        expect.anything(),
      );
    });
  });
});
