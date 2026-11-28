import { DataTable as CollectionDataTable } from "../../../components/data-table/react/data-table";
import type { DataTableProps, DataTableRowBase } from "../../../components/data-table/react/data-table";

export type AppDataTableProps<Row extends DataTableRowBase> = DataTableProps<Row>;

export function AppDataTable<Row extends DataTableRowBase>(props: AppDataTableProps<Row>) {
  return <CollectionDataTable<Row> {...props} />;
}
