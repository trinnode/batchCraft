export function Logo({ className = "", size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const dims = { sm: { icon: 28, fontSize: 16 }, md: { icon: 36, fontSize: 20 }, lg: { icon: 48, fontSize: 26 } }
  const d = dims[size]
  const gap = Math.round(d.icon * 0.3)
  const textX = d.icon + gap
  const totalW = textX + d.fontSize * 7

  return (
    <svg
      className={className}
      width={totalW}
      height={d.icon}
      viewBox={`0 0 ${totalW} ${d.icon}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ color: "inherit" }}
    >
      <defs>
        <linearGradient id={`logo-bg-${size}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id={`logo-accent-${size}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width={d.icon} height={d.icon} rx={d.icon * 0.22} fill={`url(#logo-bg-${size})`} />

      <rect
        x={d.icon * 0.22}
        y={d.icon * 0.16}
        width={d.icon * 0.56}
        height={d.icon * 0.56}
        rx={d.icon * 0.08}
        fill="white"
        fillOpacity="0.3"
      />
      <rect
        x={d.icon * 0.28}
        y={d.icon * 0.24}
        width={d.icon * 0.56}
        height={d.icon * 0.56}
        rx={d.icon * 0.08}
        fill="white"
        fillOpacity="0.5"
      />
      <rect
        x={d.icon * 0.34}
        y={d.icon * 0.32}
        width={d.icon * 0.56}
        height={d.icon * 0.56}
        rx={d.icon * 0.08}
        fill="white"
      />
      <path
        d={`M${d.icon * 0.38} ${d.icon * 0.22} L${d.icon * 0.42} ${d.icon * 0.28} L${d.icon * 0.38} ${d.icon * 0.34} L${d.icon * 0.34} ${d.icon * 0.28} Z`}
        fill={`url(#logo-accent-${size})`}
      />

      <text
        x={textX}
        y={d.icon * 0.74}
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize={d.fontSize}
        fontWeight="700"
        fill="currentColor"
        letterSpacing="-0.02em"
      >
        BatchCraft
      </text>
    </svg>
  )
}
