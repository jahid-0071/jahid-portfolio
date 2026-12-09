import type { SVGProps } from "react";

interface BrandMarkProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Custom geometric JH monogram representing Md. Jahid Hasan.
 * Designed with chamfered technical corners and balanced architectural strokes.
 */
export function BrandMark({ size = 34, className = "", ...props }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <defs>
        <linearGradient id="jh-accent-grad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#818CF8" />
        </linearGradient>
      </defs>
      {/* Chamfered outer technical frame */}
      <path
        d="M8 2H34L38 6V32L32 38H6L2 34V8L8 2Z"
        stroke="url(#jh-accent-grad)"
        strokeWidth="1.75"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.04"
      />
      {/* Corner precision ticks */}
      <circle cx="33" cy="7" r="1.4" fill="#38BDF8" />
      {/* J glyph */}
      <path
        d="M16 11V24.5C16 26.9853 13.9853 29 11.5 29C9.8 29 8.5 28 8 26.7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* H glyph */}
      <path
        d="M21.5 11V29M30.5 11V29M21.5 20H30.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
