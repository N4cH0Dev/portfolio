"use client";

import { useAnimate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type MotionRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  offsetY?: number;
};

/**
 * Scroll-linked entrance primitive:
 * - Ships fully visible in SSR HTML (never blocks content when JS is off).
 * - Only primes elements strictly below the viewport fold (top > 102% vh) and
 *   uses `amount: "some"` so #hash deep-links and fast reloads never trap content.
 * - Collapses cleanly under prefers-reduced-motion.
 */
export function MotionReveal({
  children,
  className,
  delay = 0,
  offsetY = 10,
}: MotionRevealProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const isInView = useInView(scope, { once: true, amount: "some" });
  const reduce = useReducedMotion();
  const primedRef = useRef(false);

  useEffect(() => {
    const el = scope.current;
    if (!el || reduce) return;

    const rect = el.getBoundingClientRect();
    // Only prime elements completely below the initial viewport fold.
    if (rect.top > window.innerHeight * 1.02) {
      primedRef.current = true;
      animate(
        el,
        { opacity: 0, transform: `translateY(${offsetY}px)` },
        { duration: 0 },
      );
    }
  }, [animate, offsetY, reduce, scope]);

  useEffect(() => {
    const el = scope.current;
    if (!el || !isInView || !primedRef.current || reduce) return;
    primedRef.current = false;

    animate(
      el,
      { opacity: 1, transform: "translateY(0px)" },
      { duration: 0.36, delay, ease: [0.23, 1, 0.32, 1] },
    );
  }, [animate, delay, isInView, reduce, scope]);

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
