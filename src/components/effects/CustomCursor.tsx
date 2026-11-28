"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Lightweight custom cursor aura enabled strictly on fine-pointer desktop devices
 * and disabled on touch devices or when `prefers-reduced-motion` is active.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReduced) {
      setEnabled(false);
      return;
    }

    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let isInteractive = false;

    const updatePosition = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;

      if (ringRef.current) {
        const scale = isInteractive ? 1.45 : 1;
        ringRef.current.style.transform = `translate3d(${currentX - 16}px, ${currentY - 16}px, 0) scale(${scale})`;
      }

      rafId = window.requestAnimationFrame(updatePosition);
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const target = e.target as HTMLElement | null;
      isInteractive = Boolean(
        target?.closest("a, button, input, textarea, [role='button']")
      );
      if (ringRef.current && ringRef.current.style.opacity !== "1") {
        ringRef.current.style.opacity = "1";
      }
    };

    const handlePointerLeave = () => {
      if (ringRef.current) {
        ringRef.current.style.opacity = "0";
      }
    };

    rafId = window.requestAnimationFrame(updatePosition);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [prefersReduced]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 h-8 w-8 rounded-full border border-cyan-400/50 bg-violet-500/10 opacity-0 transition-opacity duration-200 will-change-transform"
    />
  );
}
