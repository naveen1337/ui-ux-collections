import type { ComponentProps } from "react";
import { Dashboard as CollectionDashboard } from "../../../components/pre-made-pages/react/dashboard";

export type AppDashboardProps = ComponentProps<typeof CollectionDashboard>;

export function AppDashboard(props: AppDashboardProps) {
  return <CollectionDashboard {...props} />;
}
