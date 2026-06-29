/**
 * Bolo English brand mark + wordmark.
 *
 * The mark is a claymorphic indigo speech bubble (the "bolo" = speak idea)
 * carrying a bold "B" and a green accent dot that matches the app's CTA colour.
 * The same artwork lives in `app/icon.svg` so the favicon stays in sync.
 */
export default function Logo({
  size = 36,
  withWordmark = false,
  className = "",
}: {
  size?: number;
  withWordmark?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark size={size} />
      {withWordmark && (
        <span className="font-heading text-xl font-bold leading-none text-primary">
          Bolo<span className="text-cta">English</span>
        </span>
      )}
    </span>
  );
}

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient
          id="boloMarkGradient"
          x1="8"
          y1="6"
          x2="56"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#818CF8" />
          <stop offset="0.55" stopColor="#4F46E5" />
          <stop offset="1" stopColor="#4338CA" />
        </linearGradient>
      </defs>

      {/* Speech-bubble body + tail */}
      <path
        d="M14 7h36a8 8 0 0 1 8 8v25a8 8 0 0 1-8 8H30l-11.2 9.6A2 2 0 0 1 15.5 56v-4.9A8 8 0 0 1 8 43.2V15a8 8 0 0 1 8-8Z"
        fill="url(#boloMarkGradient)"
      />

      {/* Bold "B" */}
      <text
        x="31"
        y="34.5"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'Baloo 2', system-ui, -apple-system, 'Segoe UI', sans-serif"
        fontWeight="800"
        fontSize="30"
        fill="#ffffff"
      >
        B
      </text>

      {/* Green accent dot (matches CTA colour) */}
      <circle cx="48.5" cy="16.5" r="6" fill="#22C55E" stroke="#ffffff" strokeWidth="2.5" />
    </svg>
  );
}
