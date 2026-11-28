import type { ComponentProps } from "react";
import {
  InfoCard as CollectionInfoCard,
  InfoCardGrid as CollectionInfoCardGrid,
} from "../../../components/cards/react/info-card";

export type AppInfoCardProps = ComponentProps<typeof CollectionInfoCard>;

export function AppInfoCard(props: AppInfoCardProps) {
  return <CollectionInfoCard {...props} />;
}

export type AppInfoCardGridProps = ComponentProps<typeof CollectionInfoCardGrid>;

export function AppInfoCardGrid(props: AppInfoCardGridProps) {
  return <CollectionInfoCardGrid {...props} />;
}
