import type { ReactNode } from "react";

type CardVariant = "elevated" | "interactive";

const CARD_CLASSES: Record<CardVariant, string> = {
  elevated:
    "rounded-md border border-outline-variant bg-surface-container-low",
  interactive:
    "group rounded-md border border-outline-variant bg-surface-container-low overflow-hidden transition-transform duration-200 ease-card-hover motion-reduce:transition-none motion-reduce:transform-none hover:-translate-y-0.5 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
};

interface CardProps {
  variant?: CardVariant;
  className?: string;
  children: ReactNode;
}

/**
 * Tonal surface container with 1px outline-variant border.
 */
export function Card({
  variant = "elevated",
  className = "",
  children,
}: CardProps) {
  return (
    <div className={`${CARD_CLASSES[variant]} ${className}`.trim()}>
      {children}
    </div>
  );
}
