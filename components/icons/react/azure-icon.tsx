/**
 * Icon: Azure
 * Design type: Azure "A" mark, 32x32 grid (stroke)
 * Usage: alternative sign-in providers
 * Props: className for sizing/color (color via Tailwind `text-*`)
 */
export function AzureIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 28 14 4h4L8 28z" />
      <path d="M12 20h10" />
      <path d="M18 14l10 14h-5l-5-14z" />
    </svg>
  );
}
