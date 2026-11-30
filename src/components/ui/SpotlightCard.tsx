"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";

type SpotlightCardProps = {
  as?: "div" | "article" | "li";
  children: React.ReactNode;
  className?: string;
};

/**
 * Hover spotlight surface gated to fine-pointer devices via CSS.
 * Writes coordinates directly on the empty leaf overlay so zero descendants
 * recalculate styles on pointermove.
 */
export function SpotlightCard({
  as = "div",
  children,
  className,
}: SpotlightCardProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const overlay = overlayRef.current;
    if (!overlay) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    overlay.style.background = `radial-gradient(320px circle at ${x}px ${y}px, color-mix(in oklab, var(--color-accent) 9%, transparent), transparent 72%)`;
  }

  const Component = as;

  return (
    <Component
      onPointerMove={handlePointerMove}
      className={cn("spotlight-host relative overflow-hidden", className)}
    >
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="spotlight-overlay pointer-events-none absolute inset-0"
      />
      <div className="relative z-(--z-base) h-full">{children}</div>
    </Component>
  );
}
