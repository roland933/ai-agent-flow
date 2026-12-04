
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { DataTableProps } from "@/features/ui/table/types/data-table";

export default function DataTable<T>({
  columns,
  data,
  getRowId,
  className,
  tableClassName,
  headerClassName,
  rowClassName,
  cellClassName,
  onRowClick,
}: DataTableProps<T>) {
  return (
    <div
      className={[
        "overflow-x-auto rounded-2xl border border-border bg-card/20 backdrop-blur-sm",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        className ?? "",
      ].join(" ")}
    >
      <Table className={tableClassName}>
        <TableHeader>
          <TableRow
            className={[
              "border-b border-border hover:bg-transparent",
              headerClassName ?? "",
            ].join(" ")}
          >
            {columns.map((column) => (
              <TableHead
                key={String(column.key)}
                className={[
                  "h-11 px-5 text-sm font-medium text-card-foreground",
                  column.className ?? "",
                ].join(" ")}
              >
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((row) => (
            <TableRow
              key={getRowId(row)}
              onClick={() => onRowClick?.(row)}
              className={[
                "border-b border-border transition-colors",
                "hover:bg-primary/5",
                "last:border-b-0",
                onRowClick ? "cursor-pointer" : "",
                rowClassName ?? "",
              ].join(" ")}
            >
              {columns.map((column) => (
                <TableCell
                  key={String(column.key)}
                  className={[
                    "px-5 py-3.5 text-sm text-muted-foreground",
                    cellClassName ?? "",
                    column.className ?? "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {column.cell
                    ? column.cell(row)
                    : String(row[column.key] ?? "—")}
                </TableCell>
              ))}
            </TableRow>
          ))}

          {data.length === 0 && (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columns.length}
                className="h-24 text-center text-sm text-muted-foreground"
              >
                No results found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
