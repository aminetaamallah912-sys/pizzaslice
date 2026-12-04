type Props = { className?: string };

/** Repeating kilim band, painted as an SVG so it scales cleanly. */
export default function Kilim({ className }: Props) {
  return (
    <div className={`kilim ${className ?? ""}`} aria-hidden="true">
      <svg viewBox="0 0 120 24" preserveAspectRatio="none" focusable="false">
        <defs>
          <pattern id="kilim" width="40" height="24" patternUnits="userSpaceOnUse">
            <rect width="40" height="24" fill="#1a1814" />
            <path d="M0 12 L10 2 L20 12 L10 22 Z" fill="#e7c169" />
            <path d="M20 12 L30 2 L40 12 L30 22 Z" fill="#cf4426" />
            <path d="M10 12 L14 8 L18 12 L14 16 Z" fill="#1a1814" />
            <path d="M30 12 L34 8 L38 12 L34 16 Z" fill="#1a1814" />
          </pattern>
        </defs>
        <rect width="120" height="24" fill="url(#kilim)" />
      </svg>
    </div>
  );
}
