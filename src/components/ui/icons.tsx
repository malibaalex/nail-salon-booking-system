type P = { size?: number; className?: string }

export const Asterisk = ({ size = 28, className }: P) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
  </svg>
)

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
}

export const Eye = ({ size = 18, className }: P) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    {...base}
    aria-hidden="true"
  >
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)
export const EyeOff = ({ size = 18, className }: P) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    {...base}
    aria-hidden="true"
  >
    <path d="M3 3l18 18M10.6 5.1A9.7 9.7 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A16.7 16.7 0 0 0 2 12s3.5 7 10 7a9.6 9.6 0 0 0 4.4-1M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </svg>
)
export const Sun = ({ size = 18, className }: P) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    {...base}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)
export const Moon = ({ size = 18, className }: P) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    {...base}
    aria-hidden="true"
  >
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
)
export const Grid = ({ size = 18, className }: P) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    {...base}
    aria-hidden="true"
  >
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
)
