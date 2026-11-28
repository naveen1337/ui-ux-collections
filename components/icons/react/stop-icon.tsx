/**
 * Icon: Stop
 * Design type: IBM Carbon UI icon — "stop" (filled square), 32x32 grid
 * Usage: stop AI processing, stop voice dictation
 * Props: className for sizing/color (color via Tailwind `text-*`)
 */
export function StopIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
      <rect x="8" y="8" width="16" height="16" />
    </svg>
  );
}
