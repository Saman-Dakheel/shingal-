interface BrandMarkProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function BrandMark({ variant = 'dark', className = 'w-10 h-10' }: BrandMarkProps) {
  const mountainFill = variant === 'dark' ? '#3D1F0D' : '#F6F4EE';
  const mountainHighlight = variant === 'dark' ? '#6D4226' : '#E7DEC8';
  const sunFill = '#C69244';

  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sun rays */}
      <g stroke={sunFill} strokeWidth="1.6" strokeLinecap="round">
        <line x1="32" y1="3" x2="32" y2="7" />
        <line x1="22.5" y1="5.5" x2="24.5" y2="9" />
        <line x1="41.5" y1="5.5" x2="39.5" y2="9" />
        <line x1="16" y1="11.5" x2="19.5" y2="14" />
        <line x1="48" y1="11.5" x2="44.5" y2="14" />
      </g>
      {/* Rising sun */}
      <path d="M23 22a9 9 0 0 1 18 0H23Z" fill={sunFill} />
      {/* Mountain silhouette */}
      <path
        d="M4 36L16.5 24.5L22 27.5L32 16.5L41.5 26.5L47.5 23L60 36H4Z"
        fill={mountainFill}
      />
      {/* Mountain ridge highlights */}
      <path
        d="M32 16.5L36.5 24L33 27L38 32L31 36H24.5L28 29L25.5 26L32 16.5Z"
        fill={mountainHighlight}
        opacity="0.7"
      />
      <path
        d="M16.5 24.5L19.5 29.5L15 36H11L16.5 24.5Z"
        fill={mountainHighlight}
        opacity="0.55"
      />
      <path
        d="M47.5 23L51 29.5L47.5 36H44L47.5 23Z"
        fill={mountainHighlight}
        opacity="0.55"
      />
      {/* Horizon line */}
      <line x1="4" y1="38.5" x2="60" y2="38.5" stroke={sunFill} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function NdisRegisteredSeal({ className = '' }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-[#DFD8CA] ${className}`}
      aria-label="NDIS Registered Provider"
    >
      <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill="#5B2B82" />
        <path
          d="M20 39A19 19 0 0 0 39 20H1A19 19 0 0 0 20 39Z"
          fill="#007F7A"
        />
        <circle cx="20" cy="20" r="18.2" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.85" />
        <text
          x="20"
          y="17.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10.5"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="-0.02em"
        >
          ndis
        </text>
        <text
          x="20"
          y="27"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="4.2"
          fontWeight="700"
          fontFamily="DM Sans, sans-serif"
          letterSpacing="0.06em"
        >
          REGISTERED
        </text>
        <text
          x="20"
          y="32.2"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="4.2"
          fontWeight="700"
          fontFamily="DM Sans, sans-serif"
          letterSpacing="0.06em"
        >
          PROVIDER
        </text>
      </svg>
      <div className="text-left leading-tight">
        <div className="text-xs font-semibold text-[#2A1508]">NDIS Registered Provider</div>
        <div className="text-xs text-[#6E5849]">Quality &amp; Safeguards Commission</div>
      </div>
    </div>
  );
}
