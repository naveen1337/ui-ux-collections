/**
 * Icon: Paperclip
 * Design type: IBM Carbon UI icon — "attachment" (paperclip), 32x32 grid
 * Usage: attach files to a message, chat inputs
 * Props: className for sizing/color (color via Tailwind `text-*`)
 */
export function PaperclipIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 13.5 14.2 21.3a2.6 2.6 0 0 1-3.7-3.7l8.2-8.2a4.4 4.4 0 0 1 6.2 6.2l-9.2 9.2a6.2 6.2 0 0 1-8.8-8.8l8.9-8.9" />
    </svg>
  );
}
