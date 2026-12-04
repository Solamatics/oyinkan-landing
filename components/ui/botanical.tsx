export function LeafSprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M60 198C58 140 62 80 60 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <g fill="currentColor" opacity="0.9">
        <path d="M60 150C32 146 18 126 14 104C40 108 56 126 60 150Z" />
        <path d="M60 150C88 146 102 126 106 104C80 108 64 126 60 150Z" />
        <path d="M60 108C36 104 24 86 21 66C44 70 57 86 60 108Z" opacity="0.8" />
        <path d="M60 108C84 104 96 86 99 66C76 70 63 86 60 108Z" opacity="0.8" />
        <path d="M60 68C42 64 34 50 33 34C49 38 58 50 60 68Z" opacity="0.65" />
        <path d="M60 68C78 64 86 50 87 34C71 38 62 50 60 68Z" opacity="0.65" />
        <path d="M60 8C50 18 50 32 60 44C70 32 70 18 60 8Z" />
      </g>
    </svg>
  );
}