import { Table } from "@tanstack/react-table";
import { Input } from "../ui/input";
import { Search } from "lucide-react";

interface DataTablePaginationProps<TData> {
  table: Table<TData>;
  searchBy: string;
}

export function DataTableSearch<TData>({
  table,
  searchBy,
}: DataTablePaginationProps<TData>) {
  return (
    <div className="relative">
      <Search className="absolute size-4 left-2.5 top-2.5" />
      <Input
        placeholder={`Search by ${searchBy.toLocaleLowerCase()}`}
        value={(table.getColumn(searchBy)?.getFilterValue() as string) ?? ""}
        onChange={(event) =>
          table.getColumn(searchBy)?.setFilterValue(event.target.value)
        }
        className="max-w-sm pl-8"
      />
    </div>
  );
}
