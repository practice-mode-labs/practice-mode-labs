export function BrandMark({ size = 24 }) {
  return (
    <svg
      className="brand-svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="24" height="24" fill="#F3F5F0" />
      <rect x="4" y="4" width="12" height="24" fill="#7A1F2B" />
      <path
        d="M4 4h24v24H4zM16 4v24"
        fill="none"
        stroke="#12382B"
        strokeWidth="2.5"
      />
    </svg>
  );
}
