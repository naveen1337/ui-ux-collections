import { useEffect, useMemo, useState } from "react";
import { AppButton } from "../components/app_button";
import { AppDataTable, type AppDataTableProps } from "../components/app_data-table";
import type { DataTableSortState } from "../../../components/data-table/react/data-table";
import { AppTag } from "../components/app_tag";
import { KebabIcon } from "../../../components/icons/react/kebab-icon";
import { AddIcon } from "../../../components/icons/react/add-icon";
import { ErrorIcon } from "../../../components/icons/react/error-icon";

type Person = {
  id: string;
  name: string;
  role: string;
  status: "Active" | "Paused" | "Terminated";
  location: string;
  email?: string;
  startDate?: string;
  children?: Person[];
};

const people: Person[] = [
  {
    id: "platform",
    name: "Platform",
    role: "Team",
    status: "Active",
    location: "Austin",
    children: [
      {
        id: "ana",
        name: "Ana Ferreira",
        role: "Staff engineer",
        status: "Active",
        location: "Austin",
        email: "ana.ferreira@company.com",
        startDate: "2021-03-15",
      },
      {
        id: "lewis",
        name: "Lewis Kane",
        role: "Backend engineer",
        status: "Paused",
        location: "Remote",
        email: "lewis.kane@company.com",
        startDate: "2022-08-01",
      },
      {
        id: "mika",
        name: "Mika Ota",
        role: "SRE",
        status: "Active",
        location: "Tokyo",
        email: "mika.ota@company.com",
        startDate: "2023-01-09",
      },
    ],
  },
  {
    id: "design-systems",
    name: "Design Systems",
    role: "Team",
    status: "Active",
    location: "London",
    children: [
      {
        id: "priya",
        name: "Priya Nair",
        role: "Design lead",
        status: "Active",
        location: "London",
        email: "priya.nair@company.com",
        startDate: "2020-06-22",
      },
      {
        id: "tomas",
        name: "Tomas Beck",
        role: "Frontend engineer",
        status: "Terminated",
        location: "Berlin",
        email: "tomas.beck@company.com",
        startDate: "2019-11-04",
      },
    ],
  },
  {
    id: "growth",
    name: "Growth",
    role: "Team",
    status: "Paused",
    location: "New York",
    children: [
      {
        id: "sara",
        name: "Sara Idris",
        role: "Product manager",
        status: "Active",
        location: "New York",
        email: "sara.idris@company.com",
        startDate: "2022-02-14",
      },
    ],
  },
  {
    id: "dana",
    name: "Dana Whitfield",
    role: "Contractor",
    status: "Active",
    location: "Remote",
    email: "dana.whitfield@contractor.io",
    startDate: "2025-04-01",
  },
];

const statusColors = {
  Active: "green",
  Paused: "yellow",
  Terminated: "red",
} as const;

const columns: AppDataTableProps<Person>["columns"] = [
  {
    key: "name",
    header: "Name",
    sortValue: (row) => row.name,
  },
  { key: "role", header: "Role", sortValue: (row) => row.role },
  {
    key: "status",
    header: "Status",
    sortValue: (row) => row.status,
    render: (row) => <AppTag kind="read-only" color={statusColors[row.status]}>{row.status}</AppTag>,
  },
  { key: "location", header: "Location", sortValue: (row) => row.location },
  {
    key: "actions",
    header: "",
    align: "end",
    render: () => (
      <AppButton
        kind="ghost"
        size="sm"
        iconOnly
        icon={<KebabIcon className="h-4 w-4" />}
        aria-label="Row actions"
      />
    ),
  },
];

const statusFilter = {
  id: "status",
  label: "Status",
  placeholder: "Status",
  options: [
    { value: "Active", label: "Active" },
    { value: "Paused", label: "Paused" },
    { value: "Terminated", label: "Terminated" },
  ],
};

const locationFilter = {
  id: "location",
  label: "Location",
  placeholder: "Location",
  options: [
    { value: "Austin", label: "Austin" },
    { value: "Berlin", label: "Berlin" },
    { value: "London", label: "London" },
    { value: "New York", label: "New York" },
    { value: "Tokyo", label: "Tokyo" },
    { value: "Remote", label: "Remote" },
  ],
};

function FullFeaturedTable() {
  const [search, setSearch] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string[]>>({});
  const [selectedIds, setSelectedIds] = useState<string[]>(["mika"]);

  const handleDeleteSelected = () => {
    setSelectedIds([]);
  };

  return (
    <AppDataTable
      title="Directory"
      description="Parent-child rows, collapsible details, batch selection, search and filters — client-side via TanStack Table."
      columns={columns}
      rows={people}
      selectable
      selectedIds={selectedIds}
      onSelectionChange={setSelectedIds}
      searchableText={(row) => `${row.name} ${row.role} ${row.status} ${row.location}`}
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search directory"
      filters={[statusFilter, locationFilter]}
      filterValues={filterValues}
      onFilterChange={(filterId, selected) =>
        setFilterValues((prev) => ({ ...prev, [filterId]: selected }))
      }
      actions={
        <>
          <AppButton kind="tertiary" size="sm">
            Export
          </AppButton>
          <AppButton size="sm" icon={<AddIcon />}>
            Add person
          </AppButton>
        </>
      }
      batchActions={
        <>
        <AppButton
          kind="ghost"
          size="md"
          onClick={handleDeleteSelected}
          className="text-white hover:!bg-primary-hover"
        >
          Export
        </AppButton>
        <AppButton
          kind="ghost"
          size="md"
          icon={<ErrorIcon/>}
          onClick={handleDeleteSelected}
          className="hover:!bg-primary-hover text-white"
        >
          Delete
        </AppButton>
        </>
      }
      defaultPageSize={10}
      renderExpanded={(row) => (
        <div className="flex flex-wrap gap-x-12 gap-y-2 text-sm">
          <p>
            <span className="text-muted">Email: </span>
            {row.email ?? "—"}
          </p>
          <p>
            <span className="text-muted">Start date: </span>
            {row.startDate ?? "—"}
          </p>
        </div>
      )}
      emptyState={
        <div className="flex flex-col items-center gap-1">
          <p className="text-sm font-semibold text-light">No people match</p>
          <p className="text-xs text-muted">Clear the search or remove a filter.</p>
        </div>
      }
    />
  );
}

/**
 * Stands in for a real backend: applies search, filters and sorting on the
 * server before responding. In a real app this would be a fetch call and the
 * filtering/sorting would live behind the API.
 */
function simulateServerFetch(
  search: string,
  filterValues: Record<string, string[]>,
  sorting: DataTableSortState,
): Promise<Person[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const searchValue = search.trim().toLowerCase();
      const status = filterValues.status ?? [];
      const location = filterValues.location ?? [];
      const matches = (person: Person) =>
        (!searchValue ||
          `${person.name} ${person.role} ${person.status} ${person.location}`
            .toLowerCase()
            .includes(searchValue)) &&
        (status.length === 0 || status.includes(person.status)) &&
        (location.length === 0 || location.includes(person.location));

      const filterTree = (nodes: Person[]): Person[] =>
        nodes.flatMap((node) => {
          const children = node.children ? filterTree(node.children) : undefined;
          const matchedChildren = children && children.length > 0 ? children : undefined;
          if (matches(node) || matchedChildren) {
            return [{ ...node, children: matchedChildren }];
          }
          return [];
        });

      let result = filterTree(people);
      if (sorting) {
        const direction = sorting.direction === "asc" ? 1 : -1;
        result = [...result].sort((a, b) => {
          const key = sorting.key as "name" | "role" | "status" | "location";
          return String(a[key]).localeCompare(String(b[key])) * direction;
        });
      }
      resolve(result);
    }, 400);
  });
}

function ServerSideTable() {
  const [search, setSearch] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string[]>>({});
  const [sorting, setSorting] = useState<DataTableSortState>(null);
  const [rows, setRows] = useState<Person[]>(people);
  const [loading, setLoading] = useState(false);

  const requestKey = useMemo(
    () => JSON.stringify({ search, filterValues, sorting }),
    [search, filterValues, sorting],
  );

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    simulateServerFetch(search, filterValues, sorting).then((result) => {
      if (!cancelled) {
        setRows(result);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [requestKey, search, filterValues, sorting]);

  return (
    <AppDataTable
      title="Directory (server-side)"
      description="mode='server': the table only reports search/filter/sort changes and renders the fetched rows, showing skeletons while pending."
      columns={columns}
      rows={rows}
      mode="server"
      loading={loading}
      searchableText={(row) => `${row.name} ${row.role} ${row.status} ${row.location}`}
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search directory"
      filters={[statusFilter, locationFilter]}
      filterValues={filterValues}
      onFilterChange={(filterId, selected) =>
        setFilterValues((prev) => ({ ...prev, [filterId]: selected }))
      }
      sorting={sorting}
      onSortingChange={setSorting}
      actions={
        <AppButton size="sm">Add person</AppButton>
      }
    />
  );
}

const simpleColumns: AppDataTableProps<Person>["columns"] = [
  { key: "name", header: "Name" },
  { key: "role", header: "Role" },
  { key: "status", header: "Status" },
];

function CompactTable() {
  const compactRows = useMemo(
    () =>
      people.flatMap((team) =>
        team.children ? [team, ...team.children] : [team],
      ),
    [],
  );

  return (
    <AppDataTable
      size="xs"
      columns={simpleColumns}
      rows={compactRows}
      defaultExpandedIds={["platform"]}
      defaultSelectedIds={["ana"]}
    />
  );
}

export function DataTablePage() {
  return (
    <main className="flex flex-col gap-10 p-8">
      <section className="flex flex-col gap-1">
        <p className="text-sm text-muted">Home /</p>
        <h1 className="text-4xl font-light">Data Table</h1>
        <p className="text-sm text-muted">
          Carbon-style data table on TanStack Table with a pluggable toolbar — search, filter
          selects and action buttons — plus row selection with batch actions, collapsible detail
          rows and parent-child (hierarchical) rows. Available in client-side and server-side
          modes.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">
          Client mode — full featured
        </p>
        <FullFeaturedTable />
      </section>

      <section className="flex flex-col gap-3">
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">
          Server mode — manual filtering and sorting
        </p>
        <ServerSideTable />
      </section>

      <section className="flex flex-col gap-3">
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">
          Compact, no toolbar
        </p>
        <CompactTable />
      </section>
    </main>
  );
}
