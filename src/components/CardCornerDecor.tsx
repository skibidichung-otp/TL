import type { ChatThemeId } from "../types";

export type DecorVariant =
  | "lavender"
  | "zen"
  | "meadow"
  | "sky"
  | "autumn"
  | "dusk"
  | "breathe"
  | "game";

export function themeToDecorVariant(theme: ChatThemeId): DecorVariant {
  if (theme === "zen") return "zen";
  if (theme === "meadow") return "meadow";
  return "lavender";
}

interface CardCornerDecorProps {
  variant: DecorVariant;
  accentColor?: string;
}

/**
 * Subtle, non-intrusive botanical, sky, and journal corner illustrations
 * placed behind card content (`pointer-events-none select-none`).
 */
export function CardCornerDecor({ variant, accentColor }: CardCornerDecorProps) {
  if (variant === "zen") {
    return (
      <>
        {/* Washi tape accent on top-left corner */}
        <svg
          aria-hidden="true"
          viewBox="0 0 96 42"
          className="pointer-events-none select-none absolute -top-1 left-4 w-20 h-9 opacity-70 dark:opacity-45"
        >
          <path
            d="M6 12 L84 4 L88 26 L10 34 Z"
            fill="#F1DEC0"
            stroke="#DEC39B"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          <circle cx="28" cy="19" r="2.2" fill="#CFA46D" opacity="0.6" />
          <circle cx="48" cy="17" r="2.2" fill="#CFA46D" opacity="0.6" />
          <circle cx="68" cy="15" r="2.2" fill="#CFA46D" opacity="0.6" />
        </svg>

        {/* Pressed leaf sprig on bottom-right corner */}
        <svg
          aria-hidden="true"
          viewBox="0 0 110 90"
          className="pointer-events-none select-none absolute -bottom-1 -right-1 w-24 h-20 opacity-50 dark:opacity-30"
        >
          <path
            d="M18 82 Q52 54 96 22"
            stroke="#C79F6B"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="46" cy="54" rx="10" ry="4.5" transform="rotate(-38 46 54)" fill="#E4C89E" />
          <ellipse cx="66" cy="40" rx="9.5" ry="4.2" transform="rotate(-32 66 40)" fill="#D9B684" />
          <ellipse cx="62" cy="60" rx="8.5" ry="4" transform="rotate(14 62 60)" fill="#E8D2AE" />
          <ellipse cx="83" cy="27" rx="8" ry="3.8" transform="rotate(-24 83 27)" fill="#DFBF92" />
        </svg>
      </>
    );
  }

  if (variant === "meadow" || variant === "sky") {
    const leafMain = variant === "sky" ? "#7BC8D9" : "#67C291";
    const leafSoft = variant === "sky" ? "#A7DCE8" : "#97DBB4";
    const starGlow = variant === "sky" ? "#F7CF6B" : "#F5D06C";

    return (
      <>
        {/* Soft cloud puff top-right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 130 64"
          className="pointer-events-none select-none absolute -top-1 right-0 w-28 h-14 opacity-60 dark:opacity-25"
        >
          <ellipse cx="76" cy="36" rx="34" ry="11" fill="#E3F4FB" />
          <circle cx="56" cy="28" r="13" fill="#FFFFFF" />
          <circle cx="76" cy="22" r="16" fill="#FFFFFF" />
          <circle cx="96" cy="29" r="12" fill="#FFFFFF" />
          <circle cx="28" cy="18" r="3" fill={starGlow} opacity="0.85" />
        </svg>

        {/* Sprouting leaves bottom-left */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 72"
          className="pointer-events-none select-none absolute -bottom-1 -left-1 w-20 h-16 opacity-50 dark:opacity-30"
        >
          <path
            d="M12 68 Q34 46 62 38"
            stroke={leafMain}
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="28" cy="46" rx="10" ry="5" transform="rotate(-35 28 46)" fill={leafSoft} />
          <ellipse cx="47" cy="42" rx="9" ry="4.5" transform="rotate(-15 47 42)" fill={leafMain} />
          <circle cx="72" cy="48" r="3.2" fill={starGlow} opacity="0.75" />
        </svg>
      </>
    );
  }

  if (variant === "autumn") {
    return (
      <>
        {/* Warm autumn leaves top-right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 84"
          className="pointer-events-none select-none absolute -top-1 -right-1 w-24 h-18 opacity-60 dark:opacity-35"
        >
          <path
            d="M108 8 Q82 28 62 42"
            stroke="#C2874C"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="86" cy="24" rx="11" ry="5.5" transform="rotate(-30 86 24)" fill="#E99A52" />
          <ellipse cx="70" cy="37" rx="9.5" ry="4.8" transform="rotate(-50 70 37)" fill="#D9734E" />
          <ellipse cx="96" cy="42" rx="8.5" ry="4.2" transform="rotate(18 96 42)" fill="#F0BD68" />
          <circle cx="48" cy="22" r="2.8" fill="#E8A95A" opacity="0.7" />
        </svg>

        {/* Small drifting leaf bottom-left */}
        <svg
          aria-hidden="true"
          viewBox="0 0 70 50"
          className="pointer-events-none select-none absolute bottom-1 left-2 w-14 h-10 opacity-45 dark:opacity-25"
        >
          <ellipse cx="26" cy="30" rx="10" ry="4.8" transform="rotate(-20 26 30)" fill="#E5A25D" />
          <ellipse cx="44" cy="36" rx="7.5" ry="3.8" transform="rotate(24 44 36)" fill="#D87D56" />
        </svg>
      </>
    );
  }

  if (variant === "breathe") {
    const tone = accentColor || "#8B74C4";
    return (
      <>
        {/* Top-left floating cloud & sparkles */}
        <svg
          aria-hidden="true"
          viewBox="0 0 150 96"
          className="pointer-events-none select-none absolute top-2 left-2 w-32 sm:w-40 h-24 opacity-55 dark:opacity-35"
        >
          <ellipse cx="58" cy="48" rx="34" ry="12" fill="#FFFFFF" opacity="0.85" />
          <circle cx="40" cy="38" r="14" fill="#FFFFFF" opacity="0.9" />
          <circle cx="60" cy="32" r="17" fill="#FFFFFF" opacity="0.92" />
          <circle cx="78" cy="39" r="13" fill="#FFFFFF" opacity="0.9" />
          <path
            d="M114 20 L116.5 26.5 L123 29 L116.5 31.5 L114 38 L111.5 31.5 L105 29 L111.5 26.5 Z"
            fill={tone}
            opacity="0.55"
          />
          <circle cx="24" cy="68" r="3" fill={tone} opacity="0.45" />
        </svg>

        {/* Top-right blossom & breeze swirl */}
        <svg
          aria-hidden="true"
          viewBox="0 0 140 100"
          className="pointer-events-none select-none absolute top-2 right-2 w-28 sm:w-36 h-24 opacity-55 dark:opacity-35"
        >
          <path
            d="M28 54 Q66 36 112 52"
            stroke={tone}
            strokeWidth="2"
            strokeDasharray="4 5"
            strokeLinecap="round"
            fill="none"
            opacity="0.45"
          />
          <g transform="translate(96 34)">
            <circle cx="0" cy="-10" r="7.5" fill="#F3DDF9" />
            <circle cx="9.5" cy="-3" r="7.5" fill="#E8D8FA" />
            <circle cx="6" cy="8" r="7.5" fill="#F3DDF9" />
            <circle cx="-6" cy="8" r="7.5" fill="#E8D8FA" />
            <circle cx="-9.5" cy="-3" r="7.5" fill="#F3DDF9" />
            <circle cx="0" cy="0" r="4.5" fill="#F9DF9B" />
          </g>
        </svg>

        {/* Bottom-left & bottom-right soft botanical curves */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 76"
          className="pointer-events-none select-none absolute bottom-1 left-2 w-24 h-16 opacity-45 dark:opacity-30"
        >
          <path d="M8 66 Q42 54 78 64" stroke={tone} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4" />
          <ellipse cx="32" cy="52" rx="9" ry="4.5" transform="rotate(-28 32 52)" fill={tone} opacity="0.32" />
          <ellipse cx="52" cy="56" rx="8" ry="4" transform="rotate(14 52 56)" fill={tone} opacity="0.25" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 120 76"
          className="pointer-events-none select-none absolute bottom-1 right-2 w-24 h-16 opacity-45 dark:opacity-30"
        >
          <path d="M112 66 Q78 54 42 64" stroke={tone} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4" />
          <ellipse cx="88" cy="52" rx="9" ry="4.5" transform="rotate(28 88 52)" fill={tone} opacity="0.32" />
          <ellipse cx="68" cy="56" rx="8" ry="4" transform="rotate(-14 68 56)" fill={tone} opacity="0.25" />
        </svg>
      </>
    );
  }

  if (variant === "game") {
    return (
      <>
        {/* Twinkling stars & playful crescent top-right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 64"
          className="pointer-events-none select-none absolute top-1 right-2 w-28 h-14 opacity-50 dark:opacity-35"
        >
          <path
            d="M84 12 L86.5 18.5 L93 21 L86.5 23.5 L84 30 L81.5 23.5 L75 21 L81.5 18.5 Z"
            fill="#F5C242"
          />
          <circle cx="56" cy="22" r="3.2" fill="#A58CE3" opacity="0.7" />
          <circle cx="104" cy="36" r="2.6" fill="#F08EB3" opacity="0.75" />
          <ellipse cx="38" cy="32" rx="14" ry="6" fill="#EAE3FA" opacity="0.8" />
        </svg>

        {/* Soft leafy border corner bottom-left */}
        <svg
          aria-hidden="true"
          viewBox="0 0 90 54"
          className="pointer-events-none select-none absolute bottom-1 left-2 w-20 h-12 opacity-40 dark:opacity-25"
        >
          <ellipse cx="22" cy="36" rx="9" ry="4.5" transform="rotate(-24 22 36)" fill="#8FD6AE" />
          <ellipse cx="40" cy="40" rx="8" ry="4" transform="rotate(15 40 40)" fill="#B6A3E6" />
        </svg>
      </>
    );
  }

  // Default: "lavender" / "dusk" — soft pressed 5-petal flowers & delicate leaves
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 76"
        className="pointer-events-none select-none absolute -top-1 -right-1 w-24 h-18 opacity-55 dark:opacity-30"
      >
        <g transform="translate(74 26)">
          <circle cx="0" cy="-9" r="6.8" fill="#E3D3F7" />
          <circle cx="8.5" cy="-2.8" r="6.8" fill="#EADCF9" />
          <circle cx="5.2" cy="7.2" r="6.8" fill="#E3D3F7" />
          <circle cx="-5.2" cy="7.2" r="6.8" fill="#EADCF9" />
          <circle cx="-8.5" cy="-2.8" r="6.8" fill="#E3D3F7" />
          <circle cx="0" cy="0" r="4" fill="#F6DF9F" />
        </g>
        <ellipse cx="48" cy="24" rx="7" ry="3.4" transform="rotate(-24 48 24)" fill="#BDE3D2" opacity="0.8" />
        <circle cx="34" cy="14" r="2.3" fill="#E9B8D0" opacity="0.85" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 80 54"
        className="pointer-events-none select-none absolute -bottom-1 -left-1 w-18 h-12 opacity-45 dark:opacity-25"
      >
        <g transform="translate(22 36) scale(0.65)">
          <circle cx="0" cy="-9" r="6.8" fill="#F4CFE0" />
          <circle cx="8.5" cy="-2.8" r="6.8" fill="#F7DAE8" />
          <circle cx="5.2" cy="7.2" r="6.8" fill="#F4CFE0" />
          <circle cx="-5.2" cy="7.2" r="6.8" fill="#F7DAE8" />
          <circle cx="-8.5" cy="-2.8" r="6.8" fill="#F4CFE0" />
          <circle cx="0" cy="0" r="4" fill="#F7E2A5" />
        </g>
        <ellipse cx="44" cy="40" rx="6.5" ry="3.2" transform="rotate(14 44 40)" fill="#C3E6D6" opacity="0.8" />
      </svg>
    </>
  );
}
