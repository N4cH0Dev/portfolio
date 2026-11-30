import { cn } from "@/lib/cn";

export function SectionHeading({
  id,
  title,
  intro,
  className,
}: {
  id?: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-md", className)}>
      <h2 id={id} className="max-w-[20ch] text-section">
        {title}
      </h2>
      {intro ? (
        <p className="max-w-[44ch] text-md text-ink-2">{intro}</p>
      ) : null}
    </div>
  );
}
