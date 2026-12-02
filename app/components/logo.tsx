export function LogoMark({ size = 36, light = false }: { size?: number; light?: boolean }) {
  const bg = light ? "#ffffff" : "var(--color-navy)";
  const fg = light ? "var(--color-navy)" : "#ffffff";
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <rect width="36" height="36" rx="7" fill={bg} />
      {/* warp threads */}
      <path d="M13 8v20M18 8v20M23 8v20" stroke={fg} strokeWidth="2" strokeLinecap="round" />
      {/* weft threads */}
      <path d="M9 14h18M9 22h18" stroke={fg} strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      <path d="M9 14h4M23 22h4" stroke="#6ea8ff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
