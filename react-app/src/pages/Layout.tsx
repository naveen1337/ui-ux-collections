import { Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState, type ReactNode } from "react";
import { AppNavbar } from "../components/app_navbar";
import { AppNodeSidebar } from "../components/app_node-sidebar";
import type { NodeCategory } from "../../../components/side-bars/react/node-sidebar";
import {
  TriggerIcon,
  CalendarIcon,
  FileSearchIcon,
  FilterIcon,
  TargetIcon,
  PenIcon,
  LayoutIcon,
  FilePlusIcon,
} from "../../../components/icons/react/node-icons";
import { ChevronDownIcon } from "../../../components/icons/react/chevron-down-icon";
import { CaretRightIcon } from "../../../components/icons/react/caret-right-icon";
import { PanelIcon } from "../../../components/icons/react/panel-icon";
import { KebabIcon } from "../../../components/icons/react/kebab-icon";
import { WarningIcon } from "../../../components/icons/react/warning-icon";

const componentGroups = [
  {
    id: "actions",
    label: "Actions",
    items: ["Button"],
  },
  {
    id: "inputs",
    label: "Inputs",
    items: [
      "Input",
      "Text Area",
      "AI Chat Box",
      "Checkbox",
      "Radio Group",
      "Toggle",
      "Single Select",
      "Multi Select",
      "Date Range Picker",
      "Single Date Picker",
    ],
  },
  {
    id: "navigation",
    label: "Navigation",
    items: ["Navbar", "Node Sidebar", "Breadcrumb", "Pagination", "Menu", "Data Table"],
  },
  {
    id: "display",
    label: "Display",
    items: ["Accordion", "Metric Card", "Resource Card", "Info Card", "Tag", "Tree View"],
  },
  {
    id: "feedback",
    label: "Feedback",
    items: ["Form Progress", "Inline Loading", "Notification"],
  },
  {
    id: "pre-made-pages",
    label: "Pre Made Pages",
    items: ["Login Page", "Dashboard"],
  },
];

const menus = componentGroups.map(({ label, items }) => ({ label, items }));

const sidebarCategories: NodeCategory[] = [
  {
    id: "actions",
    label: "Actions",
    items: [
      { id: "button", label: "Button", icon: <TriggerIcon className="h-4 w-4" /> },
    ],
  },
  {
    id: "inputs",
    label: "Inputs",
    items: [
      { id: "input", label: "Input", icon: <PenIcon className="h-4 w-4" /> },
      { id: "text-area", label: "Text Area", icon: <PenIcon className="h-4 w-4" /> },
      { id: "ai-chat-box", label: "AI Chat Box", icon: <TriggerIcon className="h-4 w-4" />, recent: true },
      { id: "checkbox", label: "Checkbox", icon: <TargetIcon className="h-4 w-4" /> },
      { id: "radio-group", label: "Radio Group", icon: <TargetIcon className="h-4 w-4" /> },
      { id: "toggle", label: "Toggle", icon: <TriggerIcon className="h-4 w-4" /> },
      { id: "single-select", label: "Single Select", icon: <TargetIcon className="h-4 w-4" /> },
      { id: "multi-select", label: "Multi Select", icon: <FilterIcon className="h-4 w-4" /> },
      {
        id: "date-range-picker",
        label: "Date Range Picker",
        icon: <CalendarIcon className="h-4 w-4" />,
      },
      {
        id: "single-date-picker",
        label: "Single Date Picker",
        icon: <CalendarIcon className="h-4 w-4" />,
      },
    ],
  },
  {
    id: "navigation",
    label: "Navigation",
    items: [
      { id: "navbar", label: "Navbar", icon: <LayoutIcon className="h-4 w-4" />, recent: true },
      {
        id: "node-sidebar",
        label: "Node Sidebar",
        icon: <PanelIcon className="h-4 w-4" />,
        recent: true,
      },
      { id: "breadcrumb", label: "Breadcrumb", icon: <ChevronDownIcon className="h-4 w-4" />, recent: true },
      { id: "pagination", label: "Pagination", icon: <CaretRightIcon className="h-4 w-4" />, recent: true },
      { id: "data-table", label: "Data Table", icon: <FileSearchIcon className="h-4 w-4" />, recent: true },
      { id: "menu", label: "Menu", icon: <KebabIcon className="h-4 w-4" />, recent: true },
    ],
  },
  {
    id: "display",
    label: "Display",
    items: [
      { id: "accordion", label: "Accordion", icon: <ChevronDownIcon className="h-4 w-4" />, recent: true },
      {
        id: "metric-card",
        label: "Metric Card",
        icon: <FileSearchIcon className="h-4 w-4" />,
        favourite: true,
        recent: true,
      },
      {
        id: "resource-card",
        label: "Resource Card",
        icon: <FileSearchIcon className="h-4 w-4" />,
        recent: true,
      },
      {
        id: "info-card",
        label: "Info Card",
        icon: <FileSearchIcon className="h-4 w-4" />,
        recent: true,
      },
      { id: "tag", label: "Tag", icon: <FilterIcon className="h-4 w-4" />, recent: true },
      { id: "tree-view", label: "Tree View", icon: <FileSearchIcon className="h-4 w-4" />, recent: true },
    ],
  },
  {
    id: "feedback",
    label: "Feedback",
    items: [
      { id: "form-progress", label: "Form Progress", icon: <FilePlusIcon className="h-4 w-4" /> },
      { id: "inline-loading", label: "Inline Loading", icon: <FilePlusIcon className="h-4 w-4" />, recent: true },
      { id: "notification", label: "Notification", icon: <WarningIcon className="h-4 w-4" />, recent: true },
    ],
  },
  {
    id: "pre-made-pages",
    label: "Pre Made Pages",
    items: [
      { id: "login-page", label: "Login Page", icon: <LayoutIcon className="h-4 w-4" />, recent: true },
      { id: "dashboard", label: "Dashboard", icon: <LayoutIcon className="h-4 w-4" />, recent: true },
    ],
  },
];

const menuRoutes: Record<string, string> = {
  Accordion: "/accordion",
  Menu: "/menu",
  "Metric Card": "/metrics",
  Navbar: "/navbar",
  "Multi Select": "/multi-select",
  "Single Select": "/single-select",
  "Date Range Picker": "/date-range-picker",
  "Single Date Picker": "/single-date-picker",
  Button: "/buttons",
  Input: "/inputs",
  "Text Area": "/text-areas",
  "AI Chat Box": "/ai-chat-box",
  Checkbox: "/checkbox",
  "Radio Group": "/radio-group",
  Toggle: "/toggle",
  Tag: "/tag",
  "Tree View": "/tree-view",
  Breadcrumb: "/breadcrumb",
  "Inline Loading": "/inline-loading",
  Notification: "/notification",
  Pagination: "/pagination",
  "Data Table": "/data-table",
  "Node Sidebar": "/node-sidebar",
  "Resource Card": "/cards",
  "Info Card": "/info-card",
  "Form Progress": "/form-progress",
  "Login Page": "/login-page",
  Dashboard: "/dashboard",
};

const nodeRoutes: Record<string, string> = {
  navbar: "/navbar",
  button: "/buttons",
  "node-sidebar": "/node-sidebar",
  input: "/inputs",
  "text-area": "/text-areas",
  "ai-chat-box": "/ai-chat-box",
  checkbox: "/checkbox",
  "radio-group": "/radio-group",
  toggle: "/toggle",
  tag: "/tag",
  "single-select": "/single-select",
  "multi-select": "/multi-select",
  "date-range-picker": "/date-range-picker",
  "single-date-picker": "/single-date-picker",
  accordion: "/accordion",
  menu: "/menu",
  "form-progress": "/form-progress",
  "tree-view": "/tree-view",
  breadcrumb: "/breadcrumb",
  "inline-loading": "/inline-loading",
  notification: "/notification",
  pagination: "/pagination",
  "data-table": "/data-table",
  "metric-card": "/metrics",
  "resource-card": "/cards",
  "info-card": "/info-card",
  "login-page": "/login-page",
  dashboard: "/dashboard",
};

function Content({ children }: { children: ReactNode }) {
  return <div className="min-w-0 flex-1">{children}</div>;
}

type ThemeMode = "dark" | "light";
const THEME_STORAGE_KEY = "ui-ux-theme";

export function Layout() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<ThemeMode>(() =>
    localStorage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  }, [mode]);

  const toggleTheme = () => setMode((m) => (m === "dark" ? "light" : "dark"));

  return (
    <div className="flex min-h-screen flex-col bg-bg text-light">
      <AppNavbar
        productName="UI/UX Collections"
        menus={menus}
        user="user@company.com"
        theme={mode === "dark" ? "dark" : "light"}
        onThemeToggle={toggleTheme}
        onProductNameClick={() => navigate("/")}
        onMenuItemSelect={(_menu, item) => {
          const route = menuRoutes[item];
          if (route) navigate(route);
        }}
      />
      <div className="hidden md:flex min-h-0 flex-1">
        <AppNodeSidebar
          categories={sidebarCategories}
          theme={mode === "dark" ? "gray-100" : "white"}
          footerLabel="UI/UX Collections"
          onNodeSelect={(node) => {
            const route = nodeRoutes[node.id];
            if (route) navigate(route);
          }}
          className="sticky border-r border-[#8d8d8d] top-12 h-[calc(100vh-3rem)] shrink-0"
        />
        <Content>
          <Outlet />
        </Content>
      </div>
    </div>
  );
}
