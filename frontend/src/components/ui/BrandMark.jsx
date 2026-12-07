const MONOGRAM_PATH =
  "M14 0 238 660H474L698 0H522L364 534H348L190 0ZM147 124V232H589V124Z";

export const BrandMark = ({ size, className = "" }) => (
  <span
    className={`brand-mark ${className}`.trim()}
    style={size ? { "--brand-size": `${size}px` } : undefined}
    aria-hidden="true"
  >
    <svg viewBox="0 0 40 40" focusable="false">
      <g transform="translate(10 29.65) scale(0.02924 -0.02924)">
        <path d={MONOGRAM_PATH} fill="currentColor" />
      </g>
      <circle className="brand-dot" cx="33" cy="32" r="2.5" fill="currentColor" />
    </svg>
  </span>
);
