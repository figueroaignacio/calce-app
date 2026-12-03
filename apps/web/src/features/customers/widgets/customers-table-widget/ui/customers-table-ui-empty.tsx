import { Users } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';

export interface CustomersTableUiEmptyProps {
  search: string;
  onClearSearch: () => void;
}

export function CustomersTableUiEmpty({ search, onClearSearch }: CustomersTableUiEmptyProps) {
  const hasSearch = search.trim().length > 0;

  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-card px-6 py-16 text-center">
      <div className="flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Users className="size-5" aria-hidden />
      </div>
      <p className="text-sm font-medium">
        {hasSearch
          ? `Ningun cliente coincide con "${search}"`
          : 'Todavia no hay clientes para mostrar'}
      </p>
      {hasSearch ? (
        <Button variant="outline" size="sm" onClick={onClearSearch}>
          Limpiar busqueda
        </Button>
      ) : null}
    </div>
  );
}
