import type { ReactNode } from "react";

type ChipVariant = "neutral" | "accent" | "primary-tint" | "success";

const CHIP_CLASSES: Record<ChipVariant, string> = {
  neutral:
    "inline-flex items-center px-2 py-0.5 rounded border border-outline-variant bg-surface-container text-on-surface-variant font-label text-label-sm",
  accent:
    "inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm",
  "primary-tint":
    "inline-flex items-center px-2 py-0.5 rounded border border-primary/30 bg-secondary-container text-on-secondary-container font-label text-label-sm",
  success:
    "inline-flex items-center px-2.5 py-0.5 rounded-full border border-emerald-600/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-400 font-label text-label-sm",
};

interface ChipProps {
  variant?: ChipVariant;
  className?: string;
  children: ReactNode;
}

/**
 * Compact monospaced badge or technology tag pill.
 */
export function Chip({
  variant = "neutral",
  className = "",
  children,
}: ChipProps) {
  return (
    <span className={`${CHIP_CLASSES[variant]} ${className}`.trim()}>
      {children}
    </span>
  );
}
