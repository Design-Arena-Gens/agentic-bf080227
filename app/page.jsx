function SVGGameBoy(props) {
  const { width = 420 } = props;
  return (
    <svg
      width={width}
      viewBox="0 0 210 340"
      role="img"
      aria-label="Classic Game Boy"
    >
      {/* Body */}
      <defs>
        <linearGradient id="gb-body" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#d9d9d9" />
          <stop offset="100%" stopColor="#bfbfbf" />
        </linearGradient>
        <radialGradient id="screen-gloss" cx="30%" cy="20%" r="60%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="5" y="5" rx="14" ry="14" width="200" height="330" fill="url(#gb-body)" stroke="#444" strokeWidth="2" />

      {/* Screen bezel */}
      <rect x="22" y="24" rx="6" ry="6" width="166" height="126" fill="#1a1a1a" />

      {/* Screen */}
      <rect x="34" y="38" rx="4" ry="4" width="142" height="98" fill="#5b7a3c" stroke="#2d3a24" />
      <rect x="34" y="38" rx="4" ry="4" width="142" height="98" fill="url(#screen-gloss)" />

      {/* Power LED */}
      <circle cx="28" cy="30" r="3" fill="#c02929" />

      {/* D-Pad */}
      <g transform="translate(38,190)">
        <rect x="-12" y="-34" width="24" height="68" rx="3" fill="#333" />
        <rect x="-34" y="-12" width="68" height="24" rx="3" fill="#333" />
        <circle cx="0" cy="0" r="4.5" fill="#1f1f1f" />
      </g>

      {/* A and B buttons */}
      <g transform="translate(142,205) rotate(-18)">
        <circle cx="0" cy="0" r="11.5" fill="#7b1b37" stroke="#5b1328" />
        <circle cx="-28" cy="18" r="11.5" fill="#7b1b37" stroke="#5b1328" />
      </g>

      {/* Start/Select */}
      <g transform="translate(88,248) rotate(-10)">
        <rect x="-20" y="0" width="32" height="8" rx="4" fill="#7a7a7a" stroke="#5a5a5a" />
        <rect x="16" y="0" width="32" height="8" rx="4" fill="#7a7a7a" stroke="#5a5a5a" />
      </g>

      {/* Speaker vents */}
      <g transform="translate(150,270) rotate(-18)" stroke="#555" strokeWidth="2">
        <line x1="-28" y1="0" x2="18" y2="0" />
        <line x1="-28" y1="8" x2="18" y2="8" />
        <line x1="-28" y1="16" x2="18" y2="16" />
        <line x1="-28" y1="24" x2="18" y2="24" />
      </g>

      {/* Branding stripe */}
      <rect x="20" y="158" width="170" height="4" fill="#7a4be0" opacity="0.35" />

      {/* Subtle shadows */}
      <rect x="6" y="6" rx="14" ry="14" width="198" height="328" fill="none" stroke="#ffffff" strokeOpacity="0.35" />
    </svg>
  );
}

export default function Page() {
  return (
    <div className="content">
      <h1>Classic Game Boy (SVG)</h1>
      <p className="subtitle">Scalable, accessible, and pixel-perfect nostalgia.</p>
      <div className="svg-wrap">
        <SVGGameBoy width={520} />
      </div>
      <p className="hint">Resize the window ? the SVG scales crisply.</p>
    </div>
  );
}
