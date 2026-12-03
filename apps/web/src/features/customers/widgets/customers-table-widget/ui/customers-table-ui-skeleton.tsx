import { Skeleton } from '@/shared/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/components/ui/table';

const COLUMN_WIDTHS = ['w-full', 'w-24', 'w-28', 'w-40', 'w-16', 'w-32'];
const PLACEHOLDER_ROWS = 8;

export function CustomersTableUiSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-card" aria-busy="true" aria-live="polite">
      <Table>
        <TableHeader>
          <TableRow>
            {COLUMN_WIDTHS.map((width) => (
              <TableHead key={width}>
                <Skeleton className="h-3 w-16" />
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: PLACEHOLDER_ROWS }, (_, index) => index).map((rowIndex) => (
            <TableRow key={rowIndex}>
              {COLUMN_WIDTHS.map((width) => (
                <TableCell key={width}>
                  <Skeleton className={`h-4 ${width}`} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <span className="sr-only">Cargando clientes</span>
    </div>
  );
}
