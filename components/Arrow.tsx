export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`size-7 fill-none stroke-current ${className}`}
      strokeWidth="1.3"
    >
      <path d="M4 12L12 4M5.5 4H12v6.5" />
    </svg>
  );
}
