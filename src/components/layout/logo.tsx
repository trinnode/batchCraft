export function Logo({ className = "", size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const dims = { sm: { icon: 28, fontSize: 16 }, md: { icon: 36, fontSize: 20 }, lg: { icon: 48, fontSize: 26 } }
  const d = dims[size]
  const gap = Math.round(d.icon * 0.3)
  const textX = d.icon + gap

  return (
    <svg
      className={className}
      width={textX + d.fontSize * 7}
      height={d.icon}
      viewBox={`0 0 ${textX + d.fontSize * 7} ${d.icon}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id="logo-accent" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width={d.icon} height={d.icon} rx={d.icon * 0.22} fill="url(#logo-bg)" />

      {/* Layer 1 - back */}
      <rect
        x={d.icon * 0.22}
        y={d.icon * 0.16}
        width={d.icon * 0.56}
        height={d.icon * 0.56}
        rx={d.icon * 0.08}
        fill="white"
        fillOpacity="0.3"
      />
      {/* Layer 2 - middle */}
      <rect
        x={d.icon * 0.28}
        y={d.icon * 0.24}
        width={d.icon * 0.56}
        height={d.icon * 0.56}
        rx={d.icon * 0.08}
        fill="white"
        fillOpacity="0.5"
      />
      {/* Layer 3 - front (flyer) */}
      <rect
        x={d.icon * 0.34}
        y={d.icon * 0.32}
        width={d.icon * 0.56}
        height={d.icon * 0.56}
        rx={d.icon * 0.08}
        fill="white"
      />

      {/* Sparkle accent */}
      <path
        d={`M${d.icon * 0.38} ${d.icon * 0.22} L${d.icon * 0.42} ${d.icon * 0.28} L${d.icon * 0.38} ${d.icon * 0.34} L${d.icon * 0.34} ${d.icon * 0.28} Z`}
        fill="url(#logo-accent)"
      />

      {/* Wordmark */}
      <text
        x={textX}
        y={d.icon * 0.74}
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize={d.fontSize}
        fontWeight="700"
        fill="#1e293b"
        letterSpacing="-0.02em"
      >
        BatchCraft
      </text>
    </svg>
  )
}
