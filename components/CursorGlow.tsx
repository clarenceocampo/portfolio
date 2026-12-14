"use client";

import { useEffect, useRef, useState } from "react";

export function CursorGlow() {
  const [isEnabled, setIsEnabled] = useState(false);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hoverMedia = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      setIsEnabled(hoverMedia.matches && !motionMedia.matches);
    };

    updateEnabled();
    hoverMedia.addEventListener("change", updateEnabled);
    motionMedia.addEventListener("change", updateEnabled);

    return () => {
      hoverMedia.removeEventListener("change", updateEnabled);
      motionMedia.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!isEnabled) return;

    const glow = glowRef.current;
    if (!glow) return;

    let animationFrame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;

      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        glow.style.transform = `translate3d(${pointerX - 300}px, ${pointerY - 300}px, 0)`;
        glow.style.opacity = "1";
      });
    };

    const handlePointerLeave = () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
      glow.style.opacity = "0";
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-300 ease-state-change"
      style={{
        background:
          "radial-gradient(circle, rgba(124,58,237,var(--cursor-glow-opacity)) 0%, rgba(124,58,237,0) 65%)",
        transform: "translate3d(-300px, -300px, 0)",
        willChange: "transform, opacity",
      }}
    />
  );
}