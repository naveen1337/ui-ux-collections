/**
 * Component: Dashboard
 * Design system: Raxon crypto trading dashboard (dark theme)
 * Usage: full-page dashboard. Top navbar, four coin metric cards, a balance panel
 * with actions in the right column, and panels for charts and tables. Chart and
 * table areas are slots: pass `marketLeadersChart`, `portfolioChart`,
 * `transactionsTable`, `topAssetsTable` and `topGainersTable` to replace the
 * placeholders. Composes Navbar, MetricCard and Button.
 */
import type { ReactNode } from "react";
import { Navbar, type NavbarLink } from "../../nav-bars/react/navbar";
import { MetricCard, type MetricCardTrend } from "../../metric-cards/react/metric-card";
import { Button } from "../../buttons/react/button";

export type DashboardBalanceAction = "deposit" | "withdraw" | "swap" | "transfer";

export interface DashboardCoin {
  title: string;
  value: string;
  change: string;
  trend: MetricCardTrend;
  caption?: string;
}

export interface DashboardProps {
  productName?: string;
  user?: string;
  navLinks?: NavbarLink[];
  coins?: DashboardCoin[];
  balance?: string;
  network?: string;
  balanceUpdatedAt?: string;
  marketLeadersChart?: ReactNode;
  portfolioChart?: ReactNode;
  transactionsTable?: ReactNode;
  topAssetsTable?: ReactNode;
  topGainersTable?: ReactNode;
  onBalanceAction?: (action: DashboardBalanceAction) => void;
  onRefresh?: () => void;
  className?: string;
}

const defaultNavLinks: NavbarLink[] = [
  { label: "Dashboard", href: "#" },
  { label: "Trade", href: "#" },
  { label: "Market", href: "#" },
  { label: "Analytics", href: "#" },
  { label: "Portfolio", href: "#" },
  { label: "OTC", href: "#" },
];

const defaultCoins: DashboardCoin[] = [
  { title: "Bitcoin", value: "$12,540.00", change: "+3.1%", trend: "up", caption: "vs Last Week" },
  { title: "Litecoin", value: "$135.10", change: "+0.8%", trend: "up", caption: "vs Last Week" },
  { title: "Ripple", value: "$0.72", change: "-1.2%", trend: "down", caption: "vs Last Week" },
  { title: "Ethereum", value: "$1,040.50", change: "+5.6%", trend: "up", caption: "vs Last Week" },
];

function Panel({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`flex min-w-0 flex-col gap-4 bg-surface p-5 ${className}`}>
      <h2 className="text-sm font-semibold text-light">{title}</h2>
      {children}
    </section>
  );
}

function SlotPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex min-h-48 flex-1 items-center justify-center border border-dashed border-border text-xs text-muted">
      {label}
    </div>
  );
}

export function Dashboard({
  productName = "UI UX Collections",
  user,
  navLinks = defaultNavLinks,
  coins = defaultCoins,
  balance = "$102,540.00",
  network = "BNB Chain",
  balanceUpdatedAt = "16:12:45",
  marketLeadersChart = <SlotPlaceholder label="Market leaders chart" />,
  portfolioChart = <SlotPlaceholder label="Portfolio value chart" />,
  transactionsTable = <SlotPlaceholder label="Recent transactions table" />,
  topAssetsTable = <SlotPlaceholder label="Top assets table" />,
  topGainersTable = <SlotPlaceholder label="Top gainers table" />,
  onBalanceAction,
  onRefresh,
  className = "",
}: DashboardProps) {
  return (
    <div className={`flex min-h-screen flex-col bg-bg text-light ${className}`}>
      <Navbar productName={productName} links={navLinks} user={user} theme="dark" />

      <main className="grid flex-1 grid-cols-1 gap-3 p-3 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {coins.map((coin) => (
              <MetricCard
                key={coin.title}
                title={coin.title}
                value={coin.value}
                change={coin.change}
                trend={coin.trend}
                caption={coin.caption}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]">
            <Panel title="Market Leaders">{marketLeadersChart}</Panel>
            <Panel title="Portfolio Value">{portfolioChart}</Panel>
          </div>

          <Panel title="Recent transactions">{transactionsTable}</Panel>
        </div>

        <aside className="flex min-w-0 flex-col gap-3">
          <section className="flex flex-col gap-4 bg-surface p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-light">My Balance</h2>
              <span className="border border-border px-2 py-1 text-xs text-subtle">{network}</span>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-4xl leading-none font-light tracking-tight tabular-nums text-light">
                {balance}
              </p>
              <div className="flex items-center gap-2 text-xs text-muted">
                <span className="tabular-nums">{balanceUpdatedAt}</span>
                <button
                  type="button"
                  onClick={onRefresh}
                  className="transition-colors hover:text-light focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  Refresh
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button kind="primary" className="w-full" onClick={() => onBalanceAction?.("deposit")}>
                Deposit
              </Button>
              <Button kind="secondary" className="w-full" onClick={() => onBalanceAction?.("withdraw")}>
                Withdraw
              </Button>
              <Button kind="tertiary" className="w-full" onClick={() => onBalanceAction?.("swap")}>
                Swap
              </Button>
              <Button kind="tertiary" className="w-full" onClick={() => onBalanceAction?.("transfer")}>
                Transfer
              </Button>
            </div>
          </section>

          <Panel title="Top Assets">{topAssetsTable}</Panel>
          <Panel title="Top Gainers">{topGainersTable}</Panel>
        </aside>
      </main>
    </div>
  );
}
