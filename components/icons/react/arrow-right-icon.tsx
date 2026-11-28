/**
 * Icon: Arrow Right
 * Design type: IBM Carbon UI icon — "arrow right", 32x32 grid
 * Usage: submit and forward actions
 * Props: className for sizing/color (color via Tailwind `text-*`)
 */
export function ArrowRightIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 16h23" />
      <path d="M19 8l8 8-8 8" />
    </svg>
  );
}
