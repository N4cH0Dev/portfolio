"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Subtle engineering backdrop for the Hero: radial-masked dot grid, gentle
 * breathing halo in anchor hue 256, and a GPU-composited pointer follower
 * active exclusively on fine-pointer devices when motion is allowed.
 */
export function ArchitecturalBackdrop() {
  const hostRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerOpacity = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.6 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const host = hostRef.current;
    const section = host?.parentElement;
    if (!host || !section) return;

    function onPointerMove(event: PointerEvent) {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      // Center the 360px radial glow on the pointer without touching React state.
      rawX.set(event.clientX - rect.left - 180);
      rawY.set(event.clientY - rect.top - 180);
      pointerOpacity.set(1);
    }

    function onPointerLeave() {
      pointerOpacity.set(0);
    }

    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave, { passive: true });
    return () => {
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [pointerOpacity, rawX, rawY, reduce]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="hero-dot-grid absolute inset-0" />

      <div className="hero-halo absolute -top-24 right-[-8%] h-[520px] w-[520px] rounded-full" />

      {!reduce ? (
        <motion.div
          style={{
            x: springX,
            y: springY,
            opacity: pointerOpacity,
          }}
          className="hero-pointer-glow absolute top-0 left-0 h-[360px] w-[360px] rounded-full transition-opacity duration-(--dur-short)"
        />
      ) : null}
    </div>
  );
}
