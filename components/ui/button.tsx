import Link from "next/link";
import type { ComponentPropsWithRef, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "icon";

const BASE_INTERACTIVE =
  "button-hover inline-flex min-h-11 cursor-pointer items-center justify-center rounded font-body transition-colors duration-150 ease-state-change motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "gap-gutter-sm px-gutter-lg py-gutter-sm bg-primary text-on-primary text-label-lg hover:opacity-90 focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
  secondary:
    "gap-gutter-sm px-gutter-lg py-gutter-sm border border-outline-variant bg-surface-container-low text-on-surface text-label-lg hover:border-primary",
  icon: "h-11 w-11 border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary",
};

interface ButtonProps extends ComponentPropsWithRef<"button"> {
  variant?: ButtonVariant;
  children: ReactNode;
}

/**
 * Interactive button matching Stitch button variants (primary, secondary, icon).
 */
export function Button({
  variant = "secondary",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${BASE_INTERACTIVE} ${VARIANT_CLASSES[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

interface ActionLinkProps extends Omit<ComponentPropsWithRef<"a">, "href"> {
  href: string;
  variant?: Exclude<ButtonVariant, "icon">;
  external?: boolean;
  children: ReactNode;
}

/**
 * Navigation or external action styled identically to the primary/secondary buttons.
 */
export function ActionLink({
  href,
  variant = "primary",
  external = false,
  className = "",
  children,
  ...props
}: ActionLinkProps) {
  const classes = `${BASE_INTERACTIVE} ${VARIANT_CLASSES[variant]} ${className}`.trim();

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
