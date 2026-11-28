import type { ReactNode } from "react";
import { StarIcon } from "../../icons/react/star-icon";

export type InfoCardAccent = "primary" | "secondary" | "success" | "warning" | "error" | "info";
export type InfoCardShape = "round" | "square";

export interface InfoCardMeta {
  label: string;
  icon?: ReactNode;
}

export interface InfoCardFooter {
  name: string;
  image?: string;
  initials?: string;
  time?: string;
}

export interface InfoCardProps {
  title: string;
  subtitle?: string;
  image?: string;
  initials?: string;
  shape?: InfoCardShape;
  score?: string;
  scoreAccent?: InfoCardAccent;
  tags?: InfoCardMeta[];
  details?: InfoCardMeta[];
  footer?: InfoCardFooter;
}

const accentBadge: Record<InfoCardAccent, string> = {
  primary: "bg-primary text-bg",
  secondary: "bg-secondary text-bg",
  success: "bg-success text-bg",
  warning: "bg-warning text-bg",
  error: "bg-error text-bg",
  info: "bg-info text-bg",
};

function InfoCardAvatar({
  name,
  image,
  initials,
  shape = "round",
  className,
}: {
  name: string;
  image?: string;
  initials?: string;
  shape?: InfoCardShape;
  className: string;
}) {
  const shapeClass = shape === "round" ? "rounded-full" : "";

  if (image) {
    return <img src={image} alt={name} className={`shrink-0 object-cover ${shapeClass} ${className}`} />;
  }

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center bg-surface-hover font-semibold text-light ${shapeClass} ${className}`}
    >
      {initials ?? name.charAt(0)}
    </span>
  );
}

export function InfoCard({
  title,
  subtitle,
  image,
  initials,
  shape = "round",
  score,
  scoreAccent = "warning",
  tags,
  details,
  footer,
}: InfoCardProps) {
  return (
    <div className="flex flex-col gap-4 border border-border bg-surface p-5 text-subtle">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <InfoCardAvatar
            name={title}
            image={image}
            initials={initials}
            shape={shape}
            className="h-12 w-12 text-sm"
          />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-base font-semibold text-light">{title}</span>
            {subtitle && <span className="truncate text-xs text-muted">{subtitle}</span>}
          </div>
        </div>
        {score && (
          <span
            className={`flex shrink-0 items-center gap-1 px-2 py-0.5 text-xs font-semibold tabular-nums ${accentBadge[scoreAccent]}`}
          >
            <StarIcon filled className="h-3 w-3" />
            {score}
          </span>
        )}
      </div>

      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag.label}
              className="flex items-center gap-1.5 border border-border px-2 py-1 text-xs text-subtle [&>svg]:h-3.5 [&>svg]:w-3.5 [&>svg]:text-muted"
            >
              {tag.icon}
              {tag.label}
            </span>
          ))}
        </div>
      )}

      {details && details.length > 0 && (
        <div className="flex flex-col gap-2 text-sm text-subtle">
          {details.map((detail) => (
            <div key={detail.label} className="flex min-w-0 items-center gap-2 [&>svg]:h-4 [&>svg]:w-4 [&>svg]:shrink-0 [&>svg]:text-muted">
              {detail.icon}
              <span className="truncate">{detail.label}</span>
            </div>
          ))}
        </div>
      )}

      {footer && (
        <div className="flex items-center justify-between gap-2 border-t border-border pt-4 text-sm">
          <div className="flex min-w-0 items-center gap-2">
            <InfoCardAvatar
              name={footer.name}
              image={footer.image}
              initials={footer.initials}
              className="h-6 w-6 text-[10px]"
            />
            <span className="truncate text-light">{footer.name}</span>
          </div>
          {footer.time && <span className="shrink-0 text-xs text-muted">{footer.time}</span>}
        </div>
      )}
    </div>
  );
}

export function InfoCardGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">{children}</div>
  );
}
