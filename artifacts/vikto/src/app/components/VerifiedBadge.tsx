import { SubscriptionTier } from "../context/AppContext";

interface VerifiedBadgeProps {
  tier: SubscriptionTier;
  size?: number;
  className?: string;
}

// Scalloped badge colors per tier
const BADGE_GRADIENTS: Record<SubscriptionTier, { from: string; to: string } | null> = {
  free:       null,
  plus:       { from: "#9333EA", to: "#7C3AED" },   // purple
  premium:    { from: "#2563EB", to: "#1D4ED8" },   // blue
  creator:    { from: "#F97316", to: "#EA580C" },   // orange
  business:   { from: "#16A34A", to: "#15803D" },   // green
  enterprise: { from: "#D97706", to: "#B45309" },   // gold/amber
};

// Scalloped (wavy-edge) verified badge path  —  12-bump smooth quadratic-bezier polygon in a 24×24 viewBox
const SCALLOP_PATH =
  "M10.77 1.91 Q12 1 13.23 1.91 Q14.46 2.82 15.98 2.65 Q17.5 2.47 18.11 3.88 Q18.72 5.28 20.13 5.89 Q21.53 6.5 21.36 8.02 Q21.18 9.54 22.09 10.77 Q23 12 22.09 13.23 Q21.18 14.46 21.36 15.98 Q21.53 17.5 20.13 18.11 Q18.72 18.72 18.11 20.13 Q17.5 21.53 15.98 21.36 Q14.46 21.18 13.23 22.09 Q12 23 10.77 22.09 Q9.54 21.18 8.02 21.36 Q6.5 21.53 5.89 20.13 Q5.28 18.72 3.88 18.11 Q2.47 17.5 2.65 15.98 Q2.82 14.46 1.91 13.23 Q1 12 1.91 10.77 Q2.82 9.54 2.65 8.02 Q2.47 6.5 3.88 5.89 Q5.28 5.28 5.89 3.88 Q6.5 2.47 8.02 2.65 Q9.54 2.82 10.77 1.91 Z";

export function VerifiedBadge({ tier, size = 20, className = "" }: VerifiedBadgeProps) {
  const colors = BADGE_GRADIENTS[tier];
  if (!colors) return null;

  const gradId = `vb-${tier}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={colors.from} />
          <stop offset="100%" stopColor={colors.to} />
        </linearGradient>
      </defs>

      {/* Scalloped badge body */}
      <path d={SCALLOP_PATH} fill={`url(#${gradId})`} />

      {/* White checkmark */}
      <path
        d="M8 12.3l2.7 2.7 5.3-5.3"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

// Larger standalone badge for display purposes (pricing cards, etc.)
export function VerifiedBadgeLarge({ tier, size = 32 }: { tier: SubscriptionTier; size?: number }) {
  return <VerifiedBadge tier={tier} size={size} />;
}

// Get the color string for a tier badge (for use in non-SVG contexts)
export function getBadgeColor(tier: SubscriptionTier): string {
  return BADGE_GRADIENTS[tier]?.from ?? "#6B7280";
}
