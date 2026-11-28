/**
 * Icon: Document
 * Design type: IBM Carbon UI icon — "document" (file), 32x32 grid
 * Usage: file attachment chips, file lists
 * Props: className for sizing/color (color via Tailwind `text-*`)
 */
export function DocumentIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 3h12l7 7v19H7z" />
      <path d="M19 3v7h7" />
    </svg>
  );
}
