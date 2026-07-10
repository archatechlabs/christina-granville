type ProductIconType = "ball" | "hoodie" | "tee" | "bottle" | "cap";

const baseIconProps = {
  strokeWidth: 1.5,
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export default function ShopProductIcon({
  type,
  className = "h-16 w-16 text-brand-orange transition-colors group-hover:text-white",
}: {
  type: ProductIconType;
  className?: string;
}) {
  const iconProps = { ...baseIconProps, className };

  switch (type) {
    case "ball":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" {...iconProps}>
          <circle cx="32" cy="32" r="22" />
          <path d="M10 32h44" />
          <path d="M32 10c-6 6-6 38 0 44" />
          <path d="M32 10c6 6 6 38 0 44" />
        </svg>
      );
    case "hoodie":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" {...iconProps}>
          <path d="M18 28l-6 8v18h12V36" />
          <path d="M46 28l6 8v18H40V36" />
          <path d="M24 20c0-4 3-8 8-8s8 4 8 8v4" />
          <path d="M24 24h16v28H24z" />
          <path d="M32 12v12" />
        </svg>
      );
    case "tee":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" {...iconProps}>
          <path d="M20 24l-8 6v22h12V30" />
          <path d="M44 24l8 6v22H40V30" />
          <path d="M26 24h12v28H26z" />
          <path d="M26 24c0-6 5-10 12-10s12 4 12 10" />
        </svg>
      );
    case "bottle":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" {...iconProps}>
          <rect x="24" y="8" width="16" height="6" rx="1" />
          <path d="M26 14h12v6c0 2 4 4 4 10v22c0 2-2 4-4 4H26c-2 0-4-2-4-4V30c0-6 4-8 4-10v-6z" />
          <path d="M22 38h20" opacity="0.5" />
        </svg>
      );
    case "cap":
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" {...iconProps}>
          <path d="M12 36c8-10 32-10 40 0" />
          <path d="M32 18c-8 0-14 6-16 14" />
          <path d="M32 18c8 0 14 6 16 14" />
          <ellipse cx="32" cy="36" rx="22" ry="6" />
          <path d="M12 36c-6 2-8 6-8 8s4 4 10 4" />
        </svg>
      );
  }
}
