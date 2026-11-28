/**
 * Icon: Microphone
 * Design type: IBM Carbon UI icon — microphone, 32x32 grid
 * Usage: voice input controls
 * Props: className for sizing/color (color via Tailwind `text-*`)
 */
export function MicrophoneIcon({ className = "h-4 w-4" }: { className?: string }) {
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
      <rect x="11" y="3" width="10" height="16" rx="5" />
      <path d="M7 15a9 9 0 0 0 18 0" />
      <path d="M16 24v5" />
      <path d="M12 29h8" />
    </svg>
  );
}
