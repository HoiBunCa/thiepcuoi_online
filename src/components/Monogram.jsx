export default function Monogram({ text = "H K", size = 40, className = "" }) {
  const fontSize = Math.round(size * 0.28);
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 80 80"
      aria-hidden
    >
      <circle cx="40" cy="40" r="38" fill="#FAFBFD" stroke="rgba(22,91,137,0.28)" strokeWidth="1.2" />
      <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(22,91,137,0.16)" strokeWidth="0.8" />
      {/* wreath leaves */}
      <g fill="none" stroke="#165B89" strokeWidth="1.1" strokeLinecap="round">
        <path d="M22 48c4-8 10-12 14-14" opacity="0.7" />
        <path d="M24 42c3-2 5-2 7 0" opacity="0.55" />
        <path d="M26 52c3-2 5-1 6 1" opacity="0.55" />
        <path d="M58 48c-4-8-10-12-14-14" opacity="0.7" />
        <path d="M56 42c-3-2-5-2-7 0" opacity="0.55" />
        <path d="M54 52c-3-2-5-1-6 1" opacity="0.55" />
        <path d="M34 22c2 3 4 4 6 4s4-1 6-4" opacity="0.45" />
        <path d="M36 58c2-2 4-3 4-3s2 1 4 3" opacity="0.45" />
      </g>
      <text
        x="40"
        y="44"
        textAnchor="middle"
        fill="#133A56"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize,
          fontWeight: 500,
          letterSpacing: "0.06em",
        }}
      >
        {text}
      </text>
    </svg>
  );
}
