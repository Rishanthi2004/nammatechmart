"use client";

import { useEffect, useRef, useState } from "react";

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  direction?: "up" | "left" | "right";
}

export function RevealOnScroll({
  children,
  className = "",
  delayMs = 0,
  direction = "up",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -12px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenClass =
    direction === "left"
      ? "opacity-0 -translate-x-16 sm:-translate-x-24 scale-[0.98] blur-[4px]"
      : direction === "right"
      ? "opacity-0 translate-x-16 sm:translate-x-24 scale-[0.98] blur-[4px]"
      : "opacity-0 translate-y-7 scale-[0.94] blur-[5px]";

  const visibleClass =
    direction === "left" || direction === "right"
      ? "opacity-100 translate-x-0 scale-100 blur-0"
      : "opacity-100 translate-y-0 scale-100 blur-0";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible ? `${delayMs}ms` : "0ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-[opacity,transform,filter] duration-700 will-change-transform ${
        visible ? visibleClass : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  maxTilt?: number;
}

export function InteractiveCard({
  children,
  className = "",
  glowColor = "rgba(59,100,134,0.22)",
  maxTilt = 6,
}: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px) scale3d(1, 1, 1)"
  );
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - relY) * (maxTilt * 2);

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) translate3d(0px, -6px, 0px) scale3d(1.025, 1.025, 1.025)`
    );
    setGlow({
      x: Math.round(relX * 100),
      y: Math.round(relY * 100),
      opacity: 1,
    });
  };

  const handlePointerLeave = () => {
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px) scale3d(1, 1, 1)"
    );
    setGlow((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`relative transition-transform duration-300 will-change-transform active:scale-[0.98] ${className}`}
    >
      {/* Cursor-following spotlight aura */}
      <div
        aria-hidden="true"
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(340px circle at ${glow.x}% ${glow.y}%, ${glowColor}, transparent 72%)`,
        }}
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
      />
      {children}
    </div>
  );
}
