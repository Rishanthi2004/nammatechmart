"use client";

import { useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";

export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export function createSlideVariants(
  direction: "left" | "right" | "up" = "up",
  distance = 40,
  duration = 0.55
): Variants {
  const x =
    direction === "left" ? -distance : direction === "right" ? distance : 0;
  const y = direction === "up" ? 22 : 0;

  return {
    hidden: { opacity: 0, x, y, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      filter: "blur(0px)",
      transition: { duration, ease: SMOOTH_EASE },
    },
  };
}

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  direction?: "up" | "left" | "right";
  distance?: number;
  once?: boolean;
}

export function RevealOnScroll({
  children,
  className = "",
  delayMs = 0,
  direction = "up",
  distance = 40,
  once = false,
}: RevealOnScrollProps) {
  const x =
    direction === "left" ? -distance : direction === "right" ? distance : 0;
  const y = direction === "up" ? 22 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x, y, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount: "some", margin: "-20px 0px -20px 0px" }}
      transition={{
        duration: 0.55,
        delay: delayMs / 1000,
        ease: SMOOTH_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerSec?: number;
  delaySec?: number;
}

export function StaggerGroup({
  children,
  className = "",
  staggerSec = 0.07,
  delaySec = 0.04,
}: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: "some", margin: "-20px 0px -20px 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerSec,
            delayChildren: delaySec,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  direction?: "left" | "right" | "up";
  distance?: number;
}

export function StaggerItem({
  children,
  className = "",
  direction = "left",
  distance = 34,
}: StaggerItemProps) {
  return (
    <motion.div
      variants={createSlideVariants(direction, distance, 0.5)}
      className={className}
    >
      {children}
    </motion.div>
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
  glowColor = "rgba(217, 155, 56, 0.22)",
  maxTilt = 4.5,
}: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, y: 0, scale: 1 });
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    setTilt({
      rotateY: Number(((relX - 0.5) * (maxTilt * 2)).toFixed(2)),
      rotateX: Number(((0.5 - relY) * (maxTilt * 2)).toFixed(2)),
      y: -4,
      scale: 1.015,
    });
    setGlow({
      x: Math.round(relX * 100),
      y: Math.round(relY * 100),
      opacity: 1,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, y: 0, scale: 1 });
    setGlow((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
        y: tilt.y,
        scale: tilt.scale,
      }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.22, ease: SMOOTH_EASE }}
      style={{ transformPerspective: 1000 }}
      className={`relative will-change-transform ${className}`}
    >
      {/* Cursor spotlight sheen */}
      <div
        aria-hidden="true"
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(300px circle at ${glow.x}% ${glow.y}%, ${glowColor}, transparent 70%)`,
        }}
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
      />
      {children}
    </motion.div>
  );
}
