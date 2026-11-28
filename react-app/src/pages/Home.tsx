import Fuse from "fuse.js";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CloseIcon } from "../../../components/icons/react/close-icon";
import { SearchIcon } from "../../../components/icons/react/search-icon";

const componentGroups = [
  {
    label: "Actions",
    components: [
      {
        name: "Button",
        description: "Carbon-style buttons: primary, secondary, tertiary, ghost, danger and icon-only.",
        href: "/buttons",
      },
    ],
  },
  {
    label: "Inputs",
    components: [
      {
        name: "Input",
        description: "Carbon-style text inputs across sizes with icon, disabled, error and success states.",
        href: "/inputs",
      },
      {
        name: "Text Area",
        description: "Carbon-style text areas across sizes with disabled, error and success states.",
        href: "/text-areas",
      },
      {
        name: "AI Chat Box",
        description: "Prompt input for AI assistants with attach, voice and AI action controls.",
        href: "/ai-chat-box",
      },
      {
        name: "Checkbox",
        description: "Carbon-style checkboxes with checked, indeterminate, disabled, and invalid states.",
        href: "/checkbox",
      },
      {
        name: "Radio Group",
        description: "Carbon-style radio groups for mutually exclusive selections in vertical or horizontal layouts.",
        href: "/radio-group",
      },
      {
        name: "Toggle",
        description: "Carbon-style toggles for binary on/off settings with size and disabled states.",
        href: "/toggle",
      },
      {
        name: "Single Select",
        description: "Carbon-style dropdown with default, warning, invalid, disabled and read-only states.",
        href: "/single-select",
      },
      {
        name: "Multi Select",
        description: "Filterable multi select with search, clear and keyboard navigation.",
        href: "/multi-select",
      },
      {
        name: "Date Range Picker",
        description: "Date range picker with presets and calendar selection.",
        href: "/date-range-picker",
      },
      {
        name: "Single Date Picker",
        description: "Single date picker with manual entry and calendar selection.",
        href: "/single-date-picker",
      },
    ],
  },
  {
    label: "Navigation",
    components: [
      {
        name: "Navbar",
        description: "Top navigation bar with menu, search and actions.",
        href: "/navbar",
      },
      {
        name: "Node Sidebar",
        description: "Carbon-style node panel with search, tabbed filtering, collapsible categories and favourites.",
        href: "/node-sidebar",
      },
      {
        name: "Breadcrumb",
        description: "Carbon-style breadcrumb trails with links, a current-page item and keyboard-accessible navigation.",
        href: "/breadcrumb",
      },
      {
        name: "Pagination",
        description: "Carbon-style pagination bar with items-per-page and page selects plus prev/next navigation.",
        href: "/pagination",
      },
      {
        name: "Data Table",
        description: "Carbon-style data table with pluggable search, filters, action buttons, batch selection, collapsible and parent-child rows.",
        href: "/data-table",
      },
      {
        name: "Menu",
        description: "Carbon-style menu with nested submenus, checkable items and Popper positioning.",
        href: "/menu",
      },
    ],
  },
  {
    label: "Display",
    components: [
      {
        name: "Accordion",
        description: "Carbon-style accordion for progressive disclosure with short/large content and icon variants.",
        href: "/accordion",
      },
      {
        name: "Metric Card",
        description: "Metric cards with trends, alerts, accents and themes.",
        href: "/metrics",
      },
      {
        name: "Resource Card",
        description: "Resource cards with icon, description, tags, and status/color variants.",
        href: "/cards",
      },
      {
        name: "Info Card",
        description: "Info cards for people and products with avatar, score, tags, contact details and footer activity.",
        href: "/info-card",
      },
      {
        name: "Tag",
        description: "Carbon-style tags: read-only, dismissible, selectable and operational, in three sizes.",
        href: "/tag",
      },
      {
        name: "Tree View",
        description: "Carbon-style hierarchical tree with expandable branches, leaf nodes, selection and keyboard navigation.",
        href: "/tree-view",
      },
    ],
  },
  {
    label: "Feedback",
    components: [
      {
        name: "Form Progress",
        description: "Horizontal multi-step form progress with completed, current and upcoming states.",
        href: "/form-progress",
      },
      {
        name: "Inline Loading",
        description: "Carbon-style inline loading with active, finished, error and inactive states.",
        href: "/inline-loading",
      },
      {
        name: "Notification",
        description: "Carbon-style notifications: inline, toast, actionable and callout across four statuses.",
        href: "/notification",
      },
    ],
  },
  {
    label: "Pre Made Pages",
    components: [
      {
        name: "Login Page",
        description: "Sign-in page with brand panel, email and password form, and Azure or GitHub alternative logins.",
        href: "/login-page",
      },
      {
        name: "Dashboard",
        description: "Crypto trading dashboard with coin metric cards, balance actions and chart and table slots.",
        href: "/dashboard",
      },
    ],
  },
];

const searchableComponents = componentGroups.flatMap((group) =>
  group.components.map((component) => ({ ...component, group: group.label })),
);

const fuse = new Fuse(searchableComponents, {
  keys: [
    { name: "name", weight: 2 },
    { name: "description", weight: 1 },
    { name: "group", weight: 0.5 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
});

export function Home() {
  const [search, setSearch] = useState("");
  const query = search.trim();

  const filteredGroups = useMemo(() => {
    if (!query) return componentGroups;

    const matches = new Set(fuse.search(query).map((result) => result.item.href));
    return componentGroups
      .map((group) => ({
        ...group,
        components: group.components.filter((component) => matches.has(component.href)),
      }))
      .filter((group) => group.components.length > 0);
  }, [query]);

  const resultCount = filteredGroups.reduce((count, group) => count + group.components.length, 0);

  return (
    <main className="flex flex-col gap-10 p-10">
      <header className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-sm tracking-widest text-muted uppercase">
            UI/UX collections
          </p>
          <h1 className="text-4xl font-light tracking-tight">
            A reference library of components, ready to browse.
          </h1>
          <p className="max-w-xl text-sm text-muted">
            Explore the components rendered with the collection's design tokens.
          </p>
        </div>

        <div className="relative w-full max-w-md">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search components..."
            aria-label="Search components"
            autoComplete="off"
            className="h-11 w-full border border-border bg-surface pr-10 pl-10 text-sm text-light placeholder:text-muted transition-colors focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
          />
          {search ? (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center text-muted transition-colors hover:bg-surface-hover hover:text-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        {query ? (
          <p className="text-sm text-muted">
            {resultCount} {resultCount === 1 ? "component" : "components"} found
          </p>
        ) : null}
      </header>

      {filteredGroups.length > 0 ? (
        filteredGroups.map((group) => (
          <section key={group.label} className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold tracking-widest text-muted uppercase">
              {group.label}
            </h2>
            <div className="grid grid-cols-4 gap-4">
              {group.components.map((component) => (
                <div
                  key={component.name}
                  className="flex flex-col gap-2 border border-border bg-surface p-5"
                >
                  <h3 className="text-lg font-semibold">{component.name}</h3>
                  <p className="text-sm text-muted">{component.description}</p>
                  <Link
                    to={component.href}
                    className="mt-auto inline-flex h-10 w-fit items-center justify-center bg-primary px-8 text-sm font-semibold text-white transition-colors hover:bg-[#0353e9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:bg-[#0143c4]"
                  >
                    Go
                  </Link>
                </div>
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="border border-border bg-surface p-8">
          <p className="text-sm font-semibold text-light">No components found</p>
          <p className="mt-1 text-sm text-muted">
            Try searching by component name, description, or category.
          </p>
        </div>
      )}
    </main>
  );
}
