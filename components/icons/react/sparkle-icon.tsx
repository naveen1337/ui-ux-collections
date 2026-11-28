/**
 * Icon: Sparkle
 * Design type: IBM Carbon UI icon — AI sparkles, 32x32 grid
 * Usage: AI assistant actions and suggestions
 * Props: className for sizing/color (color via Tailwind `text-*`)
 */
export function SparkleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M14 5C14.9 13.2 17.4 15.9 26 16.8 17.4 17.7 14.9 20.4 14 28.6 13.1 20.4 10.6 17.7 2 16.8 10.6 15.9 13.1 13.2 14 5Z" />
      <path d="M26 2c.4 2.6 1.2 3.4 4 3.8-2.8.4-3.6 1.2-4 3.8-.4-2.6-1.2-3.4-4-3.8 2.8-.4 3.6-1.2 4-3.8Z" />
    </svg>
  );
}
