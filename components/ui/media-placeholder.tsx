import { ImagePlaceholderIcon } from "@/components/icons";

interface MediaPlaceholderProps {
  label?: string;
  variant?: "card" | "hero";
  layout?: "horizontal" | "vertical";
}

/**
 * Clean placeholder container for project screenshots until real media assets exist.
 */
export function MediaPlaceholder({
  label = "Screenshot placeholder",
  variant = "card",
  layout = "vertical",
}: MediaPlaceholderProps) {
  if (variant === "hero") {
    return (
      <div className="w-full aspect-video rounded-md border border-outline-variant bg-surface-container flex flex-col items-center justify-center gap-gutter-xs text-on-surface-variant">
        <ImagePlaceholderIcon className="w-6 h-6" aria-hidden="true" />
        <span className="font-label text-label-sm">{label}</span>
      </div>
    );
  }

  return (
    <div className={layout === "horizontal"
      ? "w-24 sm:w-28 md:w-[30%] md:min-h-32 shrink-0 bg-surface-container border-r border-outline-variant flex flex-col items-center justify-center gap-gutter-xs text-on-surface-variant"
      : "w-24 sm:w-28 shrink-0 md:w-full md:aspect-video bg-surface-container border-r md:border-r-0 md:border-b border-outline-variant flex flex-col items-center justify-center gap-gutter-xs text-on-surface-variant"}>
      <ImagePlaceholderIcon className="w-6 h-6" aria-hidden="true" />
      <span className="hidden md:inline font-label text-label-sm text-center">{label}</span>
    </div>
  );
}
