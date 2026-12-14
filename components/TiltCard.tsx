"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

const MAX_TILT_DEGREES = 3;
const TILT_STRENGTH = 0.18;

export function TiltCard({ children, className = "" }: TiltCardProps) {
  const [isEnabled, setIsEnabled] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pointerMedia = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateEnabled = () => {
      setIsEnabled(pointerMedia.matches && !motionMedia.matches);
    };

    updateEnabled();
    pointerMedia.addEventListener("change", updateEnabled);
    motionMedia.addEventListener("change", updateEnabled);

    return () => {
      pointerMedia.removeEventListener("change", updateEnabled);
      motionMedia.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!isEnabled) return;

    const element = cardRef.current;
    if (!element) return;

    let animationFrame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const applyTransform = () => {
      currentX += (targetX - currentX) * TILT_STRENGTH;
      currentY += (targetY - currentY) * TILT_STRENGTH;
      element.style.transform = `perspective(800px) rotateX(${currentX}deg) rotateY(${currentY}deg)`;

      if (Math.abs(targetX - currentX) > 0.01 || Math.abs(targetY - currentY) > 0.01) {
        animationFrame = window.requestAnimationFrame(applyTransform);
        return;
      }

      currentX = targetX;
      currentY = targetY;
      element.style.transform = `perspective(800px) rotateX(${currentX}deg) rotateY(${currentY}deg)`;
      animationFrame = 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.5;
      targetX = Math.max(-MAX_TILT_DEGREES, Math.min(MAX_TILT_DEGREES, -normalizedY * MAX_TILT_DEGREES * 2));
      targetY = Math.max(-MAX_TILT_DEGREES, Math.min(MAX_TILT_DEGREES, normalizedX * MAX_TILT_DEGREES * 2));
      element.style.transition = "none";

      if (!animationFrame) animationFrame = window.requestAnimationFrame(applyTransform);
    };

    const handlePointerLeave = () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      targetX = 0;
      targetY = 0;
      currentX = 0;
      currentY = 0;
      element.style.transition = "transform 300ms ease-out";
      element.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg)";
    };

    element.addEventListener("pointermove", handlePointerMove, { passive: true });
    element.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      element.removeEventListener("pointermove", handlePointerMove);
      element.removeEventListener("pointerleave", handlePointerLeave);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      element.style.removeProperty("transform");
      element.style.removeProperty("transition");
    };
  }, [isEnabled]);

  return (
    <div ref={cardRef} className={className}>
      {children}
    </div>
  );
}