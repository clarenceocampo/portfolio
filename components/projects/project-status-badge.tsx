import { Chip } from "@/components/ui/chip";

interface ProjectStatusBadgeProps {
  label: string;
  isTemplate: boolean;
}

export function ProjectStatusBadge({ label, isTemplate }: ProjectStatusBadgeProps) {
  return (
    <Chip variant={isTemplate ? "neutral" : "success"} className={!isTemplate ? "gap-1.5" : ""}>
      {!isTemplate && (
        <span
          aria-hidden="true"
          className="status-dot-pulse h-1.5 w-1.5 rounded-full bg-emerald-500"
        />
      )}
      {label}
    </Chip>
  );
}
