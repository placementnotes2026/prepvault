// PrepVault chip logo as an inline SVG component
export default function Logo({ size = 34, showText = true }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
        <g stroke="#1d6b5f" strokeWidth="3" strokeLinecap="round">
          <line x1="20" y1="6" x2="20" y2="14" /><line x1="32" y1="6" x2="32" y2="14" /><line x1="44" y1="6" x2="44" y2="14" />
          <line x1="20" y1="58" x2="20" y2="66" /><line x1="32" y1="58" x2="32" y2="66" /><line x1="44" y1="58" x2="44" y2="66" />
          <line x1="6" y1="22" x2="14" y2="22" /><line x1="6" y1="34" x2="14" y2="34" /><line x1="6" y1="46" x2="14" y2="46" />
          <line x1="50" y1="22" x2="58" y2="22" /><line x1="50" y1="34" x2="58" y2="34" /><line x1="50" y1="46" x2="58" y2="46" />
        </g>
        <rect x="14" y="14" width="36" height="44" rx="9" fill="#12141c" />
        <circle cx="21" cy="21" r="2.2" fill="#caa24a" />
        <text x="32" y="47" fontSize="30" fontWeight="700" fill="#f6f4ee" textAnchor="middle" fontFamily="'Space Grotesk', sans-serif">P</text>
        <circle cx="43" cy="44" r="3" fill="#e0533d" />
      </svg>
      {showText && <span className="brand">PrepVault</span>}
    </div>
  )
}
