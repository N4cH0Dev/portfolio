import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export function StatusChip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      role="status"
      className={cn(
        "inline-flex w-fit items-center gap-xs rounded-control bg-status-bg px-sm py-2xs text-xs font-medium text-status sm:rounded-pill sm:text-sm",
        className,
      )}
    >
      <Check size={15} strokeWidth={2.25} aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}
