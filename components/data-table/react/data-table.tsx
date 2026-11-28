/**
 * Component: Data Table
 * Design system: IBM Carbon Design System (building-blocks/core/components/data-table)
 * Logic: TanStack Table v9 — search, filtering, sorting, row selection and row
 *        expansion are all delegated to @tanstack/react-table; this component owns
 *        the Carbon look, toolbar plugins and markup only.
 * Variants: default | selectable | batch-actions | expandable | parent-child | search |
 *           filters | sortable | zebra | sticky-header | client-mode | server-mode | xs/sm/md/lg
 * Usage:
 *  - Plug the toolbar: `searchValue`/`onSearchChange`, `filters`/`filterValues`/`onFilterChange`
 *    (rendered as collection MultiSelects), and `actions` (any ReactNode, e.g. collection Buttons).
 *  - `selectable` adds a selection column with a select-all header checkbox; while rows are
 *    selected a batch action bar replaces the toolbar (`batchActions`). Selection cascades
 *    from parent rows to descendants (TanStack `enableSubRowSelection`).
 *  - Rows with `children` render as parent rows with nested, indented child rows
 *    (TanStack `getSubRows`); rows with `expandedContent`/`renderExpanded` render a
 *    collapsible detail row (TanStack `getRowCanExpand`).
 *  - `mode="client"` (default) filters/sorts in the browser via TanStack row models.
 *    `mode="server"` sets `manualFiltering`/`manualSorting` — the table only reports
 *    `onSearchChange`/`onFilterChange`/`onSortingChange` and renders the rows it is given,
 *    so a backend can own the data pipeline. Pair with `loading` for pending requests.
 *  - Columns with `sortValue` are sortable; filter definitions match column ids against
 *    the column's accessor value.
 */
import { useMemo, useRef, useState, type ReactNode } from "react";
import {
  columnFilteringFeature,
  createExpandedRowModel,
  createFilteredRowModel,
  createSortedRowModel,
  filterFn_includesString,
  functionalUpdate,
  globalFilteringFeature,
  rowExpandingFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_text,
  tableFeatures,
  useTable,
  type ColumnDef,
  type ColumnFiltersState,
  type ExpandedState,
  type FilterFn,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table";
import { Checkbox } from "../../checkbox/react/checkbox";
import { MultiSelect } from "../../multi-select/react/multi-select";
import { SearchIcon } from "../../icons/react/search-icon";
import { ChevronDownIcon } from "../../icons/react/chevron-down-icon";
import { CloseIcon } from "../../icons/react/close-icon";
import { Pagination } from "../../paginations/react/pagination";
import { FilterIcon } from "../../icons/react/node-icons";

export type DataTableSortDirection = "asc" | "desc";
export type DataTableSortState = { key: string; direction: DataTableSortDirection } | null;

/**
 * Base shape every table row must satisfy. The `Record<string, any>` intersection
 * keeps rows compatible with TanStack's `RowData` constraint.
 */
export type DataTableRowBase = {
  id: string;
  /** Child rows rendered (indented) when this parent row is expanded. */
  children?: DataTableRowBase[];
  /** Collapsible detail content shown under this row while it is expanded. */
  expandedContent?: ReactNode;
} & Record<string, any>;

export interface DataTableColumn<Row> {
  key: string;
  header: ReactNode;
  render?: (row: Row) => ReactNode;
  /** When provided, the column header becomes sortable and its value is used for sorting/filtering. */
  sortValue?: (row: Row) => string | number;
  align?: "start" | "center" | "end";
  className?: string;
}

export interface DataTableFilterDef {
  /** Must match a column `key`; the column's accessor value is matched against the selection. */
  id: string;
  label: string;
  placeholder?: string;
  options: { value: string; label: string }[];
}

export interface DataTableProps<Row extends DataTableRowBase> {
  columns: DataTableColumn<Row>[];
  rows: Row[];
  /** "client" filters/sorts rows with TanStack row models; "server" reports changes and renders the given rows. */
  mode?: "client" | "server";
  /** Shows skeleton rows while a (server) request is pending. */
  loading?: boolean;
  title?: string;
  description?: string;
  /** Row density. */
  size?: "xs" | "sm" | "md" | "lg";
  zebra?: boolean;
  stickyHeader?: boolean;
  maxHeight?: string;
  /** Adds a selection column with a select-all header checkbox. */
  selectable?: boolean;
  selectedIds?: string[];
  defaultSelectedIds?: string[];
  onSelectionChange?: (selectedIds: string[]) => void;
  /** Shown in the batch action bar while rows are selected. */
  batchActions?: ReactNode;
  batchActionLabel?: (count: number) => string;
  /** Enables the expand/collapse column. Defaults to on when any row is expandable. */
  expandable?: boolean;
  renderExpanded?: (row: Row) => ReactNode;
  defaultExpandedIds?: string[];
  /** Toolbar search. Provide `searchableText` for a client-mode whole-row search. */
  searchValue?: string;
  defaultSearchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  searchableText?: (row: Row) => string;
  /** Toolbar filters, rendered as collection MultiSelects. */
  filters?: DataTableFilterDef[];
  filterValues?: Record<string, string[]>;
  onFilterChange?: (filterId: string, selectedValues: string[]) => void;
  /** Toolbar sorting state (`{ key, direction }` or null for unsorted). */
  sorting?: DataTableSortState;
  defaultSorting?: DataTableSortState;
  onSortingChange?: (sorting: DataTableSortState) => void;
  /** Buttons/controls rendered on the right side of the toolbar. */
  actions?: ReactNode;
  /** Shown when no rows match search/filters. */
  emptyState?: ReactNode;
  /** Pages top-level rows with the Pagination footer. Defaults to on in client mode. */
  pagination?: boolean;
  defaultPageSize?: number;
  pageSizes?: number[];
  className?: string;
}

const sizeConfig = {
  xs: { row: "h-6", text: "text-xs", header: "h-6" },
  sm: { row: "h-8", text: "text-xs", header: "h-8" },
  md: { row: "h-12", text: "text-sm", header: "h-12" },
  lg: { row: "h-16", text: "text-base", header: "h-16" },
} as const;

const depthPadding = ["pl-4", "pl-10", "pl-16", "pl-22", "pl-28"] as const;
const maxDepthIndex = depthPadding.length - 1;

/**
 * TanStack feature set for everything this table needs: filtering (column +
 * global), sorting, expansion and selection, plus the row models that run the
 * client-side pipeline. Registered once at module scope and reused by every
 * table instance.
 */
const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowExpandingFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  expandedRowModel: createExpandedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic, text: sortFn_text },
});

/** Matches a row's column value against a MultiSelect string[] selection. */
function createMultiSelectFilter<
  Row extends DataTableRowBase & Record<string, any>,
>(): FilterFn<typeof features, Row> {
  const filterFn: FilterFn<typeof features, Row> = (row, columnId, filterValue) => {
    if (!Array.isArray(filterValue) || filterValue.length === 0) return true;
    return filterValue.map(String).includes(String(row.getValue(columnId)));
  };
  filterFn.autoRemove = (value) => !Array.isArray(value) || value.length === 0;
  return filterFn;
}

export function DataTable<Row extends DataTableRowBase>({
  columns,
  rows,
  mode = "client",
  loading = false,
  title,
  description,
  size = "md",
  zebra = false,
  stickyHeader = false,
  maxHeight,
  selectable = false,
  selectedIds,
  defaultSelectedIds,
  onSelectionChange,
  batchActions,
  batchActionLabel = (count) => `${count} ${count === 1 ? "item" : "items"} selected`,
  expandable,
  renderExpanded,
  defaultExpandedIds,
  searchValue,
  defaultSearchValue = "",
  onSearchChange,
  searchPlaceholder = "Search",
  searchableText,
  filters,
  filterValues,
  onFilterChange,
  sorting,
  defaultSorting,
  onSortingChange,
  actions,
  emptyState,
  pagination = mode === "client",
  defaultPageSize = 10,
  pageSizes,
  className = "",
}: DataTableProps<Row>) {
  const config = sizeConfig[size];
  const searchInputRef = useRef<HTMLInputElement>(null);
  const isServerMode = mode === "server";
  const [page, setPage] = useState(1);
  const [currentPageSize, setCurrentPageSize] = useState(defaultPageSize);

  // --- Search → TanStack globalFilter (React-owned state) --------------------
  const [innerSearch, setInnerSearch] = useState(defaultSearchValue);
  const isSearchControlled = searchValue !== undefined;
  const search = isSearchControlled ? searchValue : innerSearch;
  const handleGlobalFilterChange = (updater: unknown) => {
    const next = String(functionalUpdate(updater as never, search) ?? "");
    if (!isSearchControlled) setInnerSearch(next);
    setPage(1);
    onSearchChange?.(next);
  };

  // --- Sorting → TanStack sorting (React-owned state) -------------------------
  const [innerSorting, setInnerSorting] = useState<DataTableSortState>(defaultSorting ?? null);
  const effectiveSorting = sorting !== undefined ? sorting : innerSorting;
  const sortingState: SortingState = effectiveSorting
    ? [{ id: effectiveSorting.key, desc: effectiveSorting.direction === "desc" }]
    : [];
  const handleSortingChange = (updater: unknown) => {
    const next = functionalUpdate(updater as never, sortingState);
    const nextPublic: DataTableSortState =
      next.length > 0
        ? { key: next[0].id, direction: next[0].desc ? "desc" : "asc" }
        : null;
    if (sorting === undefined) setInnerSorting(nextPublic);
    onSortingChange?.(nextPublic);
  };

  // --- Filters → TanStack columnFilters (React-owned state) -------------------
  const [innerFilterValues, setInnerFilterValues] = useState<Record<string, string[]>>({});
  const isFilterControlled = filterValues !== undefined;
  const effectiveFilterValues = isFilterControlled ? filterValues : innerFilterValues;
  const filterValuesKey = JSON.stringify(effectiveFilterValues);
  const columnFilters: ColumnFiltersState = useMemo(
    () =>
      Object.entries(JSON.parse(filterValuesKey) as Record<string, string[]>)
        .filter(([, value]) => Array.isArray(value) && value.length > 0)
        .map(([id, value]) => ({ id, value })),
    [filterValuesKey],
  );
  const handleColumnFiltersChange = (updater: unknown) => {
    const next = functionalUpdate(updater as never, columnFilters) as ColumnFiltersState;
    const nextRecord: Record<string, string[]> = {};
    for (const filter of filters ?? []) nextRecord[filter.id] = [];
    for (const entry of next) {
      if (Array.isArray(entry.value)) nextRecord[entry.id] = entry.value.map(String);
    }
    for (const id of Object.keys(nextRecord)) {
      const previous = JSON.stringify(effectiveFilterValues[id] ?? []);
      if (previous !== JSON.stringify(nextRecord[id])) onFilterChange?.(id, nextRecord[id]);
    }
    if (!isFilterControlled) setInnerFilterValues(nextRecord);
    setPage(1);
  };

  // --- Selection → TanStack rowSelection (React-owned state) ------------------
  const [innerSelection, setInnerSelection] = useState<RowSelectionState>(() =>
    Object.fromEntries((defaultSelectedIds ?? []).map((id) => [id, true])),
  );
  const rowSelection: RowSelectionState = selectedIds
    ? Object.fromEntries(selectedIds.map((id) => [id, true]))
    : innerSelection;
  const handleRowSelectionChange = (updater: unknown) => {
    const next = functionalUpdate(updater as never, rowSelection);
    if (selectedIds === undefined) setInnerSelection(next);
    onSelectionChange?.(
      Object.keys(next).filter((id) => next[id]),
    );
  };

  // --- Expansion → TanStack expanded (React-owned state) ----------------------
  const [expanded, setExpanded] = useState<ExpandedState>(() =>
    Object.fromEntries((defaultExpandedIds ?? []).map((id) => [id, true])),
  );

  // --- TanStack columns (public API → ColumnDef) -------------------------------
  const tanstackColumns = useMemo<ColumnDef<typeof features, Row>[]>(() => {
    const multiSelectFilter = createMultiSelectFilter<Row>();
    return columns.map((column) => {
      return {
        id: column.key,
        header: () => column.header,
        accessorFn: column.sortValue ?? ((row: Row) => (row as Record<string, unknown>)[column.key]),
        enableSorting: Boolean(column.sortValue),
        filterFn: multiSelectFilter,
      } as ColumnDef<typeof features, Row>;
    });
  }, [columns]);

  const anyExpandable =
    renderExpanded !== undefined ||
    rows.some((row) => (row.children && row.children.length > 0) || row.expandedContent);
  const showExpandColumn = expandable ?? anyExpandable;

  const table = useTable({
    features,
    columns: tanstackColumns,
    data: rows,
    getRowId: (row) => row.id,
    getSubRows: (row) => (row.children ?? undefined) as readonly Row[] | undefined,
    getRowCanExpand: (row) =>
      Boolean(
        (row.original.children && row.original.children.length > 0) ||
        row.original.expandedContent ||
        renderExpanded,
      ),
    globalFilterFn: searchableText
      ? ((row, _columnId, filterValue) =>
        searchableText(row.original)
          .toLowerCase()
          .includes(String(filterValue ?? "").toLowerCase())) as FilterFn<typeof features, Row>
      : undefined,
    manualFiltering: isServerMode,
    manualSorting: isServerMode,
    state: {
      globalFilter: search,
      sorting: sortingState,
      columnFilters,
      rowSelection,
      expanded,
    },
    onGlobalFilterChange: handleGlobalFilterChange,
    onSortingChange: handleSortingChange,
    onColumnFiltersChange: handleColumnFiltersChange,
    onRowSelectionChange: handleRowSelectionChange,
    onExpandedChange: setExpanded,
  });

  // --- Derived toolbar/table data ---------------------------------------------
  const visibleRows = table.getRowModel().rows;
  const topLevelCount = visibleRows.reduce((count, row) => (row.depth === 0 ? count + 1 : count), 0);
  const totalPages = Math.max(1, Math.ceil(topLevelCount / currentPageSize));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * currentPageSize;
  const pageEnd = pageStart + currentPageSize;
  let topLevelIndex = -1;
  const pageRows = pagination
    ? visibleRows.filter((row) => {
      if (row.depth === 0) topLevelIndex += 1;
      return topLevelIndex >= pageStart && topLevelIndex < pageEnd;
    })
    : visibleRows;
  const selectedCount = table.getSelectedRowIds().length;
  const totalColumns = columns.length + (selectable ? 1 : 0) + (showExpandColumn ? 1 : 0);
  const showToolbar = Boolean(
    (searchableText || onSearchChange || isSearchControlled) ||
    (filters && filters.length > 0) ||
    actions ||
    title ||
    description,
  );
  const showBatchBar = selectable && selectedCount > 0;
  const showPagination = pagination && topLevelCount > 0;
  const headerStickyClass = stickyHeader ? "sticky top-0 z-10 bg-accent" : "";
  const alignClass = { start: "text-left", center: "text-center", end: "text-right" };

  const renderRow = (row: (typeof visibleRows)[number], index: number): ReactNode => {
    const original = row.original;
    const rowSelected = row.getIsSelected() || row.getIsAllSubRowsSelected();
    const rowIndeterminate = !row.getIsSelected() && row.getIsSomeSelected();
    const canExpand = row.getCanExpand();
    const isExpanded = row.getIsExpanded();

    const backgroundClass = rowSelected
      ? "bg-accent"
      : zebra && index % 2 === 1
        ? "bg-surface"
        : "bg-bg";

    const rowNode = (
      <tr
        key={row.id}
        aria-expanded={canExpand ? isExpanded : undefined}
        className={`group border-b border-accent transition-colors hover:bg-surface-hover ${backgroundClass}`}
      >
        {selectable && (
          <td className={`${config.row} w-10 min-w-10 pl-4 pr-2 align-middle`}>
            <Checkbox
              label=""
              aria-label={`Select row ${row.id}`}
              checked={rowSelected}
              indeterminate={rowIndeterminate}
              onChange={() => row.toggleSelected(undefined, { deselectParents: true })}
            />
          </td>
        )}
        {showExpandColumn && (
          <td className={`${config.row} w-10 min-w-10 px-0 align-middle`}>
            {canExpand ? (
              <button
                type="button"
                aria-label={`${isExpanded ? "Collapse" : "Expand"} row ${row.id}`}
                aria-expanded={isExpanded}
                onClick={row.getToggleExpandedHandler()}
                className="flex h-full w-10 items-center justify-center transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronDownIcon
                  className={`h-4 w-4 text-light transition-transform duration-150 ${isExpanded ? "" : "-rotate-90"
                    }`}
                />
              </button>
            ) : null}
          </td>
        )}
        {columns.map((column, columnIndex) => (
          <td
            key={column.key}
            className={`${config.row} ${config.text} ${alignClass[column.align ?? "start"]} ${columnIndex === 0
                ? `${depthPadding[Math.min(row.depth, maxDepthIndex)]} pr-4`
                : "px-4"
              } align-middle ${column.className ?? ""}`}
          >
            {column.render
              ? column.render(original)
              : String((original as Record<string, unknown>)[column.key] ?? "")}
          </td>
        ))}
      </tr>
    );

    if (!isExpanded) return rowNode;

    const detail = original.expandedContent ?? (renderExpanded ? renderExpanded(original) : null);
    if (!detail) return rowNode;
    return (
      <>
        {rowNode}
        <tr key={`${row.id}-expanded`} className="border-b border-accent bg-bg">
          <td colSpan={totalColumns} className="px-4 py-4">
            <div className={depthPadding[Math.min(row.depth, maxDepthIndex)]}>{detail}</div>
          </td>
        </tr>
      </>
    );
  };

  return (
    <div className={`flex flex-col ${className}`}>
      {(title || description) && (
        <div className="flex flex-col gap-1 pb-4">
          {title ? <h3 className="text-xl font-normal text-light">{title}</h3> : null}
          {description ? <p className="text-sm text-subtle">{description}</p> : null}
        </div>
      )}

      {showToolbar && (
        <div className="flex bg-primary min-h-12">
          {showBatchBar ? (
            <div className="w-full flex justify-between h-12 items-center gap-4 px-4 text-sm text-white">
              <p>{batchActionLabel(selectedCount)}</p>
              <div className="ml-auto flex h-full items-center">
                {batchActions}
                <span aria-hidden="true" className="mx-2 h-5 w-px bg-white/40" />
                <button
                  type="button"
                  onClick={() => table.resetRowSelection(true)}
                  className="inline-flex h-full items-center px-4 text-sm text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="flex justify-between w-full flex-wrap gap-x-2 gap-y-2 bg-bg border-t border-x border-gray-300 pr-2">
              {(searchableText || onSearchChange || isSearchControlled) && (
                <div className="flex items-center gap-2 border-b border-transparent bg-surface px-3 transition-colors focus-within:border-primary hover:border-subtle">
                  <SearchIcon className="h-4 w-4 shrink-0 text-muted" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    role="searchbox"
                    aria-label={searchPlaceholder}
                    placeholder={searchPlaceholder}
                    autoComplete="off"
                    value={search}
                    onChange={(event) => handleGlobalFilterChange(event.target.value)}
                    className={`bg-transparent ${config.text} text-light transition-[width] duration-150 placeholder:text-muted focus:w-64 focus:outline-none`}
                  />
                  {search ? (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => {
                        handleGlobalFilterChange("");
                        searchInputRef.current?.focus();
                      }}
                      className="inline-flex h-6 w-6 items-center justify-center text-muted transition-colors hover:text-light focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <CloseIcon className="h-3.5 w-3.5" />
                    </button>
                  ) : null}
                </div>
              )}
              <div className="flex space-x-2">
                {filters?.map((filter) => (
                  <div key={filter.id} className="flex w-[200px] items-center">
                    <MultiSelect
                      label={null}
                      size={size === "lg" ? "md" : "sm"}
                      placeholder={filter.placeholder ?? filter.label}
                      options={filter.options}
                      selected={effectiveFilterValues[filter.id] ?? []}
                      onChange={(selected) =>
                        handleColumnFiltersChange(
                          (previous: ColumnFiltersState) =>
                            previous.some((entry) => entry.id === filter.id)
                              ? previous.map((entry) =>
                                entry.id === filter.id
                                  ? { ...entry, value: selected }
                                  : entry,
                              )
                              : [...previous, { id: filter.id, value: selected }],
                        )
                      }
                    />
                  </div>
                ))}
                {actions ? <div className="flex items-center gap-2 pl-2">{actions}</div> : null}
              </div>
            </div>
          )}
        </div>
      )}

      <div
        className={`overflow-x-auto ${stickyHeader || maxHeight ? "overflow-y-auto" : ""} ${maxHeight ?? ""
          }`}
      >
        <table aria-label={title ?? "Data table"} className="w-full border-collapse">
          <thead>
            <tr className={`${config.header} bg-accent`}>
              {selectable && (
                <th scope="col" className={`${headerStickyClass} w-10 min-w-10 pl-4 pr-2 text-left align-middle`}>
                  <Checkbox
                    label=""
                    aria-label="Select all rows"
                    checked={table.getIsAllRowsSelected()}
                    indeterminate={table.getIsSomeRowsSelected()}
                    onChange={() => table.toggleAllRowsSelected()}
                  />
                </th>
              )}
              {showExpandColumn && (
                <th scope="col" aria-label="Expand rows" className={`${headerStickyClass} w-10 min-w-10`} />
              )}
              {columns.map((column) => {
                const tanstackColumn = table.getColumn(column.key);
                const sortDirection = tanstackColumn?.getIsSorted();
                return (
                  <th
                    key={column.key}
                    scope="col"
                    aria-sort={
                      sortDirection === "asc"
                        ? "ascending"
                        : sortDirection === "desc"
                          ? "descending"
                          : undefined
                    }
                    className={`${config.header} ${config.text} ${headerStickyClass} ${alignClass[column.align ?? "start"]} px-4 align-middle font-semibold text-light ${column.className ?? ""}`}
                  >
                    {tanstackColumn?.getCanSort() ? (
                      <button
                        type="button"
                        onClick={tanstackColumn.getToggleSortingHandler()}
                        className="group inline-flex items-center gap-1 transition-colors hover:text-light focus-visible:outline-2 focus-visible:outline-primary"
                      >
                        {column.header}
                        {sortDirection ? (
                          <ChevronDownIcon
                            className={`h-3.5 w-3.5 ${sortDirection === "asc" ? "rotate-180" : ""}`}
                          />
                        ) : (
                          <ChevronDownIcon className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                        )}
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }, (_, rowIndex) => (
                <tr key={`skeleton-${rowIndex}`} className="border-b border-border">
                  {Array.from({ length: totalColumns }, (_, cellIndex) => (
                    <td key={cellIndex} className={`${config.row} px-4 align-middle`}>
                      <div className="h-4 w-full max-w-32 animate-pulse bg-surface-hover" />
                    </td>
                  ))}
                </tr>
              ))
              : visibleRows.length > 0
                ? pageRows.map((row, index) => renderRow(row, index))
                : (
                  <tr className="border-b border-border">
                    <td colSpan={totalColumns} className="px-4 py-10 text-center">
                      {emptyState ?? (
                        <div className="flex flex-col items-center gap-1">
                          <p className="text-sm font-semibold text-light">No results found</p>
                          <p className="text-xs text-muted">
                            Try adjusting your search or filters.
                          </p>
                        </div>
                      )}
                    </td>
                  </tr>
                )}
          </tbody>
        </table>
      </div>

      {showPagination && (
        <Pagination
          page={currentPage}
          pageSize={currentPageSize}
          totalItems={topLevelCount}
          pageSizes={pageSizes}
          size={size}
          className="border-t border-accent bg-bg"
          onPageChange={setPage}
          onPageSizeChange={(nextSize) => {
            setCurrentPageSize(nextSize);
            setPage(1);
          }}
        />
      )}
    </div>
  );
}

export default DataTable;
